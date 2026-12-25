// 先联网拿最新版，没网就用上次存下的，所以离线也能玩
const C='paowei-7',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  const slow=new Promise(r=>setTimeout(r,2500)).then(()=>caches.match(e.request)).then(r=>r||net);
  e.respondWith(Promise.race([net,slow]).catch(()=>caches.match(e.request)))});
