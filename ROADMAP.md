# ROADMAP

| # | Phase | Nội dung | Xong khi (kiểm chứng) |
|---|-------|----------|------------------------|
| 0 | Hợp đồng dữ liệu | JSON Schema + validator; chuyển 18 câu của đề Sử 11/mã 104 sang schema mới (tách câu mẹ/ý con; tự luận thành loại riêng) | 100% câu qua validator; không mất nội dung so với bản gốc |
| S | Spike ảnh→chữ (bỏ đi sau) | Chạy 10–30 ảnh/PDF tài liệu thật qua vision LLM → JSON theo schema | Có bảng độ chính xác theo trường (đề, lựa chọn, đáp án, công thức) trên bộ mẫu gán nhãn tay |
| 1 | Backend + sinh đề | DB, import, API cây kiến thức (kèm số câu mỗi nút), API sinh đề theo ma trận, API báo lỗi | Test: đúng số câu theo loại/mức; cùng seed ra cùng đề; thiếu câu → báo thiếu; câu `flagged` không bao giờ lọt vào đề |
| 2 | Luồng học sinh | Chọn môn → chọn phần → đặt ma trận → làm bài → chấm → xem lại; nút Báo lỗi + "bỏ câu này khỏi điểm"; ghi attempt | Chấm khớp tay trên ~20 bài mẫu; báo lỗi → câu biến mất khỏi đề mới và dev nhận thông báo |
| 3 | Nhập tài liệu | Tải ảnh/PDF/docx → AI tách → màn hình xem lại cạnh ảnh gốc → lưu riêng tư | Độ chính xác đạt ngưỡng đặt sau Spike; câu sai cấu trúc bị chặn trước khi lưu |
| 4 | Kho chung | Nút chia sẻ, kiểm tra tự động, chống trùng, quy tắc tin cậy, trang quản trị báo lỗi | Câu `private/draft/flagged` không rò vào kho chung; trùng bị gộp/đánh dấu |
| 5 | Ôn phần yếu | Gợi ý chủ đề yếu từ attempt; độ khó hiệu chỉnh từ tỉ lệ đúng | Sau |




Hạng mục    | Bản đầy đủ| Bản demo (gần 0 đồng)| Lý do
Lưu câu hỏi | Postgres + API| File JSON trong repo, nạp thẳng vào trang| Không cần DB hay server.
Bộ sinh đề  | Server| Chạy trên trình duyệt (JS), cùng giao diện ma trận đề| Đây là phần khó và đáng khoe nhất của demo, nên giữ.
Tài khoản   | Đăng nhập theo vai trò| Không có. Mã thiết bị ẩn danh trong localStorage| Giảm dữ liệu cá nhân của học sinh, vì người dùng có thể là trẻ vị thành niên.
Lịch sử làm bài (attempt)| Bảng trên server| localStorage, giữ cùng hình dạng dữ liệu| Để sau này chuyển lên server không phải đổi cấu trúc.
Ảnh → chữ| Tính năng web, ai cũng tải lên được| Script chạy trên máy bạn, đọc ảnh theo lô, ra JSON để bạn duyệt rồi commit| Mỗi ảnh tốn một lượt gọi mô hình thị giác; mở cho người lạ thì chi phí không có trần. Chạy offline là khoản nhỏ, kiểm soát được, và cũng chính là spike (phase S).
Kho riêng/chung, hàng duyệt| Có| Bỏ. Chỉ giữ trường status trong schema| Demo cần kho khoảng 100–200 câu, 2–3 môn, gán nhãn đúng; không cần tính năng chia sẻ.
Báo lỗi| Ẩn toàn cục + báo dev| Ẩn ngay trên máy người báo, gửi báo cáo cho bạn qua form hoặc webhook| Muốn ẩn cho mọi người thì sửa JSON rồi deploy lại, hoặc dùng Cloudflare Worker + KV (xem sheet Lưu ý).
Host| Server + DB| Trang tĩnh miễn phí (GitHub Pages, Cloudflare Pages hoặc HF static Space)| Không cần server.