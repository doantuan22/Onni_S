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
├── lien-he.html                    Email, số điện thoại và những gì nên gửi kèm
├── css/style.css                   Màu sắc, bố cục, hiệu ứng (màu chính ở đầu file, trong :root)
└── js/main.js                      Nền pixel, hiệu ứng hiện dần, menu, nút sao chép, chuyển trang mượt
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
- `og.svg` là ảnh chia sẻ; Facebook và Zalo chưa hiển thị SVG, nên nếu cần hãy xuất thành `og.png` (1200x630) rồi đổi đường dẫn trong thẻ `og:image`.
