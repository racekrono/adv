// Guarda a página de teste para abrir sem internet
const CACHE='rk-gps-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.add('gps-teste.html'))));
self.addEventListener('fetch',e=>{
  if(!e.request.url.split('?')[0].endsWith('gps-teste.html'))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copia=r.clone();caches.open(CACHE).then(c=>c.put('gps-teste.html',copia))}
    return r;
  }).catch(()=>caches.match('gps-teste.html')));
});
