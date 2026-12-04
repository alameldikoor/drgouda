/* آية اليوم + تذكير بالأذكار + مسبحة. كل شيء محلي في المتصفح، بدون بيانات شخصية. */
(function(){
'use strict';
var K='dg_dk_';
function get(k,d){try{var v=JSON.parse(localStorage.getItem(K+k));return v==null?d:v}catch(e){return d}}
function set(k,v){try{localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}}
function sget(k){try{return sessionStorage.getItem(K+k)}catch(e){return null}}
function sset(k,v){try{sessionStorage.setItem(K+k,v)}catch(e){}}
var DHIKR=['اللهم صل وسلم على نبينا محمد','سبحان الله','الحمد لله','لا إله إلا الله','الله أكبر','سبحان الله وبحمده سبحان الله العظيم','أستغفر الله'];
var S={ayah:get('ayah',true),rem:get('rem',true),mins:get('mins',10)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}

/* خط المصحف (اختياري، لو مفيش نت بيشتغل خط النظام) */
function loadFont(){if(document.getElementById('dk-font'))return;var l=document.createElement('link');l.id='dk-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap';document.head.appendChild(l)}

/* ---------- الآيات ---------- */
var BAS='بِسْمِ';
function clean(n,ay,t){ /* الـAPI بيحط البسملة قبل أول آية في السور، بنشيلها لأنها مش من الآية نفسها */
  t=String(t).replace(/^\uFEFF/,'');
  if(ay===1&&n!==1&&n!==9&&t.indexOf(BAS)===0){var p=t.split(' ');if(p.length>4)t=p.slice(4).join(' ')}
  return t}
var fallback=null;
function loadFallback(){if(fallback)return Promise.resolve(fallback);return fetch('ayat.json').then(function(r){return r.json()}).then(function(j){fallback=j;return j})}
function fromFallback(){return loadFallback().then(function(a){var last=get('last',-1),i;do{i=Math.floor(Math.random()*a.length)}while(a.length>1&&i===last);set('last',i);var x=a[i];return{n:x[0],a:x[1],sn:x[2],t:x[3]}})}
function fromApi(){
  var id=1+Math.floor(Math.random()*6236);
  var ctl=('AbortController' in window)?new AbortController():null,tm=setTimeout(function(){ctl&&ctl.abort()},4000);
  return fetch('https://api.alquran.cloud/v1/ayah/'+id+'/quran-uthmani',ctl?{signal:ctl.signal}:{}).then(function(r){clearTimeout(tm);if(!r.ok)throw 0;return r.json()}).then(function(j){
    var d=j&&j.data;if(!d||!d.text||!d.surah)throw 0;
    var n=d.surah.number,a=d.numberInSurah;return{n:n,a:a,sn:d.surah.name,t:clean(n,a,d.text)}})}
function nextAyah(){return fromApi().catch(function(){return fromFallback()})}

var modal=null;
function closeModal(){if(modal){modal.classList.remove('on');var m=modal;setTimeout(function(){m.remove()},250);modal=null}}
function render(x){
  var cls=x.t.length>380?' long':'';
  var body='<div class="dk-hd">آية لك</div><div class="dk-ay'+cls+'" lang="ar" dir="rtl">'+esc(x.t)+'</div><div class="dk-ref">﴿ '+esc(x.sn)+' · آية '+x.a+' ﴾</div>';
  modal.querySelector('.dk-body').innerHTML=body;modal._x=x;
}
function showAyah(){
  if(modal)return;loadFont();
  modal=el('<div class="dk-modal" role="dialog" aria-modal="true" aria-label="آية لك"><div class="dk-card"><div class="dk-body"><div class="dk-hd">آية لك</div><div class="dk-ay" style="opacity:.5">…</div></div><div class="dk-btns"><button type="button" class="dk-b" data-a="next">آية أخرى</button><button type="button" class="dk-b" data-a="share">مشاركة</button><button type="button" class="dk-b main" data-a="close">إغلاق</button></div></div></div>');
  document.body.appendChild(modal);requestAnimationFrame(function(){modal&&modal.classList.add('on')});
  var m=modal;
  nextAyah().then(function(x){if(modal===m)render(x)});
  m.addEventListener('click',function(e){
    if(e.target===m){closeModal();return}
    var b=e.target.closest&&e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a');
    if(a==='close')closeModal();
    else if(a==='next'){b.disabled=true;nextAyah().then(function(x){if(modal===m)render(x);b.disabled=false})}
    else if(a==='share')share(m._x)});
}
function share(x){
  if(!x)return;
  var txt='﴿ '+x.t+' ﴾\n'+x.sn+' · آية '+x.a+'\n\nمن موقع DrGouda: '+location.origin+location.pathname.replace(/[^\/]*$/,'');
  if(navigator.share){navigator.share({text:txt}).catch(function(){})}
  else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toastMsg('اتنسخت الآية')},function(){})}
}
function toastMsg(m){if(typeof toast==='function')toast(m)}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});

