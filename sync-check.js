#!/usr/bin/env node
/* DrGouda sync check - reports content on the Dr's sources that is not on the site yet.
   Usage: node sync-check.js [--json]
   No dependencies. Reads data.js, then checks:
     1. every YouTube playlist RSS feed (new lessons)
     2. the channel RSS feed (new videos, including ones not in any playlist)
     3. every way2allah series page (new audio items)
   Exit code 0 always; output is a human summary, or JSON with --json. */
const fs=require('fs'),path=require('path');
const CHANNEL='UCUrDUobVuaIYkz-HN8ZhafA';
const UA={'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'};
const src=fs.readFileSync(path.join(__dirname,'data.js'),'utf8');
const SERIES=eval(src.match(/const SERIES\s*=\s*(\[[\s\S]*?\])\s*;\s*(?:\n\s*)?const SHORTS/)[1]);
const known=new Set();SERIES.forEach(s=>s.lessons.forEach(l=>known.add(l.v)));
const shm=src.match(/const SHORTS=(\[[\s\S]*?\]);/);
if(shm)JSON.parse(shm[1]).forEach(a=>known.add(a[0]));
const dec=s=>String(s||'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
async function get(u){const r=await fetch(u,{headers:UA});if(!r.ok)throw new Error(u+' -> '+r.status);return r.text()}
function rssEntries(xml){
  const out=[];
  for(const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)){
    const b=m[1];
    const id=(b.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)||[])[1];
    const t=(b.match(/<title>([\s\S]*?)<\/title>/)||[])[1];
    const d=(b.match(/<published>([^<]+)<\/published>/)||[])[1];
    if(id)out.push({v:id,t:dec(t),d:d||''});
  }
  return out;
}
(async()=>{
  const report={newLessons:[],newStandalone:[],newAudio:[]};
  const pls=[...new Set(SERIES.map(s=>s.pl).filter(Boolean))];
  for(const pl of pls){
    try{
      const feed=rssEntries(await get('https://www.youtube.com/feeds/videos.xml?playlist_id='+pl));
      const s=SERIES.find(x=>x.pl===pl);
      feed.filter(e=>!known.has(e.v)).forEach(e=>report.newLessons.push({series:s?s.title:'',seriesId:s?s.id:'',pl,v:e.v,title:e.t,published:e.d}));
    }catch(e){report.newLessons.push({pl,error:String(e.message||e)});}
  }
  try{
    const feed=rssEntries(await get('https://www.youtube.com/feeds/videos.xml?channel_id='+CHANNEL));
    feed.filter(e=>!known.has(e.v)).forEach(e=>report.newStandalone.push({v:e.v,title:e.t,published:e.d}));
  }catch(e){report.newStandalone.push({error:String(e.message||e)});}
  for(const s of SERIES.filter(x=>x.audio)){
    try{
      const html=await get(s.audio);
      const have=new Set((s.au||[]).map(a=>a[1]));
      const items=[...html.matchAll(/<a href="(\/khotab-item-\d+\.htm)" class="w2a-item-card-title">([\s\S]*?)<\/a>/g)]
        .map(m=>({u:'https://way2allah.com'+m[1],t:dec(m[2].replace(/<[^>]+>/g,''))}));
      items.filter(i=>!have.has(i.u)).forEach(i=>report.newAudio.push({series:s.title,seriesId:s.id,u:i.u,title:i.t}));
    }catch(e){report.newAudio.push({series:s.title,seriesId:s.id,error:String(e.message||e)});}
  }
  if(process.argv.includes('--json')){console.log(JSON.stringify(report,null,1));return}
  const ok=x=>x.filter(i=>!i.error);
  const bad=x=>x.filter(i=>i.error);
  console.log('DrGouda sync check');
  console.log('new lessons in known playlists: '+ok(report.newLessons).length);
  ok(report.newLessons).forEach(i=>console.log('  ['+i.series+'] '+i.title+'  https://youtu.be/'+i.v+'  ('+i.published.slice(0,10)+')'));
  console.log('new videos not on the site (channel feed): '+ok(report.newStandalone).length);
  ok(report.newStandalone).forEach(i=>console.log('  '+i.title+'  https://youtu.be/'+i.v+'  ('+i.published.slice(0,10)+')'));
  console.log('new audio items on way2allah: '+ok(report.newAudio).length);
  ok(report.newAudio).forEach(i=>console.log('  ['+i.series+'] '+i.title+'  '+i.u));
  const errs=[...bad(report.newLessons),...bad(report.newStandalone),...bad(report.newAudio)];
  if(errs.length){console.log('checks that failed: '+errs.length);errs.forEach(e=>console.log('  '+JSON.stringify(e)));}
})();
