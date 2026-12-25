// Client reviews on the home page. Real clients only, in their own words, and only after they agree to be shown.
// Add one like this, then build: {text:'their exact words',lang:'ar',name:'their name',biz:{ar:'اسم النشاط',en:'Business name'},url:'https://their-site (optional)'}
export const list=[];
const text={
en:{h:'Client reviews',empty:'The first review goes here.',p:'Velora is new, so nobody has been quoted yet. After each project, the client’s own words appear here, with their name and business if they agree.',try:'Until then, try the work yourself',ask:'Are you a client? Tell others how it went.',btn:'Write a review',site:'See their website'},
ar:{h:'آراء العملاء',empty:'أول رأي سيكون هنا.',p:'ڤيلورا ما زالت في بدايتها، ولم يُنشر أي رأي بعد. بعد كل مشروع، نعرض هنا كلام العميل كما كتبه، مع اسمه ونشاطه إن وافق.',try:'حتى ذلك الحين، جرّب أعمالنا بنفسك',ask:'هل أنت من عملائنا؟ شارك تجربتك.',btn:'اكتب رأيك',site:'زيارة موقعهم'}};
const msg='أهلاً ڤيلورا، اشتغلنا مع بعض وحابب أكتب رأيي.\nالاسم:\nالنشاط:\nرأيي:\nموافق إنه يتنشر على الموقع باسمي (أيوه / لأ):';
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
export function reviews(t,{waUrl,waIcon,ext},all=list){const h=text[t.lang];
 return `<section class="revs${all.length?'':' first'}" id="reviews"><h2>${h.h}</h2>${all.length?`<ul>${all.map(r=>`<li><blockquote lang="${r.lang}" dir="${r.lang==='ar'?'rtl':'ltr'}"><p>${e(r.text)}</p></blockquote><p class="from"><b><bdi>${e(r.name)}</bdi></b><span><bdi>${e(r.biz[t.lang])}</bdi></span>${r.url?`<a href="${e(r.url)}" target="_blank" rel="noopener">${h.site}${ext(t)}</a>`:''}</p></li>`).join('')}</ul>`:`<div class="yet"><p class="big">${h.empty}</p><p>${h.p}</p><a class="more" href="#concepts">${h.try}</a></div>`}<div class="ask"><p>${h.ask}</p><a class="btn" href="${waUrl(msg)}" target="_blank" rel="noopener">${waIcon}${h.btn}${ext(t)}</a></div></section>`}
