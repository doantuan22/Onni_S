# Mẫu Hướng A — `a-bien-tap` (Biên tập / Typographic)

Mẫu thử nghiệm giao diện cho **Onni_S** theo hướng tạp chí và tài liệu kỹ thuật: bỏ toàn bộ thẻ bo góc lặp lại, tổ chức nội dung bằng tỷ lệ chữ, lưới 12 cột, đường kẻ ngang mảnh, bảng dữ liệu và danh sách đánh số.

---

## 1. Nguồn tham khảo thật

| Trang tham khảo | URL | Kiểu khối họ dùng cho các loại nội dung | Điều mượn trực tiếp vào mẫu `a-bien-tap` |
|---|---|---|---|
| **iA (Information Architects)** | https://ia.net/ | • **Danh sách dịch vụ / bài viết**: hàng ngang tách bằng đường kẻ mảnh, đánh số mục lục thay cho thẻ.<br>• **Cam kết / Tuyên ngôn**: dải nền đơn sắc tương phản cao hoặc văn bản căn lề chặt, không hộp viền.<br>• **Liên hệ / Footer**: danh sách liên kết tối giản theo cột. | Toàn bộ tinh thần "văn bản là giao diện": nền giấy ấm (`#faf9f5`), chữ than đậm, gần như không có hộp viền, dùng đúng 1 màu nhấn duy nhất cho liên kết/nút chính và giữ góc vuông (`border-radius: 0`). |
| **GOV.UK Design System** | https://design-system.service.gov.uk/ | • **Bảng giá**: `<table>` có `<caption>`, không viền dọc, chỉ kẻ ngang và căn phải số.<br>• **Nhận / Không nhận**: chia cột văn bản rõ ranh giới, tránh đóng khung card.<br>• **Quy trình**: danh sách đánh số tuần tự (`Task list`).<br>• **FAQ**: `<details>` + `<summary>` bản địa.<br>• **Liên hệ**: `Summary list` (`<dl>` khóa – giá trị – hành động). | Cách dựng bảng giá thuần túy bằng `<table>` + `scope`, khối FAQ bằng `<details>` có vùng bấm >= 44px, và khối liên hệ kiểu `Summary list` (`<dl>` gồm nhãn, giá trị và nút `Sao chép` tách cột rõ ràng). |
| **Butterick's Practical Typography** | https://practicaltypography.com/ | • **Quy tắc kẻ dòng & bảng**: bỏ viền ô mặc định, chỉ dùng kẻ ngang 0.5–1px khi cần phân tách.<br>• **Phân cấp nội dung**: độ rộng dòng `45–75ch`, khoảng trắng trên/dưới thay cho khung bao. | Kỷ luật sử dụng đường kẻ: chỉ dùng đường kẻ ngang trung tính (`1px` phân hàng, `2px` chốt đầu mục/bảng), không bao giờ dùng đường kẻ màu làm điểm nhấn. |
| **Stripe Docs** | https://docs.stripe.com/ | • **Danh sách dịch vụ / Tham số**: bố cục 2–3 cột không đối xứng (nhãn/số thứ tự bên trái, mô tả và chi tiết bên phải).<br>• **Bảng giá / Thông số**: số liệu căn thẳng hàng bằng `tabular-nums`, tiêu đề phân tầng sắc độ mực. | Bố cục lưới bất đối xứng 4/8 cho từng mục và hàng catalogue 2–4–6 cột cho 4 dịch vụ, kết hợp `font-variant-numeric: tabular-nums` để giá tiền và mốc thời gian thẳng hàng. |

---

## 2. Từng loại khối dùng gì và vì sao

1. **Header (`<header class="site-header">`)**
   - **Kiểu khối**: Thanh đầu trang một hàng có đường kẻ đáy `1px solid var(--rule)`, gồm logo chữ `Onni_S`, liên kết neo trực tiếp, nút đổi sáng/tối và nút CTA chữ nhật.
   - **Vì sao**: Giữ đúng vai trò điều hướng biên tập; không dùng thanh màu trang trí hay hộp nổi; mọi nút/liên kết đều đạt chiều cao tối thiểu `44px`.

