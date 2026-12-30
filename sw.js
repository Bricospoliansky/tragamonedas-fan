const V='tf-3',A=['./','./manifest.webmanifest','./f/anton.woff2','./f/b500.woff2','./f/b600.woff2','./f/b700.woff2','./icono-192.png','./icono-180.png'].map(x=>new URL(x,location).href);
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tf-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Primero la red, así los cambios llegan; sin señal, lo guardado.
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!(A.includes(u.origin+u.pathname)))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
