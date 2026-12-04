const $=s=>document.querySelector(s);
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const q=new URLSearchParams(location.search);
const byId=Object.fromEntries(SERIES.map(s=>[s.id,s]));
const cnt=s=>s.lessons.length?s.lessons.length+' درس':(s.audio?s.audioCount+' مادة صوتية':'');
function card(s){const src=s.lessons.length?'يوتيوب':'صوتيات';return `<a class="sc" href="series.html?s=${s.id}"><span class="badge">${E(s.cat)}</span><b>${E(s.title)}</b><small>${cnt(s)} · ${src}${s.lessons.length&&s.audio?' + صوتيات':''}</small></a>`}
function head(active){return `<header><div class="wrap"><a class="brand" href="index.html">DrGouda</a><nav><a href="index.html">الرئيسية</a><a href="series-list.html">السلاسل</a><a href="about.html">عن الموقع</a></nav></div></header>`}
function foot(){return `<footer><div class="wrap">موقع غير رسمي لتجميع الدروس. كل المواد من قناة الدكتور محمد جودة على يوتيوب وموقع الطريق إلى الله، ولأصحابها كل الحقوق. <a href="about.html">تفاصيل</a><br>حسابات الدكتور الرسمية: <a href="https://drmohamadgoda.sarhne.com" target="_blank" rel="noopener">صراحة (أسئلة مجهولة)</a> | <a href="https://youtube.com/@drmohamadgoda" target="_blank" rel="noopener">يوتيوب</a> | <a href="https://www.facebook.com/DrMohamadGodaOfficialPage/storefront?entry=pinned_comment" target="_blank" rel="noopener">فيسبوك</a> | <a href="https://on.soundcloud.com/IGvdOEbmjdL87Dgc7v" target="_blank" rel="noopener">ساوند كلاود</a> | <a href="https://t.me/DrMohamadGoda" target="_blank" rel="noopener">تليجرام</a></div></footer>`}
document.addEventListener('DOMContentLoaded',()=>{
 $('#hd').innerHTML=head();$('#ft').innerHTML=foot();
 const p=document.body.dataset.page;
 if(p==='home'){
  const f=SERIES.find(s=>s.featured)||SERIES[0];
  $('#feat').innerHTML=`<a class="card feat" href="series.html?s=${f.id}"><img src="https://i.ytimg.com/vi/${f.lessons[0].v}/hqdefault.jpg" alt="${E(f.title)}" loading="lazy"><div><span class="badge">${f.lessons.length} درس</span><h3 style="margin:6px 0">${E(f.title)}</h3><p class="mut">${E(f.desc||'')}</p></div></a>`;
  const big=[...SERIES].sort((a,b)=>b.lessons.length-a.lessons.length).slice(0,8);
  $('#big').innerHTML=big.map(card).join('');
  $('#all').textContent='كل السلاسل ('+SERIES.length+')';
 }
 if(p==='list'){
  const cats=[...new Set(SERIES.map(s=>s.cat))];
  $('#cat').innerHTML='<option value="">كل التصنيفات</option>'+cats.map(c=>`<option>${E(c)}</option>`).join('');
  const render=()=>{
   const t=$('#q').value.trim(),c=$('#cat').value;
   const sr=SERIES.filter(s=>(!c||s.cat===c)&&(!t||s.title.includes(t)));
   $('#sres').innerHTML=sr.map(card).join('')||'<p class="mut">لا توجد سلاسل مطابقة.</p>';
   let ls='';
   if(t.length>=2){const m=[];SERIES.forEach(s=>{if(c&&s.cat!==c)return;s.lessons.forEach((l,i)=>{if(l.t.includes(t))m.push([s,l,i])})});
    ls=m.length?`<h2 class="t">دروس مطابقة (${m.length})</h2><div class="card list">`+m.slice(0,60).map(([s,l,i])=>`<a href="lesson.html?s=${s.id}&n=${i+1}"><span class="num">${i+1}</span><span><b>${E(l.t)}</b><br><small class="mut">${E(s.title)}</small></span></a>`).join('')+'</div>':'';}
   $('#lres').innerHTML=ls;
  };
  $('#q').addEventListener('input',render);$('#cat').addEventListener('change',render);
  if(q.get('q'))$('#q').value=q.get('q');render();
 }
 if(p==='series'){
  const s=byId[q.get('s')];if(!s){$('#main').innerHTML='<p>السلسلة غير موجودة. <a href="series-list.html">كل السلاسل</a></p>';return}
  document.title=s.title+' | DrGouda';
  let h=`<div class="crumb"><a href="index.html">الرئيسية</a> / <a href="series-list.html">السلاسل</a> / ${E(s.title)}</div><h2 class="t">${E(s.title)}</h2><div class="acts">`;
  if(s.pl)h+=`<a class="btn g" href="https://www.youtube.com/playlist?list=${s.pl}" target="_blank" rel="noopener">قائمة التشغيل على يوتيوب</a>`;
  if(s.audio)h+=`<a class="btn o" href="${s.audio}" target="_blank" rel="noopener">الصوتيات على موقع الطريق إلى الله${s.audioCount?' ('+s.audioCount+' مادة)':''}</a>`;
  h+='</div>';
  if(s.lessons.length)h+=`<div class="card list">`+s.lessons.map((l,i)=>`<a href="lesson.html?s=${s.id}&n=${i+1}"><span class="num">${i+1}</span><span><b>${E(l.t)}</b>${l.d?`<br><small class="mut">${l.d}</small>`:''}</span></a>`).join('')+'</div>';
  else h+='<div class="notice">هذه السلسلة صوتية. تُسمع من موقع الطريق إلى الله عبر الزر بالأعلى.</div>';
  $('#main').innerHTML=h;
 }
 if(p==='lesson'){
  const s=byId[q.get('s')],n=+q.get('n');const l=s&&s.lessons[n-1];
  if(!l){$('#main').innerHTML='<p>الدرس غير موجود. <a href="series-list.html">كل السلاسل</a></p>';return}
  document.title=l.t+' | DrGouda';
  let h=`<div class="crumb"><a href="index.html">الرئيسية</a> / <a href="series.html?s=${s.id}">${E(s.title)}</a> / الدرس ${n}</div><h2 class="t">${E(l.t)}</h2><div class="mut">${E(s.title)} · الدكتور محمد جودة</div>`;
  h+=`<div class="player"><iframe src="https://www.youtube-nocookie.com/embed/${l.v}?rel=0" title="${E(l.t)}" allow="accelerometer;encrypted-media;picture-in-picture;fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
  h+=`<div class="acts"><a class="btn g" href="https://www.youtube.com/watch?v=${l.v}" target="_blank" rel="noopener">افتح على يوتيوب</a>`;
  if(s.audio)h+=`<a class="btn o" href="${s.audio}" target="_blank" rel="noopener">استمع للصوتيات</a>`;
  h+='</div><div class="acts">';
  if(n<s.lessons.length)h+=`<a class="btn o" href="lesson.html?s=${s.id}&n=${n+1}">التالي ←</a>`;
  if(n>1)h+=`<a class="btn o" href="lesson.html?s=${s.id}&n=${n-1}">→ السابق</a>`;
  h+='</div>';
  $('#main').innerHTML=h;
 }
});
