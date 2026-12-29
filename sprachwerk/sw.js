// Sprachwerk sin conexión: con red usa siempre lo último; sin red, la copia guardada.
const COPIA='sprachwerk-3',PIEZAS=['./','index.html','estilo.css','curso1.js','curso2.js','pasos.js','dibujos.js','motor.js','entrena.js','vida.js','app.js','taller.wav','ambiente.wav','app.webmanifest','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(COPIA).then(c=>c.addAll(PIEZAS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('sprachwerk-')&&k!==COPIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const mia=u.href.startsWith(self.registration.scope),letra=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mia&&!letra)return;
  const guarda=x=>{if(x.ok||x.type==='opaque'){const c=x.clone();caches.open(COPIA).then(k=>k.put(r,c))}return x};
  if(letra||/\.(wav|png)$/.test(u.pathname))return e.respondWith(caches.match(r).then(x=>x||fetch(r).then(guarda)));
  e.respondWith(fetch(r).then(guarda).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))))});
