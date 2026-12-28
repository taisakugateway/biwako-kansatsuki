// Network first, so a new version always shows when online; the saved copy is used only offline.
const NAME='biwako-v1',CORE=['./','icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||!(font||u.origin===location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(e.request,k)))}
    return r;
  }).catch(async()=>{
    const c=await caches.open(NAME);
    return await c.match(e.request,{ignoreSearch:!font})||(e.request.mode==='navigate'&&await c.match('./'))||Response.error();
  }));
});
