const $=s=>document.querySelector(s);
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const q=new URLSearchParams(location.search);
if(typeof SHORTS!=='undefined'&&SHORTS.length)SERIES.push({id:'shorts',title:'شورتس ومقاطع قصيرة',cat:'مقاطع قصيرة',desc:'مقاطع قصيرة من قناة الدكتور غير الموجودة داخل قوائم التشغيل. كل مقطع يفتح على يوتيوب.',lessons:SHORTS.map(a=>({v:a[0],t:a[1]}))});
const byId=Object.fromEntries(SERIES.map(s=>[s.id,s]));
const STEP=80;
const tot=s=>s.lessons.length+(s.au?s.au.length:0);
const cnt=s=>{const p=[];if(s.lessons.length)p.push(s.lessons.length+(s.id==='shorts'?' مقطع':' درس'));if(s.au&&s.au.length)p.push(s.au.length+' مادة صوتية');return p.join(' · ')};
const durOf=v=>(typeof DUR!=='undefined'&&DUR[v])?DUR[v]:'';
const thumb=v=>v?`<img src="https://i.ytimg.com/vi/${v}/mqdefault.jpg" alt="" loading="lazy" decoding="async">`:'';
const thumbBig=v=>v?`<img src="https://i.ytimg.com/vi/${v}/hq720.jpg" alt="" loading="eager" decoding="async" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${v}/mqdefault.jpg'">`:'';
const ICON={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/></svg>',
 lib:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h5v13H4z"/><path d="M11.5 5.5h4V18h-4z"/><path d="M18 6l2.5-.6 2 12.6"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
 more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
 sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 10v4h3l4 3.5v-11L7 10H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>'
};
const TABS=[['index.html','الرئيسية','home','home'],['series-list.html','المكتبة','lib','list'],['series-list.html#search','البحث','search','search'],['about.html','المزيد','more','more']];
function chrome(){
 const p=document.body.dataset.page;
 const cur=p==='home'?'home':(p==='list'?(location.hash==='#search'?'search':'lib'):(p==='about'?'more':''));
 const t=document.body.dataset.title||'DrGouda';
 const back=(p==='series'||p==='lesson')?`<a class="back" href="javascript:history.back()" aria-label="رجوع">${ICON.back}</a>`:'';
 const hd=`<header class="top"><div class="bar"><button class="menu" id="mb" aria-label="القائمة">${ICON.menu}</button><span class="ttl">${E(t)}</span>${back}</div></header>
 <div class="menu-panel" id="mp"><div class="sheet"><h3>DrGouda</h3>
 <a class="item" href="index.html">${ICON.home} الرئيسية</a>
 <a class="item" href="series-list.html">${ICON.lib} كل السلاسل</a>
 <a class="item" href="series-list.html#search">${ICON.search} البحث</a>
 <a class="item" href="about.html">${ICON.more} عن الموقع والتثبيت</a>
 <div class="acc">حسابات الدكتور الرسمية (خارج الموقع):<br><a href="https://youtube.com/@drmohamadgoda" target="_blank" rel="noopener">يوتيوب</a> · <a href="https://drmohamadgoda.sarhne.com" target="_blank" rel="noopener">صراحة</a> · <a href="https://t.me/DrMohamadGoda" target="_blank" rel="noopener">تليجرام</a> · <a href="https://www.facebook.com/DrMohamadGodaOfficialPage/storefront?entry=pinned_comment" target="_blank" rel="noopener">فيسبوك</a> · <a href="https://on.soundcloud.com/IGvdOEbmjdL87Dgc7v" target="_blank" rel="noopener">ساوند كلاود</a></div>
 <div class="acc">موقع غير رسمي، غير تابع للدكتور أو لقناته أو لموقع الطريق إلى الله.</div>
 </div></div>`;
 const tb=`<nav class="tabbar">${TABS.map(([h,l,ic,k])=>`<a href="${h}" class="${cur===k?'on':''}">${ICON[ic]}<span>${l}</span></a>`).join('')}</nav>`;
 document.body.insertAdjacentHTML('afterbegin',hd);
 document.body.insertAdjacentHTML('beforeend',tb);
 document.getElementById('mb').addEventListener('click',()=>document.getElementById('mp').classList.add('on'));
 document.getElementById('mp').addEventListener('click',e=>{if(e.target.id==='mp')e.target.classList.remove('on')});
}
function foot(){return `<div class="wrap"><p class="footnote">موقع غير رسمي لتجميع الدروس، غير تابع للدكتور محمد جودة أو قناته أو موقع الطريق إلى الله.<br>كل المواد من يوتيوب وموقع الطريق إلى الله، ولأصحابها كل الحقوق. <a href="about.html" style="color:var(--navy);font-weight:700">تفاصيل</a></p></div>`}
function card(s){const v=s.lessons.length?s.lessons[0].v:'';const d=s.lessons.length?durOf(v):'';
 return `<a class="sc" href="series.html?s=${s.id}"><div class="thumb">${thumb(v)}<span class="tag">${E(s.cat)}</span>${d?`<span class="dur">${d}</span>`:''}</div><div class="body"><b>${E(s.title)}</b><small>${cnt(s)}</small></div></a>`}
