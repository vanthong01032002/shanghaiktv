# SHANGHAI KARAOKE — website theo bản vẽ design11

Dựng trên nền tảng TEKORA đã nâng cấp (15/12/2026): Express 5 + EJS,
helmet, nén gzip, cache file tĩnh 7 ngày, chặn POST khác origin (CSRF),
giới hạn gửi form 10 lần/15 phút. `config/db.js` (connection pool) và
`lib/cache.js` đã sẵn để gắn Admin 8.0 + MySQL khi triển khai thật;
hiện nội dung nằm ở `data/site.js`, đặt phòng lưu `data/bookings.json`.
Database MySQL: file `database.sql` (8 bảng + dữ liệu mẫu khớp `data/site.js`) — import bằng phpMyAdmin hoặc `mysql -u <user> -p < database.sql`, rồi điền thông tin DB vào `.env`.

## Chạy
```bash
npm install --omit=dev
npm start          # http://localhost:3000 (đổi bằng biến PORT)
```
Deploy cPanel: Setup Node.js App, startup file `app.js`, đặt `NODE_ENV=production`.
Sửa CSS nhớ tăng `?v=` trong `views/partials/header.ejs`.

## Trang
- `/` trang chủ theo bản vẽ (hero QR, về chúng tôi, chuỗi chi nhánh, danh mục phòng,
  đặt phòng, album, video TikTok, tin tức)
- `/gioi-thieu` · `/hang-phong` + `/hang-phong/<slug>` · `/bang-gia`
- `/album` · `/tin-tuc` + `/tin-tuc/<slug>` · `/lien-he`

## Nhận diện (trích từ bản vẽ)
- Màu: nền `#000208`, neon `#2fb9ff`, xanh dương `#0057ff`, vàng `#f5c542/#ffd968`
- Phông: Chakra Petch (tiêu đề tương lai) + Playfair Display (tiêu đề vàng) + Be Vietnam Pro
- Ảnh cắt trực tiếp từ file bản vẽ design11 (logo, phòng, album, QR, cổng, rồng)
