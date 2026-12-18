const site = {
    name: 'SHANGHAI KARAOKE',
    address: '111 Đ. số 9A, Khu dân cư Trung Sơn, Bình Chánh, TP.HCM',
    hotline: '0706 847 286',
    hotlineRaw: '0706847286',
    email: 'Shanghai@gmail.com',
    hours: '10:00 – 04:00 hằng ngày'
};

const branches = [
    { name: 'SHANGHAI KTV', address: '111 Đường số 9A, KDC Trung Sơn, Bình Hưng, TP.HCM', image: '/images/branch-1.jpg' },
    { name: 'VIPCenter', address: '141 Đường số 9A, KDC Trung Sơn, Bình Hưng, TP.HCM', image: '/images/branch-vipcenter.webp' },
    { name: 'DRAGONPALACE', address: '151 Đường số 9A, KDC Trung Sơn, Bình Hưng, TP.HCM', image: '/images/branch-dragonpalace.webp' },
    { name: 'MATRIX KTV', address: '124 Đường số 9A, KDC Trung Sơn, Bình Hưng, TP.HCM', image: '/images/branch-matrix.webp' },
    { name: 'MONACO KTV', address: '130 Đường số 9A, KDC Trung Sơn, Bình Hưng, TP.HCM', image: '/images/branch-monaco.webp' },
    { name: 'BOSS VILLA', address: '132 Đường số 9A, KDC Trung Sơn, Bình Hưng, TP.HCM', image: '/images/branch-boss-villa.webp' },
    { name: 'GÀ CỬU LONG KTV', address: '12-14 Đường số 9A, KDC Trung Sơn, Bình Hưng, TP.HCM', image: '/images/branch-2.jpg' }
];

const rooms = [
    {
        slug: 'phong-ct01', name: 'PHÒNG CT01', image: '/images/room-main.jpg', thumb: '/images/room-thumb-1.jpg',
        capacity: '10 – 15 khách', price: 'Liên hệ',
        desc: 'Không gian của Phòng CT01 được chăm chút theo phong cách Hoa đặc trưng của hệ thống: tông màu ấm, họa tiết phương Đông và ánh sáng được bố trí như một sân khấu thu nhỏ. Tường và trần LED đổi màu theo nhịp nhạc, màn hình lớn giúp lời bài hát hiển thị rõ ràng, khu vực bàn DJ tạo điểm nhấn cho cả căn phòng. Mỗi bài hát vang lên, ánh sáng lại chuyển động theo giai điệu, khiến người hát có cảm giác đang biểu diễn thật...'
    },
    {
        slug: 'phong-ct02', name: 'PHÒNG CT02', image: '/images/room-thumb-2.jpg', thumb: '/images/room-thumb-2.jpg',
        capacity: '8 – 12 khách', price: 'Liên hệ',
        desc: 'Phòng CT02 mang tông tím neon huyền ảo, hệ thống đèn trần đổi màu theo nhạc, sofa da êm ái và màn hình LED sắc nét — không gian lý tưởng cho nhóm bạn trẻ yêu thích sự sôi động.'
    },
    {
        slug: 'phong-ct03', name: 'PHÒNG CT03', image: '/images/room-thumb-3.jpg', thumb: '/images/room-thumb-3.jpg',
        capacity: '15 – 20 khách', price: 'Liên hệ',
        desc: 'Phòng CT03 sang trọng với họa tiết vàng đen, bàn DJ riêng và không gian rộng rãi cho tiệc sinh nhật, họp mặt công ty hay những buổi liên hoan đông người.'
    },
    {
        slug: 'phong-ct04', name: 'PHÒNG CT04', image: '/images/room-thumb-4.jpg', thumb: '/images/room-thumb-4.jpg',
        capacity: '20 – 30 khách', price: 'Liên hệ',
        desc: 'Phòng CT04 là phòng lớn nhất hệ thống với tông đỏ quyền lực, sàn LED phát sáng và sân khấu mini — nơi những bữa tiệc hoành tráng nhất tại Shanghai diễn ra.'
    }
];

const news = [
    { slug: 'top-10-quan-karaoke-hot-nhat-sai-gon', day: '14', month: 'Tháng 12, 2026', title: 'TOP 10 QUÁN KARAOKE HOT NHẤT Ở SÀI GÒN VỚI DỊCH VỤ ĐA DẠNG', excerpt: 'Là một đoạn văn bản giả, được dùng vào việc trình bày và dàn trang phục vụ cho in ấn. Lorem ipsum ...', image: '/images/news-main.jpg' },
    { slug: 'khong-gian-ktv-chuan-thuong-hai', day: '02', month: 'Tháng 12, 2026', title: 'TOP 10 QUÁN KARAOKE HOT NHẤT Ở SÀI GÒN VỚI DỊCH VỤ ĐA DẠNG', excerpt: 'Là một đoạn văn bản giả, được dùng vào việc trình bày và dàn trang phục vụ cho in ấn. Lorem ipsum ...', image: '/images/about-main.jpg' },
    { slug: 'uu-dai-dat-phong-thang-12', day: '25', month: 'Tháng 12, 2026', title: 'TOP 10 QUÁN KARAOKE HOT NHẤT Ở SÀI GÒN VỚI DỊCH VỤ ĐA DẠNG', excerpt: 'Là một đoạn văn bản giả, được dùng vào việc trình bày và dàn trang phục vụ cho in ấn. Lorem ipsum ...', image: '/images/branch-1.jpg' }
];

const album = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => '/images/album-' + n + '.jpg');

const priceRows = [
    { room: 'PHÒNG CT01', capacity: '10 – 15 khách', note: 'Phong cách Hoa, bàn DJ, LED đổi màu theo nhạc', price: 'Liên hệ' },
    { room: 'PHÒNG CT02', capacity: '8 – 12 khách', note: 'Tông tím neon, phù hợp nhóm bạn trẻ', price: 'Liên hệ' },
    { room: 'PHÒNG CT03', capacity: '15 – 20 khách', note: 'Họa tiết vàng đen, tiệc sinh nhật – công ty', price: 'Liên hệ' },
    { room: 'PHÒNG CT04', capacity: '20 – 30 khách', note: 'Phòng lớn nhất, sân khấu mini, sàn LED', price: 'Liên hệ' }
];

module.exports = { site, branches, rooms, news, album, priceRows };
