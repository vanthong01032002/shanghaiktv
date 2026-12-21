const express=require('express');const crypto=require('crypto');const path=require('path');const fs=require('fs');
const multer=require('multer');const content=require('../lib/content');
const {loginLimiter}=require('./middleware/security');
const router=express.Router();
const SECRET=process.env.SESSION_SECRET||'shanghai-tekora-admin-secret';
const sign=v=>crypto.createHmac('sha256',SECRET).update(v).digest('hex');
const authed=req=>{const c=(req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith('admin='));if(!c)return false;const v=c.slice(6);const [u,s]=v.split('.');return u&&s===sign(u)};
const guard=(req,res,next)=>authed(req)?next():res.redirect('/admin/login');
const upDir=path.join(__dirname,'..','public','uploads');fs.mkdirSync(upDir,{recursive:true});
const upload=multer({storage:multer.diskStorage({destination:upDir,filename:(req,file,cb)=>cb(null,Date.now()+'-'+file.originalname.replace(/[^\w.\-]/g,'_'))}),limits:{fileSize:200*1024*1024}});
const fileUrl=f=>f?'/uploads/'+f.filename:null;
const slugify=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||('muc-'+Date.now());
const MODULES={
 qrs:{label:'Thẻ QR Slideshow',fields:[['label','Mô tả QR'],['link','Link khi bấm'],['image','Hình QR','file']]},
 criteria:{label:'Tiêu chí',fields:[['title','Tiêu đề'],['desc','Mô tả','textarea'],['icon','Hình icon','file'],['color','Màu (blue/gold)']]},
 branches:{label:'Chuỗi chi nhánh',fields:[['name','Tên chi nhánh'],['address','Địa chỉ'],['hotline','Hotline'],['desc','Mô tả trang trong','textarea'],['image','Hình ảnh','file']]},
 rooms:{label:'Danh mục phòng',fields:[['name','Tên phòng'],['capacity','Sức chứa'],['price','Giá'],['desc','Mô tả ngắn','textarea'],['content','Nội dung bài viết','textarea'],['image','Hình ảnh','file']]},
 album:{label:'Album ảnh',fields:[['title','Tiêu đề'],['image','Hình ảnh','file']]},
 videos:{label:'Video TikTok (MP4/MP3)',fields:[['title','Tiêu đề'],['file','File MP4/MP3','file'],['poster','Ảnh bìa','file']]},
 subscribers:{label:'Đăng ký nhận tin',fields:[['email','Email'],['phone','Số điện thoại'],['date','Ngày đăng ký']]},
 news:{label:'Tin tức',fields:[['title','Tiêu đề'],['day','Ngày (14)'],['month','Tháng (Tháng 12, 2026)'],['excerpt','Mô tả ngắn','textarea'],['content','Nội dung','textarea'],['image','Hình ảnh','file']]}
};
const loginAttempts=new Map();
router.get('/login',(req,res)=>res.render('admin/login',{error:req.query.error?decodeURIComponent(req.query.error):null}));
router.post('/login',(req,res)=>{
 const u=process.env.ADMIN_USER||'admin',p=process.env.ADMIN_PASS||'Admin@123';
 const key=(req.ip||'')+'|'+(req.body.username||'');const now=Date.now();let rec=loginAttempts.get(key);
 if(rec&&rec.lockUntil>now){const m=Math.ceil((rec.lockUntil-now)/60000);return res.redirect('/admin/login?error='+encodeURIComponent('Tài khoản đã bị khóa do đăng nhập sai 5 lần. Vui lòng thử lại sau '+m+' phút.'))}
 if(req.body.username===u&&req.body.password===p){loginAttempts.delete(key);res.setHeader('Set-Cookie','admin='+u+'.'+sign(u)+'; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax');return res.redirect('/admin')}
 rec=rec||{count:0,lockUntil:0};rec.count++;
 if(rec.count>=5){rec.lockUntil=now+15*60000;rec.count=0;loginAttempts.set(key,rec);return res.redirect('/admin/login?error='+encodeURIComponent('Đăng nhập sai 5 lần. Tài khoản đã bị khóa 15 phút.'))}
 loginAttempts.set(key,rec);
 res.redirect('/admin/login?error='+encodeURIComponent('Sai tài khoản hoặc mật khẩu. Bạn còn '+(5-rec.count)+' lần thử, sai đủ 5 lần sẽ bị khóa 15 phút.'))});
