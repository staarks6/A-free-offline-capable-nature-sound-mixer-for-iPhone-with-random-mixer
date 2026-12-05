// Changing this build stamp makes the browser check the new asset list.
const BUILD='0.1.1-content1';
const scope=self.registration.scope;
const cacheName=scope+'resonance-'+BUILD;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const r=await fetch(new URL('offline.json',scope),{cache:'reload'});if(!r.ok)throw Error('Missing asset list');
 const list=await r.json();if(list.version!==BUILD)throw Error('Inconsistent release');
 const cache=await caches.open(cacheName);
 for(let i=0;i<list.files.length;i+=4)await cache.addAll(list.files.slice(i,i+4).map(f=>new Request(new URL(f,scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(scope+'resonance-')&&k!==cacheName)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(scope))return;
 event.respondWith((async()=>{const cache=await caches.open(cacheName);const hit=await cache.match(new URL(event.request.url).pathname===new URL(scope).pathname?new URL('index.html',scope):event.request);return hit||fetch(event.request)})());
});
