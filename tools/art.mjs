// Renders the two-sided opening artwork, app icons and iPhone launch pictures into static/.
// Only needed when that artwork changes. Run: node tools/art.mjs <path to playwright-core/index.mjs>
import http from 'node:http';import {readFileSync as R,writeFileSync as W,mkdirSync} from 'node:fs';import {pathToFileURL,fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));const {chromium}=await import(pathToFileURL(process.argv[2]).href);
const swap=(s,a,b)=>{if(!s.includes(a))throw Error('missing '+a.slice(0,50));return s.replace(a,()=>b)};
const T={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{let f=new URL(q.url,'http://x').pathname;if(f.endsWith('/'))f+='index.html';try{let b=R('docs'+f);if(f==='/workshop.js'){b=b.toString();
 b=swap(b,'antialias: true, preserve','antialias: true, alpha: true, preserve');b=swap(b,"sc.background = new X.Color('#c9cdc2');",'');b=swap(b,'let ry = -.42','let ry = 0');b=swap(b,'const maps =','wall.visible=floor.visible=sk.visible=false;const maps =');
 b=swap(b,'  frame = () => {',`  window.plan=()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d'),P=(x,y,z)=>{const p=new X.Vector3(x,y,z).applyMatrix4(G.matrixWorld).project(cam);return[(p.x+1)*c.width/2,(1-p.y)*c.height/2]};
 const B=G.children.filter(m=>m.material===mats[S.m]).map(m=>{const q=m.geometry.parameters,o=m.position,f=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>P(o.x+i*q.width/2,o.y+j*q.height/2,o.z+z*q.depth/2));return{f:f(1),b:f(-1),back:q.depth<1}});
 const path=v=>{g.beginPath();v.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath()};g.lineJoin='round';
 const k=B.find(b=>b.back);path(k.f);g.fillStyle='#0b3f4a';g.fill();
 g.strokeStyle='#ffffff66';g.lineWidth=1.6;for(const b of B)if(!b.back)for(let i=0;i<4;i++){g.beginPath();g.moveTo(...b.f[i]);g.lineTo(...b.b[i]);g.stroke()}
 g.strokeStyle='#ffffff';g.lineWidth=3;for(const b of B)if(!b.back){path(b.f);g.fillStyle='#2a6b78';g.fill();g.stroke()}
 const o=P(-S.w/2,S.h,D/2),e=P(S.w/2,0,D/2);window.src=c;return[o,e].flat().map(Math.round)};\n  frame = () => {`)}
 r.setHeader('content-type',T[f.split('.').pop()]||'');r.end(b)}catch(e){r.statusCode=404;r.end(String(e))}}).listen(0,'127.0.0.1');await new Promise(r=>srv.on('listening',r));const U=`http://127.0.0.1:${srv.address().port}`;
const b=await chromium.launch({channel:'msedge'});const only=process.argv[3]||'all';
const save=(n,d)=>{W(n,Buffer.from(d.split(',')[1],'base64'));console.log(n,R(n).length)};
const shot=(p,box)=>p.evaluate(box=>{const cv=document.getElementById('cv'),c=document.createElement('canvas'),[x,y,w,h]=box||[0,0,cv.width,cv.height];c.width=w;c.height=h;c.getContext('2d').drawImage(window.src||cv,-x,-y);return c.toDataURL('image/webp',.88)},box);
if(only==='all'||only==='art'){
 const p=await b.newPage({viewport:{width:1600,height:1300}});await p.goto(U+'/demos/workshop/');await p.addStyleTag({content:'#cv{position:fixed!important;inset:0 auto auto 0;width:1200px!important;height:1300px!important;z-index:99}'});await p.waitForTimeout(1500);
 const k=await p.evaluate(()=>plan()),box=[k[0]-40,k[1]-40,k[2]-k[0]+80,k[3]-k[1]+90];save('static/img/side-shelf-b.webp',await shot(p,box));await p.evaluate(()=>{window.src=null});save('static/img/side-shelf-a.webp',await shot(p,box));console.log('shelf',box.join());
 const q=await b.newPage({viewport:{width:1300,height:1300}});await q.goto(U+'/demos/koshary/');await q.addStyleTag({content:'#cv{position:fixed!important;inset:0 auto auto 0;width:920px!important;height:1240px!important;max-height:none!important;z-index:99}'});await q.evaluate(()=>dispatchEvent(new Event('resize')));await q.waitForTimeout(1500);save('static/img/side-cup-a.webp',await shot(q))}
if(only==='all'||only==='icons'){mkdirSync('static/app',{recursive:true});
 // Icon: the site's two sides. The seam runs along the first blade of the V.
 const L='M0 0h11l9 32H9z',Rr='M29 0h11l-9 32H20z',art=(k,z)=>{const s=z/40,at=`translate(256 262) scale(${s*512/512}) translate(-20 -16)`;
  if(k==='mono')return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g transform="${at}" fill="#fff"><path d="${L}"/><path d="${Rr}"/></g></svg>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="#ffb783" d="M0 0h512v512H0z"/><g transform="${at}"><path fill="#0f4a56" d="M2-32H90V90H36.3z"/><path fill="#06262d" d="${L}"/><path fill="#fff" d="${Rr}"/></g></svg>`};
 const png=async(svg,n,w,h=w)=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent('<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>'+svg);await p.screenshot({path:'static/app/'+n,omitBackground:true});await p.close()};
 const round=s=>s.replace('<path fill="#ffb783"','<clipPath id="r"><rect width="512" height="512" rx="112"/></clipPath><g clip-path="url(#r)"><path fill="#ffb783"').replace('</svg>','</g></svg>');
 for(const n of [192,512]){await png(round(art('any',300)),`icon-${n}.png`,n);await png(art('mask',236),`maskable-${n}.png`,n)}
 await png(art('any',290),'apple-180.png',180);await png(art('mono',250),'mono-512.png',512);W('static/favicon.svg',round(art('any',330)));
 const S=[[320,568,2],[375,667,2],[414,736,3],[375,812,3],[414,896,2],[414,896,3],[390,844,3],[393,852,3],[402,874,3],[420,912,3],[428,926,3],[430,932,3],[440,956,3],[744,1133,2],[768,1024,2],[810,1080,2],[820,1180,2],[834,1194,2],[1024,1366,2]];
 for(const [w,h,d] of S){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:d});await p.setContent('<body style="margin:0;background:#06262d;display:grid;place-items:center;height:100vh"><svg width="120" height="96" viewBox="0 0 40 32"><path fill="#fff" d="'+L+'"/><path fill="#ffb783" d="'+Rr+'"/></svg>');await p.screenshot({path:`static/app/launch-${w*d}x${h*d}.png`});await p.close()}
 W('static/app/splash.json',JSON.stringify(S));console.log('icons and',S.length,'launch pictures')}
await b.close();srv.close();process.exit();
