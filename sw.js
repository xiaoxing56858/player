/* keeps the player itself for offline use; videos and subtitles are never stored */
const NAME='clip-player-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>c.addAll(['./','index.html'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(NAME).then(async c=>{
  const hit=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
  if(hit){net.catch(()=>{});return hit}
  return net;
 }));
});
