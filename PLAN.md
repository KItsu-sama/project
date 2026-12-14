# IMPLEMENTATION PLAN — Test_gen (Ôn: ngân hàng câu hỏi + sinh đề)
---

## 1. TỔNG QUAN KIẾN TRÚC
| Layer | Tech | Ghi chú |
|-------|------|--------|
| Frontend | Static HTML/CSS/JS (Vanilla) | Deploy: GitHub Pages / Cloudflare Pages |
| Backend | FastAPI + SQLAlchemy + Postgres (dev: SQLite) | API JSON, webhook Discord/Telegram |
| Data | **Dataset-oriented JSON phẳng** trong `data/` (`manifest.json`, `curricula.json`, `taxonomy.json`, `textbooks.json`, `questions.json`, `question_groups.json`; một file mỗi logical dataset, không tách theo môn/khối/series), JSON Schema validate; JSON là canonical source of truth, SQLite là cache/index dẫn xuất tùy chọn rebuild từ JSON (mô hình độc lập với implementation lưu trữ; Postgres có thể trở thành persistence chính sau này) |
| AI/OCR | Vision LLM (OpenAI GPT-4o / Gemini 1.5 Flash) | Chạy offline cho spike, quota/người/ngày cho prod |
---

## 2. PHASE 0 — HỢP ĐỒNG DỮ LIỆU (Data Contract) — **✅ HOÀN TẤT (legacy)**
> Lưu ý: Phase 0 cũ (schema v2, `correct_index`, taxonomy 4 cấp) đã hoàn tất. Thiết kế mới của mô hình dữ liệu được tài liệu hóa trong [PROJECT.md](PROJECT.md) mục "Kiến trúc dữ liệu"; việc chuyển schema/dữ liệu hiện có sang mô hình mới là việc cần làm (đang là điểm chưa quyết định).

### 2.1 Định nghĩa schema cho mô hình mới
File: `schemas/question.schema.json` (hiện là bản kế hoạch cho mô hình mới). Các định nghĩa chính:
- Dataset layout: các entity ở dưới stored trong dataset JSON phẳng `data/manifest.json`, `curricula.json`, `taxonomy.json`, `textbooks.json`, `questions.json`, `question_groups.json` (một file mỗi logical dataset, mọi môn/khối cùng file; không tách theo môn/khối/series). JSON là canonical; SQLite là cache/index dẫn xuất tùy chọn, rebuild từ JSON (xem PROJECT.md mục "Tổ chức file dữ liệu" và data/README.md). Future datasets (`question_versions.json`, `exam_blueprints.json`, `generated_exams.json`, `attempts.json`, `reports.json`, `sources.json`) chỉ tạo khi tính năng được triển khai.
- `content_block`: các kiểu `text` (`text`), `image` (`asset_id`), `math` (`latex`), `table` (`data`).
- `taxonomy_node`: `id`, `parent_id` (`null` với node gốc), `name`; `level` tùy chọn (metadata, không cố định).
- `question_group`: `id`, `type`, `title`, `content` (array content_block), `question_ids`.
- `question` (identity): `id`, `group_id` (có thể `null`), `node_id` (tham chiếu taxonomy), `curriculum`, `cognitive_level`, `question_type`, `difficulty`, `content` (array content_block), `explanation`, `source_id`, `status`, `version`.
- `question_version`: `question_id`, `version`, `status`, `content`, `answer`, `created_at`.
- Trắc nghiệm `single_choice`: dùng `wrongoptions` (array chuỗi), `correctAnswer` (chuỗi), `selection: { "wrong_count": int }`; không dùng `correct_index`.
- Các đáp án phụ thuộc vị trí: tham chiếu bằng ID ổn định của option, không phải chỉ số hiển thị.
Ví dụ taxonomy node:
```json
[
  { "id": "history", "parent_id": null, "name": "Lịch sử" },
  { "id": "history_grade_11", "parent_id": "history", "name": "Lớp 11" }
]
```
Ví dụ nhóm câu hỏi:
```json
{
  "id": "group_history_001",
  "type": "shared_stimulus",
  "title": "Nguồn lịch sử",
  "content": [{ "type": "text", "text": "Nguồn material..." }],
  "question_ids": ["question_001", "question_002"]
}
```
Ví dụ version:
```json
{
  "question_id": "question_001",
  "version": 2,
  "status": "approved",
  "content": {},
  "answer": {},
  "created_at": "2026-12-13T10:00:00Z"
}
```

