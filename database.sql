-- ============================================================
-- SHANGHAI KARAOKE — database MySQL
-- Import: phpMyAdmin > Import > chọn file này
--         hoặc: mysql -u <user> -p < database.sql
-- Charset utf8mb4 để lưu đúng tiếng Việt + emoji.
-- Dữ liệu seed khớp với data/site.js hiện tại của website.
-- ============================================================

CREATE DATABASE IF NOT EXISTS shanghai_ktv
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shanghai_ktv;

-- ---------- Cài đặt chung (khớp chuẩn Admin 8.0 của TEKORA) ----------
CREATE TABLE IF NOT EXISTS site_settings (
  `key`   VARCHAR(100) NOT NULL PRIMARY KEY,
  `value` TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO site_settings (`key`, `value`) VALUES
  ('site_name',     'SHANGHAI KARAOKE'),
  ('site_title',    'SHANGHAI KARAOKE | Karaoke Trung Sơn'),
  ('address',       '111 Đ. số 9A, Khu dân cư Trung Sơn, Bình Chánh, TP.HCM'),
  ('hotline',       '0706 847 286'),
  ('email',         'Shanghai@gmail.com'),
  ('working_hours', '10:00 – 04:00 hằng ngày'),
  ('logo_path',     '/images/logo.jpg')
ON DUPLICATE KEY UPDATE `value` = VALUES(`value`);

-- ---------- Chi nhánh ----------
CREATE TABLE IF NOT EXISTS branches (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(150) NOT NULL,
  address    VARCHAR(255) NOT NULL,
  hotline    VARCHAR(30)  NULL,
  image      VARCHAR(255) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed chống trùng khi import lại file (kiểm tra theo ảnh chi nhánh)
INSERT INTO branches (name, address, hotline, image, sort_order)
SELECT 'CN SHANGHAI 1', '111 Đ. số 9A, Khu dân cư Trung Sơn, Bình Chánh, TP.HCM', '0706 847 286', '/images/branch-1.jpg', 1
WHERE NOT EXISTS (SELECT 1 FROM branches WHERE image = '/images/branch-1.jpg');
INSERT INTO branches (name, address, hotline, image, sort_order)
SELECT 'CN SHANGHAI 2', '111 Đ. số 9A, Khu dân cư Trung Sơn, Bình Chánh, TP.HCM', '0706 847 286', '/images/branch-2.jpg', 2
WHERE NOT EXISTS (SELECT 1 FROM branches WHERE image = '/images/branch-2.jpg');
INSERT INTO branches (name, address, hotline, image, sort_order)
SELECT 'CN SHANGHAI 2', '111 Đ. số 9A, Khu dân cư Trung Sơn, Bình Chánh, TP.HCM', '0706 847 286', '/images/branch-3.jpg', 3
WHERE NOT EXISTS (SELECT 1 FROM branches WHERE image = '/images/branch-3.jpg');
INSERT INTO branches (name, address, hotline, image, sort_order)
SELECT 'CN SHANGHAI 2', '111 Đ. số 9A, Khu dân cư Trung Sơn, Bình Chánh, TP.HCM', '0706 847 286', '/images/branch-4.jpg', 4
WHERE NOT EXISTS (SELECT 1 FROM branches WHERE image = '/images/branch-4.jpg');

-- ---------- Hạng phòng (kèm bảng giá) ----------
CREATE TABLE IF NOT EXISTS rooms (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug        VARCHAR(150) NOT NULL UNIQUE,
  name        VARCHAR(150) NOT NULL,
  capacity    VARCHAR(50)  NULL COMMENT 'Sức chứa, ví dụ: 10 – 15 khách',
  price       DECIMAL(12,0) NULL COMMENT 'Giá phòng/giờ (VNĐ), NULL = Liên hệ',
  price_note  VARCHAR(255) NULL,
  description TEXT NULL,
  image       VARCHAR(255) NULL,
  thumb       VARCHAR(255) NULL,
  sort_order  INT NOT NULL DEFAULT 0,
  is_active   TINYINT(1) NOT NULL DEFAULT 1,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO rooms (slug, name, capacity, price, price_note, description, image, thumb, sort_order) VALUES
  ('phong-ct01', 'PHÒNG CT01', '10 – 15 khách', NULL, 'Phong cách Hoa, bàn DJ, LED đổi màu theo nhạc',
   'Không gian của Phòng CT01 được chăm chút theo phong cách Hoa đặc trưng của hệ thống: tông màu ấm, họa tiết phương Đông và ánh sáng được bố trí như một sân khấu thu nhỏ. Tường và trần LED đổi màu theo nhịp nhạc, màn hình lớn giúp lời bài hát hiển thị rõ ràng, khu vực bàn DJ tạo điểm nhấn cho cả căn phòng. Mỗi bài hát vang lên, ánh sáng lại chuyển động theo giai điệu, khiến người hát có cảm giác đang biểu diễn thật...',
   '/images/room-main.jpg', '/images/room-thumb-1.jpg', 1),
  ('phong-ct02', 'PHÒNG CT02', '8 – 12 khách', NULL, 'Tông tím neon, phù hợp nhóm bạn trẻ',
   'Phòng CT02 mang tông tím neon huyền ảo, hệ thống đèn trần đổi màu theo nhạc, sofa da êm ái và màn hình LED sắc nét — không gian lý tưởng cho nhóm bạn trẻ yêu thích sự sôi động.',
   '/images/room-thumb-2.jpg', '/images/room-thumb-2.jpg', 2),
  ('phong-ct03', 'PHÒNG CT03', '15 – 20 khách', NULL, 'Họa tiết vàng đen, tiệc sinh nhật – công ty',
   'Phòng CT03 sang trọng với họa tiết vàng đen, bàn DJ riêng và không gian rộng rãi cho tiệc sinh nhật, họp mặt công ty hay những buổi liên hoan đông người.',
   '/images/room-thumb-3.jpg', '/images/room-thumb-3.jpg', 3),
  ('phong-ct04', 'PHÒNG CT04', '20 – 30 khách', NULL, 'Phòng lớn nhất, sân khấu mini, sàn LED',
   'Phòng CT04 là phòng lớn nhất hệ thống với tông đỏ quyền lực, sàn LED phát sáng và sân khấu mini — nơi những bữa tiệc hoành tráng nhất tại Shanghai diễn ra.',
   '/images/room-thumb-4.jpg', '/images/room-thumb-4.jpg', 4)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ---------- Tin tức & sự kiện ----------
CREATE TABLE IF NOT EXISTS news_posts (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug         VARCHAR(200) NOT NULL UNIQUE,
  title        VARCHAR(255) NOT NULL,
  excerpt      TEXT NULL,
  content      LONGTEXT NULL,
  image        VARCHAR(255) NULL,
  published_at DATETIME NULL,
  is_active    TINYINT(1) NOT NULL DEFAULT 1,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO news_posts (slug, title, excerpt, image, published_at) VALUES
  ('top-10-quan-karaoke-hot-nhat-sai-gon',
   'TOP 10 QUÁN KARAOKE HOT NHẤT Ở SÀI GÒN VỚI DỊCH VỤ ĐA DẠNG',
   'Là một đoạn văn bản giả, được dùng vào việc trình bày và dàn trang phục vụ cho in ấn. Lorem ipsum ...',
   '/images/news-main.jpg', '2026-12-14 10:00:00'),
  ('khong-gian-ktv-chuan-thuong-hai',
   'TOP 10 QUÁN KARAOKE HOT NHẤT Ở SÀI GÒN VỚI DỊCH VỤ ĐA DẠNG',
   'Là một đoạn văn bản giả, được dùng vào việc trình bày và dàn trang phục vụ cho in ấn. Lorem ipsum ...',
   '/images/about-main.jpg', '2026-12-02 10:00:00'),
  ('uu-dai-dat-phong-thang-12',
   'TOP 10 QUÁN KARAOKE HOT NHẤT Ở SÀI GÒN VỚI DỊCH VỤ ĐA DẠNG',
   'Là một đoạn văn bản giả, được dùng vào việc trình bày và dàn trang phục vụ cho in ấn. Lorem ipsum ...',
   '/images/branch-1.jpg', '2026-12-25 10:00:00')
ON DUPLICATE KEY UPDATE title = VALUES(title);

-- ---------- Album ảnh ----------
CREATE TABLE IF NOT EXISTS album_photos (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  image      VARCHAR(255) NOT NULL,
  caption    VARCHAR(255) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed chống trùng khi import lại file (kiểm tra theo đường dẫn ảnh)
INSERT INTO album_photos (image, sort_order) SELECT '/images/album-1.jpg', 1 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/album-1.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/album-2.jpg', 2 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/album-2.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/album-3.jpg', 3 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/album-3.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/album-4.jpg', 4 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/album-4.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/album-5.jpg', 5 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/album-5.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/album-6.jpg', 6 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/album-6.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/album-7.jpg', 7 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/album-7.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/album-8.jpg', 8 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/album-8.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/about-main.jpg', 9 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/about-main.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/branch-2.jpg', 10 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/branch-2.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/room-main.jpg', 11 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/room-main.jpg');
INSERT INTO album_photos (image, sort_order) SELECT '/images/news-main.jpg', 12 WHERE NOT EXISTS (SELECT 1 FROM album_photos WHERE image = '/images/news-main.jpg');

-- ---------- Đặt phòng / liên hệ (form trên web ghi vào đây) ----------
CREATE TABLE IF NOT EXISTS bookings (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(150) NOT NULL,
  phone       VARCHAR(30)  NOT NULL,
  guests      INT NULL,
  booking_at  DATETIME NULL,
  room_name   VARCHAR(150) NULL,
  note        TEXT NULL,
  status      ENUM('new','confirmed','cancelled','done') NOT NULL DEFAULT 'new',
  is_read     TINYINT(1) NOT NULL DEFAULT 0,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_bookings_created (created_at),
  INDEX idx_bookings_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------- Tài khoản admin (mật khẩu lưu dạng bcrypt hash) ----------
CREATE TABLE IF NOT EXISTS admin_users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  display_name  VARCHAR(150) NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
-- Tạo admin: sinh hash bằng Node rồi bỏ dấu -- ở dòng dưới và thay hash:
-- node -e "console.log(require('bcryptjs').hashSync('MAT_KHAU_CUA_ANH',10))"
-- INSERT INTO admin_users (username, password_hash, display_name)
-- VALUES ('admin', '$2b$10$THAY_BANG_HASH_THAT', 'Quản trị viên');

-- ---------- Thống kê truy cập (chuẩn TEKORA) ----------
CREATE TABLE IF NOT EXISTS visitor_logs (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ip         VARCHAR(45)  NULL,
  user_agent VARCHAR(500) NULL,
  browser    VARCHAR(50)  NULL,
  device     VARCHAR(50)  NULL,
  page       VARCHAR(255) NULL,
  visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_visitor_time (visited_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
