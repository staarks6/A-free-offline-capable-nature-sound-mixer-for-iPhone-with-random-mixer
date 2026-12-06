// Changing this build stamp makes the browser check the new asset list.
const BUILD='0.1.4-refresh';
const scope=self.registration.scope;
const cacheName=scope+'resonance-'+BUILD;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const r=await fetch(new URL('offline.json',scope),{cache:'reload'});if(!r.ok)throw Error('Missing asset list');
 const list=await r.json();if(list.version!==BUILD)throw Error('Inconsistent release');
 const cache=await caches.open(cacheName);
 // These releases used the same bytes for every media URL they have in common.
 // Never reuse app code, manifests, or data from an older cache.
 const compatible=['0.1.3-bells','0.1.2-tone528','0.1.1-content1','0.1.0-pathfix1'];
 const keys=new Set(await caches.keys());
 const previous=await Promise.all(compatible.map(v=>scope+'resonance-'+v).filter(k=>keys.has(k)).map(k=>caches.open(k)));
 for(let i=0;i<list.files.length;i+=4){
  await Promise.all(list.files.slice(i,i+4).map(async f=>{
   const url=new URL(f,scope);
   if(f.startsWith('assets/'))for(const older of previous){
    const saved=await older.match(url);
    if(saved?.ok){await cache.put(url,saved);return}
   }
   await cache.add(new Request(url,{cache:'reload'}));
  }));
  const clients=await self.clients.matchAll({includeUncontrolled:true});
  for(const client of clients)client.postMessage({kind:'earthsong-update',done:Math.min(i+4,list.files.length),total:list.files.length});
 }
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(scope+'resonance-')&&k!==cacheName)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(scope))return;
 event.respondWith((async()=>{const cache=await caches.open(cacheName);const hit=await cache.match(new URL(event.request.url).pathname===new URL(scope).pathname?new URL('index.html',scope):event.request);return hit||fetch(event.request)})());
});
