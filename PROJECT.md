# PROJECT — Test_gen:  Ngân hàng câu hỏi + sinh đề theo yêu cầu

## Tầm nhìn

Học sinh đưa tài liệu ôn (thường là tài liệu ôn giáo viên giao) lên web → hệ thống chuyển thành câu hỏi có cấu trúc →
học sinh chọn môn + các phần muốn ôn → web lọc ngân hàng và sinh đề theo yêu cầu.
Mục tiêu sâu hơn: một ngân hàng câu hỏi **đáng tin** và lớn dần, dù không có giáo viên duyệt.
có sữ dụng AI

## Người dùng & nguồn nội dung

- Giai đoạn đầu: học sinh tự thêm tài liệu ôn của mình (ảnh/PDF/docx) lên qua pipeline ảnh→chữ + AI chuẩn hóa format.
- Chất lượng được giữ bằng: kiểm tra tự động, học sinh tự xem lại trước khi lưu, và nút **Báo lỗi** khi làm bài.

## Quy tắc cốt lõi

- Câu hỏi mới mặc định riêng tư (chỉ người tải lên thấy). Chia sẻ lên kho chung là lựa chọn bật tay.
- Chỉ câu `approved` (qua kiểm tra tự động, không có báo lỗi đang mở) mới vào bộ sinh đề chung.
- Báo lỗi → câu chuyển `flagged` ngay, tạm ngừng dùng, dev được báo. Dễ phục hồi.
- Đáp án do AI gợi ý phải được đánh dấu (`answer_source = ai_suggested`) và hiển thị cho học sinh biết.(gợi ý đáp án không ưu tiên)
- AI thì dùng để tạo câu hỏi (thay tên sữa chút lời để đáp án khác học sử lời đáp án để làm các cấu khác sai) gắn flag ai_suggested cho câu đó
- Ghi mọi lượt làm bài (attempt) từ ngày đầu; độ khó thực tế tính từ dữ liệu này.
- Thu thập dữ liệu tối thiểu (biệt danh, không tên thật); người dùng sẽ có người dùng là trẻ vị thành niên.

## Kiến trúc (giả định, sửa được)

- FastAPI + Postgres (SQLite khi dev); frontend tĩnh hiện có được tái cấu trúc.
- Thông báo cho dev qua webhook (Discord/Telegram) + trang quản trị hàng báo lỗi.
- Ảnh→chữ: mô hình thị giác (vision LLM) trích xuất và chuẩn hóa JSON trong một bước; có giới hạn lượt/ngày/người dùng.
- Nội dung câu hỏi dùng **structured content blocks** (text, image, math, table) thay cho Markdown+KaTeX đơn thuần.

## Kiến trúc dữ liệu (đây là thiết kế chính thức)

Đây là tài liệu kiến trúc hiện hành. Các tài liệu phụ (ROADMAP.md, PLAN.md, STATE.md, data/README.md, schemas/question.schema.json) chỉ tham chiếu hoặc kế hoạch, không trùng lặp.

Kiến trúc được tổng hợp theo các phần sau: các khái niệm Curriculum / Textbook / Taxonomy, mô hình Taxonomy (adjacency list), nhóm câu hỏi độc lập, mô hình dữ liệu câu hỏi và version, thiết kế đáp án cho trắc nghiệm, xử lý đáp án phụ thuộc vị trí, version của câu hỏi, tổ chức file dữ liệu, snapshot đề sinh, và ranh giới các module.

### 1. Curriculum, Textbook và Taxonomy là ba khái niệm riêng

Không coi curriculum tương đương textbook, và không coi một cấu trúc `Unit → Chapter → Lesson` là danh sách phân cấp kiến thức phổ quát.

