// Cache bộ nhớ đơn giản có hạn dùng (TTL) cho dữ liệu ít thay đổi
// như settings, popup — tránh truy vấn DB ở mọi lượt xem trang.
// Dùng: const v = await cache.wrap('settings', 60000, () => SettingsModel.getAll());
// Khi admin lưu thay đổi, gọi cache.clear('settings') để áp dụng ngay.
const store = new Map();

function get(key) {
    const hit = store.get(key);
    if (!hit) return undefined;
    if (Date.now() > hit.expires) {
        store.delete(key);
        return undefined;
    }
    return hit.value;
}

function set(key, value, ttlMs) {
    store.set(key, { value, expires: Date.now() + ttlMs });
    return value;
}

async function wrap(key, ttlMs, loader) {
    const hit = get(key);
    if (hit !== undefined) return hit;
    const value = await loader();
    return set(key, value, ttlMs);
}

function clear(key) {
    if (key) store.delete(key);
    else store.clear();
}

module.exports = { get, set, wrap, clear };
