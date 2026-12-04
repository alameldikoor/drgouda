const C='drgouda-v2';
const SHELL=['./','./index.html','./series-list.html','./series.html','./lesson.html','./about.html','./style.css','./app.js','./data.js','./manifest.json','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET')return;
 let u;try{u=new URL(r.url)}catch(err){return}
 if(u.origin!==location.origin)return;
 e.respondWith(caches.match(r).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.status===200&&res.type==='basic')caches.open(C).then(c=>c.put(r,res.clone()));return res})
   .catch(()=>hit||caches.match('./index.html'));
  return hit||net;
 }));
});