- **Curriculum**: đại diện một khung giáo dục/hệ thống giáo dục có identity và version riêng. Không phụ thuộc cấu trúc của một textbook cụ thể.
- **Textbook**: đại diện một series sách, môn, khối, nhà xuất bản và phiên bản. Có thể có chương, đơn vị, bài học và thứ tự riêng của riêng nó. Cấu trúc của textbook có thể thay đổi mà không phải rebuild lại toàn bộ taxonomy câu hỏi.
- **Taxonomy**: đại diện hệ thống phân loại kiến thức độc lập của nền tảng. Phân loại môn, khối, chủ đề, môn con và các nhóm kiến thức khác. Không phụ thuộc cấu trúc chương của textbook.

Mối quan hệ:

- Một bài học (lesson) của một textbook có thể map sang một hoặc nhiều node của taxonomy.
- Một câu hỏi chủ yếu tham chiếu node của taxonomy (không phải chương của textbook).
- Một câu hỏi có liên kết với một curriculum (curriculum của câu hỏi).

### 2. Taxonomy dùng adjacency list

Mỗi node có:

- `id`
- `parent_id` (`null` với node gốc)
- `name`
- `level` (hoặc metadata phân cấp tương đương; tùy chọn)

Ví dụ:

```json
[
  {
    "id": "history",
    "parent_id": null,
    "name": "Lịch sử"
  },
  {
    "id": "history_grade_11",
    "parent_id": "history",
    "name": "Lớp 11"
  },
  {
    "id": "history_vietnam",
    "parent_id": "history_grade_11",
    "name": "Lịch Sử Việt Nam"
  }
]
```

Quy ước định ID (toàn bộ tài liệu dùng một chuẩn duy nhất):

- ID là chuỗi ổn định, không đổi khi node bị đổi tên.
- `parent_id` phải trỏ tới một node tồn tại.
- Một node không được tham chiếu chính nó làm `parent_id`.
- Không được tạo vòng lặp trong quan hệ cha–con.
- Không được trùng ID.
- Độ sâu của taxonomy không cố định (có thể là 2 cấp, 4 cấp, hoặc nhiều cấp hơn); không yêu cầu một `level` cố định cho mọi node.

Các quy tắc bổ sung:

- `level` (nếu giữ) chỉ là metadata phân cấp, không phải ràng buộc cấu trúc bắt buộc.
- Không yêu cầu materialized `path` trừ khi có lý do kỹ thuật rõ ràng. Nếu giữ `path`, phải định nghĩa cách `path` được đồng bộ với `parent_id` (ví dụ: dựng lại khi cấu trúc thay đổi).

### 3. Nhóm câu hỏi là thực thể độc lập

Nhóm câu hỏi được lưu riêng khỏi từng câu hỏi. Nhóm đại diện ngữ cảnh/chung dùng chung bởi nhiều câu hỏi (ví dụ: đoạn văn đọc, nguồn lịch sử, bảng số liệu, biểu đồ, kịch bản chung, bộ hướng dẫn chung).

Ví dụ:

```json
{
  "id": "group_history_001",
  "type": "shared_stimulus",
  "title": "Nguồn lịch sử",
  "content": [
    {
      "type": "text",
      "text": "Nguồn material..."
    }
  ],
  "question_ids": [
    "question_001",
    "question_002"
  ]
}
```

Quy ước:

- Một câu có thể tham chiếu một nhóm qua `group_id`; câu không có nhóm thì `group_id` là `null`.
- Danh sách `question_ids` của nhóm là tùy chọn (có thể rỗng trong lúc nhóm chỉ chứa nội dung dùng chung).
- Người tạo câu mới có thể thêm câu vào nhóm hiện có mà không cần sửa lại định nghĩa nhóm.
- Nếu trong tương lai hỗ trợ nhiều nhóm cho một câu, sẽ cần mô hình nhiều-to-nhiều; hiện tại thiết kế chỉ mở rộng, chưa cố định phạm vi.

### 4. Mô hình dữ liệu câu hỏi

Một câu hỏi cần đủ: nội dung câu hỏi, phân loại theo taxonomy, liên kết curriculum, loại câu hỏi, độ khó và cấp độ nhận thức, nhóm câu hỏi (tùy chọn), chọn lọc distractor, đáp án đúng, giải thích, nguồn gốc, trạng thái, và version.

