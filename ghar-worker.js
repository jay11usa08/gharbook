const key='gb-offline-v20',fallback=new URL('offline20.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.add(fallback)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),root=new URL(self.registration.scope)
 if(e.request.mode==='navigate'&&u.origin===root.origin&&[root.pathname,root.pathname+'index.html'].includes(u.pathname))e.respondWith(fetch(e.request).catch(()=>caches.open(key).then(c=>c.match(fallback))))
})
