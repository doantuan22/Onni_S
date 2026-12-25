# Onni_S

Website tĩnh giới thiệu dịch vụ, không cần backend. Mỗi trang là một file HTML riêng, dùng chung `css/style.css` và `js/main.js`.

## Cấu trúc

```
Onni_S/
├── index.html                      Trang chủ: giới thiệu, 4 dịch vụ, cam kết, thành tích, quy trình
├── dich-vu.html                    Tổng quan dịch vụ, bảng giá (mục #bang-gia), câu hỏi thường gặp
├── dich-vu/
│   ├── ho-tro-do-an.html           Hỗ trợ đồ án môn học
│   ├── tieu-luan-bao-cao.html      Viết tiểu luận và chỉnh sửa báo cáo đồ án
│   ├── web-phan-mem-tool.html      Làm Web, Phần mềm và Tool
│   └── thiet-ke-giao-dien.html     Thiết kế giao diện
├── lien-he.html                    Email và số điện thoại (có nút sao chép)
├── 404.html                        Trang báo lỗi (hosting tự dùng), có trò ráp lại logo pixel
├── css/style.css                   Màu, chữ, khung chung, trang chủ (màu chính trong :root)
├── css/service.css                 Riêng dich-vu.html (vé giá, bảng đối chiếu, biên lai)
├── css/detail.css                  Riêng 4 trang dich-vu/*.html
├── js/page.js                      Chuyển trang (nạp trong <head> của mọi trang)
├── css/demo.css, js/demo.js        Demo tương tác ở đầu 4 trang chi tiết
├── css/contact.css                 Riêng lien-he.html và 404.html
└── js/main.js                      Menu, hiệu ứng (logo hạt, tách chữ...), sao chép liên hệ
```

## Sửa nội dung

- Menu và chân trang được viết sẵn trong từng file HTML. Khi đổi tên một mục menu, sửa ở tất cả các file (dùng Tìm và thay thế trong toàn thư mục của VS Code).
- Email và số điện thoại nằm trong `lien-he.html`.
- Giá xuất hiện ở trang chủ, `dich-vu.html` và trang chi tiết của dịch vụ đó. Khi đổi giá, tìm con số cũ trong toàn thư mục rồi thay.
- Câu hỏi thường gặp nằm trong `dich-vu.html`, mỗi câu là một khối `<details>`.

## Mở trên máy

Mở trực tiếp file `index.html` bằng trình duyệt. Cần có mạng để tải font Bricolage Grotesque, Be Vietnam Pro, JetBrains Mono và Pixelify Sans từ Google Fonts (Pixelify chỉ dùng cho wordmark, A+ và 404; không dùng cho số vì 2, 5 và 8 trông giống nhau); không có mạng trang vẫn chạy, chỉ đổi sang font mặc định.

## Đưa lên mạng

GitHub Pages:
1. Tạo repository mới trên GitHub và đưa toàn bộ nội dung thư mục này lên.
2. Vào Settings > Pages, chọn nhánh `main` và thư mục `/ (root)`, bấm Save.
3. Sau vài phút trang chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

Vercel:
1. Đăng nhập vercel.com, chọn Add New > Project.
2. Chọn repository ở trên (hoặc kéo thả thư mục này), Framework Preset để Other, bấm Deploy.

## SEO

- Mỗi trang có `title`, `description`, `canonical`, Open Graph, dữ liệu có cấu trúc JSON-LD (Organization, Service, BreadcrumbList, FAQPage) và `favicon.svg`.
- `sitemap.xml`, `robots.txt` và các thẻ canonical/og đang dùng tên miền tạm `https://onni-s.example`. Khi có tên miền thật, tìm và thay chuỗi này trong toàn thư mục.
- `og.png` (1200x630) là ảnh chia sẻ dùng trong `og:image`/`twitter:image`; `og.svg` là bản gốc. Sửa `og.svg` rồi xuất lại PNG, ví dụ: `chrome --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=og.png og.svg`.
- `site.webmanifest`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` dùng khi thêm trang vào màn hình chính điện thoại.
- Câu hỏi thường gặp: khi thêm hoặc sửa một khối `<details>`, cập nhật luôn `FAQPage` trong JSON-LD ở `<head>` của trang đó.

## Tính năng chính

- Giao diện "xưởng pixel": nền sáng, màu theo logo (#38bdf8, #2563eb, #1d4ed8, điểm nhấn #f59e0b), ô vuông cạnh cứng, bóng lệch không mờ. Giá ghi ở trang chủ, `dich-vu.html` và các trang `dich-vu/*.html`; khi đổi giá phải sửa ở cả các nơi đó và trong JSON-LD.
- Trang liên hệ: hai kênh email và điện thoại có nút sao chép, nút soạn email mở ứng dụng thư (`mailto:`), không có form.
- Hiệu ứng: logo tự ráp từ hạt pixel (né chuột, bấm để tách), tiêu đề trồi từng từ, thẻ dịch vụ xếp chồng khi cuộn, đóng dấu A+, chuyển trang bằng lưới ô vuông, 4 demo tương tác ở trang chi tiết.
- Tắt JS vẫn đọc được toàn bộ nội dung; các nút chỉ chạy bằng JS tự ẩn.
- Mọi hiệu ứng chuyển động tắt khi người dùng bật "giảm chuyển động" trong hệ điều hành.

## Đổi tên miền

`https://onni-s.example` chỉ là tên miền tạm (placeholder), đang dùng trong thẻ canonical, Open Graph, JSON-LD, `sitemap.xml` và `robots.txt`. Khi có tên miền thật, dùng Tìm và thay thế trong toàn thư mục (VS Code: Ctrl+Shift+H) để đổi `https://onni-s.example` thành tên miền của bạn.

Lưu ý khi đưa lên thư mục con (ví dụ GitHub Pages dạng `ten.github.io/ten-repo/`): `404.html` và `site.webmanifest` dùng đường dẫn tuyệt đối từ gốc (`/`), để trang 404 hiển thị đúng ở mọi độ sâu đường dẫn. Nếu web không nằm ở gốc tên miền, thêm tiền tố thư mục (ví dụ `/ten-repo/`) vào các đường dẫn bắt đầu bằng `/` trong hai file này.
