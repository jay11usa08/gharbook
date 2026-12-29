// Only handle a failed document navigation. Never persist HTML, credentials or API data.
self.addEventListener('fetch',event=>{
  const req=event.request
  const url=new URL(req.url)
  if(req.mode!=='navigate'||req.method!=='GET'||url.origin!==self.location.origin||url.pathname!==new URL(self.registration.scope).pathname)return
  event.respondWith(fetch(req).catch(()=>new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GharBook</title><body style="font:16px system-ui;color:#143e39;background:#edf8f4;display:grid;place-items:center;min-height:90vh"><main style="max-width:300px;padding:24px"><b>GharBook</b><h1>You’re offline</h1><p>Reconnect to view your private records and save entries.</p><a href="'+url.pathname+'" style="display:inline-block;background:#086758;color:white;text-decoration:none;padding:12px 22px;border-radius:14px">Try again</a></main></body></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )))
})
