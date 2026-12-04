const C='drgouda-v7';
const SHELL=['./','./index.html','./series-list.html','./series.html','./lesson.html','./about.html','./style.css','./app.js','./data.js','./manifest.json','./icon-512.png','./icon-192.png','./icon-maskable-512.png','./icon-maskable-192.png','./apple-touch-icon.png','./favicon-32.png','./logo-header.png','./tasbeeh.html','./dhikr.js','./ayat.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET')return;
 let u;try{u=new URL(r.url)}catch(err){return}
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{
  const cache=await caches.open(C);
  try{
   const res=await fetch(r);
   if(res&&res.status===200&&res.type==='basic')cache.put(r,res.clone());
   return res;
  }catch(err){
   const hit=await cache.match(r);
   if(hit)return hit;
   if(r.mode==='navigate')return (await cache.match('./index.html'))||Response.error();
   return Response.error();
  }
 })());
});
