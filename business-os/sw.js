// opens the app without internet; when online the newest upload is always used
const C='business-os-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const k=e.request.mode==='navigate'&&!u.pathname.endsWith('menu.html')?'./':e.request;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(k,copy))}return r}).catch(()=>caches.match(k)))});
