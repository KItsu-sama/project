# PROJECT — Ôn: ngân hàng câu hỏi + sinh đề theo yêu cầu

NOTE : tui tính đặt là Test_gen ông thấy dc ko 

## Tầm nhìn
Học sinh đưa tài liệu ôn (thường là tài liệu ôn giáo viên giao) lên web → hệ thống chuyển thành câu hỏi có cấu trúc →
học sinh chọn môn + các phần muốn ôn → web lọc ngân hàng và sinh đề theo yêu cầu.
Mục tiêu sâu hơn: một ngân hàng câu hỏi **đáng tin** và lớn dần, dù không có giáo viên duyệt.

## Người dùng & nguồn nội dung 
- Giai đoạn đầu: học sinh tự thêm tài liệu ôn của mình (ảnh/PDF/docx) qua pipeline ảnh→chữ + AI chuẩn hóa format.
- Chất lượng được giữ bằng: kiểm tra tự động, học sinh tự xem lại trước khi lưu, và nút **Báo lỗi** khi làm bài.

## Quy tắc cốt lõi

NOTE : quyền riêng từ thì : (chứ thống nhất)
- Câu hỏi mới mặc định riêng tư (chỉ người tải lên thấy). Chia sẻ lên kho chung là lựa chọn bật tay. (nếu mình làm kiểu có trả phí vì sẽ cần hệt tống toạ tài khoản và tốn nhiều bộ nhớ hơn)
- Cho vô chúng hết vì là free nên mọi người cũng phải hợp tác chút

2. Chỉ câu `approved` (qua kiểm tra tự động, không có báo lỗi đang mở) mới vào bộ sinh đề chung.
3. Báo lỗi → câu chuyển `flagged` ngay, tạm ngừng dùng, dev được báo. Dễ phục hồi.
4. Đáp án do AI gợi ý phải được đánh dấu (`answer_source = ai_suggested`) và hiển thị cho học sinh biết.
5. AI chỉ được xếp câu vào nút **có sẵn** trong cây kiến thức; không tự tạo nút mới.
6. Ghi mọi lượt làm bài (attempt) từ ngày đầu; độ khó thực tế tính từ dữ liệu này.
7. Thu thập dữ liệu tối thiểu (biệt danh, không tên thật); người dùng sẽ có người dùng là trẻ vị thành niên.

## Mô hình dữ liệu
```
taxonomy_node : id, parent_id, level(subject|grade|topic|subtopic), name, path                ()
question_group: id, stem (dữ kiện chung), media                                               (nhóm câu hỏi)
question      : id, group_id, node_id (lá), curriculum, cognitive_level, question_type        (câu hỏi)
                (mcq|true_false|short_answer), difficulty, content (Markdown+KaTeX),          
                options, correct_answers, explanation, answer_source, version
provenance    : question_id, source_id, status (draft|private|approved|flagged|retired),      (trạng thái)
                contributor_id, created_at, reviewed_at
source        : id, name, kind, exam_code, year, license/ghi chú, original_file_ref           (nguồn)
report        : id, question_id, reporter_id, reason, note, created_at, status, resolved_by   (Báo lỗi)
attempt       : id, student_id, question_id, answer, is_correct, time_ms, exam_id, excluded   (số lần thử - đánh giá câu dạng câu hay sai nhiều -> đánh giá Ai )
generated_exam: id, blueprint, seed, question_ids
```
- Đúng/sai: câu hỏi dạo/mở đầu/nội dung chính + 4 ý a–d; điểm theo số ý đúng (1=0,1; 2=0,25; 3=0,5; 4=1,0 — cấu hình được, cần đối chiếu đề chính thức). (dúng như để thật)
- Đúng/sai': có thể ồ dạng riêng lẻ bất chợt (như bản web ban đẩu) (có thể thêm một mode cho câu hổn hợp)
- Trả lời ngắn: `correct_answers` là danh sách chấp nhận (chuẩn hóa dấu phẩy/chấm, sai số). (tối đa 4 kí tự)
- Lý do báo lỗi: sai đề / sai đáp án / lỗi chữ do OCR / thiếu hình-bảng / trùng / không phù hợp / else (kèm theo cmt) không nhận báo cáo rỗng

## Kiến trúc (giả định, sửa được)
FastAPI + Postgres (SQLite khi dev); Markdown + KaTeX; frontend tĩnh hiện có được tái cấu trúc.
Thông báo cho dev qua webhook (Discord/Telegram) + trang quản trị hàng báo lỗi.
Ảnh→chữ: mô hình thị giác (vision LLM) trích xuất và chuẩn hóa JSON trong một bước; có giới hạn lượt/ngày/người dùng.

## Rủi ro
- OCR tiếng Việt từ ảnh chụp điện thoại (dấu, công thức, bảng) — phải thử trên tài liệu thật trước khi xây UI.
- Bản quyền tài liệu giáo viên/trường: giữ riêng tư mặc định, có ghi chú nguồn và cơ chế gỡ.
- Báo lỗi bị lạm dụng: giới hạn tần suất, gỡ cờ dễ dàng, dev là người giải quyết tranh chấp.
- Đáp án AI sai: luôn đánh dấu nguồn đáp án; câu thiếu đáp án gốc không vào kho chung nếu chưa có xác nhận.