### 2.2 Validator
File: `scripts/migrate_questions.py` (có validation tích hợp), dùng `jsonschema.Draft7Validator`.
Vị trí validator cho mô hình mới chưa quyết định (backend/ hiện chưa tồn tại); flag: cần chốt vị trí (scripts riêng hay backend/validators.py) khi bắt đầu Phase 1.

### 2.3 Migrate 30 câu (legacy)
- Input: `frontend/script.js` (hardcoded)
- Output: `data/questions.json` (full) + `data/questions_demo.json` (minimal)
- Taxonomy (legacy): 23 nodes (subject→grade→8 topics→13 subtopics)
- Question groups: 4 (shared stems cho 16 true_false)
- Provenance: 30 records, status=approved, answer_source=original
- Source: 1 record (đề mã 104, năm 2024)
- **Validation: 100% passed**

### 2.4 Demo Pipeline (legacy)
- `scripts/build_demo.py` — generate `questions_demo.json` từ `questions.json`
- Chạy sau mỗi lần update full bank
- CI/CD: thêm step trước deploy frontend


## 3. PHASE S — SPIKE ẢNH→CHỮ (Vision LLM) — SONG SONG PHASE 0
**Đầu vào cần:** 5–10 ảnh/PDF ôn thật (nhiều môn, có ảnh chụp điện thoại, có công thức/bảng)
**Quy trình:**
1. Script `scripts/spike_ocr.py`: đọc thư mục ảnh → gửi cho Vision LLM → trả JSON theo schema
2. Prompt chuẩn: "Trích xuất toàn bộ câu hỏi từ ảnh, chuẩn hóa thành JSON array theo schema đính kèm. Tách câu mẹ/ý con. Công thức Toán/Hóa/Vật/KaTeX. Bảng → Markdown table."
3. Chạy trên 10–30 ảnh mẫu, so sánh với gán nhãn tay → bảng độ chính xác theo trường
**Kết quả mong đợi:** Biết được accuracy % trước khi xây UI nhập liệu. Nếu < 85% → cần cải thiện prompt / fine-tune / human-in-loop.
**Blocker hiện tại:** Chưa có mẫu tài liệu thật (STATE.md)
---

## 4. PHASE 1 — BACKEND CORE (FastAPI + DB + API)

### 4.1 Database & Models
- SQLAlchemy 2.0 + asyncpg (Postgres) / aiosqlite (dev)
- Tables (theo mô hình mới, xem [PROJECT.md](PROJECT.md) mục "Mô hình dữ liệu (tóm tắt các thực thể)"): curriculum, textbook, textbook_unit, taxonomy_node, question_group, question, question_version, source, provenance, report, attempt, generated_exam, exam_blueprint
- Index: node_id của taxonomy_node; question.node_id; question_version.question_id; status của question/provenance; attempt.question_id + student_id
- Không cần materialized `path` cho taxonomy (theo quyết định: chỉ giữ `parent_id`); nếu giữ path thì phải đồng bộ với parent_id
- Quan hệ với JSON: JSON datasets trong `data/` là nguồn canonical (xem mục 1 và PROJECT.md mục "Tổ chức file dữ liệu"). DB/SQLite ở đây là bản sao derived index/cache, rebuild từ JSON canonical khi phát hiện stale (so khớp version trong `manifest.json`); không để DB âm thầm thay thế JSON làm source of truth, và không sửa JSON lẫn SQLite độc lập nếu không có cơ chế nhất quán. Mô hình độc lập với implementation lưu trữ.

### 4.2 Schemas Pydantic
- Request/Response models cho mỗi API endpoint
- Import JSON Schema từ Phase 0 để validate input

### 4.3 API Endpoints
| Endpoint | Method | Mô tả |
|----------|--------|-------|
| `/taxonomy/nodes` | GET | Danh sách node của taxonomy (adjacency list) |
| `/taxonomy/nodes/{id}/questions` | GET | Danh sách câu hỏi tại node (filter: type, difficulty, status) |
| `/questions/{id}` | GET | Chi tiết câu hỏi (content, options, explanation) |
| `/exams/generate` | POST | Sinh đề theo blueprint + seed → trả `generated_exam` + danh sách câu hỏi |
| `/exams/{id}/submit` | POST | Nộp bài, chấm điểm, ghi attempt |
| `/reports` | POST | Báo lỗi câu hỏi (tạo report, chuyển question sang `flagged`) |
| `/reports/admin` | GET | Trang quản trị: danh sách report, filter, resolve/dismiss |
| `/import/parse` | POST | (Phase 3) Nhận file upload, trả JSON parsed để review |

