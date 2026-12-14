# ROADMAP
| # | Phase | Nội dung | Xong khi (kiểm chứng) |
|---|-------|----------|------------------------|
| 0 | Hợp đồng dữ liệu (legacy) | **✅ HOÀN TẤT** JSON Schema v2 + validator; chuyển 30 câu (12 MCQ + 16 True/False + 2 Essay) sang schema cũ (rich content, typed answer_schema, taxonomy 4 cấp, correct_index) | 100% câu qua validator; không mất nội dung so với bản gốc; schema validate passed |
| 0.5 | Thiết kế mô hình dữ liệu mới | Thiết kế kiến trúc mới (xem [PROJECT.md](PROJECT.md)): Curriculum / Textbook / Taxonomy tách riêng; taxonomy adjacency list (`id`, `parent_id`, `name`, `level` tùy chọn); nhóm câu hỏi độc lập; version câu hỏi; wrongoptions/correctAnswer/selection cho MCQ; xử lý đáp án phụ thuộc vị trí; snapshot đề sinh; dataset-oriented JSON phẳng (`data/manifest.json`, `curricula.json`, `taxonomy.json`, `textbooks.json`, `questions.json`, `question_groups.json` — không tách theo môn/khối; JSON canonical, SQLite index dẫn xuất tùy chọn) | Thiết kế thống nhất trên PROJECT.md, ROADMAP.md, PLAN.md, data/README.md; JSON examples hợp lệ; không dùng `correct_index` làm định danh đáp án |
| S | Spike ảnh→chữ | Chạy 10–30 ảnh/PDF tài liệu thật qua vision LLM → JSON theo schema cũ | Có bảng độ chính xác theo trường (đề, lựa chọn, đáp án, công thức, bảng, hình) trên bộ mẫu gán nhãn tay |
| 1 | Backend + sinh đề | DB, import, API cây kiến thức (kèm số câu mỗi nút), API sinh đề theo ma trận, API báo lỗi; sinh đề chọn distractor theo `selection.wrong_count` và xáo trộn đáp án (đáp án đúng xác định sau shuffle, không dùng `correct_index`); mỗi đề sinh là snapshot | Test: đúng số câu theo loại/mức; cùng seed ra cùng đề; thiếu câu → báo thiếu; câu `flagged` không bao giờ lọt vào đề; snapshot không đổi khi ngân hàng câu hỏi thay đổi |
| 2 | Luồng học sinh (Demo) | **TIẼNG THEO** Chọn môn → chọn phần → đặt ma trận → làm bài → chấm → xem lại; nút Báo lỗi + "bỏ câu này khỏi điểm"; ghi attempt (localStorage) | Chấm khớp tay trên ~20 bài mẫu; báo lỗi → câu biến mất khỏi đề mới local; dev nhận webhook |
| 3 | Nhập tài liệu | Tải ảnh/PDF/docx → AI tách → màn hình xem lại cạnh ảnh gốc → lưu riêng tư | Độ chính xác đạt ngưỡng sau Spike; câu sai cấu trúc bị chặn trước khi lưu |
| 4 | Kho chung | Nút chia sẻ, kiểm tra tự động, chống trùng, quy tắc tin cậy, trang quản trị báo lỗi | Câu `private/draft/flagged` không rò vào kho chung; trùng bị gộp/đánh dấu |
| 5 | Ôn phần yếu | Gợi ý chủ đề yếu từ attempt; độ khó hiệu chỉnh từ tỉ lệ đúng | Sau |
---

## Data Pipeline (hiện tại = legacy; mục tiêu = mới)
Hiện tại (legacy): `scripts/migrate_questions.py` → `data/questions.json` (FULL: taxonomy, groups, questions, provenance, sources, schema cũ) và `scripts/build_demo.py` → `data/questions_demo.json` (MINIMAL: 30 questions cho frontend static); frontend tải `data/questions_demo.json`.
Mục tiêu (mới, xem [PROJECT.md](PROJECT.md) mục "Tổ chức file dữ liệu"): dataset-oriented JSON phẳng trong `data/` (một file mỗi logical dataset: `manifest.json` — metadata/version; `curricula.json`; `taxonomy.json` — mọi môn/khối; `textbooks.json`; `questions.json` — mọi môn/khối; `question_groups.json`; không tách theo môn/khối hay series). JSON datasets là canonical source of truth; SQLite là cache/index dẫn xuất tùy chọn, rebuild từ JSON khi stale. Các future datasets (`question_versions.json`, `exam_blueprints.json`, `generated_exams.json`, `attempts.json`, `reports.json`, `sources.json`) chỉ tạo khi tính năng tương ứng được triển khai. Dữ liệu legacy hiện có được giữ nguyên, không migrate trong đợt này.
- **Legacy pipeline**: Chạy `python scripts/build_demo.py` sau mỗi lần update `data/questions.json`.
- **Target tổ chức file**: xem [data/README.md](data/README.md).
- **CI/CD**: Thêm step build_demo trước khi deploy frontend (hiện tại); với target, thêm bước regenerate các file mới trước khi deploy.
---

## Demo vs Full (Cập nhật)
| Hạng mục | Bản đầy đủ | Bản demo (gần 0 đồng) | Trạng thái |
|----------|------------|------------------------|------------|
| Lưu câu hỏi | JSON canonical datasets + API (SQLite cache tùy chọn, Postgres khi cần đa người dùng) | **File JSON trong repo** (`questions_demo.json` — file dẫn xuất/demo phục vụ trang tĩnh; dữ liệu canonical vẫn là JSON datasets trong `data/`) | ✅ Ready |
| Bộ sinh đề | Server | **Chạy trên trình duyệt (JS)**, cùng giao diện ma trận đề | 🔄 Phase 2 |
| Tài khoản | Đăng nhập theo vai trò | Không có. Mã thiết bị ẩn danh trong localStorage | 🔄 Phase 2 |
| Lịch sử làm bài (attempt) | Bảng trên server | localStorage, giữ cùng hình dạng dữ liệu | 🔄 Phase 2 |
| Ảnh → chữ | Tính năng web | Script chạy trên máy bạn, đọc ảnh theo lô, ra JSON để duyệt rồi commit | ⏳ Phase S |
| Kho riêng/chung, hàng duyệt | Có | Bỏ. Chỉ giữ trường status trong schema | 🔄 Phase 2 |
| Báo lỗi | Ẩn toàn cục + báo dev | Ẩn ngay trên máy người báo, gửi báo cáo qua form/webhook | 🔄 Phase 2 |
| Host | Server + DB | **Trang tĩnh miễn phí** (GitHub Pages, Cloudflare Pages) | ✅ Ready |
---

## Next Actions (Priority)
1. **Cung cấp 5–10 ảnh/PDF tài liệu thật** → chạy Phase S (song song Phase 2)
2. **Phase 2 Frontend Demo**: Viết `frontend/app.js` mới đọc `questions_demo.json`, router SPA, components: SubjectSelector, TopicPicker, ExamBuilder, ExamPlayer, ResultsPage, ReportModal
3. **Phase 1 Backend**: Khi demo ổn và có dữ liệu OCR thực tế
