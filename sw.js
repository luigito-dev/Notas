// Guarda la app en el teléfono para que funcione sin internet. No envía ninguna nota a ningún lado.
const CACHE="notas-v68";
const ARCHIVOS=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./pdf-lib.min.js","./jszip.min.js","./plantilla-notas.docx"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  const guardar=resp=>{if(resp&&resp.ok){const copia=resp.clone();caches.open(CACHE).then(c=>c.put(r,copia))}return resp};
  // La página principal: primero busca la versión nueva (si hay internet); si no, usa la guardada.
  if(r.mode==="navigate"||/index\.html$|\/$/.test(new URL(r.url).pathname)){
    e.respondWith(fetch(r,{cache:"no-store"}).then(guardar).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match("./index.html"))));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(enCache=>enCache||fetch(r).then(guardar)));
});
