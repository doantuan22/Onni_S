# BRIEF — Dựng lại toàn bộ site Onni_S ("Xưởng pixel")

File tạm cho các worker. Sẽ xoá khi xong. Đây là HỢP ĐỒNG chung: mọi trang bám theo nó.

## 0. Mục tiêu
Một site giới thiệu dịch vụ tĩnh (HTML + CSS + JS thuần, không build, không thư viện JS ngoài, mở file trực tiếp vẫn chạy) **tươi sáng, rất "wow", phô trình độ hiệu ứng**, bố cục hoàn chỉnh, và **không có cảm giác AI làm**. Người xem là sinh viên Việt Nam. Toàn bộ chữ tiếng Việt có dấu.

Đập đi xây lại: viết lại HTML từng trang, viết lại `css/style.css` và `js/main.js` từ đầu. Chỉ giữ: nội dung sự thật (giá, phạm vi, nhận/không nhận, FAQ, điểm A+, email, SĐT), phần `<head>` SEO (title, description, canonical, OG, twitter, JSON-LD, icon, manifest) — sửa `theme-color` thành `#2563eb`, bỏ script đọc theme tối, đổi link font.

## 1. Ý tưởng chủ đạo: Xưởng pixel
Logo là một vòng chữ O/C pixel 8×8 ô (41 ô) bằng 3 sắc xanh + một ô vàng "tia lửa" ở góc phải trên. Toàn site xây từ ý đó:
- **Đơn vị ô vuông**: lưới 8px; mọi chi tiết trang trí là ô vuông sắc cạnh (không bo tròn mềm). Bo góc chỉ 0 hoặc 2px. Nút: chữ nhật, viền 2px, bóng cứng lệch `4px 4px 0` màu mực (KHÔNG bóng mờ).
- **Tia lửa vàng** `#f59e0b` là điểm nhấn hiếm: mỗi màn hình tối đa 1–2 chỗ (con trỏ trên hero, dấu mục đang chọn, dấu "A+", ô vàng trong logo). Không dùng vàng cho mảng lớn hay chữ thân.
- **Mảng màu đặc, sáng**: thay gradient bằng các khối màu phẳng lớn chạy hết bề ngang (một khối xanh `#2563eb` chữ trắng, một khối xanh trời nhạt, nền giấy trắng xanh). Tuyệt đối không gradient tím/hồng, không blob mờ, không kính mờ.

## 2. Token (đặt trong :root của css/style.css)
```
--paper:#f7faff;   /* nền chính */
--paper-2:#eaf2ff; /* khối nhạt */
--sky-50:#e0f4fe;  /* khối xanh trời nhạt */
--sky:#38bdf8; --blue:#2563eb; --deep:#1d4ed8; --ink:#0b1638; --ink-2:#3b4a6b; /* chữ phụ, đạt AA trên paper */
--spark:#f59e0b; --spark-50:#fff4dc;
--line:#0b1638;    /* đường kẻ chính 2px */
--hair:#c9d7f0;    /* đường kẻ mảnh 1px */
--u:8px;           /* đơn vị */
```
Chữ trắng chỉ đặt trên `--blue`/`--deep`/`--ink`. Chữ `--blue` trên paper đạt AA cho chữ ≥18px; chữ thân dùng `--ink`/`--ink-2`.

## 3. Chữ (Google Fonts, đều có subset vietnamese, đã kiểm)
- Tiêu đề: **Bricolage Grotesque** (700–800, dùng trục opsz; tiêu đề hero rất to: clamp(48px, 9vw, 152px), line-height .92, letter-spacing -0.04em). Chú ý chừa chỗ dấu tiếng Việt (không cắt overflow theo dòng).
- Chữ thân: **Be Vietnam Pro** 400/500/600, 17–18px, line-height 1.6.
- Nhãn, số, giá, mã: **JetBrains Mono** 500 (chữ hoa nhỏ, tracking .04em).
- **Pixelify Sans**: CHỈ cho chuỗi ASCII không dấu (wordmark `Onni_S`, số `01–04`, `A+`, `404`). Không có subset tiếng Việt → cấm dùng cho chữ có dấu.
Link: `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Be+Vietnam+Pro:wght@400;500;600&family=JetBrains+Mono:wght@500;700&family=Pixelify+Sans:wght@500;700&display=swap`

