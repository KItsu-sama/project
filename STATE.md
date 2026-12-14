# STATE
**Hiện tại:** Phase 0 (legacy) **✅ HOÀN TẤT** — Đã có schema v2 cũ, validator, 30 câu hỏi migrated, demo pipeline. Thiết kế kiến trúc mới đã thống nhất trong [PROJECT.md](PROJECT.md) (đây là thiết kế chính thức); việc chuyển dữ liệu hiện có sang mô hình mới chưa xong.
**Đã chốt:**
- Kiến trúc dữ liệu mới đã thống nhất trong PROJECT.md: Curriculum / Textbook / Taxonomy là ba khái niệm riêng; taxonomy dùng adjacency list (`id`, `parent_id`, `name`, `level` tùy chọn); nhóm câu hỏi là thực thể độc lập (`question_groups.json` — future dataset); version của câu hỏi (`question_versions.json` — future dataset); mô hình wrongoptions/correctAnswer/selection cho MCQ; xử lý đáp án phụ thuộc vị trí; snapshot đề sinh; tổ chức dataset-oriented JSON phẳng trong `data/` (`manifest.json`, `curricula.json`, `taxonomy.json`, `textbooks.json`, `questions.json`, `question_groups.json` — một file mỗi logical dataset, không tách theo môn/khối/series; JSON là canonical source of truth, SQLite tùy chọn làm cache/index dẫn xuất rebuild từ JSON; future datasets `exam_blueprints.json`, `generated_exams.json`, `attempts.json`, `reports.json`, `sources.json` chỉ tạo khi tính năng được triển khai).
- Data model v2 cũ (rich content, typed answer_schema, taxonomy 4 cấp, correct_index) — **legacy**, chỉ còn trong schema cũ và dữ liệu hiện tại.
- 30 câu từ đề Sử 11 mã 104: 12 single_choice + 16 true_false (4 groups) + 2 essay (theo bản cũ).
- Canonical source (mục tiêu mới): JSON datasets trong `data/` (phẳng, theo dataset). Legacy hiện tại: `data/questions.json` (full) → auto-generate `data/questions_demo.json` (frontend, file dẫn xuất/demo); dữ liệu hiện có được giữ nguyên, chưa migrate.
- Schema validation (legacy, schema cũ): 100% passed.
**Đang chờ từ bạn:** 5–10 ảnh/PDF tài liệu thật (nhiều môn, cả ảnh chụp điện thoại, có bảng/công thức) để chạy **Phase S (Spike OCR)**.
**Bước tiếp:** **Phase 2 Frontend Demo** — Viết `frontend/app.js` mới đọc `questions_demo.json`, SPA router, components cho luồng học sinh hoàn chỉnh (chọn môn/phần → đặt ma trận → làm bài → chấm → báo lỗi → xem lại). Deploy static GitHub Pages.
**Chặn:** Chưa có mẫu tài liệu thật cho Spike; chưa chọn kênh webhook dev (Discord/Telegram).
**Hiện trạng mã:**
- `schemas/question.schema.json` — Schema v2 cũ (bản kế hoạch cho mô hình mới; chưa chuyển sang mô hình mới).
- `scripts/migrate_questions.py` — Migrate từ script.js → `data/questions.json` (legacy).
- `scripts/build_demo.py` — Generate demo từ full (legacy).
- `data/questions.json` — Full bank (legacy, định dạng cũ).
- `data/questions_demo.json` — Demo bank (legacy, định dạng cũ).
- `data/README.md` — Hướng dẫn pipeline (đã cập nhật cho mô hình mới).
- `backend/` — Rỗng (chờ Phase 1).
- `frontend/` — Cũ (hardcoded trong script.js, sẽ viết lại Phase 2).
**Chưa làm (đối với chuyển sang mô hình mới):** chuyển schema, dữ liệu và script sang định dạng mới (taxonomy adjacency list, nhóm câu hỏi độc lập, version câu hỏi, wrongoptions/correctAnswer/selection, snapshot đề sinh, dataset-oriented JSON phẳng trong `data/` với `manifest.json` quản lý version; SQLite cache/index tùy chọn rebuild từ canonical JSON). Lưu ý: quyết định tổ chức dữ liệu theo dataset không bao gồm migrate legacy question records trong đợt này — dữ liệu hiện có được giữ nguyên (`data/questions.json`, `data/questions_demo.json`); migration là task riêng. Đây là điểm cần làm trước Phase 1/2 khi dùng dữ liệu mới.
