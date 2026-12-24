// Builds the site into docs/. Run: node src/build.mjs
import {readFileSync as r,writeFileSync as w,mkdirSync,cpSync,readdirSync,rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {ar,en} from './content.mjs';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const c={...JSON.parse(r('config.json')),...(process.env.SITE_URL?{url:process.env.SITE_URL}:{})};
const base=new URL(c.url).pathname.replace(/\/$/,'');
const wa=t=>`https://wa.me/${c.phone}?text=${encodeURIComponent(t)}`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const icon='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.6c0 3.6 2.8 6.4 6.400 6.400l.9-1.700-2.100-1.100-.9.900c-1.100-.5-2-1.400-2.500-2.500l.9-.900-1.100-2.100z" fill="currentColor" stroke="none"/></svg>';
const art={
 food:'<ellipse cx="60" cy="88" rx="50" ry="8" fill="#e8c98a"/><path d="M12 50h96c0 24-20 38-48 38S12 74 12 50z" fill="#d2301f"/><ellipse cx="60" cy="50" rx="48" ry="13" fill="#f7e3b0"/><path d="M24 48c8-14 20-8 26-14s18-4 22 2 18 2 24 13c-18 8-54 8-72-1z" fill="#c9772b"/><circle cx="46" cy="42" r="4" fill="#ffd45c"/><circle cx="66" cy="38" r="4" fill="#7a2f10"/><circle cx="80" cy="45" r="4" fill="#ffd45c"/><path d="M44 24c-6-8 6-10 0-18M62 22c-6-8 6-10 0-18M80 24c-6-8 6-10 0-18" fill="none" stroke="#4a1607" stroke-width="3" stroke-linecap="round"/>',
 clinic:'<rect x="14" y="16" width="92" height="78" rx="8" fill="#fff"/><path d="M14 24a8 8 0 0 1 8-8h76a8 8 0 0 1 8 8v12H14z" fill="#0a6e63"/><g fill="#bfe6de"><rect x="24" y="46" width="16" height="16" rx="3"/><rect x="46" y="46" width="16" height="16" rx="3"/><rect x="24" y="68" width="16" height="16" rx="3"/><rect x="68" y="68" width="16" height="16" rx="3"/></g><rect x="68" y="46" width="16" height="16" rx="3" fill="#ffc526"/><path d="M71 54l4 4 7-8" fill="none" stroke="#063f3a" stroke-width="3"/><path d="M34 8v16M86 8v16" stroke="#063f3a" stroke-width="6" stroke-linecap="round"/>',
 salon:'<circle cx="60" cy="42" r="34" fill="#ffb3d6"/><circle cx="60" cy="42" r="27" fill="#ffe9f4"/><path d="M42 54l30-28M54 60l22-20" stroke="#ffb3d6" stroke-width="4" stroke-linecap="round"/><path d="M55 76h10v18H55z" fill="#ffb3d6"/><path d="M36 94h48" stroke="#ffb3d6" stroke-width="6" stroke-linecap="round"/>',
 store:'<path d="M22 34h76l7 60H15z" fill="#ffc526"/><path d="M42 44V28a18 18 0 0 1 36 0v16" fill="none" stroke="#10204d" stroke-width="5" stroke-linecap="round"/><path d="M36 66h48" stroke="#10204d" stroke-width="5"/><path d="M36 78h30" stroke="#10204d" stroke-width="5"/>',
 workshop:'<path d="M20 10h80v84H20z" fill="#b9732e"/><path d="M27 17h66v18H27zM27 42h66v18H27zM27 67h66v20H27z" fill="#59361a"/><g><path d="M33 19h7v16h-7zM42 22h6v13h-6zM66 47h7v13h-7zM75 44h8v16h-8z" fill="#f0a93b"/><path d="M50 18h6v17h-6zM58 49h6v11h-6z" fill="#fbeeda"/><circle cx="42" cy="78" r="8" fill="#fbeeda"/></g>'};
const page=(t)=>{const root=t.path?'../':'',self=c.url+'/'+t.path,name=t.lang==='ar'?c.nameAr:c.nameEn,K=t.js.kinds;
const ld={'@context':'https://schema.org','@type':'ProfessionalService',name:c.nameEn,alternateName:[c.nameAr,'فيلورا'],url:c.url+'/',telephone:'+'+c.phone,email:c.email,image:c.url+'/og.jpg',description:t.desc,areaServed:{'@type':'City',name:'Cairo'},address:{'@type':'PostalAddress',addressLocality:'Cairo',addressCountry:'EG'},availableLanguage:['ar','en']};
return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.lang==='ar'?name+' Velora':name)} | ${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${self}"><link rel="alternate" hreflang="ar" href="${c.url}/"><link rel="alternate" hreflang="en" href="${c.url}/en/"><link rel="alternate" hreflang="x-default" href="${c.url}/">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(name)}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:url" content="${self}"><meta property="og:locale" content="${t.lang==='ar'?'ar_EG':'en_US'}">
<meta property="og:image" content="${c.url}/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(t.h1)}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a3d9e"><link rel="icon" href="${root}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${root}icon-180.png">
<link rel="preload" href="${root}fonts/rakkas-${t.lang==='ar'?'arabic':'latin'}-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}styles.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="skip" href="#services">${t.skip}</a>
<div class="hero" id="top">
<header class="top"><a class="logo" href="${t.home}">${name}</a><nav aria-label="${t.lang==='ar'?'الأقسام':'Sections'}">${t.nav.map(([h,l])=>`<a href="#${h}">${l}</a>`).join('')}</nav><a class="lang" href="${t.other}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.otherName}</a></header></div>
<main><section class="hero" aria-label="${t.otherLang==='en'?'المعاينة':'Preview'}"><div class="stage">
<div class="pitch"><h1>${t.h1}</h1><p>${t.sub}</p>
<div class="try"><label for="shop-name">${t.tryLabel}</label><input id="shop-name" maxlength="28" autocomplete="off" placeholder="${t.placeholder}">
<fieldset class="kinds"><legend>${t.kindsLabel}</legend>${Object.entries(K).map(([k,v],i)=>`<label><input type="radio" name="kind" value="${k}"${i?'':' checked'}><span>${v.label}</span></label>`).join('')}</fieldset>
<a class="btn" id="hero-wa" href="${wa(t.js.msg)}" target="_blank" rel="noopener">${icon}${t.heroCta}</a></div></div>
<figure class="shop"><div class="wall" aria-hidden="true"><div class="sign">${K.food.sample}</div><div class="awning"></div><div class="scallop"></div>
<div class="glass"><div class="mini" style="--mbg:${K.food.c[0]};--mfg:${K.food.c[1]};--mac:${K.food.c[2]};--mbt:${K.food.c[3]}"><div class="mini-top"><b>${K.food.sample}</b></div><div class="mini-main"><div><strong>${K.food.head}</strong><em>${K.food.btn}</em></div><svg viewBox="0 0 120 100">${art.food}</svg></div><ul class="mini-list">${K.food.items.map(i=>`<li>${i}</li>`).join('')}</ul></div><div class="shutter"></div></div><div class="pavement"></div></div>
<figcaption>${t.caption}</figcaption></figure>
</div></section>
<svg width="0" height="0" style="display:none">${Object.entries(art).map(([k,v])=>`<g id="art-${k}">${v}</g>`).join('')}</svg>
<section class="fix" id="services"><h2>${t.s1}</h2><p class="lead">${t.s1p}</p><ul>${t.fixes.map(f=>`<li><p>${f[0]}</p><div><h3>${f[1]}</h3><p>${f[2]}</p></div></li>`).join('')}</ul></section>
<section class="work" id="work"><h2>${t.s2}</h2><p class="lead">${t.s2p}</p><article class="real"><img src="${root}img/abayas.webp" width="1320" height="880" loading="lazy" decoding="async" alt="${esc(t.real.alt)}"><div><p class="tag">${t.real.tag}</p><h3>${t.real.h}</h3><p>${t.real.p}</p></div></article>${t.demos.map(d=>`<article class="demo"><a href="${root}demos/${d[0]}/" tabindex="-1" aria-hidden="true"><img src="${root}img/${d[0]}.webp" width="1200" height="800" loading="lazy" decoding="async" alt="${esc(d[3])}"></a><div><p class="tag">${t.tag}</p><h3>${d[1]}</h3><p>${d[2]}</p><a class="link" href="${root}demos/${d[0]}/">${t.open}<span class="skip">: ${d[1]}</span></a></div></article>`).join('')}</section>
<section class="how" id="how"><h2>${t.s3}</h2><ol>${t.steps.map((s,i)=>`<li><span class="plate" aria-hidden="true">${(i+1).toLocaleString(t.lang==='ar'?'ar-EG':'en')}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></section>
<section class="faq" id="faq"><h2>${t.s4}</h2><div>${t.faqs.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></section>
<section class="contact" id="contact"><div><h2>${t.s5}</h2><p class="lead">${t.s5p}</p><a class="num" href="${wa(t.js.msg)}" target="_blank" rel="noopener" aria-label="WhatsApp ${c.phoneShow}"><bdi dir="ltr">${c.phoneShow}</bdi></a><p class="mail"><a href="mailto:${c.email}">${c.email}</a></p></div>
<form id="brief" novalidate><div><label for="biz">${t.fBiz}</label><input id="biz" name="biz" required maxlength="60" autocomplete="organization" aria-describedby="biz-err"><p class="err" id="biz-err" role="alert" hidden>${t.fErr}</p></div>
<div><label for="need">${t.fNeed}</label><select id="need" name="need">${t.needs.map(n=>`<option>${n}</option>`).join('')}</select></div>
<div><label for="more">${t.fMore}</label><textarea id="more" name="more" rows="3" maxlength="600"></textarea></div>
<button class="btn">${icon}${t.fBtn}</button><p class="note" id="sent" role="status" hidden>${t.sent} <a href="#" target="_blank" rel="noopener">${t.sentLink}</a></p></form></section>
</main>
<footer><span>${name}. ${t.foot}</span><a href="#top">${t.top}</a></footer>
<aside aria-label="WhatsApp"><a class="btn float" href="${wa(t.js.msg)}" target="_blank" rel="noopener">${icon}${t.heroCta}</a></aside>
<script type="application/json" id="t">${JSON.stringify({...t.js,phone:c.phone}).replace(/</g,'\\u003c')}</script>
<script src="${root}main.js"></script>
</body></html>`};
rmSync('docs',{recursive:true,force:true});mkdirSync('docs/en',{recursive:true});
cpSync('static','docs',{recursive:true});
w('docs/index.html',page(ar));w('docs/en/index.html',page(en));
const want={koshary:'منيو أونلاين زي نموذج الكشري',clinic:'تطبيق حجز زي نموذج العيادة',workshop:'موقع زي نموذج الورشة'};
for(const f of readdirSync('src/demos')){const k=f.replace('.html','');mkdirSync('docs/demos/'+k,{recursive:true});
 w(`docs/demos/${k}/index.html`,r('src/demos/'+f,'utf8').replaceAll('{{NAME}}',c.nameAr).replaceAll('{{URL}}',c.url).replaceAll('{{WANT}}',wa(`السلام عليكم، عجبني ${want[k]} على موقعك وعايز أعرف تفاصيل لنشاطي.`)));}
w('docs/404.html',`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>الصفحة مش موجودة</title><link rel="stylesheet" href="${base}/styles.css"><body class="hero" style="min-height:100vh;display:grid;place-content:center;padding:2rem"><h1>العنوان ده مفيهوش محل</h1><p style="margin:1rem 0 2rem">الصفحة اتنقلت أو اللينك مكتوب غلط.</p><a class="btn" href="${base}/">ارجع للصفحة الرئيسية</a></body></html>`);
w('docs/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${c.url}/sitemap.xml\n`);
w('docs/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['','en/','demos/koshary/','demos/clinic/','demos/workshop/'].map(p=>`<url><loc>${c.url}/${p}</loc></url>`).join('')}</urlset>`);
w('docs/.nojekyll','');console.log('built',c.url);
