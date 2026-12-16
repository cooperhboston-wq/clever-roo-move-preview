const PREFIX='roo-move-', CACHE=PREFIX+'0.9.1';
const shell=['./index.html','./manifest.webmanifest','./assets/rooey-companion.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(shell))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);
 await clients.claim();
})()));
self.addEventListener('fetch',e=>{
 let u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 let name=shell.find(p=>new URL(p,self.registration.scope).pathname===u.pathname);
 if(u.pathname===new URL(self.registration.scope).pathname)name=shell[0];
 if(!name)return;
 e.respondWith(fetch(e.request).catch(async()=>await (await caches.open(CACHE)).match(name)||Response.error()));
});