router.get('/logout',(req,res)=>{res.setHeader('Set-Cookie','admin=; HttpOnly; Path=/; Max-Age=0');res.redirect('/admin/login')});
router.use(guard);
router.get('/',(req,res)=>{const c=content.load();res.render('admin/dashboard',{c,modules:MODULES,msg:req.query.msg})});
for(const [key,mod] of Object.entries(MODULES)){
 router.get('/'+key,(req,res)=>res.render('admin/list',{key,mod,items:content.load()[key],msg:req.query.msg}));
 router.get('/'+key+'/new',(req,res)=>res.render('admin/form',{key,mod,item:{}}));
 router.get('/'+key+'/:id/edit',(req,res)=>{const item=content.load()[key].find(x=>x.id==req.params.id);if(!item)return res.redirect('/admin/'+key);res.render('admin/form',{key,mod,item})});
 router.post('/'+key+'/save',upload.any(),(req,res)=>{
   const c=content.load();const id=req.body.id?Number(req.body.id):null;
   let item=id?c[key].find(x=>x.id===id):null;
   if(!item){item={id:Math.max(0,...c[key].map(x=>x.id))+1};c[key].push(item)}
   for(const [f] of mod.fields){const file=(req.files||[]).find(x=>x.fieldname===f);if(file)item[f]=fileUrl(file);else if(req.body[f]!==undefined&&req.body[f]!=='')item[f]=req.body[f]}
   if(key==='branches'&&!item.slug)item.slug=slugify(item.name);
   if(key==='rooms'){item.slug=item.slug||slugify(item.name);item.thumb=item.image}
   if(key==='news'&&!item.slug)item.slug=slugify(item.title);
   content.save();res.redirect('/admin/'+key+'?msg=Đã lưu')});
 router.post('/'+key+'/:id/delete',(req,res)=>{const c=content.load();c[key]=c[key].filter(x=>x.id!=req.params.id);content.save();res.redirect('/admin/'+key+'?msg=Đã xóa')});
}
router.get('/slideshow',(req,res)=>res.render('admin/slideshow',{c:content.load(),msg:req.query.msg}));
router.post('/slideshow',upload.fields([{name:'video'},{name:'poster'}]),(req,res)=>{const c=content.load();
 if(req.files.video)c.slideshow.video=fileUrl(req.files.video[0]);
 if(req.files.poster)c.slideshow.poster=fileUrl(req.files.poster[0]);
 if(req.body.clearVideo)c.slideshow.video='';
 c.slideshow.title=req.body.title;c.slideshow.subtitle=req.body.subtitle;content.save();res.redirect('/admin/slideshow?msg=Đã lưu')});
router.get('/about',(req,res)=>res.render('admin/about',{c:content.load(),msg:req.query.msg}));
router.post('/about',upload.single('image'),(req,res)=>{const c=content.load();Object.assign(c.about,req.body);if(req.file)c.about.image=fileUrl(req.file);content.save();res.redirect('/admin/about?msg=Đã lưu')});
router.get('/seopage/:key',(req,res)=>{const c=content.load();const page=(c.seopages||{})[req.params.key];if(!page)return res.redirect('/admin');res.render('admin/seopage',{key:req.params.key,page,msg:req.query.msg})});
router.post('/seopage/:key',upload.single('image'),(req,res)=>{const c=content.load();c.seopages=c.seopages||{};const pg=c.seopages[req.params.key];if(pg){Object.assign(pg,{title:req.body.title,description:req.body.description,keywords:req.body.keywords});if(req.file)pg.image=fileUrl(req.file);if(req.body.clearImage)pg.image=''}content.save();res.redirect('/admin/seopage/'+req.params.key+'?msg=Đã lưu')});
router.get('/popup',(req,res)=>res.render('admin/popup',{c:content.load(),msg:req.query.msg}));
router.post('/popup',upload.single('image'),(req,res)=>{const c=content.load();c.popup=c.popup||{};if(req.file)c.popup.image=fileUrl(req.file);if(req.body.clearImage)c.popup.image='';c.popup.width=Math.min(900,Math.max(260,Number(req.body.width)||520));c.popup.link=req.body.link||'';c.popup.enabled=req.body.enabled?'1':'';content.save();res.redirect('/admin/popup?msg=Đã lưu')});
router.get('/logo',(req,res)=>res.render('admin/logo',{c:content.load(),msg:req.query.msg}));
router.post('/logo',upload.any(),(req,res)=>{const c=content.load();for(const f of['logo','favicon']){const file=(req.files||[]).find(x=>x.fieldname===f);if(file)c.site[f]=fileUrl(file)}content.save();res.redirect('/admin/logo?msg=Đã lưu')});
router.get('/settings',(req,res)=>res.render('admin/settings',{c:content.load(),msg:req.query.msg}));
router.post('/settings',upload.any(),(req,res)=>{const c=content.load();
 for(const f of['name','address','hotline','email','hours','fanpage','mapEmbed'])c.site[f]=req.body[f];
 c.site.hotlineRaw=(req.body.hotline||'').replace(/\D/g,'');
 for(const f of['facebook','youtube','instagram','tiktok','zalo','telegram','wechat'])c.socials[f]=req.body[f];
 for(const f of['logo','facebookIcon','youtubeIcon','instagramIcon','tiktokIcon','telegramIcon','wechatIcon']){const file=(req.files||[]).find(x=>x.fieldname===f);if(file){if(f==='logo')c.site.logo=fileUrl(file);else c.socials[f]=fileUrl(file)}}
 content.save();res.redirect('/admin/settings?msg=Đã lưu')});
module.exports=router;
