const C='ll-v128';
const CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
const LIBS=['https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js','https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'];
const LIB_HOSTS=['www.gstatic.com','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all([c.addAll(CORE).catch(()=>{}),...LIBS.map(u=>c.add(new Request(u,{mode:'no-cors'})).catch(()=>{}))])));});
self.addEventListener('activate',e=>e.waitUntil((async()=>{const n=await caches.open(C);for(const k of await caches.keys()){if(k===C)continue;const o=await caches.open(k);for(const r of await o.keys()){if(!(await n.match(r))){const x=await o.match(r);if(x)await n.put(r,x);}}await caches.delete(k);}await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin!==location.origin){if(!LIB_HOSTS.includes(u.hostname)||u.pathname.includes('/gsi/'))return;
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;})));return;}
 const net=fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}return r;});
 e.respondWith(new Promise(res=>{let done=false;const fb=()=>caches.match(e.request).then(m=>m||caches.match('index.html'));
  const t=setTimeout(()=>{fb().then(m=>{if(m&&!done){done=true;res(m);}});},3000);
  net.then(r=>{if(!done){done=true;clearTimeout(t);res(r);}}).catch(()=>{clearTimeout(t);fb().then(m=>{if(!done){done=true;res(m||Response.error());}});});}));});
