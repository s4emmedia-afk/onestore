
const LOGO=`<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#9aa3b8"/><stop offset="1" stop-color="#e6ebf5"/></linearGradient><pattern id="st" width="24" height="10" patternUnits="userSpaceOnUse"><rect width="12" height="10" fill="#171922"/><rect x="12" width="12" height="10" fill="#0b0c10"/></pattern></defs><circle cx="100" cy="100" r="97" fill="#000"/><circle cx="100" cy="100" r="86" fill="url(#st)" stroke="url(#rg)" stroke-width="7"/><g fill="url(#rg)"><rect x="75" y="84" width="14" height="26" rx="7"/><rect x="90" y="80" width="13" height="26" rx="6.5"/><rect x="104" y="76" width="13" height="27" rx="6.5"/><rect x="117" y="52" width="14" height="48" rx="7"/><rect x="99" y="103" width="30" height="16" rx="8"/><rect x="116" y="103" width="14" height="25" rx="7"/></g><path d="M78 113q14 25 38 17" fill="none" stroke="url(#rg)" stroke-width="4" stroke-linecap="round"/></svg>`;
const I={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 cart:'<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H7"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 zap:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
 bot:'<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/>',
 server:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 8h.01M7 17h.01"/>',
 brush:'<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-2 0-3 3 0 4-1 2-3 2-5a7 7 0 0 0-8-7z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="8" r="1"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-2-4-6-4-6-1s6 1 6 1 6-2 6-1-4 1-6 1"/>',
 headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 minus:'<path d="M5 12h14"/>',
 check:'<path d="M5 12l4 4 10-10"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
 bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M16 12h2"/>',
 box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
 repeat:'<path d="M4 9V7a3 3 0 0 1 3-3h10l-3-3M20 15v2a3 3 0 0 1-3 3H7l3 3"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
 heart:'<path d="M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>',
 card:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
 bank:'<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
 apple:'<path d="M16 4c0 2-1.5 3.5-3.5 3.5C12.5 6 14 4 16 4zM19 15c-.8 1.8-2 3.8-3.5 3.8-1 0-1.5-.6-2.8-.6s-1.9.6-2.8.6C8.5 18.8 6.5 15 6.5 12c0-2.5 1.6-3.8 3.1-3.8 1 0 1.8.7 2.4.7s1.6-.8 2.8-.8c1 0 2.2.5 3 1.5-2.6 1.4-2.2 5 .2 5.4z"/>',
 logout:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',
 chevron:'<path d="M9 6l6 6-6 6"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/>',
 discord:'<path d="M7 7c2-1 3-1 5-1s3 0 5 1c1 2 2 5 2 9-2 2-4 2-4 2l-1-2M7 7c-1.5 1-2 4-2 9 2 2 4 2 4 2l1-2"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 scroll:'<path d="M7 4h10v14a3 3 0 0 0 3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/><path d="M9 9h6M9 13h6"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>',
 receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
 upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 percent:'<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 mapPin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 handshake:'<path d="M3 12l4-4 4 2 3-2 4 4-4 4-2-2-2 2z"/>',
 file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>'
};
const ic=(n,s='')=>`<svg class="ico" viewBox="0 0 24 24" style="${s}" aria-hidden="true">${I[n]||I.info}</svg>`;
let CATS=[],PRODUCTS=[],BUNDLES=[],ALL=[],COUPONS={},METHODS=[],AMOUNTS=[],STEPS=[],POLICIES=[];
const find=id=>ALL.find(x=>x.id===id);
const CFG=window.STORE_CONFIG||{mode:'static'};
const API=CFG.mode==='server'?(CFG.apiBase||''):null;
async function loadCatalog(){
 const url=API!==null?`${API}/api/catalog`:'data/catalog.json';
 const r=await fetch(url,{cache:'no-cache'});
 if(!r.ok)throw new Error('catalog '+r.status);
 const d=await r.json();
 CATS=d.CATS;PRODUCTS=d.PRODUCTS;BUNDLES=d.BUNDLES;COUPONS=d.COUPONS;METHODS=d.METHODS;AMOUNTS=d.AMOUNTS;STEPS=d.STEPS;POLICIES=d.POLICIES;
 ALL=[...PRODUCTS,...BUNDLES];
}
let cart={},user=null,activeCat='all',coupon=null,orders=[],seq=1001,notifs=[],reviews=[],txns=[],pid=null,pPlan=0,pQty=1,payM='card',balance=0,acctTab='overview',autoRenew={},draft=null,tf={'2fa':true,mail:true},card={num:'',exp:'',cvc:'',name:''},receipt='',topAmt=100,topM='card',starsDraft={},checkStep=1,agreed=false,legalId='refund';
const $=s=>document.querySelector(s);
const cartList=()=>Object.values(cart);
const priceOf=c=>find(c.pid).plans[c.plan][1];
const sub=()=>cartList().reduce((s,c)=>s+priceOf(c)*c.q,0);
const disc=()=>coupon?Math.round(sub()*coupon.pct/100):0;
const totalP=()=>sub()-disc();
const count=()=>cartList().reduce((a,c)=>a+c.q,0);
const ini=n=>(n||'?')[0].toUpperCase();
const fmt=n=>Number(n).toLocaleString('en-US');

function hydrateIcons(root=document){root.querySelectorAll('i[data-i]').forEach(el=>{el.outerHTML=ic(el.dataset.i,'width:16px;height:16px;vertical-align:-3px')})}
function toast(title,msg='',icon='check'){
 const t=document.createElement('div');
 t.style.cssText='background:rgba(20,23,32,.94);backdrop-filter:blur(12px);border:1px solid #2c3350;border-radius:18px;padding:12px 14px;display:flex;gap:11px;align-items:center;box-shadow:0 14px 40px rgba(0,0,0,.5);transform:translateX(125%);opacity:0;transition:.5s cubic-bezier(.2,1,.3,1)';
 t.innerHTML=`<span class="grad" style="width:38px;height:38px;border-radius:12px;display:grid;place-items:center;flex:none">${ic(icon)}</span><div><b style="font-size:14px">${title}</b>${msg?`<div style="color:var(--mut);font-size:12px;margin-top:2px">${msg}</div>`:''}</div>`;
 $('#toasts').appendChild(t);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transform='none';t.style.opacity='1'}));
 setTimeout(()=>{t.style.transform='translateX(125%)';t.style.opacity='0';setTimeout(()=>t.remove(),500)},2800);
}
function view(v){
 document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
 window.scrollTo({top:0,behavior:'smooth'});
 setTimeout(revealAll,60);
}
function openPanel(id){$('#overlay').classList.add('on');$('#'+id).classList.add('on')}
function closePanels(){
 document.querySelectorAll('.drawer.on,.modal.on,.pop.on').forEach(e=>e.classList.remove('on'));
 $('#overlay').classList.remove('on');$('#menuBtn').classList.remove('x');
}
function requireUser(){if(user)return true;openPanel('loginModal');toast('سجّل دخولك أولاً','','user');return false}
function emptyBox(t,icn='box'){return `<div class="empty">${ic(icn)}${t}</div>`}
const chev=`<span>${ic('chevron','width:14px;height:14px;transform:rotate(180deg)')}</span>`;

