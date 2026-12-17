const C='diary-v2';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png',
'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js',
'https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request);
const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
if(hit){net.catch(()=>{});return hit}return net}))});
