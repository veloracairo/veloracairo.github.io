// Builds the whole site into docs/. Run: node src/build.mjs
import {readFileSync as r,writeFileSync as w,mkdirSync,cpSync,rmSync,existsSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const {en,ar,wa}=await import('./content.mjs');const pv=await import('./privacy.mjs');en.pv=pv.en;ar.pv=pv.ar;
const c=JSON.parse(r('config.json','utf8')),base=new URL(c.url).pathname.replace(/\/$/,'');
export const waUrl=t=>`https://wa.me/${c.phone}?text=${encodeURIComponent(t)}`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const ver=f=>f+'?v='+createHash('md5').update(r('static/'+f)).digest('hex').slice(0,8);
const waIcon='<svg class="wa" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
const mark='<svg class="mark" viewBox="0 0 40 32" aria-hidden="true"><path d="M0 0h11l9 32H9z" fill="currentColor"/><path d="M29 0h11l-9 32H20z" fill="#ffb783"/></svg>';
const ext=t=>`<span class="vh"> (${t.newTab})</span>`;
const PAGES=['','work/egyptian-abayas/','demos/workshop/','demos/koshary/','demos/clinic/'];
const root=(t,p)=>'../'.repeat((t.pre+p).split('/').length-1)||'./';
const alt=(t,p)=>root(t,p)+(t===en?'ar/':'')+p||'./';
const langLink=(t,p)=>`<a class="lang" data-lang="${t.otherLang}" href="${alt(t,p)}" hreflang="${t.otherLang}" lang="${t.otherLang}" aria-label="${t.otherLabel}">${t.other}</a>`;

function shell(t,p,{title,desc,body,css,js,module,data,img='og',cls='',index=true}){
 const R=root(t,p),self=`${c.url}/${t.pre}${p}`;
 return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">${index?'':'<meta name="robots" content="noindex">'}
<script>try{var s=localStorage.getItem('velora-lang');if(s==='${t.otherLang}')location.replace('${alt(t,p)}'+location.search+location.hash)}catch(e){}</script>
<link rel="canonical" href="${self}"><link rel="alternate" hreflang="en" href="${c.url}/${p}"><link rel="alternate" hreflang="ar" href="${c.url}/ar/${p}"><link rel="alternate" hreflang="x-default" href="${c.url}/${p}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Velora"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${self}"><meta property="og:locale" content="${t===en?'en_US':'ar_EG'}"><meta property="og:locale:alternate" content="${t===en?'ar_EG':'en_US'}">
<meta property="og:image" content="${c.url}/img/${img}-${t.lang}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(title)}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#06262d"><link rel="icon" href="${R}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${R}icon-180.png">
<link rel="preload" href="${R}fonts/${t===en?'mona':'plex-ar-400'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${R}${ver('base.css')}">${css?`<link rel="stylesheet" href="${R}${ver(css)}">`:''}
${p===''?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'ProfessionalService',name:'Velora',alternateName:'ڤيلورا',url:c.url+'/',telephone:'+'+c.phone,email:c.email,image:`${c.url}/img/og-${t.lang}.jpg`,description:desc,areaServed:{'@type':'City',name:'Cairo'},address:{'@type':'PostalAddress',addressLocality:'Cairo',addressCountry:'EG'},availableLanguage:['en','ar']})}</script>`:''}
</head>
<body${cls?` class="${cls}"`:''} data-page="${p||'home'}">
<a class="skip" href="#main">${t.skip}</a>
${body}
${data?`<script type="application/json" id="data">${JSON.stringify(data).replace(/</g,'\\u003c')}</script>`:''}
<script src="${R}${ver('site.js')}"></script>${js?`<script${module?' type="module"':''} src="${R}${ver(js)}"></script>`:''}
</body></html>`}
const header=(t,p,cls='')=>{const H=p===''?'':root(t,p)+t.pre,items=[['work/egyptian-abayas/',t.aba.h,t.aba.tag],...t.demos.map(d=>[`demos/${d[0]}/`,d[1],t.tag])];return `<div class="bar night ${cls}"><header class="top"><a class="logo" href="${H||'./'}">${mark}<span>${t.brand}</span></a><nav aria-label="${t.navLabel}">${t.nav.map(([h,l],i)=>i?`<a href="${H}#${h}">${l}</a>`:`<div class="drop"><button type="button" aria-expanded="false" aria-controls="menu">${l}</button><ul id="menu">${items.map(([u,n,g])=>`<li><a href="${H}${u}"><b>${n}</b> <span>${g}</span></a></li>`).join('')}</ul></div>`).join('')}</nav><div class="acts">${langLink(t,p)}<a class="btn small" href="${waUrl(wa.main)}" target="_blank" rel="noopener">${waIcon}<span>${t.chatShort}</span>${ext(t)}</a></div></header></div>`};
const footer=(t,p)=>`<footer class="foot"><a class="logo" href="${root(t,p)}${t.pre||''}">${mark}<span>${t.brand}</span></a><p>${t.foot}</p><a href="${root(t,p)}${t.pre}privacy/"${p==='privacy/'?' aria-current="page"':''}>${t.pv.link}</a></footer><a class="up" href="#top" aria-label="${t.top}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`;
const pic=(R,n,t,a,w,h,eager)=>`<img src="${R}img/${n}-${t.lang}.webp" width="${w}" height="${h}" alt="${esc(a)}"${eager?' fetchpriority="high"':' loading="lazy"'} decoding="async">`;