Trường của câu hỏi (identity) tham chiếu version hiện tại; nội dung và đáp án được lưu trong version record (xem phần 7).

Các kiểu block nội dung (content blocks) — định nghĩa bằng `type`:

- `text`: `{ "type": "text", "text": "..." }`
- `image`: `{ "type": "image", "asset_id": "asset_001" }`
- `math`: `{ "type": "math", "latex": "x^2 + 2x + 1" }`
- `table`: `{ "type": "table", "data": { ... } }`

Xử lý block không hợp lệ:

- Một block phải khớp đúng một kiểu đã định nghĩa; block thiếu trường bắt buộc hoặc có `type` không thuộc danh sách → câu bị invalid và không được đưa vào kho/giai đoạn sinh đề.
- Không suy diễn kiểu cho block không có `type`.

### 5. Trắc nghiệm: pool distractor

Định hình (dùng cho câu `single_choice`):

```json
{
  "id": "question_001",
  "question_type": "single_choice",

  "question": "Đâu không phải một loại tổ chức độc quyền?",

  "wrongoptions": [
    "Phương án sai A",
    "Phương án sai B",
    "Phương án sai C",
    "Phương án sai D",
    "Phương án sai E",
    "Phương án sai F"
  ],

  "correctAnswer": "Phương án đúng",

  "selection": {
    "wrong_count": 3
  }
}
```

Hành vi:

1. Chọn ngẫu nhiên `wrong_count` distractor từ `wrongoptions`.
2. Kết hợp chúng với đáp án đúng (`correctAnswer`).
3. Xáo trộn (shuffle) các đáp án hiển thị.
4. Xác định chỉ số đáp án đúng sau khi xáo trộn.
5. Trả về các đáp án hiển thị và ánh xạ đáp án đúng cho lớp sinh đề.

Ví dụ: nếu câu có 6 distractor và `wrong_count = 3`, mỗi phiên sinh đề có đúng 4 đáp án: 1 đáp án đúng và 3 distractor được chọn ngẫu nhiên.

Yêu cầu randomization:

- Randomization diễn ra trong code ứng dụng, không phải lưu thứ tự tĩnh của đáp án.
- Không được giả định đáp án đúng luôn ở vị trí A, B, C hoặc D.
- Không được dùng `correct_index` cố định như nguồn sự thật của đáp án đúng.
- Dùng ID (hoặc tương đương) ổn định cho các option nội bộ, kể cả khi giao diện nhập liệu ban đầu chỉ nhận chuỗi đơn.
- Chỉ sau khi xáo trộn mới xác định chỉ số đáp án đúng hiển thị.
- Lưu thứ tự đáp án cuối cùng trong snapshot đề sinh.
- Có khả năng tái tạo đề sinh (dùng cùng seed).
- Không so sánh chuỗi đáp án để nhận biết đáp án đúng; hai đáp án có thể có text giống nhau.

### 6. Các đáp án phụ thuộc vào vị trí

Một số câu hỏi có đáp án nói về các đáp án khác theo vị trí, ví dụ:

- "Cả A và B đều đúng."
- "Cả A và C đều sai."
- "Các đáp án trên đều đúng."

Xao trộn các đáp án theo nguyên tắc ngẫu nhiên có thể thay đổi ý nghĩa.

Thiết kế ưu tiên:

- Trình bày tham chiếu tới các option bằng ID ổn định, không phải chỉ số hiển thị.
- Chuyển ID → nhãn hiển thị (A, B, C, D) sau khi thứ tự đáp án cuối cùng đã được xác định.
- Validate: các ID tham chiếu phải tồn tại và phải nằm trong nhóm option của câu (sau khi chọn distractor).
- Không cho random chọn distractor làm mất đáp án bị tham chiếu.
- Với câu logic phụ thuộc toàn bộ tập đáp án, cần một chiến lược chọn:
  - định nghĩa rõ các tập đáp án tương thích; hoặc
  - tắt chọn distractor ngẫu nhiên cho câu đó và dùng một tập đáp án đã định nghĩa.
- Không cố tự giải quyết mọi phụ thuộc ngôn ngữ tự nhiên.

