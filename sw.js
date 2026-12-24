const C='susu-v2',F=['./','index.html','config.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
// App files only: newest copy when online, saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const x=r.clone();if(r.ok)caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