## 4. Danh sách "mùi AI" — CẤM (phát hiện là làm lại)
1. Gradient tím-xanh/hồng, chữ gradient, blob mờ, glassmorphism, glow neon.
2. Lưới 3 thẻ đều nhau, mỗi thẻ icon tròn + tiêu đề + 2 dòng mô tả.
3. Badge/pill "✨ Mới", emoji làm icon, icon line đại trà đặt trong ô bo tròn màu nhạt.
4. Bóng mềm (box-shadow blur lớn) và bo góc 12–24px đồng loạt.
5. Hero căn giữa: tiêu đề + 1 dòng mô tả + 2 nút cạnh nhau + ảnh mockup.
6. Số liệu ảo ("1000+ khách hàng", "99% hài lòng"), lời chứng thực bịa, logo đối tác bịa.
7. Câu sáo: "nâng tầm", "giải pháp toàn diện", "đột phá", "hành trình", "trải nghiệm tuyệt vời", "chúng tôi tự hào", "đồng hành", "hàng đầu", "tối ưu hóa hiệu quả". Không câu dài 3 vế cân đối kiểu văn mẫu.
8. Section nào cũng: nhãn nhỏ viết hoa + tiêu đề + đoạn mô tả căn giữa. Phải đa dạng nhịp bố cục.
9. Hạt nối dây, chữ gõ máy có con trỏ nháy, parallax blob, scroll-jacking.
Thay bằng: ô vuông cứng, bóng cứng lệch, khối màu phẳng, bố cục lệch/bất đối xứng theo lưới 12 cột, chữ cực to cạnh chữ mono nhỏ, minh hoạ pixel tự vẽ bằng CSS/SVG/canvas theo đúng nội dung từng dịch vụ, giọng văn ngắn, cụ thể, xưng "Onni_S" và "bạn".

## 5. Giọng văn
Ngắn, cụ thể, nói thẳng điều kiện. Ví dụ tốt: "Gửi mã nguồn và đề bài. Onni_S xem, báo phí, rồi mới sửa." Không hứa điều không có. Giữ đúng mọi sự thật dưới đây; không thêm số liệu, khách hàng, đánh giá.

## 6. Sự thật (không được đổi)
- 01 Hỗ trợ đồ án môn học: sửa lỗi, tối ưu backend/frontend cho đồ án web/phần mềm ĐÃ CÓ khung hoặc mã; sắp cấu trúc; chạy thử trước khi giao. 150.000–300.000đ, 2–5 ngày. Không làm từ đầu. Báo cáo đồ án tính riêng.
- 02 Viết tiểu luận & sửa báo cáo: sửa tiểu luận/báo cáo đồ án từ bản thảo 70.000–120.000đ; viết mới tiểu luận (kể cả môn chính trị) 400.000–700.000đ, chốt dàn ý trước, trích nguồn, không đạo văn. Không viết mới báo cáo đồ án.
- 03 Làm web, phần mềm Windows, công cụ tự động hóa: web tĩnh/động, phần mềm Windows, tool. Giá & lịch thương lượng theo tính năng. Kiểm thử, giữ kín thông tin, giao đủ mã nguồn, bảo hành sau giao (sửa lỗi trong phạm vi đã thống nhất, chưa nêu kỳ hạn cố định). Khách tự đưa lên máy chủ.
- 04 Thiết kế giao diện UI/UX: thủ công từng màn hình (bố cục, điều hướng, trạng thái), không dùng AI tạo sinh. Giá thương lượng, chốt theo số màn hình. Giao bản thiết kế, chưa gồm lập trình (đặt riêng).
- Làm việc trực tuyến. Báo phí và lịch trước khi làm. Email tuan0947881956@gmail.com, SĐT 0947 881 956 (tel:0947881956). Không có form.
- Điểm A+: Môn nền tảng DSA, OOP, RAC; Môn có đồ án Lập trình Web, Công nghệ phần mềm, Lập trình Windows, Trí tuệ nhân tạo.
- FAQ và chi tiết từng trang: lấy từ HTML hiện tại (git show efbc733:<file>).