### 7. Version của câu hỏi

Version là bản ghi bất biến (immutable) sau khi đã được duyệt hoặc dùng trong đề sinh.

- Một câu hỏi có identity (`id`) ổn định; các version liên kết qua `question_id`.
- Một edit mới tạo version mới (version tăng dần) thay vì sửa đổi version hiện tại một cách mập mờ.
- Trạng thái của version: `draft` → `approved` (hoặc giữ `flagged`/`retired`).
- Bộ sinh đề chỉ dùng version `approved`.
- Đề sinh đã tạo giữ nguyên nội dung câu hỏi của version được dùng lúc sinh (xem phần 9).
- Đáp án và giải thích cũng nằm trong version record; không trùng lặp dữ liệu câu hỏi giữa identity record và version records.

Ví dụ version record:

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

### 8. Tổ chức file dữ liệu

**Dataset-oriented:** dữ liệu được tổ chức thành các dataset JSON phẳng trong thư mục `data/` — mỗi file là một logical dataset; nhiều môn và nhiều khối nằm chung trong một file khi chúng chia sẻ schema và trách nhiệm. Không tạo thư mục/file riêng cho từng môn, từng khối, từng series hay từng bản ghi. Các bản ghi nối với nhau bằng ID ổn định và tham chiếu nhất quán giữa các dataset.

Cấu trúc ban đầu:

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
| manifest.json | metadata dataset: schema version, dataset version, thông tin đồng bộ |
| curricula.json | nhiều curriculum |
| taxonomy.json | node của taxonomy trên mọi môn/khối được hỗ trợ |
| textbooks.json | series sách, phiên bản và cấu trúc theo textbook (chương/đơn vị/bài) |
| questions.json | câu hỏi trên mọi môn/khối được hỗ trợ |
| question_groups.json | stimulus/chung dùng chung, nhóm câu hỏi |

Phạm vi:

- **Canonical datasets (ban đầu)**: `manifest.json`, `curricula.json`, `taxonomy.json`, `textbooks.json`, `questions.json`, `question_groups.json`.
- **Future datasets**: `question_versions.json`, `exam_blueprints.json`, `generated_exams.json`, `attempts.json`, `reports.json`, `sources.json` — chỉ tạo khi tính năng tương ứng được triển khai.
- **Derived indexes/caches**: SQLite là bản sao index dẫn xuất tùy chọn; có thể xóa và rebuild từ canonical datasets.
- **Export/backup**: các file xuất/sao lưu dẫn xuất (ví dụ `questions_demo.json` hiện tại) — không phải canonical source of truth.

Không tạo file rỗng chỉ để khớp cây.

**Quan hệ JSON và SQLite.** JSON datasets là canonical source of truth của kiến trúc ban đầu. SQLite là bản sao index cục bộ tùy chọn, có thể rebuild từ các JSON canonical datasets:

- Không để SQLite âm thầm trở thành source of truth độc lập.
- Định nghĩa metadata version của dataset và schema (trong `manifest.json`).
- Phát hiện bản sao SQLite bị stale sau khi JSON thay đổi (so khớp version); cung cấp chiến lược rebuild/đồng bộ rõ ràng (ví dụ rebuild khi version lệch).
- Tránh sửa JSON và SQLite độc lập mà không có cơ chế nhất quán đã định nghĩa.
- Mô hình dữ liệu độc lập với implementation lưu trữ, để SQLite có thể trở thành persistence layer chính ở phase sau nếu cần (PostgreSQL cũng có thể thay thế khi cần đa người dùng/transactions).

**Tăng trưởng và partitioning.** Bắt đầu với một file cho mỗi logical dataset; không partition sớm theo môn hay khối. Nếu một dataset trở nên quá lớn, hoặc cần update/access control/distribution độc lập, có thể partition trong tương lai đồng thời giữ nguyên ID ổn định và tham chiếu giữa các dataset.

