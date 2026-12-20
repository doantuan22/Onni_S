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
├── lien-he.html                    Email, số điện thoại, form soạn email (điền sẵn từ công cụ ước tính)
├── 404.html                        Trang báo lỗi (hosting tự dùng)
├── css/style.css                   Màu sắc, bố cục, hiệu ứng (màu chính ở đầu file, trong :root)
└── js/main.js                      Nền pixel, hiệu ứng, menu, chủ đề sáng/tối, đếm số, ước tính chi phí, form liên hệ
```

## Sửa nội dung

- Menu và chân trang được viết sẵn trong từng file HTML. Khi đổi tên một mục menu, sửa ở tất cả các file (dùng Tìm và thay thế trong toàn thư mục của VS Code).
- Email và số điện thoại nằm trong `lien-he.html`.
- Giá xuất hiện ở trang chủ, `dich-vu.html` và trang chi tiết của dịch vụ đó. Khi đổi giá, tìm con số cũ trong toàn thư mục rồi thay.
- Câu hỏi thường gặp nằm trong `dich-vu.html`, mỗi câu là một khối `<details>`.

## Mở trên máy

Mở trực tiếp file `index.html` bằng trình duyệt. Cần có mạng để tải font Be Vietnam Pro và Pixelify Sans từ Google Fonts; không có mạng trang vẫn chạy, chỉ đổi sang font mặc định.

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

- Trang chủ: hero có khung workspace động, chữ gõ xoay vòng, số liệu đếm, phần "nhận / không nhận", công cụ ước tính chi phí (`#uoc-tinh`). Bảng giá dùng trong công cụ nằm ở đầu hàm trong `js/main.js` (biến `D`); khi đổi giá, sửa cả ở đó.
- Trang liên hệ: form tạo email có sẵn tiêu đề và nội dung (không cần máy chủ). Địa chỉ nhận lấy từ liên kết `mailto:` trên trang.
- Nút đổi giao diện sáng/tối lưu lựa chọn trong trình duyệt.
- Mọi hiệu ứng chuyển động tắt khi người dùng bật "giảm chuyển động" trong hệ điều hành.

## Đổi tên miền

`https://onni-s.example` chỉ là tên miền tạm (placeholder), đang dùng trong thẻ canonical, Open Graph, JSON-LD, `sitemap.xml` và `robots.txt`. Khi có tên miền thật, dùng Tìm và thay thế trong toàn thư mục (VS Code: Ctrl+Shift+H) để đổi `https://onni-s.example` thành tên miền của bạn.

Lưu ý khi đưa lên thư mục con (ví dụ GitHub Pages dạng `ten.github.io/ten-repo/`): `404.html` và `site.webmanifest` dùng đường dẫn tuyệt đối từ gốc (`/`), để trang 404 hiển thị đúng ở mọi độ sâu đường dẫn. Nếu web không nằm ở gốc tên miền, thêm tiền tố thư mục (ví dụ `/ten-repo/`) vào các đường dẫn bắt đầu bằng `/` trong hai file này.
