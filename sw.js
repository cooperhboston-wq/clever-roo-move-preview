const PREFIX='roo-move-', CACHE=PREFIX+'0.20.2';
const shell=['./index.html','./manifest.webmanifest','./assets/rooey-companion.webp',
 './assets/characters/adam-face.webp',
 './assets/characters/adam.bin',
 './assets/characters/adam.json',
 './assets/characters/adam.webp',
 './assets/characters/atlas-face.webp',
 './assets/characters/atlas.bin',
 './assets/characters/atlas.json',
 './assets/characters/atlas.webp',
 './assets/characters/basil-face.webp',
 './assets/characters/basil.bin',
 './assets/characters/basil.json',
 './assets/characters/basil.webp',
 './assets/characters/billie-face.webp',
 './assets/characters/billie.bin',
 './assets/characters/billie.json',
 './assets/characters/billie.webp',
 './assets/characters/cruz-face.webp',
 './assets/characters/cruz.bin',
 './assets/characters/cruz.json',
 './assets/characters/cruz.webp',
 './assets/characters/dash-face.webp',
 './assets/characters/dash.bin',
 './assets/characters/dash.json',
 './assets/characters/dash.webp',
 './assets/characters/digby-face.webp',
 './assets/characters/digby.bin',
 './assets/characters/digby.json',
 './assets/characters/digby.webp',
 './assets/characters/echo-face.webp',
 './assets/characters/echo.bin',
 './assets/characters/echo.json',
 './assets/characters/echo.webp',
 './assets/characters/eddie-face.webp',
 './assets/characters/eddie.bin',
 './assets/characters/eddie.json',
 './assets/characters/eddie.webp',
 './assets/characters/hannah-face.webp',
 './assets/characters/hannah.bin',
 './assets/characters/hannah.json',
 './assets/characters/hannah.webp',
 './assets/characters/kai-face.webp',
 './assets/characters/kai.bin',
 './assets/characters/kai.json',
 './assets/characters/kai.webp',
 './assets/characters/kiki-face.webp',
 './assets/characters/kiki.bin',
 './assets/characters/kiki.json',
 './assets/characters/kiki.webp',
 './assets/characters/milly-face.webp',
 './assets/characters/milly.bin',
 './assets/characters/milly.json',
 './assets/characters/milly.webp',
 './assets/characters/milo-face.webp',
 './assets/characters/milo.bin',
 './assets/characters/milo.json',
 './assets/characters/milo.webp',
 './assets/characters/otto-face.webp',
 './assets/characters/pip-face.webp',
 './assets/characters/otto.bin',
 './assets/characters/pip.bin',
 './assets/characters/otto.json',
 './assets/characters/pip.json',
 './assets/characters/otto.webp',
 './assets/characters/pip.webp',
 './assets/characters/quinn-face.webp',
 './assets/characters/quinn.bin',
 './assets/characters/quinn.json',
 './assets/characters/quinn.webp',
 './assets/characters/rooey-face.webp',
 './assets/characters/rooey.bin',
 './assets/characters/rooey.json',
 './assets/characters/rooey.webp',
 './assets/characters/sunny-face.webp',
 './assets/characters/sunny.bin',
 './assets/characters/sunny.json',
 './assets/characters/sunny.webp',
 './assets/characters/tassie-face.webp',
 './assets/characters/tassie.bin',
 './assets/characters/tassie.json',
 './assets/characters/tassie.webp',
 './assets/characters/zara-face.webp',
 './assets/characters/zara.bin',
 './assets/characters/zara.json',
 './assets/characters/zara.webp',
 './assets/worlds/bark.webp',
 './assets/worlds/clearing/catch.webp',
 './assets/worlds/reef/sea.webp',
 './assets/worlds/clearing/card1.webp',
 './assets/worlds/clearing/card2.webp',
 './assets/worlds/clearing/card3.webp',
 './assets/worlds/clearing/card4.webp',
 './assets/worlds/clearing/card5.webp',
 './assets/worlds/clearing/cut.webp',
 './assets/worlds/clearing/far1.webp',
 './assets/worlds/clearing/far2.webp',
 './assets/worlds/clearing/far3.webp',
 './assets/worlds/clearing/far4.webp',
 './assets/worlds/clearing/far5.webp',
 './assets/worlds/clearing/path.webp',
 './assets/worlds/clearing/verge.webp',
 './assets/worlds/clearing/world.json',
 './assets/worlds/outback/card1.webp',
 './assets/worlds/outback/card2.webp',
 './assets/worlds/outback/card3.webp',
 './assets/worlds/outback/card4.webp',
 './assets/worlds/outback/card5.webp',
 './assets/worlds/outback/cut.webp',
 './assets/worlds/outback/far1.webp',
 './assets/worlds/outback/far2.webp',
 './assets/worlds/outback/far3.webp',
 './assets/worlds/outback/far4.webp',
 './assets/worlds/outback/far5.webp',
 './assets/worlds/outback/path.webp',
 './assets/worlds/outback/verge.webp',
 './assets/worlds/outback/world.json',
 './assets/worlds/reef/card1.webp',
 './assets/worlds/reef/card2.webp',
 './assets/worlds/reef/card3.webp',
 './assets/worlds/reef/card4.webp',
 './assets/worlds/reef/card5.webp',
 './assets/worlds/reef/cut.webp',
 './assets/worlds/reef/far1.webp',
 './assets/worlds/reef/far2.webp',
 './assets/worlds/reef/far3.webp',
 './assets/worlds/reef/far4.webp',
 './assets/worlds/reef/far5.webp',
 './assets/worlds/reef/path.webp',
 './assets/worlds/reef/verge.webp',
 './assets/worlds/reef/world.json',
 './assets/worlds/roost/card1.webp',
 './assets/worlds/roost/card2.webp',
 './assets/worlds/roost/card3.webp',
 './assets/worlds/roost/card4.webp',
 './assets/worlds/roost/card5.webp',
 './assets/worlds/roost/cut.webp',
 './assets/worlds/roost/far1.webp',
 './assets/worlds/roost/far2.webp',
 './assets/worlds/roost/far3.webp',
 './assets/worlds/roost/far4.webp',
 './assets/worlds/roost/far5.webp',
 './assets/worlds/roost/path.webp',
 './assets/worlds/roost/verge.webp',
 './assets/worlds/roost/world.json',
 './assets/worlds/starpath/card1.webp',
 './assets/worlds/starpath/card2.webp',
 './assets/worlds/starpath/card3.webp',
 './assets/worlds/starpath/card4.webp',
 './assets/worlds/starpath/card5.webp',
 './assets/worlds/starpath/cut.webp',
 './assets/worlds/starpath/far1.webp',
 './assets/worlds/starpath/far2.webp',
 './assets/worlds/starpath/far3.webp',
 './assets/worlds/starpath/far4.webp',
 './assets/worlds/starpath/far5.webp',
 './assets/worlds/starpath/path.webp',
 './assets/worlds/starpath/verge.webp',
 './assets/worlds/starpath/world.json',
 './assets/worlds/rapids/card1.webp',
 './assets/worlds/rapids/card2.webp',
 './assets/worlds/rapids/card3.webp',
 './assets/worlds/rapids/card4.webp',
 './assets/worlds/rapids/card5.webp',
 './assets/worlds/rapids/cut.webp',
 './assets/worlds/rapids/far1.webp',
 './assets/worlds/rapids/far2.webp',
 './assets/worlds/rapids/far3.webp',
 './assets/worlds/rapids/far4.webp',
 './assets/worlds/rapids/far5.webp',
 './assets/worlds/rapids/path.webp',
 './assets/worlds/rapids/verge.webp',
 './assets/worlds/rapids/world.json',
 './assets/worlds/stones/card1.webp',
 './assets/worlds/stones/card2.webp',
 './assets/worlds/stones/card3.webp',
 './assets/worlds/stones/card4.webp',
 './assets/worlds/stones/card5.webp',
 './assets/worlds/stones/cut.webp',
 './assets/worlds/stones/far1.webp',
 './assets/worlds/stones/far2.webp',
 './assets/worlds/stones/far3.webp',
 './assets/worlds/stones/far4.webp',
 './assets/worlds/stones/far5.webp',
 './assets/worlds/stones/path.webp',
 './assets/worlds/stones/verge.webp',
 './assets/worlds/stones/world.json'];
