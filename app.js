const $=s=>document.querySelector(s);
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
try{if(localStorage.getItem('dg_theme')==='dark'){document.documentElement.dataset.theme='dark';var _m=document.querySelector('meta[name=theme-color]');if(_m)_m.content='#0b1230'}}catch(e){}
const LS={g(k,d){try{const v=JSON.parse(localStorage.getItem('dg_'+k));return v==null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem('dg_'+k,JSON.stringify(v))}catch(e){}}};
const FAV=()=>LS.g('fav',[]);
const isFav=(s,n)=>FAV().some(x=>x.s===s&&x.n===n);
function toggleFav(o){const a=FAV().filter(x=>!(x.s===o.s&&x.n===o.n));if(a.length===FAV().length)a.push(o);LS.s('fav',a);return a.some(x=>x.s===o.s&&x.n===o.n)}
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2000)}
function applyTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('dg_theme',t)}catch(e){}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#060d2e':'#0a1850'}
function curTheme(){return document.documentElement.dataset.theme==='dark'?'dark':'light'}
const q=new URLSearchParams(location.search);
if(typeof SHORTS!=='undefined'&&SHORTS.length)SERIES.push({id:'shorts',title:'شورتس ومقاطع قصيرة',cat:'مقاطع قصيرة',desc:'مقاطع قصيرة من قناة الدكتور غير الموجودة داخل قوائم التشغيل. كل مقطع يفتح على يوتيوب.',lessons:SHORTS.map(a=>({v:a[0],t:a[1]}))});
const byId=Object.fromEntries(SERIES.map(s=>[s.id,s]));
const STEP=80;
const tot=s=>s.lessons.length+(s.au?s.au.length:0);
const cnt=s=>{const p=[];if(s.lessons.length)p.push(s.lessons.length+(s.id==='shorts'?' مقطع':' درس'));if(s.au&&s.au.length)p.push(s.au.length+' مادة صوتية');return p.join(' · ')};
const durOf=v=>(typeof DUR!=='undefined'&&DUR[v])?DUR[v]:'';
const thumb=v=>v?`<img src="https://i.ytimg.com/vi/${v}/mqdefault.jpg" alt="" loading="lazy" decoding="async">`:'';
const thumbBig=v=>v?`<img src="https://i.ytimg.com/vi/${v}/hq720.jpg" alt="" loading="eager" decoding="async" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${v}/mqdefault.jpg'">`:'';
function coverArt(s){
 const t=String(s.title||''),words=t.split(/\s+/).filter(Boolean);
 const rtl=/[\u0600-\u06FF]/.test(t);
 let lines=[];
 if(words.length){
  const max=t.length>34?17:(t.length>26?20:26);
  let cur='';
  words.forEach(function(w){if(!cur)cur=w;else if((cur+' '+w).length<=max)cur+=' '+w;else{lines.push(cur);cur=w}});
  if(cur)lines.push(cur);
  if(lines.length>2){const mid=Math.ceil(words.length/2);lines=[words.slice(0,mid).join(' '),words.slice(mid).join(' ')]}
 }
 const longest=lines.reduce(function(a,l){return Math.max(a,l.length)},0);
 const fs=longest>22?16:(longest>18?19:(longest>14?22:26));
 const lh=Math.round(fs*1.5);
 const startY=lines.length>1?84:96;
 const g=[[100,0],[0,0],[100,100],[0,100]][(s.id||'').replace(/\D/g,'')%4]||[100,0];
 const id='c'+String(s.id||'x').replace(/[^a-z0-9]/gi,'');
 const txt=lines.map(function(l,k){return `<text x="160" y="${startY+k*lh}" text-anchor="middle" direction="${rtl?'rtl':'ltr'}" font-family="'Segoe UI',Tahoma,'Noto Naskh Arabic',Arial,sans-serif" font-size="${fs}" font-weight="700" fill="#ffffff">${E(l)}</text>`}).join('');
 return `<svg class="cvr" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${E(t)}"><defs><linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a1850"/><stop offset="1" stop-color="#1d2f6d"/></linearGradient><radialGradient id="gl${id}" cx="${g[0]}%" cy="${g[1]}%" r="78%"><stop offset="0" stop-color="#c9a24b" stop-opacity=".34"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient></defs><rect width="320" height="180" fill="url(#bg${id})"/><rect width="320" height="180" fill="url(#gl${id})"/>${txt}<rect x="140" y="${startY+(lines.length-1)*lh+14}" width="40" height="2.4" rx="1.2" fill="#c9a24b"/></svg>`;
}
const ICON={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/></svg>',
 lib:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h5v13H4z"/><path d="M11.5 5.5h4V18h-4z"/><path d="M18 6l2.5-.6 2 12.6"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
 more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/></svg>',
 beads:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="4" r="1.7"/><circle cx="17.7" cy="6.3" r="1.7"/><circle cx="20" cy="12" r="1.7"/><circle cx="17.7" cy="17.7" r="1.7"/><circle cx="12" cy="20" r="1.7"/><circle cx="6.3" cy="17.7" r="1.7"/><circle cx="4" cy="12" r="1.7"/><circle cx="6.3" cy="6.3" r="1.7"/></svg>',
 info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 11.2v5"/><circle cx="12" cy="7.9" r="1.15" fill="currentColor" stroke="none"/></svg>',
 person:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.2" r="3.6"/><path d="M4.8 20c.6-3.5 3.6-5.6 7.2-5.6s6.6 2.1 7.2 5.6"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z"/></svg>',
 starOn:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M8 8l4-4 4 4"/><path d="M5 14v5h14v-5"/></svg>',
 sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 10v4h3l4 3.5v-11L7 10H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>'
};
const TABS=[['index.html','الرئيسية','home','home'],['series-list.html','المكتبة','lib','list'],['series-list.html#search','البحث','search','search'],['about.html','المزيد','more','more']];
function dailyLesson(){
 const all=[];SERIES.forEach(s=>{if(s.id==='shorts')return;s.lessons.forEach((l,i)=>{if(l.v&&typeof DUR!=='undefined'&&DUR[l.v])all.push({s,i})})});
 const d=new Date();const seed=d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate();
 return all.length?all[seed%all.length]:null;
}
function chrome(){
 const p=document.body.dataset.page;
 const cur=p==='home'?'home':(p==='list'?(location.hash==='#search'?'search':'lib'):((p==='about'||p==='tasbeeh')?'more':''));
 const t=document.body.dataset.title||'DrGouda';
 const back=(p==='series'||p==='lesson')?`<a class="back" href="javascript:history.back()" aria-label="رجوع">${ICON.back}</a>`:'';
 const dcur=p==='home'?'home':(p==='list'?(q.get('fav')==='1'?'fav':(location.hash==='#search'?'search':'lib')):(p==='about'?'about':(p==='tasbeeh'?'tasbeeh':(p==='doctor'?'doctor':''))));
 const mi=(k,h,ic,lb)=>`<a class="item${dcur===k?' on':''}" href="${h}"${dcur===k?' aria-current="page"':''}>${ICON[ic]}<span>${lb}</span></a>`;
 const dark=curTheme()==='dark';
 const hd=`<header class="top"><div class="bar"><button class="menu" id="mb" aria-label="القائمة">${ICON.menu}</button><img class="logo" src="logo-header.png" alt="د. محمد جودة" height="34"><span class="ttl">${E(t)}</span>${back}<button class="menu tgl" id="tb" aria-label="الوضع الليلي">${curTheme()==='dark'?ICON.sun:ICON.moon}</button></div></header>
 <div class="menu-panel" id="mp"><div class="sheet">
 <div class="sheet-hd"><h3>DrGouda</h3></div>
 <nav class="mnav">
 ${mi('home','index.html','home','الرئيسية')}
 ${mi('lib','series-list.html','lib','كل السلاسل')}
 ${mi('search','series-list.html#search','search','البحث')}
 ${mi('fav','series-list.html?fav=1','star','المفضلة')}
 ${mi('tasbeeh','tasbeeh.html','beads','المسبحة')}
 ${mi('doctor','doctor.html','person','عن الدكتور')}
 ${mi('about','about.html','info','عن الموقع والتثبيت')}
 <div class="sep"></div>
 <button class="item" id="mdark" type="button">${dark?ICON.sun:ICON.moon}<span>${dark?'الوضع النهاري':'الوضع الليلي'}</span></button>
 </nav>
 <div class="acc">حسابات الدكتور الرسمية (خارج الموقع):<br><a href="https://youtube.com/@drmohamadgoda" target="_blank" rel="noopener">يوتيوب</a> · <a href="https://drmohamadgoda.sarhne.com" target="_blank" rel="noopener">صراحة</a> · <a href="https://t.me/DrMohamadGoda" target="_blank" rel="noopener">تليجرام</a> · <a href="https://www.facebook.com/DrMohamadGodaOfficialPage/storefront?entry=pinned_comment" target="_blank" rel="noopener">فيسبوك</a> · <a href="https://on.soundcloud.com/IGvdOEbmjdL87Dgc7v" target="_blank" rel="noopener">ساوند كلاود</a></div>
 </div></div>`;
 const tb=`<nav class="tabbar">${TABS.map(([h,l,ic,k])=>`<a href="${h}" class="${cur===k?'on':''}">${ICON[ic]}<span>${l}</span></a>`).join('')}</nav>`;
 document.body.insertAdjacentHTML('afterbegin',hd);
 document.body.insertAdjacentHTML('beforeend',tb);
 document.getElementById('mb').addEventListener('click',()=>document.getElementById('mp').classList.add('on'));
 const flip=()=>{const n=curTheme()==='dark'?'light':'dark';applyTheme(n);const b=document.getElementById('tb');if(b)b.innerHTML=n==='dark'?ICON.sun:ICON.moon;const d=document.getElementById('mdark');if(d)d.innerHTML=(n==='dark'?ICON.sun:ICON.moon)+'<span>'+(n==='dark'?'الوضع النهاري':'الوضع الليلي')+'</span>';toast(n==='dark'?'الوضع الليلي اتفعّل':'رجعنا للوضع النهاري')};
 const tbBtn=document.getElementById('tb');if(tbBtn)tbBtn.addEventListener('click',flip);
 const mdBtn=document.getElementById('mdark');if(mdBtn)mdBtn.addEventListener('click',flip);
 document.getElementById('mp').addEventListener('click',e=>{if(e.target.id==='mp')e.target.classList.remove('on')});
}
function foot(){return `<div class="wrap"><p class="footnote">الموقع الرسمي لدروس الدكتور محمد جودة</p><p class="footnote vc" hidden>عدد الزيارات: <b class="vn"></b></p></div>`}
function card(s){const v=s.lessons.length?s.lessons[0].v:'';const d=s.lessons.length?durOf(v):'';
 return `<a class="sc" href="series.html?s=${s.id}"><div class="thumb">${v?thumb(v):coverArt(s)}<span class="tag">${E(s.cat)}</span>${d?`<span class="dur">${d}</span>`:''}</div><div class="body"><b>${E(s.title)}</b><small>${cnt(s)}</small></div></a>`}
