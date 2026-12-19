// Guarda la app en el teléfono para que abra sin internet
const C='fertirriego-v1',F=['./','index.html','manifest.webmanifest','fuente.woff2','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fertirriego-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Responde con lo guardado y, si hay señal, actualiza para la próxima vez
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 const key=r.mode==='navigate'?'./':r;
 const red=fetch(r).then(async x=>{if(x.ok)await (await caches.open(C)).put(key,x.clone());return x});
 e.waitUntil(red.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(key,{ignoreSearch:true})).then(x=>x||red))});