// The recordings are listed in one file, so a new voice line never has to be added here by hand.
const AUDIO='./assets/audio/';
async function keepAudio(c){
 const r=await fetch(AUDIO+'audio.json');if(!r.ok)return;await c.put(AUDIO+'audio.json',r.clone());
 const j=await r.json(),all=[...new Set([...Object.values(j.sfx).flat(),...Object.values(j.air),...Object.values(j.voice).flatMap(v=>Object.values(v))])].map(f=>AUDIO+f);
 for(let i=0;i<all.length;i+=24)await c.addAll(all.slice(i,i+24));
}
// Songs are cached in the background after activation, one at a time. They are never part of install or activate's waitUntil.
async function keepSongs(){
 const c=await caches.open(CACHE),base=new URL(AUDIO,self.registration.scope).href;
 let r=await c.match(AUDIO+'audio.json');
 if(!r){const f=await fetch(AUDIO+'audio.json');if(!f.ok)return;await c.put(AUDIO+'audio.json',f.clone());r=f}
 const j=await r.json(),songs=j&&typeof j.songs==='object'&&j.songs?Object.values(j.songs):[];
 const urls=[...new Set(songs.filter(s=>typeof s==='string'&&s).map(s=>new URL(s,base).href))].filter(h=>h.startsWith(base));
 for(const h of urls){
  try{
   if(await c.match(h))continue;
   const f=await fetch(h);
   if(f.ok&&f.status===200)await c.put(h,f);
  }catch{}
 }
}
// Answers from the cache; a Range request gets 206 with the matching bytes, or 416 when out of bounds.
async function fromCache(req,name){
 const hit=await (await caches.open(CACHE)).match(name);
 if(!hit)return null;
 const h=req.headers.get('range');
 if(!h)return hit;
 const buf=await hit.arrayBuffer(),total=buf.byteLength,m=/^bytes=(\d+)-(\d*)$/.exec(h.trim());
 if(!m)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+total}});
 const start=+m[1];let end=m[2]===''?total-1:Math.min(+m[2],total-1);
 if(start>=total||start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+total}});
 const body=buf.slice(start,end+1);
 return new Response(body,{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'application/octet-stream','Content-Range':'bytes '+start+'-'+end+'/'+total,'Accept-Ranges':'bytes','Content-Length':String(body.byteLength)}});
}
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(shell);await keepAudio(c)})));
self.addEventListener('activate',e=>{
 const done=(async()=>{
  for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);
  await clients.claim();
 })();
 e.waitUntil(done);
 done.then(()=>keepSongs()).catch(()=>{});
});
self.addEventListener('fetch',e=>{
 let u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 let name=shell.find(p=>new URL(p,self.registration.scope).pathname===u.pathname);
 if(u.pathname===new URL(self.registration.scope).pathname)name=shell[0];
 if(!name&&u.href.startsWith(new URL(AUDIO,self.registration.scope).href))name=u.href;
 if(!name)return;
 if(u.href.startsWith(new URL(AUDIO+'songs/',self.registration.scope).href)){
   // A song is answered from the saved copy first; one heard for the first time is saved as soon as a full 200 arrives.
   e.respondWith((async()=>{
    const hit=await fromCache(e.request,name);
    if(hit)return hit;
    try{
     const r=await fetch(e.request);
     if(r.ok&&r.status===200){try{await (await caches.open(CACHE)).put(name,r.clone())}catch{}}
     return r;
    }catch{return Response.error()}
   })());
   return;
  }
 e.respondWith(fetch(e.request).catch(async()=>await fromCache(e.request,name)||Response.error()));
});
