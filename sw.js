// закрывающий сервис-воркер: удаляет старую игру и перезагружает страницу на «Игра закрыта»
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const ks=await caches.keys();for(const k of ks){if(/^lb-core-v\d+$/.test(k)||k==='lb-assets')await caches.delete(k)}
 await self.registration.unregister();
 const cs=await self.clients.matchAll({type:'window'});for(const c of cs){try{c.navigate(c.url)}catch(e){}}
})()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('<meta charset=utf-8><body style="background:#0b0f17;color:#fff;font-family:system-ui;display:flex;align-items:center;justify-content:center;height:100vh;text-align:center"><div><h1>Игра закрыта</h1><p>Возьми новую ссылку у Усмана</p></div>',{headers:{'Content-Type':'text/html; charset=utf-8'}})))});