/* catalog */
function cardHTML(p,i=0){
 const pr=p.plans[0];
 return `<div class="card reveal" data-open="${p.id}" style="transition-delay:${i*50}ms">
  <div class="visual">${ic(p.icon)}${p.badge?`<span class="bp">${p.badge}</span>`:''}</div>
  <div class="body"><h3>${p.name}</h3><div class="sub">${p.brand} · ${pr[0]}</div>
   <div class="rate">${ic('star','width:14px;height:14px;fill:currentColor')}<b>${p.rate}</b><small>(${p.rv})</small></div>
   <div class="prow"><span class="price">${fmt(pr[1])}</span><span style="font-size:13px;color:var(--mut)">ريال</span>${pr[2]?`<span class="old">${fmt(pr[2])}</span>`:''}</div>
   <div class="acts"><button class="btn line" data-add="${p.id}" data-plan="0">${ic('cart')}أضف</button><button class="btn grad" data-quick="${p.id}" data-plan="0">${ic('zap')}شراء</button></div>
  </div></div>`;
}
function renderHome(){

 $('#grid').innerHTML=PRODUCTS.filter(p=>activeCat==='all'||p.cat===activeCat).map(cardHTML).join('');
 $('#bundles').innerHTML=BUNDLES.map(cardHTML).join('');
 revealAll();
}
function renderProduct(){
 const p=find(pid);
 $('#productWrap').innerHTML=`
 <div class="crumbs"><a href="#" data-home>الرئيسية</a>${ic('chevron')}<a href="#" data-cat="${p.cat}">${CATS.find(c=>c[0]===p.cat)?.[1]||'المنتجات'}</a>${ic('chevron')}<span style="color:var(--txt)">${p.name}</span></div>
 <div class="pgrid">
  <div class="pimg">
   <div class="tl"><span class="glass">${ic('zap')}${p.badge||'مميز'}</span></div>
   <div class="tr"><button class="ib" aria-label="مشاركة">${ic('share')}</button><button class="ib" aria-label="المفضلة">${ic('heart')}</button></div>
   ${ic(p.icon)}
   <div class="bl"><span class="glass">${ic('shield')}ضمان المدة</span><span class="glass">${ic('zap')}تفعيل فوري</span></div>
  </div>
  <div class="pinfo">
   <small>${p.brand}</small>
   <h1>${p.name}</h1>
   <div class="meta2"><span class="rate" style="margin:0">${ic('star','width:15px;height:15px;fill:currentColor')}<b>${p.rate}</b></span><span>·</span><span>${p.rv} تقييم</span><span class="stock">متوفر</span></div>
   <div class="dbox"><b>عن المنتج</b>${p.desc}<div class="feat">${p.feat.map(f=>`<div>${ic('check')}${f}</div>`).join('')}</div></div>
   <div class="lbl">اختر الباقة <span>${p.plans.length} خيارات</span></div>
   <div class="plans">${p.plans.map((pl,i)=>`<button class="plan ${i===pPlan?'on':''}" data-plan-i="${i}"><div class="ph"><b>${pl[0]}</b><span class="ck">${i===pPlan?ic('check'):''}</span></div><div class="p">${fmt(pl[1])} <small>ريال</small></div>${pl[2]?`<span class="o">${fmt(pl[2])} ريال</span>`:'<span class="o" style="visibility:hidden">.</span>'}</button>`).join('')}</div>
   <div class="buy">
    <div class="top">
     <div class="qtyb"><button data-qdec aria-label="إنقاص">${ic('minus')}</button><span>${pQty}</span><button data-qinc aria-label="زيادة">${ic('plus')}</button></div>
     <div class="tot" style="text-align:left"><small>الإجمالي</small><b>${fmt(p.plans[pPlan][1]*pQty)} <span style="font-size:14px;color:var(--mut)">ريال</span></b></div>
    </div>
    <div class="row2">
     <button class="btn line" data-add="${p.id}" data-plan="${pPlan}" data-q="${pQty}">${ic('cart')}أضف للسلة</button>
     <button class="btn grad" data-quick="${p.id}" data-plan="${pPlan}" data-q="${pQty}">${ic('zap')}شراء الآن</button>
    </div>
    <button class="btn line block" data-gift="${p.id}" data-plan="${pPlan}" data-q="${pQty}">${ic('gift')}إهداء لصديق</button>
   </div>
   <div class="trust"><span>${ic('zap')}تسليم خلال ثوانٍ</span><span>${ic('shield')}دفع آمن ومحمي</span><span>${ic('check')}كود رسمي مضمون</span></div>
  </div>
 </div>`;
 view('product');
}
function addItem(id,plan,q=1,gift=null){
 const key=`${id}|${plan}|${gift?gift.via+':'+gift.to:''}`;
 cart[key]=cart[key]||{pid:id,plan:+plan,q:0,gift};cart[key].q+=q;
 renderCart();
}
function renderCart(){
 const keys=Object.keys(cart);
 $('#cartItems').innerHTML=keys.length?keys.map(k=>{const c=cart[k],p=find(c.pid);
  return `<div class="citem"><div class="r"><span>${p.name}</span><span>${fmt(priceOf(c)*c.q)} ريال</span></div><div class="sub">${p.plans[c.plan][0]}${c.gift?` · هدية لـ ${c.gift.to} عبر ${c.gift.via==='discord'?'ديسكورد':'الإيميل'}`:''}</div>
  <div class="qty"><button class="qs" data-dec="${k}">${ic('minus')}</button><span style="min-width:22px;text-align:center;font-weight:800">${c.q}</span><button class="qs" data-inc="${k}">${ic('plus')}</button><button class="x" data-rm="${k}">${ic('trash','width:14px;height:14px')}حذف</button></div></div>`}).join('')
  :emptyBox('السلة فارغة','bag');
 $('#sum').innerHTML=`<div style="display:flex;justify-content:space-between"><span>المجموع الفرعي</span><span>${fmt(sub())} ريال</span></div>
  ${coupon?`<div style="display:flex;justify-content:space-between;color:var(--ok)"><span>خصم ${coupon.code} (${coupon.pct}%)</span><span>- ${fmt(disc())} ريال</span></div>`:''}
  <div class="t"><span>الإجمالي</span><span>${fmt(totalP())} ريال</span></div>`;
 const n=count(),b=$('#badge');b.textContent=n;b.classList.toggle('on',n>0);
}

/* gift */
function openGift(id,plan,q=1){
 if(!requireUser())return;
 draft={pid:id,plan:+plan,q:+q,via:'discord',to:'',msg:''};
 renderGift();openPanel('giftModal');
}
function renderGift(){
 const p=find(draft.pid);
 $('#giftModal').innerHTML=`<div class="mhead"><span>إهداء صديق</span><button class="ib" data-close aria-label="إغلاق">${ic('close')}</button></div>
 <div class="row"><div style="display:flex;gap:12px;align-items:center"><span class="ibox">${ic(p.icon)}</span><div><b>${p.name}</b><small>${p.plans[draft.plan][0]} · ${fmt(p.plans[draft.plan][1])} ريال</small></div></div></div>
 <div class="field"><span>طريقة الإرسال</span>
  <div class="seg two" style="margin-top:6px">
   <button class="${draft.via==='discord'?'on':''}" data-via="discord">${ic('discord','width:18px;height:18px')}ديسكورد</button>
   <button class="${draft.via==='email'?'on':''}" data-via="email">${ic('mail','width:18px;height:18px')}الإيميل</button>
  </div></div>
 <label class="field"><span>${draft.via==='discord'?'يوزر الديسكورد أو ID الحساب':'البريد الإلكتروني للمستلم'}</span>
  <input class="inp" id="gTo" value="${draft.to}" placeholder="${draft.via==='discord'?'@username أو 123456789012345678':'friend@mail.com'}"></label>
 <label class="field"><span>رسالة مع الهدية (اختياري)</span><textarea class="inp" id="gMsg" rows="2" placeholder="كل سنة وأنت طيب!">${draft.msg}</textarea></label>
 <div class="dprev" id="gPrev"></div>
 <button class="btn grad block" data-gsend style="margin-top:14px">${ic('send')}أضف الهدية وأكمل الدفع</button>`;
 updatePreview();
 $('#gTo').addEventListener('input',e=>{draft.to=e.target.value;updatePreview()});
 $('#gMsg').addEventListener('input',e=>{draft.msg=e.target.value;updatePreview()});
}
function updatePreview(){
 const p=find(draft.pid);
 const to=draft.to.trim()||'صديقك';
 const from=user?user.name:'SALEM';
 $('#gPrev').innerHTML=draft.via==='discord'?`
  <div class="bot"><span class="lg">${LOGO}</span><div><b>One Store</b> <span class="cap">BOT · الآن</span></div></div>
  <div>مرحباً <b>${to}</b>، <b>${from}</b> أهداك:</div>
  <div><b>${p.name}</b> · ${p.plans[draft.plan][0]}${draft.q>1?` × ${draft.q}`:''}</div>
  ${draft.msg?`<div style="color:#c9ccd6">"${draft.msg}"</div>`:''}
  <div class="go">استلام الهدية</div>
  <div class="cap">ستصل هذه الرسالة إلى الحساب بعد تأكيد الدفع</div>`
 :`<div><b>رسالة بريد إلى ${draft.to.trim()||'المستلم'}</b></div>
  <div>${from} أهداك <b>${p.name}</b> (${p.plans[draft.plan][0]}).</div>
  ${draft.msg?`<div style="color:#c9ccd6">"${draft.msg}"</div>`:''}
  <div class="cap">تصل الهدية برابط استلام بعد تأكيد الدفع</div>`;
}
function sendGift(){
 const to=draft.to.trim();
 if(draft.via==='discord'&&to.length<2)return toast('أدخل يوزر الديسكورد','أو ID الحساب','discord');
 if(draft.via==='email'&&!to.includes('@'))return toast('أدخل بريداً صحيحاً','','mail');
 addItem(draft.pid,draft.plan,draft.q,{to,via:draft.via,msg:draft.msg});
 closePanels();
 toast('أُضيفت الهدية للسلة',`ستصل إلى ${to}`,'gift');
}