### 4.4 Logic sinh đề (core) — `backend/services/exam_service.py`
Input: `blueprint = {node_id: {count: int, difficulty_range: [min,max], type_mix: {mcq:%, true_false:%, ...}}}`, `seed: int`
Algorithm:
1. Với mỗi node_id trong blueprint: query pool câu hỏi `approved` (loại trừ `flagged`, `retired`, `draft`, `private`), lấy version `approved` hiện tại của mỗi câu hỏi.
2. Filter theo difficulty_range, type_mix.
3. Trắc nghiệm `single_choice`: chọn ngẫu nhiên `wrong_count` distractor từ `wrongoptions`, kết hợp với `correctAnswer`, xáo trộn; đáp án đúng được xác định sau xáo trộn (không dùng `correct_index`).
4. Câu có đáp án phụ thuộc vị trí: validate tham chiếu (ID option tồn tại và vẫn nằm trong nhóm option); nếu không hợp lệ → báo lỗi/thiếu câu thay vì sinh đề sai.
5. Nếu pool không đủ → raise `InsufficientQuestionsError` (trả về node_id thiếu, số lượng có/đề xuất).
6. Trả về `generated_exam` record + shuffled question_ids; snapshot giữ nội dung câu hỏi, chọn distractor, thứ tự đáp án cuối cùng, seed, timestamp (xem [PROJECT.md](PROJECT.md) mục "Snapshot đề sinh").

### 4.5 Webhook dev notification
- File: `backend/services/notifier.py`
- Gửi Discord/Telegram khi có report mới (status=open)
- Format: embed với question_id, reason, note, link admin

### 4.6 Kiểm chứng Phase 1
- [ ] API taxonomy trả đúng số câu mỗi nút
- [ ] Sinh đề: đúng số câu theo loại/mức; cùng seed → cùng đề
- [ ] Thiếu câu → báo thiếu rõ ràng (node_id, thiếu bao nhiêu)
- [ ] Câu `flagged` không bao giờ lọt vào đề
- [ ] Unit test coverage ≥ 80% cho exam_service
---

## 5. PHASE 2 — LUỒNG HỌC SINH (Frontend Static)

### 5.1 Cấu trúc trang (Single Page App, hash routing hoặc query param)
| Route | Màn hình | Chức năng |
|-------|------|-----------|
| `/` | Chọn môn/khối | Grid các môn (Lịch sử, Địa lý, GDCD...), mỗi môn có nút "Ôn tập" |
| `/subject/{subject_id}` | Chọn phần (topic) | Tree checkbox (topic/subtopic), hiển thị số câu có sẵn |
| `/exam/blueprint` | Đặt ma trận đề | Input: số câu mỗi phần, mức độ, loại câu; nút "Sinh đề" |
| `/exam/{exam_id}/take` | Làm bài | Timer, progress, hiển thị câu hỏi (MCQ/TF/Essay), nút "Gửi", "Bỏ qua", "Báo lỗi" |
| `/exam/{exam_id}/result` | Kết quả | Điểm, xem lại từng câu, đúng/sai, giải thích, nút "Làm lại", "Chọn phần khác" |
| `/question/{id}/report` | Modal báo lỗi | Chọn lý do, nhập ghi chú, gửi |

### 5.2 State Management (Vanilla JS)
- `appState = { subject, selectedNodes, blueprint, examId, currentQuestionIndex, answers[], timer, theme }`
- Persist vào `localStorage` (anonymous device ID, attempt history)
- Sync với backend khi online (POST attempt, GET exam)

### 5.3 Components cần tái cấu trúc từ `script.js` hiện có
| Component hiện tại | Component mới | Thay đổi |
|--------------------|---------------|-----------|
| Hardcoded PART_I/II/III | `QuestionRenderer` | Render dynamic từ API response, hỗ trợ MCQ/TF/Essay/ShortAnswer |
| `checkAnswer()` | `GradingEngine` | Client-side grading cho MCQ/TF; Essay → gửi server chấm (hoặc self-check) |
| `showFeedback()` | `FeedbackPanel` | Hiển thị explanation, ghi nhận answer_source=ai_suggested |
| `report` button (chưa có) | `ReportModal` | Form lý do + note, POST /reports, ẩn câu ngay trên máy |

