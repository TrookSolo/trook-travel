const KEY='trook-'+self.registration.scope+'-', CACHE=KEY+"698c7c9feeb4d5c6", FILES=["./","./app.webmanifest","./directory.html","./gdansk.webp","./icon192.png","./icon512.png","./index.html","./krakow.webp","./licenses.txt","./mark.svg","./morskie.webp","./style.css","./tatra.webp","./trook.js","./warsaw.webp","./zakopane.webp"];
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(FILES);
 await self.skipWaiting()
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(KEY)&&k!==CACHE)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)||url.origin!==location.origin||url.pathname.endsWith('/sw.js'))return;
 event.respondWith((async()=>{
  const c=await caches.open(CACHE),cached=await c.match(req,{ignoreSearch:true});
  if(cached)return cached;
  try{
   const r=await fetch(req);
   if(r.ok&&!r.redirected&&/\.(webp|html|js|json|css|png|svg|woff2)$/.test(url.pathname))await c.put(req,r.clone());
   return r
  }catch{
   if(req.destination==='image')return await c.match('./mark.svg');
   if(req.mode==='navigate'&&!url.pathname.includes('/guide/'))return await c.match('./index.html');
   return new Response('غير متاح دون اتصال • Offline',{status:503,headers:{'Content-Type':'text/plain;charset=UTF-8'}})
  }
 })())
});
