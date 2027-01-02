const key='gb-offline-v20',fallback=new URL('offline20.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.add(fallback)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),root=new URL(self.registration.scope)
 if(e.request.mode==='navigate'&&u.origin===root.origin&&[root.pathname,root.pathname+'index.html'].includes(u.pathname))e.respondWith(fetch(e.request).catch(()=>caches.open(key).then(c=>c.match(fallback))))
})

// Only public, versioned assets. Keep sign-in, API traffic and financial data out of Cache Storage.
const cache61='gharbook-ui-700'
const assets61=new Set(['app.js?v=700','style.css?v=700','launch.js?v=7','icon-512.png?v=26','gharbook.svg?v=26'].map(p=>new URL(p,self.registration.scope).href))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!assets61.has(req.url)||req.headers.has('authorization')||req.headers.has('range'))return
 event.respondWith((async()=>{
   let cache
   try{
     cache=await caches.open(cache61)
     const hit=await cache.match(req)
     if(hit&&req.cache!=='reload'&&req.cache!=='no-cache')return hit
   }catch{}
   const response=await fetch(req)
   if(cache&&response.status===200&&!response.redirected&&response.type==='basic'&&!/no-store|private/i.test(response.headers.get('cache-control')||'')&&/^(text\/css|(?:text|application)\/javascript|image\/(?:png|svg\+xml))/i.test(response.headers.get('content-type')||'')){
     try{await cache.put(req,response.clone())}catch{}
   }
   return response
 })())
})