/* checkout: three guided steps */
function fmtCard(v){return v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()}
function fmtExp(v){const d=v.replace(/\D/g,'').slice(0,4);return d.length>2?d.slice(0,2)+'/'+d.slice(2):d}
function renderCheckout(){
 if(!count()){checkStep=1}
 view('checkout');
 drawCheckout();
}
function stepperHTML(){
 const pct=(checkStep-1)/(STEPS.length-1)*100;
 return `<div class="stepper"><div class="prog" style="width:calc(${pct}% * (100% - 32%) / 100%)"></div>
 ${STEPS.map(([k,l,i],idx)=>{const n=idx+1;const cls=n===checkStep?'on':n<checkStep?'done':'';return `<div class="sitem ${cls}"><span class="sdot">${n<checkStep?ic('check'):ic(i)}</span>${n}. ${l}</div>`}).join('')}</div>`;
}
function drawCheckout(){
 const tot=totalP();
 let body='';
 if(checkStep===1){
  body=`<div class="stepbody"><div class="stitle">مراجعة السلة</div><div class="ssub">تأكد من منتجاتك قبل الانتقال للدفع</div>
   <div class="citems">${cartList().length?cartList().map(c=>{const p=find(c.pid);return `<div class="line2"><span class="ibox">${ic(p.icon)}</span><div class="info"><b>${p.name}</b><small>${p.plans[c.plan][0]}${c.gift?` · هدية لـ ${c.gift.to}`:''}</small></div><div class="qty"><button class="qs" data-dec="${Object.keys(cart).find(k=>cart[k]===c)}">${ic('minus')}</button><span style="min-width:22px;text-align:center;font-weight:800">${c.q}</span><button class="qs" data-inc="${Object.keys(cart).find(k=>cart[k]===c)}">${ic('plus')}</button></div><div class="price2">${fmt(priceOf(c)*c.q)} ريال</div></div>`}).join(''):emptyBox('السلة فارغة','bag')}</div>
   <div class="coupon" style="margin-top:14px"><input id="couponIn" placeholder="كود الخصم" value="${coupon?coupon.code:''}"><button class="grad" id="applyCoupon">تطبيق</button></div>
   <div class="navrow"><a class="btn line" href="#" data-home>متابعة التسوق</a><button class="btn grad" data-cstep="2" ${cartList().length?'':'disabled'}>التالي: الدفع${ic('chevron','width:16px;height:16px')}</button></div></div>`;
 }
 if(checkStep===2){
  body=`<div class="stepbody"><div class="stitle">طريقة الدفع</div><div class="ssub">اختر الطريقة الأنسب لك، وكل المعاملات مشفّرة</div>
   <div class="mgrid">${METHODS.map(m=>`<button class="mcard ${payM===m.k?'on':''}" data-pay="${m.k}" ${m.k==='wallet'&&balance<tot?'disabled':''}><span class="ck">${payM===m.k?ic('check'):''}</span><span class="ibox">${ic(m.i)}</span><div><b>${m.t}</b><small>${m.k==='wallet'?`الرصيد ${fmt(balance)} ريال`:m.s}</small></div></button>`).join('')}</div>
   <div class="mpanel">${payPanel(tot)}</div>
   <div class="navrow"><button class="btn line" data-cstep="1">${ic('chevron')}رجوع</button><button class="btn grad" data-cstep="3">التالي: التأكيد${ic('chevron','width:16px;height:16px')}</button></div></div>`;
 }
 if(checkStep===3){
  body=`<div class="stepbody"><div class="stitle">تأكيد الطلب</div><div class="ssub">راجع التفاصيل ثم أكّد الدفع</div>
   <div class="review">
    <div class="rr"><span>طريقة الدفع</span><b style="color:#fff">${METHODS.find(m=>m.k===payM).t}</b></div>
    <div class="rr"><span>عدد المنتجات</span><b style="color:#fff">${count()}</b></div>
    ${payM==='bank'?`<div class="rr"><span>إيصال التحويل</span><b style="color:${receipt?'var(--ok)':'var(--bad)'}">${receipt||'لم يُرفع'}</b></div>`:''}
    ${cartList().map(c=>`<div class="rr"><span>${find(c.pid).name} · ${find(c.pid).plans[c.plan][0]} × ${c.q}</span><b style="color:#fff">${fmt(priceOf(c)*c.q)} ريال</b></div>`).join('')}
   </div>
   <label class="agree" style="margin-top:14px"><input type="checkbox" id="agreeChk" ${agreed?'checked':''}><span>أوافق على <b style="color:#fff">الشروط والأحكام</b> وعلى <b style="color:#fff">سياسة الاسترجاع</b>، وأفهم أن الفاتورة تصدر بعد قبول الدفع.</span></label>
   <div class="navrow"><button class="btn line" data-cstep="2">${ic('chevron')}رجوع</button><button class="btn grad" id="placeBtn" ${agreed?'':'style="opacity:.55"'}>${ic('lock')}تأكيد وإتمام الدفع</button></div></div>`;
 }
 $('#checkWrap').innerHTML=`
 <div class="crumbs"><a href="#" data-home>الرئيسية</a>${ic('chevron')}<a href="#" data-open-cart>السلة</a>${ic('chevron')}<span style="color:var(--txt)">الدفع</span></div>
 <div class="co">
  <div>${stepperHTML()}${body}</div>
  <aside class="sumcard">
   <h3>ملخص الطلب</h3>
   ${cartList().map(c=>{const p=find(c.pid);return `<div class="sl"><div>${p.name}<small>${p.plans[c.plan][0]} × ${c.q}</small></div><b>${fmt(priceOf(c)*c.q)} ريال</b></div>`}).join('')}
   <div class="sl"><span>المجموع الفرعي</span><span>${fmt(sub())} ريال</span></div>
   ${coupon?`<div class="sl" style="color:var(--ok)"><span>خصم ${coupon.code}</span><span>- ${fmt(disc())} ريال</span></div>`:''}
   <div class="big grad"><span>الإجمالي</span><span>${fmt(tot)} ريال</span></div>
   <div class="secure">${ic('lock')}دفع مشفّر ومحمي</div>
  </aside>
 </div>`;
 // progress line width: from first dot center to current dot center
 const prog=$('.stepper .prog');
 if(prog){const pct=(checkStep-1)/(STEPS.length-1);prog.style.width=`calc((100% - 33.3%) * ${pct})`}
 hydrateIcons($('#checkWrap'));
}
function payPanel(tot){
 if(payM==='wallet'){
  const pct=Math.min(100,balance/Math.max(1,tot)*100);
  return `<h3>${ic('wallet')}الدفع من المحفظة</h3>
   <div class="wbar"><i style="width:${pct}%"></i></div>
   <div class="sl"><span>رصيدك</span><b>${fmt(balance)} ريال</b></div>
   <div class="sl"><span>المبلغ المطلوب</span><b>${fmt(tot)} ريال</b></div>
   <div class="note2">${ic('info')}${balance>=tot?'الرصيد كافٍ، وسيتم تفعيل طلبك مباشرة بعد التأكيد.':'الرصيد غير كافٍ. اشحن المحفظة من لوحة الحساب ثم عد للدفع.'}</div>`;
 }
 if(payM==='card'){
  return `<h3>${ic('card')}بيانات البطاقة</h3>
   <div class="ccard"><div class="chipc"></div><div class="num" id="cNum">${card.num||'•••• •••• •••• ••••'}</div><div class="row3"><div><div style="font-size:10px;opacity:.7">الاسم على البطاقة</div><div class="nm" id="cName">${card.name||'FULL NAME'}</div></div><div style="text-align:right"><div style="font-size:10px;opacity:.7">الانتهاء</div><div id="cExp">${card.exp||'MM/YY'}</div></div></div></div>
   <div class="fg2">
    <label class="field wide" style="margin:0"><span>رقم البطاقة</span><input class="inp" id="iNum" inputmode="numeric" placeholder="0000 0000 0000 0000" value="${card.num}" style="direction:ltr;text-align:left;letter-spacing:2px"></label>
    <label class="field" style="margin:0"><span>تاريخ الانتهاء</span><input class="inp" id="iExp" inputmode="numeric" placeholder="MM/YY" value="${card.exp}" style="direction:ltr;text-align:left"></label>
    <label class="field" style="margin:0"><span>CVC</span><input class="inp" id="iCvc" inputmode="numeric" maxlength="4" placeholder="123" value="${card.cvc}" style="direction:ltr;text-align:left"></label>
    <label class="field wide" style="margin:0"><span>الاسم على البطاقة</span><input class="inp" id="iName" placeholder="Name Surname" value="${card.name}" style="direction:ltr;text-align:left"></label>
   </div>
   <div class="note2">${ic('lock')}بياناتك مشفّرة ولا تُحفظ على المتجر.</div>`;
 }
 if(payM==='apple'){
  return `<h3>${ic('apple')}Apple Pay</h3>
   <div class="note2">${ic('info')}عند الضغط على "تأكيد وإتمام الدفع" ستظهر نافذة Apple Pay على جهازك للتحقق من الدفع.</div>`;
 }
 return `<h3>${ic('bank')}التحويل البنكي</h3>
   <div style="font-size:13px;color:var(--mut)">البنك: الراجحي · اسم الحساب: One Store</div>
   <div class="ibank"><span>SA00 0000 0000 0000 0000 0000</span><button class="btn line sm" data-copy="SA00 0000 0000 0000 0000 0000">${ic('copy','width:14px;height:14px')}نسخ</button></div>
   <div class="note2">${ic('info')}اكتب رقم الطلب <b style="color:#fff">OS-${seq+1}</b> في خانة الوصف عند التحويل.</div>
   <label class="upload ${receipt?'done':''}">${ic(receipt?'check':'upload','width:26px;height:26px;color:'+(receipt?'var(--ok)':'var(--mut)'))}<div><b style="font-size:14px">${receipt?receipt:'ارفع صورة إيصال التحويل'}</b><small style="display:block;color:var(--mut);font-size:12px">PNG أو JPG حتى 5 ميغا</small></div><input type="file" accept="image/*" id="rcpt"></label>`;
}
function readCardFields(){
 const n=$('#iNum'),e=$('#iExp'),c=$('#iCvc'),nm=$('#iName');
 if(!n)return;
 card.num=fmtCard(n.value);n.value=card.num;
 card.exp=fmtExp(e.value);e.value=card.exp;
 card.cvc=c.value.replace(/\D/g,'').slice(0,4);c.value=card.cvc;
 card.name=nm.value.toUpperCase();
 $('#cNum').textContent=card.num||'•••• •••• •••• ••••';
 $('#cExp').textContent=card.exp||'MM/YY';
 $('#cName').textContent=card.name||'FULL NAME';
}
function validatePay(){
 const tot=totalP();
 if(!cartList().length)return 'السلة فارغة';
 if(payM==='wallet'&&balance<tot)return 'الرصيد غير كافٍ';
 if(payM==='card'){
  if(card.num.replace(/\s/g,'').length!==16)return 'أدخل رقم بطاقة صحيح (16 رقم)';
  if(!/^\d{2}\/\d{2}$/.test(card.exp))return 'أدخل تاريخ انتهاء صحيح';
  if(card.cvc.length<3)return 'أدخل رمز CVC';
  if(card.name.trim().length<3)return 'أدخل الاسم على البطاقة';
 }
 if(payM==='bank'&&!receipt)return 'ارفع إيصال التحويل أولاً';
 return '';
}
function goStep(n){
 if(n>checkStep){
  if(checkStep===1&&!cartList().length)return toast('السلة فارغة','أضف منتجات أولاً','bag');
  if(checkStep===2){const err=validatePay();if(err)return toast('تعذّر المتابعة',err,'info')}
 }
 checkStep=n;drawCheckout();
 window.scrollTo({top:0,behavior:'smooth'});
}
let loaderT=null;
function showLoader(){
 const msgs=['جاري التحقق من البيانات','جاري معالجة الدفع','جاري إصدار الفاتورة'];
 let i=0;
 $('#lgw').innerHTML=LOGO;
 $('#ltxt').textContent=msgs[0];
 $('#loader').classList.add('on');
 clearInterval(loaderT);
 loaderT=setInterval(()=>{i=(i+1)%msgs.length;$('#ltxt').textContent=msgs[i]},600);
}
function hideLoader(){clearInterval(loaderT);$('#loader').classList.remove('on')}
function startPay(){
 if(!requireUser())return;
 if(!agreed)return toast('وافق على الشروط أولاً','','info');
 const err=validatePay();
 if(err)return toast('تعذّر إتمام الدفع',err,'info');
 showLoader();
 setTimeout(()=>{hideLoader();placeOrder()},1800);
}
async function placeOrder(){
 if(!requireUser())return;
 if(!agreed)return toast('وافق على الشروط أولاً','','info');
 const err=validatePay();
 if(err)return toast('تعذّر إتمام الدفع',err,'info');
 if(API!==null){
  try{
   const r=await fetch(`${API}/api/orders`,{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({items:cartList().map(c=>({pid:c.pid,plan:c.plan,q:c.q,gift:c.gift||null})),coupon:coupon?coupon.code:'',method:payM,receipt:receipt||''})});
   const d=await r.json().catch(()=>({}));
   if(!r.ok)return toast('تعذّر إتمام الطلب',d.error||'حاول مرة أخرى','info');
   if(typeof d.balance==='number')balance=d.balance;
   finishOrder(d.order);
  }catch(e){toast('خطأ في الاتصال','تحقق من الإنترنت وحاول مرة أخرى','info')}
  return;
 }
 const tot=totalP();
 if(payM==='wallet'){balance-=tot;txns.unshift({t:'شراء طلب',a:-tot,d:new Date().toLocaleDateString('en-GB')})}
 seq++;const d=new Date();
 const o={serial:`OS-${d.getFullYear().toString().slice(2)}-${String(seq).padStart(5,'0')}`,date:d.toLocaleDateString('en-GB')+' · '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),user,status:payM==='wallet'?'paid':'review',pay:METHODS.find(m=>m.k===payM).t,
  items:cartList().map(c=>({...find(c.pid),plan:c.plan,q:c.q,gift:c.gift,price:priceOf(c),planName:find(c.pid).plans[c.plan][0],days:find(c.pid).plans[c.plan][3]})),sub:sub(),disc:disc(),code:coupon?.code||'',total:tot,at:Date.now()};
 finishOrder(o);
 if(o.status!=='paid')setTimeout(()=>acceptOrder(o.serial),7000);
}
let lastInv=null;
function finishOrder(o){
 orders.unshift(o);cart={};coupon=null;receipt='';agreed=false;checkStep=1;renderCart();
 lastInv=o.serial;
 pushNotif(o.status==='paid'?'تم تفعيل طلبك':'طلبك قيد المراجعة',o.serial,o.status==='paid'?'check':'clock');
 renderInvoice(o);openPanel('invoiceModal');
}
async function refreshOrders(){
 if(API===null||!user)return;
 try{
  const me=await (await fetch(`${API}/api/me`,{credentials:'include'})).json();
  if(!me.user){setUser(null);return}
  balance=me.user.balance||0;
  const r=await fetch(`${API}/api/orders`,{credentials:'include'});
  if(!r.ok)return;
  const list=await r.json();
  const before=new Map(orders.map(o=>[o.serial,o.status]));
  orders=list;
  list.forEach(o=>{if(before.get(o.serial)==='review'&&o.status==='paid'){pushNotif('تم قبول الدفع',o.serial,'check');toast('تم قبول الدفع ✓','الفاتورة جاهزة الآن','check')}});
  if($('#invoiceModal').classList.contains('on')&&lastInv){const u=list.find(x=>x.serial===lastInv);if(u)renderInvoice(u)}
  if($('#v-account').classList.contains('on'))renderAccount();
 }catch(e){}
}
async function doTopup(){
 const v=Math.round(+$('#topIn').value||0);
 if(v<10)return toast('أدخل مبلغاً صحيحاً','الحد الأدنى 10 ريال','wallet');
 if(v>5000)return toast('الحد الأقصى 5000 ريال','','wallet');
 topAmt=v;
 if(API!==null){
  if(!requireUser())return;
  const r=await fetch(`${API}/api/topups`,{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount:v,method:topM})});
  const d=await r.json().catch(()=>({}));
  if(!r.ok)return toast('تعذّر الشحن',d.error||'حاول مرة أخرى','info');
  toast('تم استلام طلب الشحن','سيُضاف الرصيد بعد المراجعة','wallet');
  return renderAccount();
 }
 balance+=v;txns.unshift({t:'شحن المحفظة',a:v,d:new Date().toLocaleDateString('en-GB')});
 renderAccount();toast('تم شحن المحفظة',`+${v} ريال`,'wallet');
}
async function logout(){
 if(API!==null){try{await fetch(`${API}/auth/logout`,{method:'POST',credentials:'include'})}catch(e){}}
 setUser(null);orders=[];balance=0;closePanels();view('home');
 toast('تم تسجيل الخروج','','logout');
}
async function acceptOrder(serial){
 const o=orders.find(x=>x.serial===serial);if(!o||o.status==='paid')return;
 o.status='paid';o.items.forEach(i=>autoRenew[o.serial+i.id]=true);
 pushNotif('تم قبول الدفع',serial,'check');
 o.items.filter(i=>i.gift).forEach(i=>pushNotif(`أُرسلت الهدية إلى ${i.gift.to}`,i.name,'gift'));
 toast('تم قبول الدفع','الفاتورة جاهزة الآن','check');
 if($('#invoiceModal').classList.contains('on'))renderInvoice(o);
 if($('#v-account').classList.contains('on'))renderAccount();
}
/* invoice */
function renderInvoice(o){
 const paid=o.status==='paid';
 $('#invoiceModal').innerHTML=`<div class="ihead"><div class="lg">${LOGO}</div><h4>فاتورة شراء</h4><p>One Store · متاز</p><span class="serial">${o.serial}</span></div>
 <div class="ibody">
  <div class="meta"><div>العميل<b>${o.user.name}</b></div><div>التاريخ<b>${o.date}</b></div><div>طريقة الدفع<b>${o.pay}</b></div><div>الحالة<b style="color:${paid?'var(--ok)':'var(--warn)'}">${paid?'مدفوعة':'قيد المراجعة'}</b></div></div>
  ${o.items.map(i=>`<div class="line"><div>${i.name}<small>${i.planName}${i.gift?` · هدية لـ ${i.gift.to}`:''}</small></div><div>${i.q} × ${fmt(i.price)} ريال</div></div>`).join('')}
  <div class="sum2"><div style="display:flex;justify-content:space-between"><span>المجموع الفرعي</span><span>${fmt(o.sub)} ريال</span></div>${o.disc?`<div style="display:flex;justify-content:space-between;color:var(--ok)"><span>خصم ${o.code}</span><span>- ${fmt(o.disc)} ريال</span></div>`:''}</div>
  <div class="total grad"><span>الإجمالي</span><span>${fmt(o.total)} ريال</span></div>
  <span class="stamp ${paid?'ok':'rv'}">${paid?'مدفوعة':'قيد المراجعة'}</span>
 </div>
 ${paid?'':`<div class="note">فاتورتك قيد المراجعة. ستظهر النسخة النهائية هنا فور قبول الدفع، ويصلك إشعار بذلك.</div>`}
 <div class="barcode"></div>
 <div class="ifoot"><b>شكراً لتعاملك مع One Store</b>أصدرتها: One Store · متاز</div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 22px 22px"><button class="btn line" data-close style="justify-content:center">إغلاق</button><button class="btn grad" data-close style="justify-content:center">تم</button></div>`;
}