### 5.4 Styling (`frontend/style.css`)
- Giữ theme light/dark hiện có
- Thêm: `.question-type-badge`, `.difficulty-indicator`, `.flagged-warning`, `.report-modal`
- Responsive mobile-first (học sinh dùng điện thoại)

### 5.5 Kiểm chứng Phase 2
- [ ] Chấm khớp tay trên ~20 bài mẫu (MCQ + TF + Essay)
- [ ] Báo lỗi → câu biến mất khỏi đề mới (localStorage filter) + dev nhận webhook
- [ ] Timer, progress, keyboard shortcut (1-4, Enter) vẫn hoạt động
- [ ] Dữ liệu attempt lưu localStorage đúng schema (để sau chuyển server không đổi cấu trúc)
---

## 6. PHASE 3 — NHẬP TÀI LIỆU (Upload → AI Parse → Review → Save)

### 6.1 Backend
- `POST /import/upload` — nhận multipart/form-data (ảnh/PDF/docx), lưu file tạm, trả `import_job_id`
- `POST /import/parse` — nhận `import_job_id`, gọi Vision LLM (async, background task), lưu kết quả parse vào `import_sessions` table
- `GET /import/sessions/{id}` — trả parsed questions để frontend hiển thị review
- `POST /import/sessions/{id}/confirm` — học sinh duyệt → lưu questions vào DB với `provenance.status=private`, `answer_source=ai_suggested`

### 6.2 Frontend
- Trang `/import` — dropzone upload, progress bar
- Màn hình review: split view (ảnh gốc bên trái, câu hỏi parsed bên phải), checkbox "Giữ câu này", edit inline content/options/answer
- Nút "Lưu vào kho riêng" → POST confirm

### 6.3 Rate limiting & Quota
- Middleware: `max 20 ảnh/ngày/user` (theo device_id)
- Vision LLM cost tracking

### 6.4 Kiểm chứng Phase 3
- [ ] Độ chính xác đạt ngưỡng sau Spike (ví dụ ≥ 85% field-level)
- [ ] Câu sai cấu trúc (thiếu đáp án, sai format) bị chặn trước khi lưu (client + server validate)
---

## 7. PHASE 4 — KHO CHUNG (Public Bank)

### 7.1 Features
- Nút "Chia sẻ lên kho chung" trên câu hỏi `private` → chuyển `provenance.status=approved` sau auto-check
- Auto-check: validator schema + trùng lặp (fuzzy match content + options) + độ khó hợp lý
- Trang quản trị `/admin/reports`: danh sách report, xem chi tiết, resolve/dismiss, gỡ cờ `flagged`
- Chống trùng: khi import mới, check similarity > 90% → gộp (giữ version cao) hoặc đánh dấu duplicate

### 7.2 Kiểm chứng Phase 4
- [ ] Câu `private/draft/flagged` không rò vào kho chung (test integration)
- [ ] Trùng bị gộp/đánh dấu đúng logic
---

## 8. PHASE 5 — ÔN PHẦN YẾU (Recommendations)

### 8.1 Data
- Aggregate `attempt` theo `student_id` + node_id → correct_rate per topic
- Tính độ khó thực tế (IRT 1PL hoặc đơn giả: `difficulty = 1 - correct_rate`)

### 8.2 Algorithm
- Xác định top-k weak topics (correct_rate < 0.5, min 10 attempts)
- Gợi ý blueprint tập trung vào weak topics + ít câu strong topics để duy trì

### 8.3 UI
- Trang `/recommendations` — danh sách chủ đề yếu, nút "Tạo đề ôn tập"
---

## 9. DEMO vs FULL (Theo ROADMAP.md)
| Hạng mục | Bản đầy đủ | Bản demo (gần 0 đồng) |
|-----------|---------------|------------------------|
| Lưu câu hỏi | JSON canonical datasets (`data/`, phẳng theo dataset) + API; SQLite cache/index tùy chọn (Postgres khi cần đa người dùng) | File JSON trong repo (`data/questions.json` legacy hiện tại, nạp thẳng vào trang); dữ liệu canonical mục tiêu là JSON datasets phẳng |
| Bộ sinh đề | Server | Chạy trên trình duyệt (JS), cùng giao diện ma trận đề |
| Tài khoản | Đăng nhập theo vai trò | Không có. Mã thiết bị ẩn danh trong localStorage |
| Lịch sử làm bài (attempt) | Bảng trên server | localStorage, giữ cùng hình dạng dữ liệu |
| Ảnh → chữ | Tính năng web | Script chạy trên máy bạn, đọc ảnh theo lô, ra JSON để duyệt rồi commit |
| Kho riêng/chung, hàng duyệt | Có | Bỏ. Chỉ giữ trường status trong schema |
| Host | Server + DB | Trang tĩnh miễn phí (GitHub Pages, Cloudflare Pages) |
**Quyết định:** Xây **bản demo trước** (Phases 0-2 chỉ dùng JSON + localStorage, không cần server), sau đó mới bổ sung backend cho bản đầy đủ.
---

