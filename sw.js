// Fa funzionare il catalogo anche senza connessione. Cambiare VERSIONE quando si aggiorna catalogo.json.
const VERSIONE='catalogo-2026-11-28';
const FILE=['./','index.html','catalogo.json','manifest.json','icona-192.png','icona-512.png','logo.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIONE).then(c=>c.addAll(FILE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSIONE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&(e.request.url.startsWith(self.location.origin)||e.request.url.includes('fonts.g'))){const cp=res.clone();caches.open(VERSIONE).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match('index.html'))))});