function vcard(s,i){const l=s.lessons[i||0];const v=l?l.v:'';const d=durOf(v);
 return `<a class="vcard" href="lesson.html?s=${s.id}&n=${(i||0)+1}"><div class="thumb">${thumb(v)}${d?`<span class="dur">${d}</span>`:''}</div><div class="body"><b>${E(l?l.t:s.title)}</b><small>${E(s.title)}</small></div></a>`}
function acard(s){return `<a class="vcard" href="series.html?s=${s.id}#audio"><div class="thumb acover"><span class="circle">${ICON.sound}</span></div><div class="body"><b>${E(s.title)}</b><small>${s.au.length} مادة صوتية</small></div></a>`}
function auList(s){return `<div class="card list" id="audio">`+s.au.map((a,i)=>`<a href="${E(a[1])}" target="_blank" rel="noopener"><span class="num">${i+1}</span><span><b>${E(a[0])}</b><br><small class="mut">استمع على الطريق إلى الله</small></span></a>`).join('')+`</div>`}
function rowsHTML(s,a,b){return s.lessons.slice(a,b).map((l,k)=>`<a href="lesson.html?s=${s.id}&n=${a+k+1}"><span class="num">${a+k+1}</span><span><b>${E(l.t)}</b>${l.d?`<br><small class="mut">${l.d}</small>`:''}</span>${durOf(l.v)?`<small class="mut" style="direction:ltr;margin-inline-start:auto">${durOf(l.v)}</small>`:''}</a>`).join('')}
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
document.addEventListener('DOMContentLoaded',()=>{
 if(!document.querySelector('link[rel=icon]')){const f=document.createElement('link');f.rel='icon';f.type='image/png';f.href='icon-192.png';document.head.appendChild(f);const a=document.createElement('link');a.rel='apple-touch-icon';a.href='icon-192.png';document.head.appendChild(a);}
 if(!document.querySelector('link[rel=manifest]')){const l=document.createElement('link');l.rel='manifest';l.href='manifest.json';document.head.appendChild(l);}
 chrome();
 const ftEl=document.getElementById('ft');if(ftEl)ftEl.innerHTML=foot();
 const p=document.body.dataset.page;
 if(p==='home'){
  const dl=dailyLesson();
  if(dl){const L=dl.s.lessons[dl.i];const dv=L.v;
   $('#feat').innerHTML=`<a class="feat" href="lesson.html?s=${dl.s.id}&n=${dl.i+1}"><div class="thumb">${thumbBig(dv)}${durOf(dv)?`<span class="dur big">${durOf(dv)}</span>`:''}</div><div class="body"><span class="lbl">درس اليوم</span><h3>${E(L.t)}</h3><p>${E(dl.s.title)}</p><span class="meta">${E(dl.s.cat)}${durOf(dv)?' · '+durOf(dv):''}</span></div></a>`;
  }
  const rec=LS.g('recent',[]);
  let top='';
  if(rec.length){
   top+=`<h2 class="sec">كمّل من حيث وقفت</h2><div class="rail">`+rec.slice(0,8).map(r=>{
    const sr=byId[r.s];if(!sr)return'';const l=sr.lessons[r.n-1];if(!l)return'';
    return `<a class="vcard" href="lesson.html?s=${r.s}&n=${r.n}"><div class="thumb">${thumb(l.v)}${durOf(l.v)?`<span class="dur">${durOf(l.v)}</span>`:''}</div><div class="body"><b>${E(l.t)}</b><small>${E(sr.title)}</small></div></a>`
   }).join('')+`</div>`;
  }
  const fv2=FAV();
  if(fv2.length){
   top+=`<h2 class="sec">المفضلة <a href="series-list.html?fav=1">عرض الكل <svg viewBox="0 0 24 24" style="width:12px;height:12px;vertical-align:-1px" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></a></h2><div class="rail">`+fv2.slice(0,8).map(r=>{
    const sr=byId[r.s];if(!sr)return'';const l=sr.lessons[r.n-1];if(!l)return'';
    return `<a class="vcard" href="lesson.html?s=${r.s}&n=${r.n}"><div class="thumb">${thumb(l.v)}${durOf(l.v)?`<span class="dur">${durOf(l.v)}</span>`:''}</div><div class="body"><b>${E(l.t)}</b><small>${E(sr.title)}</small></div></a>`
   }).join('')+`</div>`;
  }
  if(top)$('#feat').insertAdjacentHTML('beforebegin',top);
  const cats={};SERIES.forEach(s=>{cats[s.cat]=(cats[s.cat]||0)+1});
  const order=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  $('#pills').innerHTML=order.map(([c,n])=>`<a class="pill" href="series-list.html?cat=${encodeURIComponent(c)}">${E(c)}<span class="n">${n}</span></a>`).join('');
  const big=SERIES.filter(s=>s.id!=='shorts'&&s.lessons.length).sort((a,b)=>tot(b)-tot(a));
  $('#rail1').innerHTML=big.slice(0,10).map(s=>vcard(s,0)).join('');
  const au=SERIES.filter(s=>s.au&&s.au.length&&s.lessons.length===0).sort((a,b)=>b.au.length-a.au.length);
  const au2=au.length?au:SERIES.filter(s=>s.au&&s.au.length).sort((a,b)=>b.au.length-a.au.length);
  $('#rail2').innerHTML=au2.slice(0,10).map(acard).join('');
  $('#big').innerHTML=big.slice(0,8).map(card).join('');
  const vc=SERIES.reduce((a,s)=>a+s.lessons.length,0),ac=SERIES.reduce((a,s)=>a+(s.au?s.au.length:0),0);
  $('#stat').textContent=SERIES.length+' سلسلة · '+vc+' درس ومقطع · '+ac+' مادة صوتية';
 }
 if(p==='list'){
  const onlyAudio=q.get('audio');const onlyFav=q.get('fav');
  const cats=[...new Set(SERIES.map(s=>s.cat))];
  $('#cat').innerHTML='<option value="">كل التصنيفات</option>'+cats.map(c=>`<option>${E(c)}</option>`).join('');
  const hl=(txt,term)=>{if(!term||term.length<2)return E(txt);const i=txt.toLowerCase().indexOf(term.toLowerCase());if(i<0)return E(txt);return E(txt.slice(0,i))+'<mark>'+E(txt.slice(i,i+term.length))+'</mark>'+E(txt.slice(i+term.length))};
  const render=()=>{
   if(onlyFav){const f=FAV();
    $('#sres').innerHTML='';$('#scount').textContent=f.length+' درس في المفضلة';
    $('#lres').innerHTML=f.length?'<div class="card list">'+f.map(r=>{const sr=byId[r.s];if(!sr)return'';return `<a href="lesson.html?s=${r.s}&n=${r.n}"><span class="num">${ICON.starOn}</span><span><b>${E(r.t)}</b><br><small class="mut">${E(sr.title)}</small></span></a>`}).join('')+'</div>':'<p class="mut">مفيش دروس في المفضلة لسه. اضغط النجمة في أي درس.</p>';
    return;}
   const t=$('#q').value.trim(),c=$('#cat').value;
   const sr=SERIES.filter(s=>(!c||s.cat===c)&&(!t||s.title.includes(t))&&(!onlyAudio||(s.au&&s.au.length))).sort((a,b)=>(a.id==='shorts')-(b.id==='shorts')||tot(b)-tot(a));
   $('#sres').innerHTML=sr.map(card).join('')||'<p class="mut">لا توجد سلاسل مطابقة.</p>';
   $('#scount').textContent=sr.length+(onlyAudio?' سلسلة صوتية':' سلسلة')+(c?' في '+c:'');
   let ls='';
   if(t.length>=2){
    const m=[];
    SERIES.forEach(s=>{if((c&&s.cat!==c)||s.id==='shorts')return;
     s.lessons.forEach((l,i)=>{if(l.t.includes(t))m.push({s,i,t:l.t,h:'lesson.html?s='+s.id+'&n='+(i+1),ext:false})});
     (s.au||[]).forEach(a=>{if(a[0].includes(t))m.push({s,i:0,t:a[0],h:a[1],ext:true})});
    });
    ls=m.length?`<h2 class="sec">نتائج البحث (${m.length})</h2><div class="card list">`+m.slice(0,60).map(x=>`<a href="${x.h}"${x.ext?' target="_blank" rel="noopener"':''}><span class="num">${x.ext?'♪':x.i+1}</span><span><b>${hl(x.t,t)}</b><br><small class="mut">${E(x.s.title)}${x.ext?' · مادة صوتية':''}</small></span></a>`).join('')+(m.length>60?`<p class="mut" style="padding:10px 6px">يظهر أول 60 نتيجة من ${m.length}. اكتب كلمة أدق.</p>`:'')+'</div>':'';
   }
   $('#lres').innerHTML=ls;
  };
  let dtm;const deb=()=>{clearTimeout(dtm);dtm=setTimeout(render,110)};
  $('#q').addEventListener('input',deb);$('#cat').addEventListener('change',render);
  if(q.get('q'))$('#q').value=q.get('q');
  if(q.get('cat'))$('#cat').value=q.get('cat');
  render();
  if(location.hash==='#search'){setTimeout(()=>{const i=$('#q');i.focus();i.scrollIntoView({block:'center'})},80)}
 }
 if(p==='series'){
  const s=byId[q.get('s')];if(!s){$('#main').innerHTML='<p>السلسلة غير موجودة. <a href="series-list.html">كل السلاسل</a></p>';return}
  document.title=s.title+' | DrGouda';
  let h=`<div class="crumb"><a href="index.html">الرئيسية</a> / <a href="series-list.html">المكتبة</a> / ${E(s.title)}</div><h2 class="t">${E(s.title)}</h2><div class="mut">${cnt(s)}</div>`;
  if(s.desc)h+=`<p class="mut">${E(s.desc)}</p>`;
  h+='<div class="acts">';
  if(s.pl)h+=`<a class="btn" href="https://www.youtube.com/playlist?list=${s.pl}" target="_blank" rel="noopener">قائمة التشغيل على يوتيوب</a>`;
  if(s.audio)h+=`<a class="btn o" href="${s.audio}" target="_blank" rel="noopener">السلسلة على الطريق إلى الله</a>`;
  if(s.id==='shorts')h+=`<a class="btn o" href="https://www.youtube.com/@drmohamadgoda/shorts" target="_blank" rel="noopener">الشورتس على يوتيوب</a>`;
  h+='</div>';
  if(s.lessons.length){
   h+=`<div class="card list" id="vlist">${rowsHTML(s,0,STEP)}</div>`;
   if(s.lessons.length>STEP)h+=`<p style="text-align:center;margin-top:12px"><button class="btn o" id="more" data-shown="${STEP}">اعرض المزيد (${s.lessons.length-STEP})</button></p>`;
  }
  if(s.au&&s.au.length){
   if(s.lessons.length)h+=`<details class="auwrap"><summary>المواد الصوتية على الطريق إلى الله (${s.au.length})</summary>${auList(s)}</details>`;
   else h+=`<h2 class="sec">المواد الصوتية (${s.au.length})</h2>${auList(s)}`;
  }
  $('#main').innerHTML=h;
  const more=$('#more');
  if(more)more.addEventListener('click',()=>{
   const shown=+more.dataset.shown,next=Math.min(shown+STEP,s.lessons.length);
   $('#vlist').insertAdjacentHTML('beforeend',rowsHTML(s,shown,next));
   more.dataset.shown=next;
   const left=s.lessons.length-next;
   if(left>0)more.textContent='اعرض المزيد ('+left+')';else more.remove();
  });
 }
 if(p==='lesson'){
  const s=byId[q.get('s')],n=+q.get('n');const l=s&&s.lessons[n-1];
  if(!l){$('#main').innerHTML='<p>الدرس غير موجود. <a href="series-list.html">كل السلاسل</a></p>';return}
  document.title=l.t+' | DrGouda';
  let h=`<div class="crumb"><a href="index.html">الرئيسية</a> / <a href="series.html?s=${s.id}">${E(s.title)}</a> / ${n}</div><h2 class="t">${E(l.t)}</h2><div class="mut">${E(s.title)}${durOf(l.v)?' · '+durOf(l.v):''}</div>`;
  h+=`<div class="player${s.id==='shorts'?' vert':''}"><iframe src="https://www.youtube-nocookie.com/embed/${l.v}?rel=0" title="${E(l.t)}" allow="accelerometer;encrypted-media;picture-in-picture;fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
  h+=`<div class="acts"><a class="btn" href="https://www.youtube.com/watch?v=${l.v}" target="_blank" rel="noopener">افتح على يوتيوب</a>`;
  if(s.audio)h+=`<a class="btn o" href="series.html?s=${s.id}#audio">استمع للصوتيات</a>`;
  h+=`</div><div class="acts"><button class="btn o" id="favbtn">${isFav(s.id,n)?ICON.starOn+' في المفضلة':ICON.star+' ضيف للمفضلة'}</button><button class="btn o" id="sharebtn">${ICON.share} شارك</button></div><div class="acts">`;
  if(n<s.lessons.length)h+=`<a class="btn o" href="lesson.html?s=${s.id}&n=${n+1}">التالي ←</a>`;
  if(n>1)h+=`<a class="btn o" href="lesson.html?s=${s.id}&n=${n-1}">→ السابق</a>`;
  h+='</div>';
  $('#main').innerHTML=h;
  const fbtn=document.getElementById('favbtn');
  if(fbtn)fbtn.addEventListener('click',()=>{const on=toggleFav({s:s.id,n:n,t:l.t,v:l.v});fbtn.innerHTML=on?ICON.starOn+' في المفضلة':ICON.star+' ضيف للمفضلة';toast(on?'اتضاف للمفضلة':'اتشال من المفضلة')});
  const sbtn=document.getElementById('sharebtn');
  if(sbtn)sbtn.addEventListener('click',async()=>{const url=location.href;try{if(navigator.share){await navigator.share({title:l.t,text:l.t+' — DrGouda',url});return}await navigator.clipboard.writeText(url);toast('الرابط اتنسخ')}catch(e){}});
  const rec=LS.g('recent',[]);
  LS.s('recent',[{s:s.id,n:n,t:l.t,v:l.v,ts:Date.now()},...rec.filter(x=>!(x.s===s.id&&x.n===n))].slice(0,20));
 }
});

/* visitor counter: one hit per browser session, silent on failure, no personal data */
(function(){const B='https://abacus.jasoncameron.dev/',P='alameldikoor-drgouda/visits';
function show(n){document.querySelectorAll('.vc').forEach(e=>{const b=e.querySelector('.vn');if(b)b.textContent=Number(n).toLocaleString('en-US');e.hidden=false})}
async function run(){try{let seen=false;try{seen=sessionStorage.getItem('dg_hit')==='1'}catch(e){}
const r=await fetch(B+(seen?'get/':'hit/')+P);if(!r.ok)return;const j=await r.json();if(typeof j.value!=='number')return;
if(!seen){try{sessionStorage.setItem('dg_hit','1')}catch(e){}}show(j.value)}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,300));else setTimeout(run,300)})();
