// Lớp dữ liệu: ưu tiên MySQL (bảng trong database.sql), cache 60 giây.
// DB chưa cấu hình / mất kết nối -> tự dùng dữ liệu mẫu data/site.js,
// web không sập. Đặt phòng: ghi MySQL, lỗi thì ghi data/bookings.json.
const fs = require('fs');
const path = require('path');
const cache = require('./cache');
const fallback = require('../data/site');

let pool = null;
if (process.env.DB_HOST && process.env.DB_USER && process.env.DB_NAME) {
    pool = require('../config/db').promise();
} else {
    console.log('Chưa cấu hình DB_* trong .env — dùng dữ liệu mẫu data/site.js');
}

const fmtPrice = (v) => (v === null || v === undefined || v === '')
    ? 'Liên hệ'
    : Number(v).toLocaleString('vi-VN') + 'đ/giờ';

async function loadFromDb() {
    const [settings] = await pool.query('SELECT `key`, `value` FROM site_settings');
    const s = Object.fromEntries(settings.map((r) => [r.key, r.value]));
    const site = {
        ...fallback.site,
        name: s.site_name || fallback.site.name,
        address: s.address || fallback.site.address,
        hotline: s.hotline || fallback.site.hotline,
        hotlineRaw: (s.hotline || fallback.site.hotline).replace(/\D/g, ''),
        email: s.email || fallback.site.email,
        hours: s.working_hours || fallback.site.hours
    };
    const [branchRows] = await pool.query(
        'SELECT name, address, image FROM branches WHERE is_active=1 ORDER BY sort_order, id');
    const [roomRows] = await pool.query(
        'SELECT slug, name, capacity, price, price_note, description, image, thumb FROM rooms WHERE is_active=1 ORDER BY sort_order, id');
    const [newsRows] = await pool.query(
        'SELECT slug, title, excerpt, content, image, published_at FROM news_posts WHERE is_active=1 ORDER BY published_at DESC, id DESC');
    const [albumRows] = await pool.query(
        'SELECT image FROM album_photos WHERE is_active=1 ORDER BY sort_order, id');

    const rooms = roomRows.map((r) => ({
        slug: r.slug, name: r.name, image: r.image, thumb: r.thumb || r.image,
        capacity: r.capacity, price: fmtPrice(r.price), desc: r.description || ''
    }));
    return {
        site,
        branches: branchRows.length ? branchRows : fallback.branches,
        rooms: rooms.length ? rooms : fallback.rooms,
        priceRows: roomRows.length
            ? roomRows.map((r) => ({ room: r.name, capacity: r.capacity, note: r.price_note || '', price: fmtPrice(r.price) }))
            : fallback.priceRows,
        news: newsRows.length ? newsRows.map((n) => {
            const d = n.published_at ? new Date(n.published_at) : new Date();
            return {
                slug: n.slug, title: n.title, excerpt: n.excerpt || '', content: n.content || '',
                image: n.image,
                day: String(d.getDate()).padStart(2, '0'),
                month: 'Tháng ' + (d.getMonth() + 1) + ', ' + d.getFullYear()
            };
        }) : fallback.news,
        album: albumRows.length ? albumRows.map((a) => a.image) : fallback.album
    };
}

async function getContent() {
    if (!pool) return fallback;
    return cache.wrap('site-content', 60000, async () => {
        try {
            return await loadFromDb();
        } catch (err) {
            console.error('Đọc MySQL lỗi, dùng dữ liệu mẫu:', err.code || err.message);
            return fallback;
        }
    });
}

async function saveBooking(body) {
    const booking = {
        name: String(body.name || '').slice(0, 150),
        phone: String(body.phone || '').slice(0, 30),
        guests: parseInt(body.guests, 10) || null,
        booking_at: body.datetime ? String(body.datetime).replace('T', ' ') : null,
        room_name: String(body.room || '').slice(0, 150) || null,
        note: String(body.note || '').slice(0, 2000) || null
    };
    if (pool) {
        try {
            await pool.query(
                'INSERT INTO bookings (name, phone, guests, booking_at, room_name, note) VALUES (?,?,?,?,?,?)',
                [booking.name, booking.phone, booking.guests, booking.booking_at, booking.room_name, booking.note]);
            return 'mysql';
        } catch (err) {
            console.error('Ghi đặt phòng vào MySQL lỗi, chuyển sang file:', err.code || err.message);
        }
    }
    const file = path.join(__dirname, '..', 'data', 'bookings.json');
    let list = [];
    try { list = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* chưa có file */ }
    list.push({ ...booking, created_at: new Date().toISOString() });
    fs.writeFileSync(file, JSON.stringify(list, null, 2));
    return 'file';
}

module.exports = { getContent, saveBooking };
