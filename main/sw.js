// halaman pembuka disimpan supaya game bisa dibuka tanpa internet
const C="kc-buka-1",F=["./","manifest.webmanifest","ikon-180.png","ikon-192.png","ikon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("kc-buka")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.pathname.startsWith(new URL("./",location).pathname))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.mode==="navigate"?"./":e.request,k))}return r}).catch(()=>caches.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true})))});
