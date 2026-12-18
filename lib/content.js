const fs=require('fs');const path=require('path');
const FILE=path.join(__dirname,'..','data','content.json');
const base=require('../data/site');
const seed=()=>({
 site:{...base.site,logo:'/images/logo.jpg?v=2',fanpage:'https://www.facebook.com/profile.php?id=61591788777612'},
 slideshow:{video:'',poster:'/images/hero-bg.jpg?v=3',title:'SHANGHAI',subtitle:'Shanghai mở ra không gian giải trí riêng tư, sang trọng và đầy cuốn hút – nơi âm nhạc thăng hoa, ánh sáng mê hoặc và cảm xúc hòa nhịp, mang đến những khoảnh khắc đáng nhớ trong từng cuộc vui.'},
 qrs:[['Shanghai Map','/images/qr-1.jpg',''],['We chat Shanghai','/images/qr-2.jpg',''],['Zalo Shanghai','/images/qr-3.jpg','https://zalo.me/0706847286'],['Shanghai@gmail...','/images/qr-4.jpg','mailto:Shanghai@gmail.com'],['0706847286','/images/qr-5.jpg','tel:0706847286']].map((q,i)=>({id:i+1,label:q[0],image:q[1],link:q[2]})),
 about:{kicker:'VỀ CHÚNG TÔI',title:'SHANGHAI',desc:'Karaoke Shanghai là điểm hẹn giải trí đầy cuốn hút, nơi hội tụ vẻ đẹp sang trọng, không gian hiện đại và những trải nghiệm âm nhạc đầy cảm xúc.',content:'Lấy cảm hứng từ sự hoa lệ và nhịp sống sôi động của Thượng Hải, Shanghai mang đến một phong cách KTV khác biệt, thời thượng và đầy ấn tượng.',image:'/images/about-main.jpg',promoTitle:'ƯU ĐÃI HẤP DẪN',promo:'Đi nhóm 4 người book bàn trước tặng rượu'},
 criteria:[['DỊCH VỤ ĐẲNG CẤP','blue'],['NHIỀU ƯU ĐÃI','gold'],['KTV TUYỂN CHỌN','blue'],['KHÔNG GIAN SANG','gold']].map((c,i)=>({id:i+1,title:c[0],desc:'',icon:'',color:c[1]})),
 branches:base.branches.map((b,i)=>({id:i+1,slug:'chi-nhanh-'+(i+1),name:b.name,address:b.address,hotline:base.site.hotline,image:b.image,desc:'Không gian karaoke sang trọng, âm thanh ánh sáng đẳng cấp tại '+b.address+'.'})),
 rooms:base.rooms.map((r,i)=>({id:i+1,...r})),
 album:base.album.map((a,i)=>({id:i+1,image:a,title:'Album Shanghai '+(i+1)})),
 videos:[1,2,3].map(n=>({id:n,title:'Video TikTok '+n,file:'/videos/tiktok-'+n+'.mp4',poster:'/images/tiktok-'+n+'.jpg'})),
 news:base.news.map((n,i)=>({id:i+1,...n,content:n.excerpt})),
 socials:{facebook:'#',youtube:'#',instagram:'#',tiktok:'#',zalo:'https://zalo.me/0706847286',facebookIcon:'',youtubeIcon:'',instagramIcon:'',tiktokIcon:''}
});
let cache=null;
function load(){if(cache)return cache;try{cache=JSON.parse(fs.readFileSync(FILE,'utf8'))}catch(e){cache=seed();save()}return cache}
function save(){fs.mkdirSync(path.dirname(FILE),{recursive:true});fs.writeFileSync(FILE,JSON.stringify(cache,null,2))}
module.exports={load,save,seed};
