// Khôi phục ảnh từ assets/images/*.b64.txt -> public/images/
// Chạy sau khi git pull: npm run images
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'assets', 'images');
const dst = path.join(__dirname, '..', 'public', 'images');
fs.mkdirSync(dst, { recursive: true });
let n = 0;
for (const f of fs.readdirSync(src)) {
    if (!f.endsWith('.b64.txt')) continue;
    const name = f.replace(/\.b64\.txt$/, '');
    fs.writeFileSync(path.join(dst, name), Buffer.from(fs.readFileSync(path.join(src, f), 'utf8'), 'base64'));
    n++;
}
console.log('Đã khôi phục ' + n + ' ảnh vào public/images');