function vcard(s,i){const l=s.lessons[i||0];const v=l?l.v:'';const d=durOf(v);
 return `<a class="vcard" href="lesson.html?s=${s.id}&n=${(i||0)+1}"><div class="thumb">${thumb(v)}${d?`<span class="dur">${d}</span>`:''}</div><div class="body"><b>${E(l?l.t:s.title)}</b><small>${E(s.title)}</small></div></a>`}
function acard(s){return `<a class="vcard" href="series.html?s=${s.id}#audio"><div class="thumb acover"><span class="circle">${ICON.sound}</span></div><div class="body"><b>${E(s.title)}</b><small>${s.au.length} مادة صوتية</small></div></a>`}
function auList(s){return `<div class="card list" id="audio">`+s.au.map((a,i)=>`<a href="${E(a[1])}" target="_blank" rel="noopener"><span class="num">${i+1}</span><span><b>${E(a[0])}</b><br><small class="mut">استمع على الطريق إلى الله</small></span></a>`).join('')+`</div>`}
function rowsHTML(s,a,b){return s.lessons.slice(a,b).map((l,k)=>`<a href="lesson.html?s=${s.id}&n=${a+k+1}"><span class="num">${a+k+1}</span><span><b>${E(l.t)}</b>${l.d?`<br><small class="mut">${l.d}</small>`:''}</span>${durOf(l.v)?`<small class="mut" style="direction:ltr;margin-inline-start:auto">${durOf(l.v)}</small>`:''}</a>`).join('')}
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
document.addEventListener('DOMContentLoaded',()=>{
 if(!document.querySelector('link[rel=manifest]')){const l=document.createElement('link');l.rel='manifest';l.href='manifest.json';document.head.appendChild(l);}
 chrome();
 const p=document.body.dataset.page;
 if(p==='home'){
  const f=SERIES.find(s=>s.featured)||SERIES[0];
  const fv=f.lessons.length?f.lessons[0].v:'';
  $('#feat').innerHTML=`<a class="feat" href="series.html?s=${f.id}"><div class="thumb">${thumbBig(fv)}${durOf(fv)?`<span class="dur big">${durOf(fv)}</span>`:''}</div><div class="body"><span class="lbl">ابدأ من هنا</span><h3>${E(f.title)}</h3><p>${E(f.desc||'')}</p><span class="meta">${cnt(f)}</span></div></a>`;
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
  const onlyAudio=q.get('audio');
  const cats=[...new Set(SERIES.map(s=>s.cat))];
  $('#cat').innerHTML='<option value="">كل التصنيفات</option>'+cats.map(c=>`<option>${E(c)}</option>`).join('');
  const render=()=>{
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
    ls=m.length?`<h2 class="sec">نتائج البحث (${m.length})</h2><div class="card list">`+m.slice(0,60).map(x=>`<a href="${x.h}"${x.ext?' target="_blank" rel="noopener"':''}><span class="num">${x.ext?'♪':x.i+1}</span><span><b>${E(x.t)}</b><br><small class="mut">${E(x.s.title)}${x.ext?' · مادة صوتية':''}</small></span></a>`).join('')+(m.length>60?`<p class="mut" style="padding:10px 6px">يظهر أول 60 نتيجة من ${m.length}. اكتب كلمة أدق.</p>`:'')+'</div>':'';
   }
   $('#lres').innerHTML=ls;
  };
  $('#q').addEventListener('input',render);$('#cat').addEventListener('change',render);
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
  h+='</div><div class="acts">';
  if(n<s.lessons.length)h+=`<a class="btn o" href="lesson.html?s=${s.id}&n=${n+1}">التالي ←</a>`;
  if(n>1)h+=`<a class="btn o" href="lesson.html?s=${s.id}&n=${n-1}">→ السابق</a>`;
  h+='</div>';
  $('#main').innerHTML=h;
 }
});
