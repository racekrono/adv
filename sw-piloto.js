// Permite reabrir a tela do piloto sem internet
const CACHE='rk-piloto-v1';
const BASE=['./','index.html','https://www.gstatic.com/firebasejs/9.17.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/9.17.1/firebase-database-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE))));
self.addEventListener('fetch',e=>{
  const url=e.request.url.split('?')[0];
  if(!BASE.some(b=>new URL(b,self.location).href===url))return;
  e.respondWith(fetch(e.request).then(r=>{
    const copia=r.clone();if(r.ok||r.type==='opaque')caches.open(CACHE).then(c=>c.put(url,copia));
    return r;
  }).catch(()=>caches.match(url)));
});
