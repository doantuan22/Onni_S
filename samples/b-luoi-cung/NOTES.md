# B — Lưới cứng

Người có đề bài, bản thảo hoặc mã cần biết ba điều trước khi gửi: Onni_S có nhận việc này không, phí bao nhiêu, cần gửi gì? Trang dùng một sổ chung để bạn dò theo hàng. Mở `index.html` trực tiếp, không cần mạng.

## Nguồn đã đọc

Đối chiếu cấu trúc nội dung và liên kết trong bản web dạng văn bản/HTML. Dấu — nghĩa là không thấy khối riêng trên **trang được dẫn**. Không suy diễn màu hay kích thước từ bản trích.

| Trang | Dịch vụ | Giá | Nhận / không nhận | Quy trình | Cam kết | FAQ | Liên hệ | Mượn cho mẫu |
|---|---|---|---|---|---|---|---|---|
| [GOV.UK — Passport fees](https://www.gov.uk/passport-fees) | Loại hộ chiếu theo hàng | Bảng theo cách đăng ký | Ma trận hình thức thanh toán được chấp nhận | Đoạn hướng dẫn thanh toán | Điều kiện không hoàn phí ngay đầu trang | — | Liên kết cuối trang | Đặt ghi chú phí gần bảng; mỗi việc một hàng, kể cả khi chưa có số |
| [GOV.UK Design System — Summary list](https://design-system.service.gov.uk/components/summary-list/) | Mục lục thành phần | — | Hai đề mục khi dùng / khi không dùng | Phần giải thích cách hoạt động | — | — | Ví dụ hàng email, điện thoại và thao tác; liên kết hỗ trợ cuối bài | Hai nhóm phạm vi có cùng trọng lượng; thao tác sao chép đi ngay cạnh dữ liệu |
| [Vitsœ — Free 606 planning service](https://www.vitsoe.com/rw/606/inquiry) | Một dịch vụ, một câu giới thiệu | Miễn phí ngay trong tiêu đề | — | Bốn số và bốn câu trước biểu mẫu | Không bắt buộc mua, giải thích cạnh biểu mẫu | Liên kết dưới “Questions?” | Biểu mẫu nhiều bước và liên kết đội ngũ | Bốn bước ghi rõ việc của mỗi bên; nêu thứ cần gửi trước |
| [Pentagram — Contact](https://www.pentagram.com/contact) | Danh mục theo chuyên môn trong bộ lọc | — | — | — | — | — | Nhóm theo văn phòng với email, điện thoại, địa chỉ; danh sách email nhận dự án | Hiển thị thẳng hai kênh liên hệ, không buộc điền form |
| [Signal — Donate](https://signal.org/donate/) | Nhóm phương thức đóng góp | — | Ghi chú điều kiện nhận huy hiệu | Chọn phương thức | Ba ý riêng tư trong đoạn giới thiệu | Liên kết Donor FAQs | Email báo chí ở chân trang | Ba lời cam kết ngắn, đưa điều kiện vào chính câu liên quan |

## Cách dựng từng khối

- **Đầu và cuối trang:** tên chữ, liên kết neo và một nút liên hệ. Cuối trang có lối về đầu, không cần thanh nổi.
- **Mở đầu:** chia 2:1. Tiêu đề đọc được trong hai dòng; chữ S tự vẽ bằng bốn nét SVG đồng tâm chiếm phần còn lại. Trên điện thoại, S thu về cạnh nút để nhường chiều ngang cho chữ.
- **Dịch vụ:** cột đề mục chiếm 1/4. Phần còn lại là bốn hàng số – tên – mô tả. Trên điện thoại, mô tả xuống hàng thẳng với tên.
- **Giá:** `table` với tiêu đề hàng và cột. Phí căn phải, số cách đều. Ô đảo màu chứa điều kiện tính phí để tránh nhầm báo cáo đi cùng đồ án.
- **Phạm vi:** hai danh sách song song, mỗi cặp cùng thứ tự chủ đề; xếp dọc ở màn hẹp.
- **Quy trình:** bốn ô liền, số lớn để theo thứ tự; thu về 2 × 2, không cần kéo ngang.
- **Cam kết:** ba hàng tên ngắn và giải thích trên cùng một nền đảo màu, ngắt nhịp sau phần quy trình.
- **Hỏi đáp:** ba `details` độc lập, bấm cả dòng `summary`. Dấu cộng/trừ cho biết trạng thái.
- **Liên hệ và hành động cuối:** `address` với `tel:` và `mailto:`, hai nút sao chép, thông báo `role=status` cho thành công hoặc lỗi. Dải đỏ cam cuối trang mở email trực tiếp.

## Quy tắc dùng lại

- Nền giấy `#f7f6f1`, mực `#181816`, đảo hai giá trị ở chế độ tối. Kẻ phụ `#757570` / `#888883`. Nền nhấn duy nhất `#ff502b`, luôn dùng chữ `#111` trên đó.
- Arial, dự phòng sans-serif. Nội dung 16–17 px, dòng 1,45; tiêu đề cấp 2 từ 26–42 px, cấp 3 từ 20–26 px; tiêu đề chính tối đa 78 px trên máy tính, 9,7vw trên điện thoại. Consolas/monospace cho phí và số thứ tự dịch vụ.
- Khổ 94%, tối đa 84rem. Lưới chính 25/75; đường chung 1 px, đậm ở ranh giới mục, nhẹ trong mục. Góc vuông. Đệm ô 16–32 px, khoảng cách nhỏ 8–16 px. Mốc xếp lại 56rem và 42rem.
- Vùng bấm ít nhất 44 × 44 px. Focus nét đứt 3 px. Hover đổi nền hoặc gạch chân tức thì. Không chuyển động ở cả hai chế độ; bỏ chuyển màu vì khi đảo nền, chữ và nền có thể cùng đi qua xám.

## Kiểm tra

Đã xem ảnh toàn trang Chrome headless qua DevTools Protocol: [1440 sáng](shots/1440-light.png), [1440 tối](shots/1440-dark.png), [390 sáng](shots/390-light.png), [390 tối](shots/390-dark.png). Đo tràn ngang và kích thước vùng bấm ở 360, 390, 430, 673, 768, 897, 1024, 1440 và 1920 px, cả sáng và tối. Đã thử mở câu hỏi, nhánh lỗi khi thiếu quyền clipboard và nhánh thành công với hàm ghi mô phỏng.
