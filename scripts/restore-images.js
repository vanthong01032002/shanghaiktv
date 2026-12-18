// Khôi phục ảnh từ assets/images/*.b64.txt -> public/images/
// Tự chạy khi app khởi động nếu thiếu ảnh; hoặc chạy tay: npm run images
const fs = require('fs');
const path = require('path');

function restoreImages() {
    const src = path.join(__dirname, '..', 'assets', 'images');
    const dst = path.join(__dirname, '..', 'public', 'images');
    if (!fs.existsSync(src)) return 0;
    fs.mkdirSync(dst, { recursive: true });
    let n = 0;
    for (const f of fs.readdirSync(src)) {
        if (!f.endsWith('.b64.txt')) continue;
        const name = f.replace(/\.b64\.txt$/, '');
        fs.writeFileSync(path.join(dst, name), Buffer.from(fs.readFileSync(path.join(src, f), 'utf8'), 'base64'));
        n++;
    }
    const vsrc = path.join(__dirname, '..', 'assets', 'videos');
    const vdst = path.join(__dirname, '..', 'public', 'videos');
    if (fs.existsSync(vsrc)) {
        fs.mkdirSync(vdst, { recursive: true });
        for (const f of fs.readdirSync(vsrc)) {
            if (!f.endsWith('.b64.txt')) continue;
            const name = f.replace(/\.b64\.txt$/, '');
            fs.writeFileSync(path.join(vdst, name), Buffer.from(fs.readFileSync(path.join(vsrc, f), 'utf8'), 'base64'));
            n++;
        }
    }
    return n;
}

if (require.main === module) {
    console.log('Đã khôi phục ' + restoreImages() + ' ảnh vào public/images');
}
module.exports = { restoreImages };
