const $=s=>document.querySelector(s);
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const q=new URLSearchParams(location.search);
if(typeof SHORTS!=='undefined'&&SHORTS.length)SERIES.push({id:'shorts',title:'شورتس ومقاطع قصيرة',cat:'مقاطع قصيرة',desc:'مقاطع قصيرة من قناة الدكتور غير الموجودة داخل قوائم التشغيل. كل مقطع يفتح على يوتيوب.',lessons:SHORTS.map(a=>({v:a[0],t:a[1]}))});
const byId=Object.fromEntries(SERIES.map(s=>[s.id,s]));
const STEP=80;
const tot=s=>s.lessons.length+(s.au?s.au.length:0);
const cnt=s=>{const p=[];if(s.lessons.length)p.push(s.lessons.length+(s.id==='shorts'?' مقطع':' درس'));if(s.au&&s.au.length)p.push(s.au.length+' مادة صوتية');return p.join(' · ')};
const srcTxt=s=>{const p=[];if(s.lessons.length)p.push('يوتيوب');if(s.au&&s.au.length)p.push('صوتيات');return p.join(' + ')};
function card(s){return `<a class="sc" href="series.html?s=${s.id}"><span class="badge">${E(s.cat)}</span><b>${E(s.title)}</b><small>${cnt(s)} · ${srcTxt(s)}</small></a>`}
function head(){return `<header><div class="wrap"><a class="brand" href="index.html">DrGouda</a><nav><a href="index.html">الرئيسية</a><a href="series-list.html">السلاسل</a><a href="about.html">عن الموقع</a></nav></div></header>`}
function foot(){return `<footer><div class="wrap">موقع غير رسمي لتجميع الدروس. كل المواد من قناة الدكتور محمد جودة على يوتيوب وموقع الطريق إلى الله، ولأصحابها كل الحقوق. <a href="about.html">تفاصيل</a><br>حسابات الدكتور الرسمية: <a href="https://drmohamadgoda.sarhne.com" target="_blank" rel="noopener">صراحة (أسئلة مجهولة)</a> | <a href="https://youtube.com/@drmohamadgoda" target="_blank" rel="noopener">يوتيوب</a> | <a href="https://www.facebook.com/DrMohamadGodaOfficialPage/storefront?entry=pinned_comment" target="_blank" rel="noopener">فيسبوك</a> | <a href="https://on.soundcloud.com/IGvdOEbmjdL87Dgc7v" target="_blank" rel="noopener">ساوند كلاود</a> | <a href="https://t.me/DrMohamadGoda" target="_blank" rel="noopener">تليجرام</a></div></footer>`}
function auList(s){return `<div class="card list" id="audio">`+s.au.map((a,i)=>`<a href="${E(a[1])}" target="_blank" rel="noopener"><span class="num">${i+1}</span><span><b>${E(a[0])}</b><br><small class="mut">استمع على الطريق إلى الله</small></span></a>`).join('')+`</div>`}
function rowsHTML(s,a,b){return s.lessons.slice(a,b).map((l,k)=>`<a href="lesson.html?s=${s.id}&n=${a+k+1}"><span class="num">${a+k+1}</span><span><b>${E(l.t)}</b>${l.d?`<br><small class="mut">${l.d}</small>`:''}</span></a>`).join('')}
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
document.addEventListener('DOMContentLoaded',()=>{
 if(!document.querySelector('link[rel=manifest]')){const l=document.createElement('link');l.rel='manifest';l.href='manifest.json';document.head.appendChild(l);const t=document.createElement('meta');t.name='theme-color';t.content='#0d4a3f';document.head.appendChild(t);}
 $('#hd').innerHTML=head();$('#ft').innerHTML=foot();
 const p=document.body.dataset.page;
 if(p==='home'){
  const f=SERIES.find(s=>s.featured)||SERIES[0];
  const img=f.lessons.length?`<img src="https://i.ytimg.com/vi/${f.lessons[0].v}/hqdefault.jpg" alt="${E(f.title)}" loading="lazy">`:'';
  $('#feat').innerHTML=`<a class="card feat" href="series.html?s=${f.id}">${img}<div><span class="badge">${cnt(f)}</span><h3 style="margin:6px 0">${E(f.title)}</h3><p class="mut">${E(f.desc||'')}</p></div></a>`;
  const big=SERIES.filter(s=>s.id!=='shorts').sort((a,b)=>tot(b)-tot(a)).slice(0,12);
  $('#big').innerHTML=big.map(card).join('');
  $('#all').textContent='كل السلاسل ('+SERIES.length+')';
  const sg=$('#shortgrid');if(sg){const sh=byId['shorts'];if(sh)sg.innerHTML=card(sh);}
  const st=$('#stat');
  if(st){const vc=SERIES.reduce((a,s)=>a+s.lessons.length,0),ac=SERIES.reduce((a,s)=>a+(s.au?s.au.length:0),0);
   st.textContent=SERIES.length+' سلسلة · '+vc+' درس ومقطع · '+ac+' مادة صوتية';}
 }
 if(p==='list'){
  const cats=[...new Set(SERIES.map(s=>s.cat))];
  $('#cat').innerHTML='<option value="">كل التصنيفات</option>'+cats.map(c=>`<option>${E(c)}</option>`).join('');
  const render=()=>{
   const t=$('#q').value.trim(),c=$('#cat').value;
   const sr=SERIES.filter(s=>(!c||s.cat===c)&&(!t||s.title.includes(t))).sort((a,b)=>tot(b)-tot(a));
   $('#sres').innerHTML=sr.map(card).join('')||'<p class="mut">لا توجد سلاسل مطابقة.</p>';
   const sc=$('#scount');if(sc)sc.textContent=sr.length+' سلسلة';
   let ls='';
   if(t.length>=2){
    const m=[];
    SERIES.forEach(s=>{if((c&&s.cat!==c)||s.id==='shorts')return;
     s.lessons.forEach((l,i)=>{if(l.t.includes(t))m.push({s,i,t:l.t,h:'lesson.html?s='+s.id+'&n='+(i+1),ext:false})});
     (s.au||[]).forEach(a=>{if(a[0].includes(t))m.push({s,i:0,t:a[0],h:a[1],ext:true})});
    });
    ls=m.length?`<h2 class="t">نتائج البحث (${m.length})</h2><div class="card list">`+m.slice(0,60).map(x=>`<a href="${x.h}"${x.ext?' target="_blank" rel="noopener"':''}><span class="num">${x.ext?'♪':x.i+1}</span><span><b>${E(x.t)}</b><br><small class="mut">${E(x.s.title)}${x.ext?' · مادة صوتية على الطريق إلى الله':''}</small></span></a>`).join('')+(m.length>60?`<p class="mut" style="padding:10px 6px">يظهر أول 60 نتيجة من ${m.length}. اكتب كلمة أدق.</p>`:'')+'</div>':'';
   }
   $('#lres').innerHTML=ls;
  };
  $('#q').addEventListener('input',render);$('#cat').addEventListener('change',render);
  if(q.get('q'))$('#q').value=q.get('q');render();
 }
 if(p==='series'){
  const s=byId[q.get('s')];if(!s){$('#main').innerHTML='<p>السلسلة غير موجودة. <a href="series-list.html">كل السلاسل</a></p>';return}
  document.title=s.title+' | DrGouda';
  let h=`<div class="crumb"><a href="index.html">الرئيسية</a> / <a href="series-list.html">السلاسل</a> / ${E(s.title)}</div><h2 class="t">${E(s.title)}</h2><div class="mut">${cnt(s)}</div>`;
  if(s.desc)h+=`<p class="mut">${E(s.desc)}</p>`;
  h+='<div class="acts">';
  if(s.pl)h+=`<a class="btn g" href="https://www.youtube.com/playlist?list=${s.pl}" target="_blank" rel="noopener">قائمة التشغيل على يوتيوب</a>`;
  if(s.audio)h+=`<a class="btn o" href="${s.audio}" target="_blank" rel="noopener">السلسلة على موقع الطريق إلى الله</a>`;
  if(s.id==='shorts')h+=`<a class="btn o" href="https://www.youtube.com/@drmohamadgoda/shorts" target="_blank" rel="noopener">الشورتس على يوتيوب</a>`;
  h+='</div>';
  if(s.lessons.length){
   h+=`<div class="card list" id="vlist">${rowsHTML(s,0,STEP)}</div>`;
   if(s.lessons.length>STEP)h+=`<p style="text-align:center;margin-top:12px"><button class="btn o" id="more" data-shown="${STEP}">اعرض المزيد (${s.lessons.length-STEP})</button></p>`;
  }
  if(s.au&&s.au.length){
   if(s.lessons.length)h+=`<details class="auwrap"><summary>المواد الصوتية على الطريق إلى الله (${s.au.length})</summary>${auList(s)}</details>`;
   else h+=`<h2 class="t">المواد الصوتية (${s.au.length})</h2>${auList(s)}`;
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
  let h=`<div class="crumb"><a href="index.html">الرئيسية</a> / <a href="series.html?s=${s.id}">${E(s.title)}</a> / ${n}</div><h2 class="t">${E(l.t)}</h2><div class="mut">${E(s.title)} · الدكتور محمد جودة</div>`;
  h+=`<div class="player${s.id==='shorts'?' vert':''}"><iframe src="https://www.youtube-nocookie.com/embed/${l.v}?rel=0" title="${E(l.t)}" allow="accelerometer;encrypted-media;picture-in-picture;fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
  h+=`<div class="acts"><a class="btn g" href="https://www.youtube.com/watch?v=${l.v}" target="_blank" rel="noopener">افتح على يوتيوب</a>`;
  if(s.audio)h+=`<a class="btn o" href="series.html?s=${s.id}#audio">استمع للصوتيات</a>`;
  h+='</div><div class="acts">';
  if(n<s.lessons.length)h+=`<a class="btn o" href="lesson.html?s=${s.id}&n=${n+1}">التالي ←</a>`;
  if(n>1)h+=`<a class="btn o" href="lesson.html?s=${s.id}&n=${n-1}">→ السابق</a>`;
  h+='</div>';
  $('#main').innerHTML=h;
 }
});
