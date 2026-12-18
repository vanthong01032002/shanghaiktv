// Lớp bảo mật dùng chung cho admin:
// 1) Chặn POST/PUT/DELETE vào /admin từ website khác (chống CSRF)
//    bằng cách đối chiếu Origin/Referer với Host của chính site.
//    Form admin không cần thêm token, trình duyệt hiện đại luôn gửi Origin khi POST.
// 2) Giới hạn số lần đăng nhập sai để chống dò mật khẩu.
const { rateLimit } = require('express-rate-limit');

function sameOriginGuard(req, res, next) {
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return next();
    const source = req.headers.origin || req.headers.referer;
    if (!source) return next(); // client không gửi Origin (app/curl nội bộ) — session cookie sameSite vẫn bảo vệ
    let sourceHost;
    try {
        sourceHost = new URL(source).host;
    } catch {
        return next();
    }
    const local = h => /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(h || '');
    if (local(sourceHost) && local(req.headers.host)) return next();
    if (sourceHost !== req.headers.host) {
        return res.status(403).send('Yêu cầu từ website khác đã bị chặn.');
    }
    return next();
}

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Đăng nhập sai quá nhiều lần. Vui lòng thử lại sau 15 phút.'
});

module.exports = { sameOriginGuard, loginLimiter };
