const CACHE='af5834fc2b33becd',CORE_FILES=["icon-512.png","icon.svg","manifest.webmanifest","game.css","game.js","launch.js","register.js","index.html"],LAB_FILES=["labs/core-0.bin","labs/science-0.bin","labs/science-1.bin","labs/solar-0.bin","labs/solar-1.bin","labs/ml-0.bin","labs/studio-0.bin","labs/studio-1.bin","labs/PHP-0.bin","labs/Ruby-0.bin"];
// CACHE, CORE_FILES and LAB_FILES are stamped from the complete distribution by build-web.
const scope=new URL(self.registration.scope);
const prefix="bytequest-"+scope.pathname;
const cacheName=prefix+":"+CACHE;
self.addEventListener("install",event=>event.waitUntil(
  caches.open(cacheName).then(cache=>cache.addAll(CORE_FILES.map(file=>new Request(file,{cache:"reload"}))))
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
  if(!CORE_FILES.includes(file)&&!LAB_FILES.includes(file))return;
  event.respondWith(caches.open(cacheName).then(async cache=>{
    const hit=await cache.match(file);
    if(hit)return hit;
    const response=await fetch(req,{cache:"reload"});
    if(response.ok&&response.status===200){
      // Quota pressure must not prevent an online lab from running.
      try{await cache.put(file,response.clone())}catch{}
    }
    return response;
  }));
});
