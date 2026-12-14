# Data Directory — Test Gen Question Bank
Kiến trúc dữ liệu hiện hành: dữ liệu được tổ chức thành các **dataset JSON phẳng** trong `data/` — mỗi file là một logical dataset (nhiều môn/khối cùng nằm trong một file khi chia sẻ schema và trách nhiệm); không tách thư mục/file theo từng môn, từng khối, từng series hay từng bản ghi. Các bản ghi nối nhau bằng ID ổn định và tham chiếu nhất quán. **JSON datasets là canonical source of truth**; SQLite chỉ là bản sao index dẫn xuất tùy chọn, có thể rebuild từ JSON (chi tiết mục "Quan hệ JSON và SQLite" bên dưới). PostgreSQL vẫn có thể thay thế khi cần concurrency/transaction/đa người dùng. Chi tiết: [PROJECT.md](../PROJECT.md) mục "Tổ chức file dữ liệu".

## Cấu trúc ban đầu
```text
data/
├── manifest.json
├── curricula.json
├── taxonomy.json
├── textbooks.json
├── questions.json
└── question_groups.json
```
Phân công:
| File | Trách nhiệm |
|---|---|
| manifest.json | metadata dataset, schema version, dataset version, thông tin đồng bộ |
| curricula.json | nhiều curriculum |
| taxonomy.json | node của taxonomy (adjacency list) trên mọi môn/khối được hỗ trợ |
| textbooks.json | series sách, phiên bản và cấu trúc theo textbook (chương/đơn vị/bài) |
| questions.json | câu hỏi trên mọi môn/khối được hỗ trợ |
| question_groups.json | stimulus/chung dùng chung, nhóm câu hỏi (thực thể độc lập) |
Phạm vi:
- **Canonical datasets (ban đầu)**: `manifest.json`, `curricula.json`, `taxonomy.json`, `textbooks.json`, `questions.json`, `question_groups.json`.
- **Future datasets**: `question_versions.json`, `exam_blueprints.json`, `generated_exams.json`, `attempts.json`, `reports.json`, `sources.json` — chỉ tạo khi tính năng tương ứng được triển khai.
- **Derived indexes/caches**: SQLite là bản sao index dẫn xuất tùy chọn; có thể xóa và rebuild từ canonical datasets.
- **Export/backup**: các file xuất/sao lưu dẫn xuất (ví dụ `questions_demo.json` hiện tại) — không phải canonical source of truth.
Không tạo file rỗng chỉ để khớp cây.

## Quan hệ JSON và SQLite
- JSON datasets là **canonical source of truth**; SQLite là bản sao index cục bộ tùy chọn, có thể rebuild từ JSON canonical khi bị stale.
- Không để SQLite âm thầm trở thành source of truth độc lập; tránh sửa JSON và SQLite độc lập mà không có cơ chế nhất quán.
- Cần metadata version của dataset và schema (`manifest.json`); phát hiện stale SQLite sau khi JSON thay đổi (so khớp version); có chiến lược rebuild/đồng bộ rõ ràng.
- Mô hình dữ liệu độc lập với implementation lưu trữ, để SQLite có thể trở thành persistence layer chính ở phase sau nếu cần.

## Tăng trưởng và partitioning
- Bắt đầu với một file cho mỗi logical dataset; không partition sớm theo môn hay khối.
- Nếu dataset quá lớn hoặc cần update/access control/distribution độc lập, có thể partition trong tương lai đồng thời giữ nguyên ID ổn định và tham chiếu.

## Trạng thái hiện tại (legacy)
Hiện tại `data/questions.json` và `data/questions_demo.json` vẫn theo định dạng cũ: một file duy nhất chứa các array `taxonomy`, `question_groups`, `questions`, `provenance`, `sources`, `reports`, `attempts`, `generated_exams`, kèm các khái niệm `level`/`path` và `correct_index` trên đáp án. Dữ liệu hiện có được giữ nguyên trong đợt này (không migrate legacy records); dataset layout ở trên là tổ chức canonical cần hướng tới, và việc chuyển legacy records là task riêng. Việc chuyển sang mô hình mới (taxonomy adjacency list, nhóm câu hỏi độc lập, version của câu hỏi, wrongoptions/correctAnswer/selection, snapshot đề sinh) chưa xong; scripts hiện tại (`scripts/migrate_questions.py`, `scripts/build_demo.py`) vẫn sinh file cũ.

## Pipeline hiện có (legacy)
```
source data (script.js, images, PDFs)
         │
         ▼
scripts/migrate_questions.py  ──►  data/questions.json  (FULL, validate schema)
         │
         ▼
scripts/build_demo.py         ──►  data/questions_demo.json  (SINGLE FILE: taxonomy + groups + questions)
         │
         ▼
frontend/app.js loads questions_demo.json via fetch() — ONE REQUEST
```
- **Single source of truth (legacy)**: `data/questions.json` (validate against `schemas/question.schema.json`).
- **Demo auto-generated (legacy)**: Chạy `python scripts/build_demo.py` sau mỗi lần update `questions.json`.
- **Schema**: `schemas/question.schema.json` (hiện là bản kế hoạch cho mô hình mới).

## Việc thêm câu hỏi (cập nhật theo mô hình mới)
1. Thêm bản ghi vào file tương ứng (taxonomy node, curriculum, textbook, nguồn, nhóm câu hỏi, version mới).
2. Chạy pipeline migrate/build demo (khi script được cập nhật cho định dạng mới).
3. Xác minh dữ liệu validate theo schema mới.

## Schema validation
Schema (`schemas/question.schema.json`) định nghĩa các entity type; validate từng item của mỗi dataset với definition tương ứng (ví dụ item của `data/taxonomy.json` với `taxonomy_node`). Legacy command dưới đây chỉ áp dụng cho file full cũ:

Validate full bank (legacy):
```bash
python -c "
import json, jsonschema
schema = json.load(open('schemas/question.schema.json'))
data = json.load(open('data/questions.json'))
jsonschema.validate(data, schema)
print('OK')
"
```