**Ghi chú legacy.** Dữ liệu hiện có (`data/questions.json`, `data/questions_demo.json`) được giữ nguyên, không migrate trong quyết định này; layout trên là tổ chức canonical cần hướng tới. Việc chuyển legacy records sang dataset layout là task riêng.

### 9. Snapshot đề sinh

Một đề sinh phải giữ nguyên trạng thái dùng lúc sinh.

Snapshot cần chứa, khi có:

- ID câu hỏi và ID version của câu hỏi.
- Nội dung câu hỏi tại thời điểm sinh.
- Distractor đã chọn.
- Thứ tự đáp án cuối cùng (với trắc nghiệm).
- Ánh xạ đáp án đúng sau xáo trộn.
- Thứ tự câu hỏi trong đề.
- Điểm của từng câu.
- Cấu trúc nhóm/stimulus.
- Cấu hình đề.
- Seed hoặc metadata tái tạo tương đương.
- Thời điểm sinh.

Chỉnh sửa ngân hàng câu hỏi không được thay đổi đề sinh đã tạo. Điều này cần thiết cho attempt lịch sử, chấm điểm và review.

### 10. Module

Các module được giữ độc lập:

- **Knowledge System**: quản lý Curriculum, Textbook, Taxonomy, phân loại kiến thức.
- **Question Bank**: quản lý câu hỏi, nhóm câu hỏi, version câu hỏi, nguồn, review và validation.
- **Exam Generator**: quản lý blueprint đề, chọn câu, chọn distractor, xáo trộn đáp án, thứ tự câu hỏi, snapshot đề sinh.
- **Assessment System**: quản lý attempt của học sinh, đáp án đã nộp, chấm điểm, báo cáo, analytics học tập.

Nguyên tắc: không gắn chặt việc viết câu hỏi với sinh đề. Exam Generator chỉ tiêu thụ dữ liệu câu hỏi đã duyệt từ Question Bank, thay vì sở hữu/sửa nội dung câu hỏi.

## Mô hình dữ liệu (tóm tắt các thực thể)

- `curriculum`: id, name, mô tả, version.
- `textbook`: id, title, subject, grade, publisher, edition/version, liên kết curriculum (tùy chọn).
- `textbook_unit`: id, textbook_id, name, thứ tự (cấu trúc theo textbook).
- `taxonomy_node`: id, parent_id, name, level (tùy chọn).
- `question_group`: id, type, title, content (blocks), question_ids.
- `question`: id, group_id (nullable), node_id (tham chiếu taxonomy), curriculum, cognitive_level, question_type, difficulty, content (blocks), options/answer theo loại, explanation, source_id, status, version (tham chiếu version hiện tại).
- `question_version`: question_id, version, status, content, answer, created_at.
- `source`, `provenance`, `report`, `attempt`, `generated_exam`, `exam_blueprint`.

## Đánh giá đáp án và dữ liệu (giữ nguyên ý nghĩa cũ)

- Đúng/sai: câu hỏi dạng câu hay sai nhiều → đánh giá theo đáp án đã chọn; điểm theo số ý đúng (1=0,1; 2=0,25; 3=0,5; 4=1,0 — cấu hình được, cần đối chiếu đề chính thức).
- Đúng/sai': có thể ở dạng riêng lẻ bất chợt (như bản web ban đầu); (có thể thêm một mode cho câu hỗn hợp).
- Trả lời ngắn: danh sách đáp án chấp nhận (chuẩn hóa dấu phẩy/chấm, sai số).
- Lý do báo lỗi: sai đề / sai đáp án / lỗi chữ do OCR / thiếu hình-bảng / trùng / không phù hợp / else (kèm cmt). Không nhận báo cáo rỗng.

## Nguy cơ

- OCR tiếng Việt từ ảnh chụp điện thoại (dấu, công thức, bảng) — phải thử trên tài liệu thật trước khi xây UI.
- Bản quyền tài liệu giáo viên/trường: giữ riêng tư mặc định, có ghi chú nguồn và cơ chế gỡ.
- Đáp án AI sai: luôn đánh dấu nguồn đáp án; câu thiếu đáp án gốc không vào kho chung nếu chưa có xác nhận.