function home(t){const R=root(t,''),s=t.stage,[W,K,C]=t.demos;
 const reel=[['demos/workshop/','workshop',W[1],t.tag],['demos/koshary/','koshary',K[1],t.tag],['demos/clinic/','clinic-'+t.lang,C[1],t.tag],['work/egyptian-abayas/','abayas',t.aba.h,t.aba.tag]];
 const pan=(k,tag,h,p,href,cta,art)=>`<article class="pan ${k}"><div class="txt"><p class="tag">${tag}</p><h3>${h}</h3><p>${p}</p><a class="go2" href="${href}">${cta}<span class="vh">: ${h}</span></a></div><div class="art">${art}</div></article>`;
 const duo=(n,m,al)=>`<div class="scrn">${pic(R,n,t,al,1600,1000)}</div><div class="hand">${pic(R,m,t,'',585,1266)}</div>`;
 return shell(t,'',{title:t.home.title,desc:t.home.desc,css:'home.css',js:'home.js',data:{s,wa:wa.form,phone:c.phone},body:`${header(t,'')}
<main id="main"><section class="hero night"><div class="in"><h1><span>${t.h1[0]}</span> <span>${t.h1[1]}</span></h1><div class="intro"><p>${t.sub}</p><div class="cta"><a class="btn" id="cta" href="${waUrl(wa.main)}" target="_blank" rel="noopener">${waIcon}${t.chat}${ext(t)}</a><a class="more" href="#work">${t.see}</a></div></div></div>
<ul class="reel" data-cursor="${t.view}">${reel.map(([h,i,n,g],k)=>`<li${k?'':' class="on"'}><a href="${h}"><img src="${R}img/close-${i}.webp" width="1200" height="1200" alt=""${k?'':' fetchpriority="high"'} decoding="async"><span><b>${n}</b> <em>${g}</em></span></a></li>`).join('')}</ul></section>
<section class="live"><h2>${t.stageH}</h2>
<div class="stage" role="group" aria-label="${s.label}">
<div class="desk"><p class="side">${s.desk}</p><div class="win"><div class="winh"><b>${s.clinic}</b><span>${s.day}</span></div><ol id="rows">${s.rows.map((x,i)=>`<li data-i="${i}"${x[1]?'':' class="free"'}><time>${x[0]}</time><b>${x[1]||s.free}</b><span>${x[2]||''}</span><em>${x[1]?s.st:''}</em></li>`).join('')}</ol></div></div>
<div class="phone"><p class="side">${s.phone}</p><div class="dev"><div class="scr"><p class="ph">${s.clinic}</p><p class="svc"><b>${s.svc}</b><span>${s.dur}</span></p>
<div class="pickv"><p id="pk">${s.pick}</p><div class="slots" role="group" aria-labelledby="pk">${s.rows.map((x,i)=>x[1]?'':`<button type="button" data-i="${i}" aria-pressed="false">${x[0]}</button>`).join('')}</div><button type="button" class="go" id="go">${s.confirm}</button></div>
<div class="donev" hidden><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#0f4a56"/><path d="M15 25l6 6 12-14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${s.done}</b><span id="at"></span><button type="button" id="again">${s.again}</button></div></div></div></div>
<p class="hint" id="live" role="status">${s.hint}</p></div></section>
<section class="work" id="work"><div class="lead"><h2>${t.workH}</h2><p>${t.workP}</p></div>
<div class="pans">${pan('aba',t.aba.tag,t.aba.h,t.aba.p,'work/egyptian-abayas/',t.aba.a,duo('abayas-home','abayas-phone',t.aba.alt))}<span id="concepts"></span>${pan('wks',t.tag,W[1],W[2],'demos/workshop/',t.open,pic(R,'room',t,W[3],1300,1200))}${pan('kos',t.tag,K[1],K[2],'demos/koshary/',t.open,pic(R,'koshary',t,K[3],1200,1200))}${pan('cli',t.tag,C[1],C[2],'demos/clinic/',t.open,duo('clinic-desk','clinic-phone',C[3]))}</div></section>
<section class="serv night" id="services"><h2>${t.servH}</h2><div class="cols">${t.serv.map(([h,l])=>`<div><h3>${h}</h3><dl>${l.map(([a,b])=>`<div class="spot"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>`).join('')}</div></section>
<section class="proc" id="process"><h2>${t.procH}</h2><ol>${t.proc.map(([a,b],i)=>`<li><span aria-hidden="true">${(i+1).toLocaleString(t===ar?'ar-EG':'en')}</span><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></section>
<section class="faq"><h2>${t.faqH}</h2><div>${t.faq.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></section>
<section class="contact night" id="contact"><div><h2>${t.conT}</h2><p>${t.conS}</p><p class="dir">${t.direct}</p><p><a class="num" href="${waUrl(wa.main)}" target="_blank" rel="noopener"><bdi dir="ltr">${c.phoneShow}</bdi>${ext(t)}</a></p><p><a class="mail" href="mailto:${c.email}">${c.email}</a></p></div>
<form id="form" novalidate><div><label for="biz">${t.f.biz}</label><input id="biz" name="biz" maxlength="60" autocomplete="organization" required aria-describedby="err"><p class="err" id="err" role="alert" hidden>${t.f.err}</p></div><div><label for="need">${t.f.need}</label><select id="need" name="need">${t.f.needs.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select></div><div><label for="more">${t.f.more}</label><textarea id="more" name="more" rows="4" maxlength="600"></textarea></div><button class="btn">${waIcon}${t.f.btn}</button><p class="keep">${t.pv.form} <a href="privacy/">${t.pv.link}</a></p><p id="sent" role="status" hidden>${t.f.sent} <a target="_blank" rel="noopener" href="#">${t.f.again}</a></p></form></section></main>${footer(t,'')}`})}

function project(t){const p=PAGES[1],R=root(t,p),j=t.proj;
 return shell(t,p,{title:j.title,desc:j.desc,css:'home.css',img:'og-abayas',body:`${header(t,p,'green')}<main id="main"><section class="night green"><div class="phead"><div><p class="tag">${t.aba.tag}</p><h1>${j.h}</h1><p>${j.lead}</p></div><dl>${j.status.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
<figure class="pshot">${pic(R,'abayas-home',t,j.alts[0],1600,1000,1)}<figcaption>${j.note}</figcaption></figure></section>
<section class="parts">${j.parts.map(([a,b])=>`<div><h2>${a}</h2><p>${b}</p></div>`).join('')}</section>
<section class="pair"><div class="wide">${pic(R,'abayas-stores',t,j.alts[1],1600,1000)}</div><div class="tall">${pic(R,'abayas-phone',t,j.alts[2],585,1266)}</div></section>
<section class="pend"><a class="more" href="${R}${t.pre}#concepts">${j.next}</a><a class="btn" href="${waUrl(wa.main)}" target="_blank" rel="noopener">${waIcon}${t.chat}${ext(t)}</a></section></main>${footer(t,p)}`})}

function privacy(t){const p='privacy/',v=t.pv;return shell(t,p,{title:v.title,desc:v.desc,body:`${header(t,p)}<main id="main" class="priv"><h1>${v.h}</h1><p class="lead">${v.lead}</p>${v.parts.map(([a,b])=>`<section><h2>${a}</h2><p>${b}</p></section>`).join('')}<p><a class="mail" href="mailto:${c.email}">${c.email}</a></p><p class="upd">${v.upd}</p></main>${footer(t,p)}`})}

const demoBar=(t,p,k)=>`<header class="dbar" id="top"><a class="logo" href="${root(t,p)}${t.pre}">${mark}<span>${t.brand}</span></a><p>${t.bar.note}</p><a class="back" href="${root(t,p)}${t.pre}#concepts">${t.bar.back}</a>${langLink(t,p)}<a class="btn small" href="${waUrl(wa[k])}" target="_blank" rel="noopener">${waIcon}<span>${t.bar.want}</span>${ext(t)}</a></header>`;

rmSync('docs',{recursive:true,force:true});cpSync('static','docs',{recursive:true});
const out=(f,s)=>{mkdirSync('docs/'+f.split('/').slice(0,-1).join('/'),{recursive:true});w('docs/'+f,s)};
for(const t of [en,ar]){out(t.pre+'index.html',home(t));out(t.pre+PAGES[1]+'index.html',project(t));out(t.pre+'privacy/index.html',privacy(t));
 for(const p of PAGES.slice(2)){const k=p.split('/')[1],f=`src/demos/${k}.mjs`;if(!existsSync(f))continue;const m=await import(pathToFileURL(f).href),d=m[t.lang];
  out(t.pre+p+'index.html',shell(t,p,{title:d.title,desc:d.desc,css:k+'.css',js:k+'.js',module:m.module,data:{...d.js,lang:t.lang,root:root(t,p)},img:'og-'+k,cls:'demo '+k,body:demoBar(t,p,k)+m.body(d)}))}}
const nf=t=>`<section lang="${t.lang}" dir="${t.dir}"><h1>${t.nf.h}</h1><p>${t.nf.p}</p><a class="btn" href="${base}/${t.pre}">${t.nf.a}</a></section>`;
w('docs/404.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${en.nf.title}</title><link rel="icon" href="${base}/favicon.svg"><link rel="stylesheet" href="${base}/base.css"></head><body class="night nf"><main id="main">${nf(en)}</main><script>if(/\\/ar\\//.test(location.pathname)||(function(){try{return localStorage.getItem('velora-lang')==='ar'}catch(e){}})()){document.documentElement.lang='ar';document.documentElement.dir='rtl';document.title=${JSON.stringify(ar.nf.title)};document.getElementById('main').innerHTML=${JSON.stringify(nf(ar)).replace(/</g,'\\u003c')}}</script></body></html>`);
w('docs/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${c.url}/sitemap.xml\n`);
w('docs/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[...PAGES,'privacy/'].flatMap(p=>['','ar/'].map(l=>`<url><loc>${c.url}/${l}${p}</loc><xhtml:link rel="alternate" hreflang="en" href="${c.url}/${p}"/><xhtml:link rel="alternate" hreflang="ar" href="${c.url}/ar/${p}"/><xhtml:link rel="alternate" hreflang="x-default" href="${c.url}/${p}"/></url>`)).join('\n')}\n</urlset>\n`);
w('docs/.nojekyll','');console.log('built',c.url);