/* notifications & account popover */
function pushNotif(t,s,i){notifs.unshift({t,s,i});$('#dot').style.display='block';renderNotif()}
function renderNotif(){
 $('#notif').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 6px 10px"><b>التنبيهات</b><button data-clear style="color:var(--mut);font-size:13px">مسح الكل</button></div>
 ${notifs.length?notifs.slice(0,6).map(n=>`<div class="nitem"><span class="ibox">${ic(n.i)}</span><div>${n.t}<small>${n.s}</small></div></div>`).join(''):emptyBox('لا توجد تنبيهات','bell')}`;
}
function renderAcc(){
 $('#acc').innerHTML=`<div class="acchead"><span class="avatar"><span>${ini(user.name)}</span></span><div style="min-width:0"><b>${user.name}</b><small>${user.email}</small><span class="vbadge">${ic('shield')}${user.via} · مربوط</span></div></div>
 <div class="balcard"><div><small>رصيد المحفظة</small><b>${fmt(balance)} ريال</b></div><button class="btn grad sm" data-topup>${ic('plus','width:15px;height:15px')}شحن</button></div>
 <button class="alink" data-tab="orders"><span class="ibox">${ic('box')}</span><div>طلباتي<small>تتبع طلباتك</small></div><span class="arr">${ic('chevron')}</span></button>
 <button class="alink" data-tab="invoices"><span class="ibox">${ic('receipt')}</span><div>فواتيري<small>كل فواتيرك الرسمية</small></div><span class="arr">${ic('chevron')}</span></button>
 <button class="alink" data-tab="subs"><span class="ibox">${ic('repeat')}</span><div>اشتراكاتي<small>المدة المتبقية والتجديد</small></div><span class="arr">${ic('chevron')}</span></button>
 <button class="alink" data-tab="gifts"><span class="ibox">${ic('gift')}</span><div>هداياي<small>الهدايا التي أرسلتها</small></div><span class="arr">${ic('chevron')}</span></button>
 <button class="alink" data-tab="profile"><span class="ibox">${ic('user')}</span><div>الملف الشخصي<small>بيانات الحساب والأمان</small></div><span class="arr">${ic('chevron')}</span></button>
 <button class="alink" data-logout style="color:var(--bad);border-top:1px solid #21253a;margin-top:6px;border-radius:0;padding-top:14px"><span class="ibox" style="color:var(--bad)">${ic('logout')}</span>تسجيل الخروج</button>`;
 hydrateIcons($('#acc'));
}
function setUser(u){
 user=u;
 $('#loginBtn').classList.toggle('hide',!!u);
 $('#avatarBtn').classList.toggle('hide',!u);
 if(u)$('#avInit').textContent=ini(u.name);
}
function login(m){
 if(API!==null){
  if(m==='email')return toast('الدخول بالإيميل غير متاح في نسخة السيرفر','استخدم ديسكورد أو Google','info');
  location.href=`${API}/auth/${m}`;return;
 }
 if(m==='discord')return discordStatic();
 if(m==='google')return googleStatic();
 const mail=$('#email').value;
 const u={name:mail.split('@')[0],email:mail,via:'بالإيميل'};
 setUser(u);closePanels();
 toast('تم تسجيل الدخول',`مرحباً ${u.name} · عبر ${u.via}`,'user');
}
function discordStatic(){
 if(!CFG.discordClientId||CFG.discordClientId.startsWith('YOUR_'))return toast('أضف Client ID الخاص بديسكورد في config.js','','info');
 const redirect=location.origin+location.pathname;
 const p=new URLSearchParams({client_id:CFG.discordClientId,redirect_uri:redirect,response_type:'token',scope:'identify email'});
 location.href='https://discord.com/oauth2/authorize?'+p.toString();
}
async function discordFromHash(){
 const h=new URLSearchParams(location.hash.slice(1));
 const tok=h.get('access_token');
 if(!tok)return;
 history.replaceState(null,'',location.pathname+location.search);
 const r=await fetch('https://discord.com/api/users/@me',{headers:{Authorization:'Bearer '+tok}});
 if(!r.ok)return toast('تعذّر تسجيل الدخول بديسكورد','حاول مرة أخرى','discord');
 const u=await r.json();
 setUser({name:u.global_name||u.username,email:u.email||'',via:'ديسكورد',handle:'@'+u.username});
 toast('تم تسجيل الدخول',`مرحباً ${user.name} · عبر ديسكورد`,'user');
}
function googleStatic(){
 if(!CFG.googleClientId||CFG.googleClientId.startsWith('YOUR_'))return toast('أضف Client ID الخاص بـ Google في config.js','','info');
 if(!(window.google&&google.accounts&&google.accounts.oauth2))return toast('تعذّر تحميل Google','حدّث الصفحة وحاول مرة أخرى','info');
 const tc=google.accounts.oauth2.initTokenClient({client_id:CFG.googleClientId,scope:'openid email profile',
  callback:async r=>{
   if(!r.access_token)return;
   const u=await (await fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+r.access_token}})).json();
   setUser({name:u.name||(u.email||'Google').split('@')[0],email:u.email||'',via:'Google'});
   closePanels();toast('تم تسجيل الدخول',`مرحباً ${user.name} · عبر Google`,'user');
  }});
 tc.requestAccessToken();
}
async function restoreSession(){
 if(API!==null){
  const q=new URLSearchParams(location.search);
  const st=q.get('login');
  if(st==='ok')toast('تم تسجيل الدخول','مرحباً بك في One Store','user');
  if(st==='error')toast('تعذّر تسجيل الدخول','حاول مرة أخرى','info');
  if(st)history.replaceState(null,'',location.pathname);
  const d=await (await fetch(`${API}/api/me`,{credentials:'include'})).json();
  if(d.user){balance=d.user.balance||0;setUser(d.user);await refreshOrders()}
  setInterval(refreshOrders,8000);
  return;
 }
 await discordFromHash();
}
async function boot(){
 try{await loadCatalog()}catch(e){toast('تعذّر تحميل المنتجات','تحقق من ملف data/catalog.json','info');return}
 renderHome();renderCart();
 document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
 try{await restoreSession()}catch(e){console.error(e)}
}

/* account dashboard */
function orderRow(o){return `<div class="row"><div>${o.items.map(i=>i.name).join(' + ')}<small>${o.serial} · ${o.date}</small></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end"><span class="st ${o.status==='paid'?'ok':'rv'}">${o.status==='paid'?'مدفوعة':'قيد المراجعة'}</span><b>${fmt(o.total)} ريال</b><button class="btn line sm" data-inv="${o.serial}">الفاتورة</button></div></div>`}
function invCard(o){const paid=o.status==='paid';return `<div class="invc ${paid?'':'pending'}"><div class="ih"><span class="sn">${o.serial}</span><span class="st ${paid?'ok':'rv'}">${paid?'مدفوعة':'قيد المراجعة'}</span></div><div><div class="tt">${o.items.map(i=>i.name).join(' + ')}</div><small style="color:var(--mut);font-size:12px">${o.date}</small></div><div class="amt">${fmt(o.total)} <span style="font-size:14px;color:var(--mut)">ريال</span></div><div class="perf"><span>${o.items.length} منتج · ${o.pay}</span><button class="btn line sm" data-inv="${o.serial}">${ic('eye','width:15px;height:15px')}عرض الفاتورة</button></div></div>`}
function uniqueItems(list){const m={};list.forEach(o=>o.items.forEach(i=>{if(!i.gift)m[i.id]=i}));return Object.values(m)}
function renderAccount(){
 const tabs=[['overview','نظرة عامة','grid'],['orders','طلباتي','box'],['invoices','فواتيري','receipt'],['subs','اشتراكاتي','repeat'],['gifts','هداياي','gift'],['wallet','المحفظة','wallet'],['reviews','تقييماتي','star'],['profile','الملف الشخصي','user']];
 const paid=orders.filter(o=>o.status==='paid');
 const spent=orders.reduce((s,o)=>s+o.total,0);
 const subsList=paid.flatMap(o=>o.items.filter(i=>!i.gift&&i.days).map(i=>({...i,serial:o.serial,at:o.at})));
 const giftsList=orders.flatMap(o=>o.items.filter(i=>i.gift).map(i=>({...i,serial:o.serial,st:o.status})));
 const body={
 overview:`<div class="stats"><div class="stat">${ic('wallet')}<b>${fmt(balance)} ريال</b><span>رصيد المحفظة</span></div><div class="stat">${ic('receipt')}<b>${orders.length}</b><span>الفواتير</span></div><div class="stat">${ic('repeat')}<b>${subsList.length}</b><span>اشتراكات نشطة</span></div><div class="stat">${ic('gift')}<b>${giftsList.length}</b><span>هدايا أُرسلت</span></div></div>
   <div class="panel"><h3>آخر الفواتير</h3>${orders.length?orders.slice(0,3).map(orderRow).join(''):emptyBox('لا توجد فواتير بعد','receipt')}</div>`,
 orders:`<div class="panel"><h3>كل الطلبات <span style="color:var(--mut);font-size:13px">${orders.length}</span></h3>${orders.length?orders.map(orderRow).join(''):emptyBox('لا توجد طلبات بعد')}</div>`,
 invoices:`<div class="stats" style="margin-top:0"><div class="stat">${ic('receipt')}<b>${orders.length}</b><span>إجمالي الفواتير</span></div><div class="stat">${ic('check')}<b>${paid.length}</b><span>فواتير مدفوعة</span></div><div class="stat">${ic('wallet')}<b>${fmt(spent)} ريال</b><span>إجمالي المدفوعات</span></div></div>
   <div class="panel" style="margin-top:12px;background:transparent;border:0;padding:0">${orders.length?`<div class="invgrid">${orders.map(invCard).join('')}</div>`:emptyBox('ستظهر فواتيرك هنا بعد أول طلب','receipt')}</div>`,
 subs:`<div class="panel"><h3>اشتراكاتي</h3>${subsList.length?subsList.map(i=>{const k=i.serial+i.id;const on=autoRenew[k];const left=Math.max(1,i.days-Math.floor((Date.now()-i.at)/864e5));const pct=Math.min(100,left/i.days*100);return `<div class="row" style="display:block"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div>${i.name}<small>${i.planName} · متبقي ${left} يوم</small></div><button class="tgl ${on?'on':''}" data-renew="${k}" aria-label="التجديد التلقائي"></button></div><div class="bar"><i style="width:${pct}%"></i></div></div>`}).join(''):emptyBox('لا توجد اشتراكات نشطة','repeat')}</div>`,
 gifts:`<div class="panel"><h3>هداياي</h3>${giftsList.length?giftsList.map(i=>`<div class="row"><div>${i.name} · ${i.planName}<small>إلى ${i.gift.to} عبر ${i.gift.via==='discord'?'ديسكورد':'الإيميل'}</small></div><span class="st ${i.st==='paid'?'ok':'rv'}">${i.st==='paid'?'أُرسلت':'بانتظار التأكيد'}</span></div>`).join(''):emptyBox('لم ترسل أي هدية بعد','gift')}</div>`,
 wallet:`<div class="wallet">
   <div class="wbig"><small>رصيد المحفظة</small><b>${fmt(balance)}<span style="font-size:18px;color:var(--mut)"> ريال</span></b><small>يُستخدم للدفع الفوري داخل المتجر</small></div>
   <div class="panel" style="margin-top:0"><h3>شحن المحفظة</h3>
    <div class="amount">
     <input class="inp" id="topIn" inputmode="numeric" placeholder="أدخل المبلغ" value="${topAmt||''}">
     <div class="quick">${AMOUNTS.map(a=>`<button class="${topAmt===a?'on':''}" data-amt-q="${a}">${a}</button>`).join('')}</div>
    </div>
    <div class="seg two"><button class="${topM==='card'?'on':''}" data-topm="card">${ic('card','width:16px;height:16px')}بطاقة</button><button class="${topM==='bank'?'on':''}" data-topm="bank">${ic('bank','width:16px;height:16px')}تحويل</button></div>
    <button class="btn grad block" data-topup-go>${ic('plus')}شحن الرصيد</button>
   </div></div>
   <div class="panel" style="margin-top:14px"><h3>العمليات</h3>${txns.length?txns.map(t=>`<div class="txn"><div>${t.t}<small>${t.d}</small></div><b style="color:${t.a>0?'var(--ok)':'var(--bad)'}">${t.a>0?'+':''}${fmt(t.a)} ريال</b></div>`).join(''):emptyBox('لا توجد عمليات بعد','wallet')}</div>`,
 reviews:`<div class="panel"><h3>قيّم مشترياتك</h3>${paid.length?(uniqueItems(paid).filter(p=>!reviews.some(r=>r.pid===p.id)).map(p=>`<div class="row" style="display:block"><div>${p.name}<small>${p.brand}</small></div><div style="display:grid;gap:8px;margin-top:10px"><div class="stars">${[1,2,3,4,5].map(n=>`<button data-star="${p.id}:${n}" class="${(starsDraft[p.id]||0)>=n?'on':''}">${ic('star','fill:currentColor')}</button>`).join('')}</div><textarea class="inp" id="rv-${p.id}" rows="2" placeholder="اكتب رأيك في المنتج"></textarea><button class="btn grad sm" data-review="${p.id}" style="justify-self:start">نشر التقييم</button></div></div>`).join('')||'<div class="empty" style="margin:10px 0">قيّمت كل منتجاتك</div>'):emptyBox('اشترِ منتجاً أولاً لتقييمه','star')}</div>
   <div class="panel"><h3>تقييماتي</h3>${reviews.length?reviews.map(r=>`<div class="row"><div>${find(r.pid).name}<small>${r.text||'بدون تعليق'}</small></div><span class="rate" style="margin:0">${ic('star','width:14px;height:14px;fill:currentColor')}${r.stars}</span></div>`).join(''):emptyBox('لم تنشر أي تقييم بعد','star')}</div>`,
 profile:`<div class="panel"><h3>البيانات الشخصية</h3>
   <label class="field" style="margin:0"><span>الاسم</span><input class="inp" id="pName" value="${user.name}"></label>
   <div class="row"><div>البريد الإلكتروني<small>${user.email}</small></div></div>
   <div class="row"><div>حساب مربوط<small>${user.via}</small></div><span class="st ok">مربوط</span></div></div>
   <div class="panel"><h3>الأمان والإشعارات</h3>
   <div class="row"><div>المصادقة الثنائية<small>حماية إضافية عند الدخول</small></div><button class="tgl ${tf['2fa']?'on':''}" data-tf="2fa"></button></div>
   <div class="row"><div>إشعارات البريد<small>تحديثات الطلبات والهدايا</small></div><button class="tgl ${tf.mail?'on':''}" data-tf="mail"></button></div>
   <button class="btn line" data-logout style="color:var(--bad)">${ic('logout')}تسجيل الخروج</button></div>`
 };
 const titleMap={overview:'نظرة عامة',orders:'طلباتي',invoices:'فواتيري',subs:'اشتراكاتي',gifts:'هداياي',wallet:'المحفظة',reviews:'تقييماتي',profile:'الملف الشخصي'};
 $('#acctWrap').innerHTML=`
 <div class="hero2">
  <div class="bigav"><span>${ini(user.name)}</span></div>
  <div><h2>${user.name}</h2><small>${user.email}</small><span class="vbadge" style="margin-top:8px">${ic('shield')}${user.via} · مربوط</span></div>
  <div class="acts2"><button class="btn grad" data-tab="wallet">${ic('plus')}شحن المحفظة</button><button class="btn line" data-gift-quick>${ic('gift')}إهداء</button></div>
 </div>
 <div class="acct" style="margin-top:18px">
  <nav class="side">${tabs.map(([k,l,i])=>`<button class="${acctTab===k?'on':''}" data-tab="${k}">${ic(i,'width:18px;height:18px')}${l}</button>`).join('')}</nav>
  <section>
   <div style="font-weight:900;font-size:21px;margin-bottom:2px">${titleMap[acctTab]}</div>
   ${body[acctTab]}
   <div style="color:var(--mut);font-size:12px;margin-top:12px;display:flex;gap:6px;align-items:center">${ic('info','width:14px;height:14px')}إجمالي مشترياتك: ${fmt(spent)} ريال</div>
  </section>
 </div>`;
 hydrateIcons($('#acctWrap'));
 setTimeout(revealAll,60);
}

/* policies */
function renderLegal(id){
 if(id&&POLICIES.some(p=>p.id===id))legalId=id;
 const p=POLICIES.find(x=>x.id===legalId);
 $('#legalWrap').innerHTML=`
 <div class="crumbs"><a href="#" data-home>الرئيسية</a>${ic('chevron')}<span style="color:var(--txt)">السياسات</span></div>
 <div style="margin-bottom:22px"><h2 style="font-size:30px;font-weight:900">السياسات والشروط</h2><p style="color:var(--mut);margin-top:6px;font-size:14px">كل ما تحتاج معرفته قبل الشراء من One Store</p></div>
 <div class="pol">
  <nav class="pnav">${POLICIES.map(x=>`<button class="${x.id===legalId?'on':''}" data-policy="${x.id}"><span class="ibox">${ic(x.icon)}</span><div><b>${x.t}</b><small>${x.s}</small></div></button>`).join('')}</nav>
  <section class="pbody" key="${p.id}">
   <div class="ph"><span class="ibox">${ic(p.icon)}</span><div><h2>${p.t}</h2><small>آخر تحديث: ديسمبر 2026</small></div></div>
   ${p.items.map((it,i)=>`<div class="pitem"><span class="num">${i+1}</span><div><b>${it[0]}</b><p>${it[1]}</p></div></div>`).join('')}
   <div class="phint">${ic('info')}<span>${p.hint}</span></div>
   <div class="pfoot"><span>للاستفسار تواصل معنا عبر سيرفر الدعم</span><button class="btn dc sm" data-discord>${ic('discord','width:15px;height:15px')}ربط ديسكورد</button></div>
  </section>
 </div>`;
 view('legal');
 hydrateIcons($('#legalWrap'));
}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function revealAll(){document.querySelectorAll('.reveal:not(.in)').forEach(el=>io.observe(el))}

document.addEventListener('click',e=>{
 const t=e.target.closest('button,a,.card,.lockup');
 if(!t)return;
 const d=t.dataset;
 if(t.hasAttribute('data-home')){e.preventDefault();closePanels();return view('home')}
 if(d.view){e.preventDefault();closePanels();if(d.anchor)legalId=d.anchor;return renderLegal()}
 if(d.policy){legalId=d.policy;return renderLegal()}
 if(d.cat!==undefined){e.preventDefault();activeCat=d.cat;closePanels();view('home');renderHome();setTimeout(()=>$('#products').scrollIntoView({behavior:'smooth'}),120);return}
 if(d.scroll){e.preventDefault();closePanels();view('home');setTimeout(()=>document.getElementById(d.scroll)?.scrollIntoView({behavior:'smooth'}),120);return}
 if(d.open){pid=d.open;pPlan=0;pQty=1;renderProduct();return}
 if(t.hasAttribute('data-plan-i')){pPlan=+d.planI;renderProduct();return}
 if(t.hasAttribute('data-qinc')){pQty++;renderProduct();return}
 if(t.hasAttribute('data-qdec')){pQty=Math.max(1,pQty-1);renderProduct();return}
 if(d.add){addItem(d.add,d.plan,+(d.q||1));toast('أُضيف للسلة',find(d.add).name+' · '+find(d.add).plans[d.plan][0],'cart');return}
 if(d.quick){if(!requireUser())return;cart={};checkStep=1;addItem(d.quick,d.plan,+(d.q||1));renderCheckout();return}
 if(d.gift){return openGift(d.gift,d.plan,d.q)}
 if(t.hasAttribute('data-gift-quick')){return openGift(PRODUCTS[0].id,0,1)}
 if(d.inc){cart[d.inc].q++;renderCart();if(!$('#v-checkout').classList.contains('on'))return;drawCheckout();return}
 if(d.dec){if(--cart[d.dec].q<=0)delete cart[d.dec];renderCart();if($('#v-checkout').classList.contains('on'))drawCheckout();return}
 if(d.rm){delete cart[d.rm];renderCart();toast('تم حذف المنتج','','trash');return}
 if(d.pay){payM=d.pay;drawCheckout();return}
 if(d.cstep){goStep(+d.cstep);return}
 if(d.copy){navigator.clipboard?.writeText(d.copy).catch(()=>{});return toast('تم نسخ رقم الحساب','','copy')}
 if(d.via){draft.via=d.via;renderGift();return}
 if(t.hasAttribute('data-gsend'))return sendGift();
 if(d.login){
  if(d.login==='email'&&!$('#email').value)return toast('اكتب الإيميل أولاً','','mail');
  return login(d.login)}
 if(t.hasAttribute('data-discord')){if(user)return toast('حسابك مربوط بديسكورد','','discord');openPanel('loginModal');return}
 if(d.close!==undefined)return closePanels();
 if(t.id==='overlay')return closePanels();
 if(t.hasAttribute('data-logout')){return logout()}
 if(d.tab){closePanels();acctTab=d.tab;view('account');renderAccount();return}
 if(d.inv){const o=orders.find(x=>x.serial===d.inv);renderInvoice(o);openPanel('invoiceModal');return}
 if(d.renew!==undefined){autoRenew[d.renew]=!autoRenew[d.renew];renderAccount();return toast(autoRenew[d.renew]?'تم تفعيل التجديد التلقائي':'تم إيقاف التجديد التلقائي','','repeat')}
 if(d.tf){tf[d.tf]=!tf[d.tf];renderAccount();return toast('تم الحفظ','','check')}
 if(d.amtQ){topAmt=+d.amtQ;$('#topIn').value=topAmt;renderAccount();return}
 if(d.topm){topM=d.topm;renderAccount();return}
 if(t.hasAttribute('data-topup-go')){return doTopup()}
 if(t.hasAttribute('data-topup')){closePanels();acctTab='wallet';view('account');renderAccount();return}
 if(d.star!==undefined){const [id,n]=d.star.split(':');starsDraft[id]=+n;renderAccount();return}
 if(d.review){const txt=$('#rv-'+d.review)?.value||'';const stars=starsDraft[d.review]||0;if(!stars)return toast('اختر عدد النجوم أولاً','','star');reviews.unshift({pid:d.review,stars,text:txt});renderAccount();return toast('تم نشر تقييمك','شكراً لمشاركتك','star')}
 if(t.hasAttribute('data-clear')){notifs=[];renderNotif();return}
 if(d.label){e.preventDefault();return toast(d.label,'الخدمة قيد التجهيز','headset')}
 if(t.hasAttribute('data-open-cart')){closePanels();renderCart();return openPanel('cartDrawer')}
 if(t.id==='applyCoupon'){
  const c=(t.parentElement.querySelector('input')||$('#couponIn')).value.trim().toUpperCase();
  if(COUPONS[c]){coupon={code:c,pct:COUPONS[c]};renderCart();if($('#v-checkout').classList.contains('on'))drawCheckout();return toast('تم تطبيق الكوبون',`خصم ${COUPONS[c]}%`,'tag')}
  return toast('كود غير صالح','تأكد من الكود وحاول مرة أخرى','tag')}
 if(t.id==='placeBtn')return startPay();
 if(t.id==='menuBtn'){
  const open=!$('#menuDrawer').classList.contains('on');
  closePanels();
  if(open){$('#menuLinks').innerHTML=[['home','الرئيسية','الصفحة الرئيسية','home'],['grid','المنتجات','بوستات، نيترو، بوتات','products'],['gift','باقات التوفير','أفضل الأسعار','savings'],['bot','البوتات','حماية وإدارة','products'],['shield','السياسات','الاسترجاع والشروط','legal']].map(([i,tt,s,tgt],k)=>`<button class="mlink" style="animation-delay:${k*60}ms" ${tgt==='legal'?'data-view="legal"':tgt==='home'?'data-home':`data-scroll="${tgt}"`}><span class="ibox">${ic(i)}</span><span style="text-align:start">${tt}<small>${s}</small></span></button>`).join('')+`<button class="mlink" data-label="الدعم الفني" style="animation-delay:300ms"><span class="ibox">${ic('headset')}</span><span style="text-align:start">الدعم الفني<small>نحن هنا لمساعدتك</small></span></button>`;
   $('#menuBtn').classList.add('x');openPanel('menuDrawer')}
  return}
 if(t.id==='openCart'){closePanels();renderCart();return openPanel('cartDrawer')}
 if(t.id==='toCheckout'){closePanels();if(!count())return toast('السلة فارغة','أضف منتجات أولاً','bag');checkStep=1;return renderCheckout()}
 if(t.id==='loginBtn')return openPanel('loginModal');
 if(t.id==='avatarBtn'){const open=$('#acc').classList.contains('on');closePanels();if(!open){renderAcc();$('#acc').classList.add('on')}return}
 if(t.id==='bellBtn'){const open=$('#notif').classList.contains('on');closePanels();if(!open){renderNotif();$('#notif').classList.add('on');$('#dot').style.display='none'}return}
});
document.addEventListener('input',e=>{
 if(e.target.id==='pName'&&user){user.name=e.target.value||user.name;$('#avInit').textContent=ini(user.name)}
 if(e.target.id==='topIn'){topAmt=Math.round(+e.target.value||0);document.querySelectorAll('[data-amt-q]').forEach(b=>b.classList.toggle('on',+b.dataset.amtQ===topAmt))}
 if(['iNum','iExp','iCvc','iName'].includes(e.target.id))readCardFields();
});
document.addEventListener('change',e=>{
 if(e.target.id==='rcpt'&&e.target.files[0]){receipt=e.target.files[0].name;drawCheckout()}
 if(e.target.id==='agreeChk'){agreed=e.target.checked;const b=$('#placeBtn');if(b)b.style.opacity=agreed?'1':'.55'}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanels()});
$('#overlay').addEventListener('click',closePanels);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='couponIn')$('#applyCoupon')?.click()});

$('#brandLogo').innerHTML=LOGO;
$('#fLogo').innerHTML=LOGO;
$('#heroLogo').innerHTML=LOGO;
$('#loginLogo').innerHTML=LOGO;
$('#savePill').innerHTML=ic('gift')+'<span>وفّر</span>';
$('#openCart').insertAdjacentHTML('beforeend',ic('cart'));
$('#bellBtn').insertAdjacentHTML('beforeend',ic('bell'));
$('#dot').style.display='block';
hydrateIcons();
boot();