2. **Hero (`<section class="hero">`)**
   - **Kiểu khối**: Tạp chí chia 2 cột bất đối xứng `7 / 5`: bên trái là câu mở đầu trực tiếp + `<h1>` lớn + mô tả + CTA; bên phải là mục lục dịch vụ (`<dl class="ledger-dl">`) có đầu kẻ `2px` đậm và các hàng ngăn bằng `1px`.
   - **Vì sao**: Cho người đọc thấy ngay việc nhận làm và khung giá tham khảo trong màn hình đầu tiên mà không cần nhét vào thẻ bo góc hay đổ bóng.

3. **Danh sách 4 dịch vụ (`#dich-vu`)**
   - **Kiểu khối**: Catalogue chia hàng ngang 12 cột (`2 / 4 / 6`): cột `01–04` + mức phí/thời gian, cột tên dịch vụ + mô tả ngắn, cột đầu việc nhận và dòng lưu ý giới hạn.
   - **Vì sao**: Mỗi dịch vụ có khối lượng thông tin khác nhau; xếp hàng ngang phân cách bằng `1px` cho phép quét theo chiều dọc dễ hơn lưới thẻ 2×2.

4. **Bảng giá (`#bang-gia`)**
   - **Kiểu khối**: `<table class="price-table">` với `<caption>`, `<thead>` kẻ đáy `2px`, các hàng kẻ `1px`, cột mức phí căn phải với `tabular-nums`. Trên màn hình nhỏ (`<= 720px`), mỗi hàng tự chuyển sang dạng khối dọc có nhãn `Phạm vi / Thời gian / Mức phí` để tránh tràn ngang.
   - **Vì sao**: Người xem cần đối chiếu nhanh 5 dòng mức phí; bảng thuần túy rõ ràng hơn việc lặp 5 thẻ giá giống nhau.

5. **Nhận / Không nhận (`#pham-vi`)**
   - **Kiểu khối**: Hai cột song song (`Onni_S nhận` và `Onni_S không nhận`) đặt cạnh nhau dưới đường kẻ đầu cột trung tính (`2px` cho phần nhận, `1px` cho phần từ chối), dùng ký hiệu `+` và `—` thuần typographic.
   - **Vì sao**: Đặt cạnh nhau giúp đối chiếu trực tiếp phần nhận và phần loại trừ mà không dùng đường kẻ màu bên trái/trên đầu hộp.

6. **Quy trình 4 bước (`#quy-trinh`)**
   - **Kiểu khối**: 4 cột ngang (2 cột ở tablet, 1 cột ở mobile), mỗi bước bắt đầu bằng một đường kẻ ngang trung tính `1px`, nhãn `Bước 01`–`Bước 04`, tiêu đề và mô tả 1 câu.
   - **Vì sao**: Thể hiện trình tự tuyến tính theo chiều đọc trái-sang-phải như tài liệu hướng dẫn, không biến từng bước thành ô hộp rời rạc.

7. **3 cam kết (`#cam-ket`)**
   - **Kiểu khối**: Dải nền đặc đối lập (`--band-bg` than đậm chữ sáng) chia lưới `4 / 8`, bên phải là 3 hàng đánh số `01–03` ngăn bằng đường kẻ mảnh.
   - **Vì sao**: Tạo điểm neo thị giác rõ ràng giữa trang dài bằng tương phản nền đặc (thay vì thêm khung viền hay màu nhấn thứ hai).

8. **FAQ (`#hoi-dap`)**
   - **Kiểu khối**: Lưới `4 / 8`, bên phải là 3 thẻ `<details>` / `<summary>` bản địa, chỉ dùng đường kẻ ngang và dấu `+` / `−` thuần CSS.
   - **Vì sao**: Tiết kiệm chiều cao trang cho các câu hỏi điều kiện cụ thể, dễ dùng bàn phím và giữ trải nghiệm mặc định không phụ thuộc thư viện.

9. **Khối liên hệ (`#lien-he`)**
   - **Kiểu khối**: Danh sách khóa–giá trị `<dl class="contact-dl">` kiểu GOV.UK Summary List: `Hình thức làm việc`, `Email`, `Điện thoại` kèm nút `Sao chép` (`44px`) và vùng thông báo `aria-live="polite"`.
   - **Vì sao**: Thông tin liên hệ ngắn và mang tính tác vụ; bố cục bảng khóa–giá trị giúp bấm gọi, gửi mail hoặc sao chép nhanh trên cả desktop lẫn 390px.

