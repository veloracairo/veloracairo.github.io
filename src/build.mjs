// Builds the whole site into docs/. Run: node src/build.mjs
import {readFileSync as r,writeFileSync as w,mkdirSync,cpSync,rmSync,existsSync,readdirSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const {en,ar,wa}=await import('./content.mjs');const pv=await import('./privacy.mjs');en.pv=pv.en;ar.pv=pv.ar;const {home:homeBody,homeData}=await import('./home.mjs');const {app}=await import('./app-text.mjs');
const c=JSON.parse(r('config.json','utf8')),base=new URL(c.url).pathname.replace(/\/$/,'');
export const waUrl=t=>`https://wa.me/${c.phone}?text=${encodeURIComponent(t)}`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const ver=f=>f+'?v='+createHash('md5').update(r('static/'+f)).digest('hex').slice(0,8);
const waIcon='<svg class="wa" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
const mark='<svg class="mark" viewBox="0 0 40 32" aria-hidden="true"><path d="M0 0h11l9 32H9z" fill="currentColor"/><path d="M29 0h11l-9 32H20z" fill="#ffb783"/></svg>';
const ln=d=>`<path d="${d}"/>`,svg=(k,d)=>`<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const icon={chat:svg('ic',ln('M4 5.5h16v11H10l-4.5 3.5v-3.5H4z')),home:svg('ic',ln('M4 11l8-6.5 8 6.5V20h-5.5v-5h-5v5H4z')),work:svg('ic',ln('M4 4.5h5l3 15H7zM15 4.5h5l-3 15h-2.6')),add:svg('ic',ln('M12 5v14M5 12h14')),share:svg('ic',ln('M12 15V3.5M8 7l4-3.5L16 7M7 10.5H5.5v10h13v-10H17')),dots:svg('ic',ln('M12 5.5v.01M12 12v.01M12 18.5v.01')),down:svg('down',ln('M6 9.5l6 6 6-6')),tick:svg('tick','<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/>'+ln('M7 12.4l3.6 3.6L17 8.6'))};
const ext=t=>`<span class="vh"> (${t.newTab})</span>`;
const PAGES=['','work/egyptian-abayas/','demos/workshop/','demos/koshary/','demos/clinic/','demos/garage/','demos/flowers/','demos/salon/'];
const root=(t,p)=>'../'.repeat((t.pre+p).split('/').length-1)||'./';
const alt=(t,p)=>root(t,p)+(t===en?'ar/':'')+p||'./';
const langLink=(t,p)=>`<a class="lang" data-lang="${t.otherLang}" href="${alt(t,p)}" hreflang="${t.otherLang}" lang="${t.otherLang}" aria-label="${t.otherLabel}">${t.other}</a>`;

function shell(t,p,{title,desc,body,css,js,module,data,img='og',cls='',index=true,tabs=true}){
 const R=root(t,p),self=`${c.url}/${t.pre}${p}`;
 return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,interactive-widget=resizes-content">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">${index?'':'<meta name="robots" content="noindex">'}
<script>if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.documentElement.classList.add('motion');try{var s=localStorage.getItem('velora-lang');if(s==='${t.otherLang}')location.replace('${alt(t,p)}'+location.search+location.hash)}catch(e){}</script>
<link rel="manifest" href="${R}${t.pre}manifest.webmanifest"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="${t.brand}"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">${splash(R)}
<link rel="canonical" href="${self}"><link rel="alternate" hreflang="en" href="${c.url}/${p}"><link rel="alternate" hreflang="ar" href="${c.url}/ar/${p}"><link rel="alternate" hreflang="x-default" href="${c.url}/${p}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Velora"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${self}"><meta property="og:locale" content="${t===en?'en_US':'ar_EG'}"><meta property="og:locale:alternate" content="${t===en?'ar_EG':'en_US'}">
<meta property="og:image" content="${c.url}/img/${img}-${t.lang}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(title)}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#06262d"><link rel="icon" href="${R}favicon.svg" type="image/svg+xml"><link rel="icon" href="${R}app/icon-192.png" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="${R}${ver('app/apple-180.png')}">
<link rel="preload" href="${R}fonts/${t===en?'mona':'plex-ar-400'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${R}${ver('base.css')}">${css?`<link rel="stylesheet" href="${R}${ver(css)}">`:''}
${p===''?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'ProfessionalService',name:'Velora',alternateName:'ڤيلورا',url:c.url+'/',telephone:'+'+c.phone,email:c.email,image:`${c.url}/img/og-${t.lang}.jpg`,description:desc,areaServed:{'@type':'City',name:'Cairo'},address:{'@type':'PostalAddress',addressLocality:'Cairo',addressCountry:'EG'},availableLanguage:['en','ar']})}</script>`:''}
</head>
<body${cls?` class="${cls}"`:''} data-page="${p||'home'}" data-root="${R}">
<a class="skip" href="#main">${t.skip}</a>
${body}
${tabs?tabbar(t,p):''}${dialog(t)}<div id="note" role="status" hidden><p></p><button type="button" hidden></button></div>
<script type="application/json" id="app">${JSON.stringify(app[t.lang].js)}</script>
${data?`<script type="application/json" id="data">${JSON.stringify(data).replace(/</g,'\\u003c')}</script>`:''}
<script src="${R}${ver('site.js')}"></script>${js?`<script${module?' type="module"':''} src="${R}${ver(js)}"></script>`:''}
</body></html>`}
const splash=R=>existsSync('static/app/splash.json')?JSON.parse(r('static/app/splash.json','utf8')).map(([w,h,d])=>`<link rel="apple-touch-startup-image" media="(device-width:${w}px) and (device-height:${h}px) and (-webkit-device-pixel-ratio:${d}) and (orientation:portrait)" href="${R}app/launch-${w*d}x${h*d}.png">`).join(''):'';
const header=(t,p)=>{const H=p===''?'':root(t,p)+t.pre;return `<header class="bar night" id="top"><div class="top"><a class="logo" href="${H||'./'}">${mark}<span>${t.brand}</span></a><nav aria-label="${t.navLabel}">${t.nav.map(([h,l])=>`<a href="${H}#${h}">${l}</a>`).join('')}</nav>${langLink(t,p)}<a class="btn small" href="${waUrl(wa.main)}" target="_blank" rel="noopener">${waIcon}<span>${t.chatShort}</span>${ext(t)}</a></div></header>`};
const tabbar=(t,p)=>{const H=p===''?'':root(t,p)+t.pre,a=app[t.lang].tabs;return `<nav class="tabs night" aria-label="${app[t.lang].tabsL}"><a href="${H||''}#hero" data-at="hero">${icon.home}${a[0]}</a><a href="${H}#work" data-at="work"${p.startsWith('work/')?' aria-current="true"':''}>${icon.work}${a[1]}</a><a href="${H}#start" data-at="start">${icon.chat}${a[2]}</a></nav>`};
const dialog=t=>{const d=app[t.lang].how;return `<dialog id="how" aria-labelledby="howh"><h2 id="howh">${d.h}</h2><ol class="ios">${d.ios.map(([i,x])=>`<li>${icon[i]}<span>${x}</span></li>`).join('')}</ol><ol class="oth">${d.other.map(([i,x])=>`<li>${icon[i]}<span>${x}</span></li>`).join('')}</ol><button type="button" class="btn" data-close>${d.ok}</button></dialog>`};
const footer=(t,p)=>`<footer class="foot"><a class="logo" href="${root(t,p)}${t.pre||''}">${mark}<span>${t.brand}</span></a><p>${t.foot}</p><a href="${root(t,p)}${t.pre}privacy/"${p==='privacy/'?' aria-current="page"':''}>${t.pv.link}</a></footer>`;
const pic=(R,n,t,a,w,h,eager)=>`<img src="${R}img/${n}-${t.lang}.webp" width="${w}" height="${h}" alt="${esc(a)}"${eager?' fetchpriority="high"':' loading="lazy"'} decoding="async">`;

const home=t=>{const R=root(t,'');return shell(t,'',{title:t.home.title,desc:t.home.desc,css:'home.css',js:'home.js',cls:'home',data:{...homeData(t,wa,c),scene:ver('scene.js'),scroll:ver('scroll.js')},body:`<div id="open" aria-hidden="true"><i class="o1"></i><i class="o2"></i></div><script>try{if(sessionStorage.vo||location.hash||localStorage.getItem('velora-carry'))document.documentElement.classList.add('seen-open');sessionStorage.vo=1}catch(e){}</script>${header(t,'')}${homeBody(t,{R,pic,waIcon,waUrl,wa,ext,c,icon})}${footer(t,'')}`})};

function project(t){const p=PAGES[1],R=root(t,p),j=t.proj;
 return shell(t,p,{title:j.title,desc:j.desc,css:'home.css',img:'og-abayas',body:`${header(t,p)}<main id="main"><section class="night green"><div class="phead"><div><h1>${j.h}</h1><p>${j.lead}</p></div><dl>${j.status.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
<figure class="pshot">${pic(R,'abayas-home',t,j.alts[0],1600,1000,1)}<figcaption>${j.note}</figcaption></figure></section>
<section class="parts">${j.parts.map(([a,b])=>`<div><h2>${a}</h2><p>${b}</p></div>`).join('')}</section>
<section class="pair"><div class="wide">${pic(R,'abayas-stores',t,j.alts[1],1600,1000)}</div><div class="tall">${pic(R,'abayas-phone',t,j.alts[2],585,1266)}</div></section>
<section class="pend"><a class="more" href="${R}${t.pre}#concepts">${j.next}</a><a class="btn" href="${waUrl(wa.main)}" target="_blank" rel="noopener">${waIcon}${t.chat}${ext(t)}</a></section></main>${footer(t,p)}`})}

function privacy(t){const p='privacy/',v=t.pv;return shell(t,p,{title:v.title,desc:v.desc,body:`${header(t,p)}<main id="main" class="priv"><h1>${v.h}</h1><p class="lead">${v.lead}</p>${v.parts.map(([a,b])=>`<section><h2>${a}</h2><p>${b}</p></section>`).join('')}<p><a class="mail" href="mailto:${c.email}">${c.email}</a></p><p class="upd">${v.upd}</p></main>${footer(t,p)}`})}

const demoBar=(t,p,k)=>`<header class="dbar" id="top"><a class="back" href="${root(t,p)}${t.pre}#concepts">${svg('ic flip',ln('M15 5l-7 7 7 7'))}${t.bar.back}</a><p>${t.bar.note}</p>${langLink(t,p)}<a class="btn small" href="${waUrl(wa[k])}" target="_blank" rel="noopener">${waIcon}<span>${t.bar.want}</span>${ext(t)}</a></header>`;

rmSync('docs',{recursive:true,force:true});cpSync('static','docs',{recursive:true});
const out=(f,s)=>{mkdirSync('docs/'+f.split('/').slice(0,-1).join('/'),{recursive:true});w('docs/'+f,s)};
for(const t of [en,ar]){out(t.pre+'index.html',home(t));out(t.pre+PAGES[1]+'index.html',project(t));out(t.pre+'privacy/index.html',privacy(t));
 for(const p of PAGES.slice(2)){const k=p.split('/')[1],f=`src/demos/${k}.mjs`;if(!existsSync(f))continue;const m=await import(pathToFileURL(f).href),d=m[t.lang];
  out(t.pre+p+'index.html',shell(t,p,{title:d.title,desc:d.desc,css:m.css||k+'.css',js:m.js||k+'.js',module:m.module,data:{...d.js,...(m.scene?{scene:ver('scene.js')}:{}),lang:t.lang,root:root(t,p)},img:'og-'+k,cls:'demo '+k,tabs:false,body:demoBar(t,p,k)+m.body({...d,root:root(t,p)})}))}}
for(const t of [en,ar]){const o=app[t.lang].offline,p='offline/';out(t.pre+p+'index.html',shell(t,p,{title:o.title,desc:o.p,index:false,body:`${header(t,p)}<main id="main" class="off">${mark}<h1>${o.h}</h1><p>${o.p}</p><button type="button" class="btn" onclick="location.reload()">${o.again}</button><a class="more" href="${root(t,p)}${t.pre}">${o.home}</a></main>`}));
 const m=app[t.lang].manifest;w('docs/'+t.pre+'manifest.webmanifest',JSON.stringify({id:base+'/',name:m.name,short_name:t.brand,description:t.home.desc,lang:t.lang,dir:t.dir,start_url:base+'/'+t.pre,scope:base+'/',display:'standalone',orientation:'any',background_color:'#06262d',theme_color:'#06262d',categories:['business','productivity'],icons:[192,512].flatMap(n=>[{src:`${base}/app/icon-${n}.png`,sizes:`${n}x${n}`,type:'image/png',purpose:'any'},{src:`${base}/app/maskable-${n}.png`,sizes:`${n}x${n}`,type:'image/png',purpose:'maskable'}]).concat({src:`${base}/app/mono-512.png`,sizes:'512x512',type:'image/png',purpose:'monochrome'}),screenshots:[['phone','narrow','780x1688'],['wide','wide','1280x800']].map(([n,f,z])=>({src:`${base}/app/shot-${n}-${t.lang}.png`,sizes:z,type:'image/png',form_factor:f,label:m.name})),shortcuts:[['start',app[t.lang].tabs[2]],['work',app[t.lang].tabs[1]]].map(([h,n])=>({name:n,url:`${base}/${t.pre}#${h}`,icons:[{src:`${base}/app/icon-192.png`,sizes:'192x192',type:'image/png'}]}))},null,1))}
const nf=t=>`<section lang="${t.lang}" dir="${t.dir}"><h1>${t.nf.h}</h1><p>${t.nf.p}</p><a class="btn" href="${base}/${t.pre}">${t.nf.a}</a></section>`;
w('docs/404.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${en.nf.title}</title><link rel="icon" href="${base}/favicon.svg"><link rel="stylesheet" href="${base}/base.css"></head><body class="night nf"><main id="main">${nf(en)}</main><script>if(/\\/ar\\//.test(location.pathname)||(function(){try{return localStorage.getItem('velora-lang')==='ar'}catch(e){}})()){document.documentElement.lang='ar';document.documentElement.dir='rtl';document.title=${JSON.stringify(ar.nf.title)};document.getElementById('main').innerHTML=${JSON.stringify(nf(ar)).replace(/</g,'\\u003c')}}</script></body></html>`);
w('docs/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${c.url}/sitemap.xml\n`);
w('docs/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[...PAGES,'privacy/'].flatMap(p=>['','ar/'].map(l=>`<url><loc>${c.url}/${l}${p}</loc><xhtml:link rel="alternate" hreflang="en" href="${c.url}/${p}"/><xhtml:link rel="alternate" hreflang="ar" href="${c.url}/ar/${p}"/><xhtml:link rel="alternate" hreflang="x-default" href="${c.url}/${p}"/></url>`)).join('\n')}\n</urlset>\n`);
w('docs/.nojekyll','');
// Offline: the shell is saved on the first visit; other pages and pictures are saved as they are opened.
const shellFiles=['./','ar/','offline/index.html','ar/offline/index.html',...['base.css','home.css','home.js','site.js','scroll.js','scene.js'].map(ver),'favicon.svg','manifest.webmanifest','ar/manifest.webmanifest',...['mona','plex-ar-400','plex-ar-600'].map(f=>`fonts/${f}.woff2`),'img/side-cup-a.webp','img/side-shelf-a.webp','img/side-shelf-b.webp',...['car','bloom','hair'].flatMap(k=>[`img/side-${k}-a.webp`,`img/side-${k}-b.webp`]),'img/close-garage.webp','img/close-flowers.webp','img/close-salon.webp','img/close-koshary.webp','img/close-workshop.webp','img/close-clinic-en.webp','img/close-clinic-ar.webp','img/abayas-home-en.webp','img/abayas-phone-en.webp','img/abayas-home-ar.webp','img/abayas-phone-ar.webp',...[0,1,2,3,4,5].map(i=>`img/layer-${i}.webp`),'app/icon-192.png'];
const all=d=>readdirSync(d,{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:1).flatMap(e=>e.isDirectory()?all(d+'/'+e.name):d+'/'+e.name),H=createHash('md5');for(const f of all('docs'))H.update(f).update(r(f));H.update(r('src/sw.js'));
w('docs/sw.js',r('src/sw.js','utf8').replace('__V__',H.digest('hex').slice(0,10)).replace('__FILES__',()=>JSON.stringify(shellFiles)));console.log('built',c.url);