## 7. Khung chung (hợp đồng lớp CSS — F định nghĩa trong css/style.css, các trang khác DÙNG LẠI)
- `body` > `a.skip` > `header.hdr#hdr` > `main#main` > `footer.ftr` > `script src="(../)js/main.js"`.
- Header: logo pixel SVG (41 rect, ô vàng có class `spark`) + wordmark `Onni<b>_</b>S` (Pixelify), nav (Trang chủ, Dịch vụ ▾ 4 trang con, Bảng giá → dich-vu.html#bang-gia, Liên hệ), nút `.btn.btn--pri` "Gửi yêu cầu". Header dính, nền paper, khi cuộn có thanh tiến trình đọc làm bằng ô pixel ở mép dưới. Menu di động toàn màn hình, mở bằng hiệu ứng ô vuông lấp màn. Không còn nút sáng/tối (bỏ chế độ tối).
- Footer: khối `--ink` chữ trắng, wordmark cực to chạy hết ngang (Pixelify, ASCII), 3 cột link, dòng cuối © 2026 Onni_S.
- Thành phần dùng chung: `.wrap` (max 1320px, padding 24–48px), `.btn` (`--pri` xanh chữ trắng, `--ghost` viền mực), `.tag` (mono nhỏ trong ô viền), `.kicker` (mono, có ô vuông vàng 8px phía trước), `.sec` (section, padding dọc 96–160px), `.sec--blue` (nền blue chữ trắng), `.sec--sky` (nền sky-50), `.h-xl/.h-l/.h-m` (cỡ tiêu đề), `.faq` (details/summary với dấu +/- pixel), `.price-row` (dòng giá kiểu biên lai: tên … chấm dẫn … giá mono), `.yesno` (nhận / không nhận), `.steps` (quy trình), `.grades` (bảng điểm A+), `.cta-big` (khối kêu gọi cuối trang), `[data-rv]` (hiện khi cuộn tới), `[data-split]` (tách chữ tiêu đề thành từ, trồi lên), `.magnet`.
- Trang con có CSS riêng: `css/service.css` (trang dịch vụ, do S sở hữu), `css/contact.css` (liên hệ + 404, do C sở hữu). Không sửa style.css/main.js ngoài phạm vi mình; cần thêm gì chung thì ghi vào notes.

## 8. Hiệu ứng (phải có, tất cả tắt/giản lược khi `prefers-reduced-motion: reduce`, nội dung luôn có sẵn trong HTML khi tắt JS)
Trang chủ (main.js):
1. **Hero canvas "logo tự ráp"**: mỗi ô logo chia 4×4 hạt → 656 hạt pixel bay từ vị trí tản mát về ráp thành logo khi tải (≤1.2s), sau đó hạt **né con trỏ** (lò xo, đẩy ra rồi về chỗ), ô vàng nhấp nháy theo nhịp; click/chạm làm logo "nổ" rồi tự ráp lại. DPR ≤2, dừng rAF khi ra khỏi màn hình hoặc tab ẩn. RM: vẽ tĩnh.
2. **Tiêu đề tách từ trồi lên** (`[data-split]`): từng từ trượt từ dưới mặt nạ lên, so le 40ms. Không tách ký tự (giữ dấu).
3. **Hiện theo cuộn bằng mặt nạ pixel**: khối `[data-rv="pixel"]` lộ ra qua lưới ô vuông biến mất so le (CSS mask hoặc lớp phủ ô).
4. **Dịch vụ dạng thẻ chồng sticky**: 4 thẻ lớn, mỗi thẻ một màu nền phẳng khác nhau, thẻ sau trượt đè thẻ trước khi cuộn, thẻ trước thu nhỏ nhẹ (scale .94) và tối đi. Mỗi thẻ có **minh hoạ pixel động riêng**: đồ án = cửa sổ mã có dòng lỗi đỏ biến thành xanh; tiểu luận = trang giấy có dòng được gạch, sửa, đánh dấu nguồn [1]; web/phần mềm = cửa sổ ứng dụng tự lắp từng khối; UI/UX = khung wireframe các ô bắt dính lưới.
5. **Dải chạy** tên môn A+ (marquee CSS, dừng khi hover, RM đứng yên) — chỉ một dải trên toàn trang.
6. **Công tắc Nhận / Không nhận**: nút gạt 2 trạng thái, danh sách lật ô (flip) khi đổi.
7. **Bảng điểm**: dạng bảng điểm thật (mono), dấu "A+" đóng mộc xuống khi cuộn tới (scale từ 1.6 → 1, xoay nhẹ, so le).
8. **Quy trình**: 4 bước, đường ray nối các bước tự vẽ theo cuộn (`animation-timeline: view()` + fallback IntersectionObserver), một ô pixel chạy dọc ray.
9. **Biên lai giá**: bảng giá rút gọn kiểu hoá đơn in nhiệt, mép răng cưa, giá đếm lên khi hiện.
10. **Nút nam châm** cho CTA chính, **con trỏ pixel** nhỏ (ô 10px vuông theo chuột, phóng to thành khung khi trên link; chỉ `(hover:hover) and (pointer:fine)`, giữ con trỏ hệ thống).
11. **Chuyển trang pixel**: bấm link nội bộ → lưới ô xanh phủ kín màn (≤350ms) rồi điều hướng; trang mới mở bằng ô tan dần. Kèm `@view-transition { navigation: auto }` làm nâng cấp. RM: không có.
12. Khối CTA cuối: email cực to, hover làm chữ "vỡ" thành ô pixel nhẹ; nút sao chép email/SĐT có phản hồi "đã chép" dạng con dấu.

Hiệu năng: chỉ transform/opacity, rAF gom sự kiện, IntersectionObserver, không chạy vòng lặp khi không thấy. Lighthouse không có lỗi a11y rõ ràng; focus-visible rõ (viền 3px spark hoặc deep).

## 9. Bố cục trang chủ (thứ tự)
1. Header. 2. Hero bất đối xứng: trái 7 cột tiêu đề cực to + câu mô tả + 1 nút chính + dòng mono "Báo phí trước khi làm · Làm việc trực tuyến"; phải 5 cột canvas logo trên nền lưới chấm. Dưới hero: dải marquee môn A+.
3. Dịch vụ (thẻ chồng). 4. Nhận / Không nhận (công tắc). 5. Bảng điểm A+ (thành tích thật). 6. Quy trình 4 bước. 7. Biên lai giá + link tới bảng giá đầy đủ. 8. FAQ (6 câu chọn lọc, 2 cột: trái tiêu đề dính, phải accordion). 9. CTA lớn nền xanh + liên hệ. 10. Footer.

## 10. Kiểm tra trước khi báo xong
- Mở bằng Chrome headless chụp ảnh 1440×900 (full page) và 390×844: `"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --hide-scrollbars --window-size=1440,900 --screenshot=out.png file:///.../index.html` (thêm `--virtual-time-budget=4000`). Tự xem ảnh, sửa chỗ vỡ, chữ tràn, khoảng trắng chết.
- Không lỗi console (kiểm `node --check js/main.js`). Mọi link nội bộ tồn tại. HTML hợp lệ cơ bản (thẻ đóng đủ).
- Rà lại mục 4: tự chỉ ra trong báo cáo chỗ nào có nguy cơ "mùi AI" và đã xử lý thế nào.

## 11. Bổ sung sau kiểm tra giả định
- Mỗi trang con có thêm mục "không nhận" riêng (giữ nguyên từ HTML cũ): đồ án "Sửa đề bài hoặc đổi yêu cầu môn học giúp bạn"; tiểu luận "Làm đồ án hoặc viết mã", "Sao chép nguyên văn hoặc làm bài không có nguồn"; web và thiết kế: xem HTML cũ.
- Bảo hành (03) đúng nguyên văn điều kiện: chỉ khi mã bàn giao chưa bị chỉnh sửa ngoài phạm vi; không áp dụng cho tính năng thêm mới hay lỗi từ máy chủ khách tự triển khai; kiểm thử trong môi trường phát triển, chưa gồm cài lên máy chủ.
- Sửa báo cáo đồ án: thống nhất cách nói "tính riêng, theo mức sửa bài 70.000–120.000đ".
- Điểm A+: dùng tên nhóm "Môn nền tảng" (DSA, OOP, RAC) và "Môn có đồ án" (Lập trình Web, Công nghệ phần mềm, Lập trình Windows, Trí tuệ nhân tạo) ở mọi nơi.
- theme-color đã là #2563eb. Trong head index.html: giữ dòng 4–32 và link style.css; thay link font; xoá script theme.
- Chụp toàn trang: --window-size=1440,4000 (Chrome chụp theo khung cửa sổ). Git Bash: gọi chrome qua đường dẫn "/c/Program Files/Google/Chrome/Application/chrome.exe", screenshot dạng /d/..., URL dạng file:///D:/...

## 12. Trang con (sau kiểm tra S/C)
- Tên lớp cũ KHÔNG giữ (dựng lại). Thành phần riêng trang con do S định nghĩa trong css/service.css: breadcrumb `.crumb`, dải thông số `.facts` (Chi phí / Thời gian / Điều kiện hoặc Bàn giao), subnav dính `.subnav` (dich-vu.html; dùng ô vàng đánh dấu mục đang xem), khối phạm vi, đầu vào cần gửi (checklist), bảng giá đầy đủ (kiểu biên lai dài, dùng lại `.price-row`), cam kết, điều hướng dịch vụ trước/sau `.pn`. Nếu cần sửa style.css/main.js thì KHÔNG sửa — ghi đề xuất vào notes; manager hợp nhất.
- FAQ: JSON-LD FAQPage phải khớp chữ hiển thị từng câu (dich-vu 8 câu, mỗi trang con 5 câu). Sửa câu chữ FAQ thì sửa cả JSON-LD.
- Điểm A+ hiện ở ho-tro-do-an (7 môn) và web-phan-mem-tool; dùng lại `.grades` của style.css.
- 404.html: giữ đường dẫn tuyệt đối từ gốc (/css, /js, /favicon.svg, link /...) vì hosting phục vụ 404 ở mọi độ sâu; thêm script inline nhỏ trong head: nếu location.protocol === 'file:' thì đổi tiền tố tài nguyên/link về đường dẫn tương đối theo thư mục file. Bỏ canonical/OG trên 404, giữ noindex.
- lien-he.html: không form; hai kênh email/SĐT có nút sao chép (dùng cơ chế `[data-copy]` của main.js), nút mailto, giữ JSON-LD ContactPage + Breadcrumb.

## 13. Vòng sửa 1 (theo review V — đọc ONNI_TREE_DIR/units/1614c97e/notes.md, mục A/B/C)
Nguyên tắc chung: mỗi trang phải có nhân dạng riêng, không lặp khuôn "kicker + H2 2 dòng + đoạn bên phải" ở mọi section; không đếm mục kiểu "Năm câu hỏi..."; không câu dẫn kiểu "Mỗi cam kết gắn với...". Chữ nhãn tối thiểu 13px. Không viết "bên cạnh/bên phải" vì mobile xếp dọc.
Cấu trúc .yesno chuẩn (main.js cần): hai `<section class="yesno" data-group="yes|no">` mỗi cái có `<h3 class="yesno-head">` riêng — xem index.html.