10. **CTA cuối & Footer**
    - **Kiểu khối**: CTA cuối tách 2 phần trái/phải (`8 / 4`) với lời nhắc gửi tài liệu; Footer 3 cột colophon có đường kẻ trên `1px` và dòng xác định trang mẫu.
    - **Vì sao**: Kết trang mạch lạc, nhất quán với lưới 12 cột toàn trang.

---

## 3. Quy tắc thiết kế đề xuất cho cả site

### Token màu (hỗ trợ `color-scheme: light dark`, tối đa 1 màu nhấn)
- **Nền chính (`--bg`)**: `#faf9f5` (sáng) / `#121210` (tối)
- **Nền phụ hover/bề mặt nhẹ (`--surface-alt`)**: `#f1efe9` (sáng) / `#1b1b18` (tối)
- **Chữ chính (`--ink`)**: `#181817` (sáng) / `#f3f1eb` (tối) — tương phản > 16:1
- **Chữ phụ (`--mute`)**: `#57534e` (sáng, ~7.2:1) / `#b3afa5` (tối, ~8.5:1)
- **Đường kẻ mảnh (`--rule`)**: `#dedad2` (sáng) / `#2b2a26` (tối)
- **Đường kẻ đậm (`--rule-strong`)**: `#181817` (sáng) / `#f3f1eb` (tối)
- **Màu nhấn duy nhất (`--accent` / `--btn-bg`)**: Cobalt `#1b499b` với chữ nút `#ffffff` (sáng) / `#73a7ff` với chữ nút `#0d1424` (tối) — đều đạt WCAG AA > 7:1
- **Dải nền đối lập (`--band-bg`)**: `#181817` (sáng) / `#1d1d1a` (tối) với chữ `#f5f4ef`

### Cỡ chữ & Nhịp đọc
- **Font chính**: `"Be Vietnam Pro", "Segoe UI", system-ui, -apple-system, sans-serif` (bật `font-variant-numeric: tabular-nums` cho mọi số thứ tự và giá tiền).
- **Thang chữ**:
  - `h1`: `clamp(1.9375rem, 4.6vw, 3.5rem)`, `line-height: 1.08`, `letter-spacing: -0.03em`
  - `h2`: `clamp(1.5rem, 2.8vw, 2.125rem)`, `line-height: 1.16`, `letter-spacing: -0.025em`
  - `h3`: `1.125rem–1.25rem`, `line-height: 1.3`
  - Nội dung (`body`): `1rem`, `line-height: 1.65`, giới hạn độ dài dòng `34ch–60ch`
  - Chỉ mục mục (`sec-meta`): `0.875rem` chữ thường có số thứ tự (`01 / Dịch vụ`), **không** dùng nhãn chữ hoa nhỏ màu.

### Khoảng cách, Đường kẻ & Hình khối
- **Khung trang (`--wrap`)**: `75rem` (`1200px`), lề ngang `clamp(1.125rem, 4vw, 2.75rem)`.
- **Khoảng cách giữa các phần (`--sec-y`)**: `clamp(3rem, 6.5vw, 5.25rem)`.
- **Bo góc**: `0` đồng nhất trên toàn bộ nút, thanh điều hướng, bảng và khung nhập liệu.
- **Đường kẻ**: Chỉ dùng đường kẻ ngang rắn `1px solid var(--rule)` để phân hàng và `2px solid var(--rule-strong)` để chốt đầu bảng/cột; tuyệt đối không dùng `border-left`, `border-right` hay `border-top` màu.
- **Chuyển động & Trợ năng**: Chỉ đổi màu trong `150ms ease`, tôn trọng `prefers-reduced-motion: reduce`, vùng bấm tối thiểu `44×44px` trên mọi link/nút/summary.

---

## 4. Ảnh chụp kiểm tra

- Desktop 1440px (sáng, đầu trang): [shots/1440-top.png](shots/1440-top.png)
- Desktop 1440px (sáng, toàn trang): [shots/1440-light.png](shots/1440-light.png)
- Desktop 1440px (tối, toàn trang): [shots/1440-dark.png](shots/1440-dark.png)
- Mobile 390px (sáng, đầu trang): [shots/390-top.png](shots/390-top.png)
- Mobile 390px (sáng, toàn trang): [shots/390-light.png](shots/390-light.png)
- Mobile 390px (tối, toàn trang): [shots/390-dark.png](shots/390-dark.png)
