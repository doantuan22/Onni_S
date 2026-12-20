# Brief chung (tạm thời, xóa trước khi merge vào main)

Site tĩnh tiếng Việt "Onni_S" (hỗ trợ đồ án, viết/chỉnh tiểu luận, làm web/phần mềm, thiết kế giao diện). index.html, css/style.css, js/main.js vừa được thiết kế lại: hệ khối phẳng (.ledger, .rlist, .split-sec, .pillars, .scope-pair/.scope-do/.scope-dont, .callout, .steps, .band, data-tone="do-an|tieu-luan|lap-trinh|giao-dien", nút .btn/.pri/.ghost). Chủ site đánh giá bản cũ "kiểu AI": box na ná, cấu trúc bất ổn, câu chữ chung chung. Đưa trang của bạn lên CÙNG tiêu chuẩn với index.html: đọc index.html, css/style.css, js/main.js trước; dựng lại cấu trúc, chọn đúng kiểu khối cho từng loại nội dung (không biến mọi thứ thành thẻ viền giống nhau), viết lại toàn bộ câu chữ.

## Ràng buộc
- KHÔNG sửa css/style.css, js/main.js (người khác sở hữu). Thiếu class: dùng khối gần nhất và nêu đề xuất trong báo cáo. Không <style> nội tuyến, không inline style màu.
- Header và footer sao chép Y HỆT từ index.html (trong dich-vu/ thêm tiền tố ../ cho href/src; aria-current đúng trang; đồng bộ link CSS/JS/favicon/font/theme init).
- Không còn link index.html#uoc-tinh (mục đã bỏ; dùng dich-vu.html#bang-gia). Không dùng ?dv=... (lien-he không đọc tham số).
- SEO: title/description riêng, ngắn; canonical; og; JSON-LD cập nhật khớp nội dung mới, FAQ JSON-LD khớp FAQ hiển thị; một H1, heading không nhảy cấp; alt; aria-hidden cho SVG trang trí.
- Giữ hook JS: #hdr #mb #nav #tg #totop #subnav, data-copy, data-n, details/summary FAQ, .dd>a, các id section #ho-tro-do-an #tieu-luan-bao-cao #web-phan-mem-tool #thiet-ke-giao-dien #bang-gia #faq.

## Giọng văn
Xưng "Onni_S", gọi "bạn". Mở bằng việc nhận làm và đầu vào cần gửi. Một câu một ý, động từ trực tiếp. Loại trừ đặt cạnh phần nhận. Cấm sáo rỗng: "toàn diện", "chuyên nghiệp hàng đầu", "tối ưu trải nghiệm", "giải pháp", "đỉnh cao", "tuyệt đối", "chuẩn kỹ thuật" mơ hồ, "nắm trọn". Không lặp ý trong mục. Nút nói đúng hành động kế tiếp. Giải thích thuật ngữ một lần. Đủ dấu; "tool" viết "công cụ".

## Sự thật duy nhất (không bịa, không đổi)
- Đồ án: 150.000–300.000đ; 2–5 ngày tùy khối lượng cần sửa; cần có khung hoặc mã sẵn; sửa lỗi, tối ưu backend/frontend web hoặc phần mềm, hỗ trợ cấu trúc, chạy thử; KHÔNG làm từ đầu; báo cáo đồ án tính riêng.
- Sửa tiểu luận/báo cáo từ bản thảo: 70.000–120.000đ (chưa nêu lịch). Viết tiểu luận (kể cả môn chính trị): 400.000–700.000đ (chưa nêu lịch), chốt dàn ý, trích nguồn, không đạo văn. KHÔNG viết mới báo cáo đồ án.
- Lập trình (website tĩnh/động, phần mềm Windows, công cụ tự động hóa): giá và lịch thương lượng theo tính năng; kiểm thử; giao đủ mã nguồn (chỉ khi đặt lập trình); bảo mật thông tin; bảo hành sau giao (không nêu kỳ hạn); khách tự triển khai, Onni_S không đưa lên máy chủ.
- Giao diện UI/UX: thương lượng; làm thủ công từng màn hình (bố cục, điều hướng, trạng thái), không dùng AI tạo sinh cho hình hay bố cục; giao bản thiết kế, lập trình đặt riêng.
- Liên hệ: làm việc trực tuyến; 0947 881 956; tuan0947881956@gmail.com. Quy trình: gửi đề/bản thảo/mã, yêu cầu, hạn mong muốn → xem và chốt phí, lịch → làm → giao. Chưa có cam kết thời hạn phản hồi.
- Điểm: 7 môn CNTT A+ = DSA, OOP, RAC (nền tảng) + 4 môn có đồ án (Lập trình Web, Công nghệ phần mềm, Lập trình Windows, Trí tuệ nhân tạo); chính trị A/A+, báo cáo nhận xét tốt. Chỉ nêu ở trang liên quan, không khoe quá mức. KHÔNG có số 55% hay KPI khác.

## Kiểm tra
Chụp bằng Chrome headless (C:\Program Files\Google\Chrome\Application\chrome.exe --headless --screenshot=... --window-size=W,H file:///...) ở 1440, 768, 390 px, sáng và tối (tạm đặt data-theme="dark" trên <html> rồi gỡ). Xem ảnh, sửa tới khi đẹp, không tràn ngang. Kiểm tra mọi link nội bộ tồn tại. Không git commit/push (Onni tự lưu).
