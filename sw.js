const C='lesnaya-bratva-v49';
const F=['./','index.html','three.min.js','touch-icon-180.png','icon-192.png','icon-512.png','manifest.json','face-usman.png','face-amir.png','face-decl.png','face-malek.png','face-ivan.png','face-rysya.png','face-almaz.png','face-ebalay.png','face-azir.png','face-utka.png','face-kolya.png','girl-a.glb','girl-b.glb','nexia-a.glb','nexia-b.glb','nexia-c.glb','nexia-d.glb','bmw-a.glb','bmw-b.glb'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(/\.m4a(\?|$)/.test(e.request.url))return;const same=new URL(e.request.url).origin===location.origin;
 e.respondWith(fetch(e.request,same?{cache:'no-cache'}:{}).then(r=>{if(r.ok&&same){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
