// Guarda la app en el teléfono para que funcione sin internet. No envía ninguna nota a ningún lado.
const CACHE="notas-v11";
const ARCHIVOS=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(enCache=>{
    const red=fetch(r).then(resp=>{if(resp&&resp.ok){const copia=resp.clone();caches.open(CACHE).then(c=>c.put(r,copia))}return resp}).catch(()=>enCache||caches.match("./index.html"));
    return enCache||red;
  }));
});
