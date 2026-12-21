require('dotenv').config();
const express = require('express');
const path = require('path');
const helmet = require('helmet');
const compression = require('compression');
const { sameOriginGuard, loginLimiter } = require('./apps/middleware/security');
// Thiếu ảnh (mới git pull) thì tự khôi phục từ assets/images trước khi phục vụ
try {
    const n = require('./scripts/restore-images').restoreImages();
    if (n) console.log('Đã đồng bộ ' + n + ' ảnh vào public/images');
} catch (e) { console.error('Khôi phục ảnh lỗi:', e.message); }
const repo = require('./lib/repo');
const contentStore = require('./lib/content');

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

app.use(async (req, res, next) => {
    try {
        const c = contentStore.load();
        req.content = { ...c, site: c.site, priceRows: c.rooms.map(r=>({room:r.name,capacity:r.capacity,note:r.desc,price:r.price})) };
        res.locals.site = c.site; res.locals.content = c;
    } catch (err) { next(err); return; }
    res.locals.path = req.path;
    next();
});

const page = (view, title, seoKey) => (req, res) => {
    const { branches, rooms, news, album, priceRows } = req.content;
    const seo = (req.content.seopages || {})[seoKey] || {};
    res.locals.seo = seo;
    res.render(view, { title: seo.title || title, branches, rooms, news, album, priceRows });
};

app.get('/', (req,res)=>res.render('coming-soon'));
app.get('/index', page('home', 'SHANGHAI KARAOKE | Karaoke Trung Sơn', 'home'));
app.get('/gioi-thieu', page('about', 'Giới thiệu | SHANGHAI KARAOKE', 'about'));
app.get('/hang-phong', page('rooms', 'Hạng phòng | SHANGHAI KARAOKE', 'rooms'));
app.get('/hang-phong/:slug', (req, res) => {
    const { rooms } = req.content;
    const room = rooms.find((r) => r.slug === req.params.slug);
    if (!room) return res.status(404).render('404', { title: 'Không tìm thấy trang' });
    res.render('room-detail', { title: room.name + ' | SHANGHAI KARAOKE', room, rooms });
});
app.get('/bang-gia', page('pricing', 'Bảng giá | SHANGHAI KARAOKE', 'pricing'));
app.get('/album', page('album', 'Album ảnh | SHANGHAI KARAOKE', 'album'));
app.get('/tin-tuc', page('news', 'Tin tức & Sự kiện | SHANGHAI KARAOKE', 'news'));
app.get('/tin-tuc/:slug', (req, res) => {
    const { news } = req.content;
    const post = news.find((n) => n.slug === req.params.slug);
    if (!post) return res.status(404).render('404', { title: 'Không tìm thấy trang' });
    res.render('news-detail', { title: post.title + ' | SHANGHAI KARAOKE', post, news });
});
app.get('/lien-he', page('contact', 'Liên hệ đặt phòng | SHANGHAI KARAOKE', 'contact'));
app.get('/chi-nhanh/:slug', (req,res)=>{const b=req.content.branches.find(x=>x.slug===req.params.slug);if(!b)return res.status(404).render('404',{title:'Không tìm thấy trang'});res.render('branch-detail',{title:b.name+' | SHANGHAI KARAOKE',branch:b,branches:req.content.branches,rooms:req.content.rooms,news:req.content.news,album:req.content.album,priceRows:req.content.priceRows})});
app.use('/admin', require('./apps/admin'));

// Nhận đặt phòng / liên hệ — ghi thẳng bảng bookings trong MySQL,
// DB chưa sẵn sàng thì dự phòng data/bookings.json (không mất khách).
app.post('/dang-ky-nhan-tin',(req,res)=>{const ct=require('./lib/content');const c=ct.load();c.subscribers=c.subscribers||[];const email=(req.body.email||'').trim();if(email&&!c.subscribers.some(x=>x.email===email))c.subscribers.push({id:Math.max(0,...c.subscribers.map(x=>x.id||0))+1,email,phone:req.body.phone||'',date:new Date().toLocaleString('vi-VN')});ct.save();res.redirect('/?nhantin=1')});
app.post('/dat-phong', loginLimiter, async (req, res, next) => {
    try {
        await repo.saveBooking(req.body);
        res.redirect('/lien-he?success=1');
    } catch (err) { next(err); }
});

app.use((req, res) => res.status(404).render('404', { title: 'Không tìm thấy trang' }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    console.error('Lỗi server:', (err && err.stack) || err);
    if (!res.headersSent) res.status(500).send('Đã xảy ra lỗi. Vui lòng thử lại sau.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('SHANGHAI KARAOKE chạy tại http://localhost:' + PORT));
