// CACHE and FILES are stamped from the complete distribution by build-web.
const scope=new URL(self.registration.scope);
const prefix="bytequest-"+scope.pathname;
const cacheName=prefix+":"+CACHE;
self.addEventListener("install",event=>event.waitUntil(
  caches.open(cacheName).then(cache=>cache.addAll(FILES.map(file=>new Request(file,{cache:"reload"}))))
));
self.addEventListener("message",event=>{if(event.data==="activate")event.waitUntil(self.skipWaiting())});
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix+":")&&key!==cacheName)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=="GET"||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  const file=url.pathname.slice(scope.pathname.length)||"index.html";
  if(!FILES.includes(file))return;
  event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(file))||fetch(req)));
});
