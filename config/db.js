const mysql = require('mysql2');

// Connection pool thay cho 1 kết nối duy nhất:
// - Nhiều truy vấn chạy song song (khách + admin + session) không xếp hàng chờ nhau.
// - Một kết nối chết (MySQL restart/chớp mạng) pool tự thay kết nối mới,
//   không còn cảnh toàn site "Lỗi database" tới khi restart app như bản cũ.
// API giữ nguyên db.query(sql, params, callback) nên models không phải sửa.
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER,
    password: process.env.DB_PASS || process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: parseInt(process.env.DB_POOL_LIMIT || '10', 10),
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
    charset: 'utf8mb4'
});

pool.on('error', (err) => {
    console.error('MySQL pool lỗi:', err && err.code, err && err.message);
});

// Kiểm tra kết nối lúc khởi động (không chặn app nếu DB chưa sẵn sàng,
// pool sẽ tự kết nối lại ở truy vấn sau).
pool.query('SELECT 1', (err) => {
    if (err) console.error('Chưa kết nối được MySQL:', err.code, err.message);
    else console.log('Kết nối MySQL thành công (pool)');
});

module.exports = pool;
