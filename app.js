require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const helmet = require('helmet');
const compression = require('compression');
const { sameOriginGuard, loginLimiter } = require('./apps/middleware/security');
const { site, branches, rooms, news, album, priceRows } = require('./data/site');

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(compression());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d', etag: true }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(sameOriginGuard);

app.use((req, res, next) => {
    res.locals.site = site;
    res.locals.path = req.path;
    next();
});

const page = (view, title, extra = {}) => (req, res) =>
    res.render(view, { title, branches, rooms, news, album, priceRows, ...extra });

app.get('/', page('home', 'SHANGHAI KARAOKE | Karaoke Trung Sơn'));
app.get('/gioi-thieu', page('about', 'Giới thiệu | SHANGHAI KARAOKE'));
app.get('/hang-phong', page('rooms', 'Hạng phòng | SHANGHAI KARAOKE'));
app.get('/hang-phong/:slug', (req, res) => {
    const room = rooms.find((r) => r.slug === req.params.slug);
    if (!room) return res.status(404).render('404', { title: 'Không tìm thấy trang' });
    res.render('room-detail', { title: room.name + ' | SHANGHAI KARAOKE', room, rooms });
});
app.get('/bang-gia', page('pricing', 'Bảng giá | SHANGHAI KARAOKE'));
app.get('/album', page('album', 'Album ảnh | SHANGHAI KARAOKE'));
app.get('/tin-tuc', page('news', 'Tin tức & Sự kiện | SHANGHAI KARAOKE'));
app.get('/tin-tuc/:slug', (req, res) => {
    const post = news.find((n) => n.slug === req.params.slug);
    if (!post) return res.status(404).render('404', { title: 'Không tìm thấy trang' });
    res.render('news-detail', { title: post.title + ' | SHANGHAI KARAOKE', post, news });
});
app.get('/lien-he', page('contact', 'Liên hệ đặt phòng | SHANGHAI KARAOKE'));

// Nhận đặt phòng / liên hệ — lưu vào data/bookings.json (gắn Admin 8.0 + MySQL khi triển khai thật)
app.post('/dat-phong', loginLimiter, (req, res) => {
    const file = path.join(__dirname, 'data', 'bookings.json');
    let list = [];
    try { list = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* chưa có file */ }
    list.push({ ...req.body, created_at: new Date().toISOString() });
    fs.writeFileSync(file, JSON.stringify(list, null, 2));
    res.redirect('/lien-he?success=1');
});

app.use((req, res) => res.status(404).render('404', { title: 'Không tìm thấy trang' }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    console.error('Lỗi server:', (err && err.stack) || err);
    if (!res.headersSent) res.status(500).send('Đã xảy ra lỗi. Vui lòng thử lại sau.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('SHANGHAI KARAOKE chạy tại http://localhost:' + PORT));