/* فتح جديد: جلسة جديدة، أو رجوع للتطبيق بعد غياب 15 دقيقة */
var HIDE_MIN=15;
function maybeAyah(){if(!S.ayah)return;showAyah()}
if(!sget('open')){sset('open','1');set('seen',Date.now());window.addEventListener('DOMContentLoaded',function(){setTimeout(maybeAyah,600)})}
var hiddenAt=0;
document.addEventListener('visibilitychange',function(){
  if(document.hidden){hiddenAt=Date.now();set('seen',hiddenAt)}
  else if(hiddenAt&&Date.now()-hiddenAt>=HIDE_MIN*60000){hiddenAt=0;maybeAyah()}
});

/* ---------- تذكير الأذكار ---------- */
var dt=null;
function dhikrToast(){
  if(document.hidden||modal)return;
  var i=get('di',0)%DHIKR.length;set('di',(i+1)%DHIKR.length);
  if(!dt){dt=el('<div class="dk-toast" role="status"></div>');document.body.appendChild(dt);dt.addEventListener('click',function(){dt.classList.remove('on')})}
  dt.textContent=DHIKR[i];dt.classList.add('on');clearTimeout(dt._h);dt._h=setTimeout(function(){dt.classList.remove('on')},7000);
}
function tick(){
  if(!S.rem||document.hidden)return;
  var last=get('lt',0),now=Date.now();
  if(!last){set('lt',now);return}
  if(now-last>=S.mins*60000){set('lt',now);dhikrToast()}
}
if(!get('lt',0))set('lt',Date.now());
setInterval(tick,30000);

/* ---------- الإعدادات في صفحة المزيد ---------- */
function bindSettings(){
  var box=document.getElementById('dk-settings');if(!box)return;
  var a=box.querySelector('#dk-ayah'),r=box.querySelector('#dk-rem'),chips=box.querySelectorAll('#dk-chips button'),it=box.querySelector('#dk-int'),t=document.getElementById('dk-test');
  function paint(){for(var i=0;i<chips.length;i++)chips[i].classList.toggle('on',parseInt(chips[i].getAttribute('data-m'),10)===S.mins);it.classList.toggle('off',!S.rem)}
  a.checked=!!S.ayah;r.checked=!!S.rem;paint();
  a.addEventListener('change',function(){S.ayah=a.checked;set('ayah',S.ayah)});
  r.addEventListener('change',function(){S.rem=r.checked;set('rem',S.rem);if(S.rem)set('lt',Date.now());paint()});
  for(var i=0;i<chips.length;i++)chips[i].addEventListener('click',function(){if(!S.rem)return;S.mins=parseInt(this.getAttribute('data-m'),10)||10;set('mins',S.mins);set('lt',Date.now());paint()});
  if(t)t.addEventListener('click',function(){showAyah()});
}

/* ---------- المسبحة ---------- */
function bindTasbeeh(){
  var root=document.getElementById('tsb');if(!root)return;
  var sel=root.querySelector('#tsb-sel'),cnt=root.querySelector('#tsb-n'),btn=root.querySelector('#tsb-btn'),tgt=root.querySelector('#tsb-tgt'),tot=root.querySelector('#tsb-tot'),rs=root.querySelector('#tsb-reset'),lab=root.querySelector('#tsb-lab'),ring=root.querySelector('#tsb-ring');
  var D=get('tsb',{i:0,c:{},t:0,g:33});
  sel.innerHTML=DHIKR.map(function(x,i){return'<option value="'+i+'">'+esc(x)+'</option>'}).join('');
  sel.value=String(D.i);tgt.value=String(D.g);
  function draw(){var c=D.c[D.i]||0;cnt.textContent=c.toLocaleString('en-US');lab.textContent=DHIKR[D.i];tot.textContent=(D.t||0).toLocaleString('en-US');
    var g=D.g;var p=g?Math.min(1,(c%g||(c?g:0))/g):0;ring.style.setProperty('--p',(p*100)+'%')}
  function save(){set('tsb',D)}
  btn.addEventListener('click',function(){var c=(D.c[D.i]||0)+1;D.c[D.i]=c;D.t=(D.t||0)+1;save();draw();
    try{if(navigator.vibrate)navigator.vibrate(D.g&&c%D.g===0?[30,40,30]:8)}catch(e){}
    if(D.g&&c%D.g===0)toastMsg('ما شاء الله، أتممت '+D.g)});
  sel.addEventListener('change',function(){D.i=parseInt(sel.value,10)||0;save();draw()});
  tgt.addEventListener('change',function(){D.g=parseInt(tgt.value,10)||0;save();draw()});
  rs.addEventListener('click',function(){if((D.c[D.i]||0)===0)return;if(confirm('تصفير عداد هذا الذكر؟')){D.c[D.i]=0;save();draw()}});
  draw();
}
document.addEventListener('DOMContentLoaded',function(){bindSettings();bindTasbeeh()});
})();
