const C="vertice-v1";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"]))));
self.addEventListener("fetch",e=>{if(e.request.method==="GET")e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request)))});