## 10. THỨ TU ƯU TIÊN THỰC TẾ (Next Steps)
1. **Ngay bây giờ:** Yêu cầu 5–10 ảnh/PDF tài liệu thật để chạy **Phase S** (song song Phase 0)
2. **Tuần này:** Chuyển schema, dữ liệu và script sang mô hình mới (taxonomy adjacency list, nhóm câu hỏi độc lập, version câu hỏi, wrongoptions/correctAnswer/selection, snapshot đề sinh, tổ chức file `data/`)
3. **Sau khi có schema mới + data mẫu:** Xây **Frontend Demo** (Phase 2) đọc file dữ liệu mới, có đầy đủ luồng học sinh, bộ sinh đề client-side
4. **Khi spike OCR xong:** Xây **Import Pipeline** (Phase 3) offline → commit JSON
5. **Cuối cùng:** Backend API (Phase 1) + Public Bank (Phase 4) + Recommendations (Phase 5)
---

## 11. CẤU TRÚC THƯ MỤC DỰ KIẾN
```
├── backend/
│   ├── main.py                 # FastAPI app + routers
│   ├── database.py             # SQLAlchemy engine, session
│   ├── models.py               # ORM models
│   ├── schemas.py              # Pydantic request/response
│   ├── validators.py           # JSON Schema validator
│   ├── services/
│   │   ├── exam_service.py     # Logic sinh đề (core)
│   │   ├── question_service.py # CRUD question, taxonomy
│   │   ├── grading_service.py  # Chấm điểm MCQ/TF/Essay
│   │   ├── student_service.py  # Attempt, history, recommendations
│   │   └── notifier.py        # Webhook Discord/Telegram
├── frontend/
│   ├── index.html              # SPA shell
│   ├── style.css               # Global styles
│   ├── app.js                  # Router, state, API client
│   └── components/
│       ├── QuestionRenderer.js
│       ├── GradingEngine.js
│       ├── FeedbackPanel.js
│       ├── ReportModal.js
│       ├── Timer.js
│       └── BlueprintBuilder.js
├── data/  (mục tiêu: dataset-oriented JSON phẳng, xem data/README.md)
│   ├── manifest.json
│   ├── curricula.json
│   ├── taxonomy.json
│   ├── textbooks.json
│   ├── questions.json
│   └── question_groups.json
├── scripts/
│   ├── spike_ocr.py            # Phase S: Vision LLM batch
│   ├── migrate_questions.py    # Phase 0 (legacy)
│   └── validate.py             # Validate questions.json
├── schemas/
│   └── question.schema.json    # JSON Schema cho mô hình mới (bản kế hoạch)
└── tests/
    ├── test_exam_service.py
    ├── test_grading.py
    └── test_validators.py
```
---

## 12. CHECKLIST KHỞI ĐỘNG (Immediate Action Items)
- [ ] Thu thập 5–10 ảnh/PDF tài liệu thật (user cung cấp)
- [ ] Chuyển `schemas/question.schema.json` từ schema cũ sang mô hình mới (taxonomy adjacency list, nhóm câu hỏi độc lập, version, wrongoptions/correctAnswer/selection, snapshot đề sinh)
- [ ] Viết script validate mới cho schema/dữ liệu mới
- [ ] Viết `scripts/migrate_questions.py` chuyển dữ liệu cũ sang định dạng mới
- [ ] Chạy migrate, validate, commit các file mới trong `data/`
- [ ] Viết `scripts/build_demo.py` mới cho file demo theo định dạng mới
- [ ] Viết `scripts/spike_ocr.py` và chạy khi có mẫu tài liệu
---
*Lưu ý: các mục đánh dấu (legacy) chỉ áp dụng cho giai đoạn trước; mô hình mới là thiết kế chính thức. Các điểm chưa quyết định (vị trí validator mới, xử lý đáp án phụ thuộc vị trí cụ thể) được ghi chú và cần chốt.*
