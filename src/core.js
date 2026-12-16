/* ===== core: helpers, icons, state, router, shell, overlays, automation ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P={
home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',chart:'<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16V9"/>',
msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',wa:'<path d="M3 21l1.6-4.6A9 9 0 1 1 8 20z"/><path d="M9 9.5c.4 2.3 2.2 4.1 4.5 4.6l1.1-1.1 2 .8v1.7c-4.3.4-9.2-4.4-8.7-8.7h1.7l.8 2z"/>',
card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',
qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM21 14v.01M14 21h.01M17 21h4v-4"/>',
heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',plus:'<path d="M12 5v14M5 12h14"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',up:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',down:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8M18 2H6v7a6 6 0 0 0 12 0z"/>',
ai:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
shirt:'<path d="M20.4 6.6 16 4a4 4 0 0 1-8 0L3.6 6.6a1 1 0 0 0-.5 1.2l1.4 4a1 1 0 0 0 1.3.6L7 12v9h10v-9l1.2.4a1 1 0 0 0 1.3-.6l1.4-4a1 1 0 0 0-.5-1.2z"/>',
flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',cap:'<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6"/>',
ticket:'<path d="M2 9a3 3 0 0 0 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 0 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
vote:'<path d="m9 12 2 2 4-4"/><path d="M5 7h14l2 4v9H3v-9z"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',power:'<path d="M18.4 6.6a9 9 0 1 1-12.8 0M12 2v10"/>',
scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
building:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>',chev:'<path d="m9 18 6-6-6-6"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',play:'<path d="M6 3l14 9-14 9z"/>',
smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
pill:'<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7zM8.5 8.5l7 7"/>',door:'<path d="M13 4h3a2 2 0 0 1 2 2v14M2 20h3M13 20h9M10 12v.01M13 4.6v16.4L6 19V5.6z"/>',
key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',img:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
mega:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',tool:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||P.file}</svg>`;
const ini=n=>String(n).replace(/^(Mr\.|Ms\.|Mrs\.|Dr\.|Nurse)\s+/,'').split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const AVC=['#173b66','#2f6f8f','#7a4f9a','#9a5b2f','#2f7a55','#8f2f4f','#4f5f9a','#6f7a2f'];
const hashN=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const av=(n,c='')=>`<span class="av ${c}" style="background:${AVC[hashN(n)%AVC.length]}">${esc(ini(n))}</span>`;
const tag=(t,k='')=>`<span class="tag ${k}">${esc(t)}</span>`;
const money=n=>'EGP '+Number(n).toLocaleString('en-US');
const pct=(a,b)=>b?Math.round(a/b*100):0;
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],DAY=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fd=s=>{const d=pd(s);return `${DAY[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`};
const fdl=s=>{const d=pd(s);return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`};
const TODAY='2026-12-07';
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const daysTo=s=>Math.round((pd(s)-pd(TODAY))/864e5);
/* fake but stable QR pattern */
function qr(seed,size=120){let x=hashN(seed)||7;const n=21,c=size/n;let r='';const rnd=()=>(x=(x*1103515245+12345)&0x7fffffff)/0x7fffffff;
const fin=(a,b)=>`<rect x="${a*c}" y="${b*c}" width="${7*c}" height="${7*c}" fill="#000"/><rect x="${(a+1)*c}" y="${(b+1)*c}" width="${5*c}" height="${5*c}" fill="#fff"/><rect x="${(a+2)*c}" y="${(b+2)*c}" width="${3*c}" height="${3*c}" fill="#000"/>`;
for(let i=0;i<n;i++)for(let j=0;j<n;j++){if((i<8&&j<8)||(i<8&&j>12)||(i>12&&j<8))continue;if(rnd()>.52)r+=`<rect x="${i*c}" y="${j*c}" width="${c}" height="${c}" fill="#000"/>`}
return `<svg class="qr" viewBox="0 0 ${size} ${size}" style="width:${size}px;height:${size}px">${r}${fin(0,0)}${fin(14,0)}${fin(0,14)}</svg>`}

/* ===== state ===== */
let st;const ACT={},INP={},CHG={},FORM={},AFTER=[];
const NAV={},PAGES={},USERS={};
function freshState(){return Object.assign({lang:'en',user:null,page:null,kid:'S1',ntf:{},wa:[],auto:[],log:[],clock:665,closed:false,ui:{}},seedData())}
function load(){st=freshState()}
const nowT=()=>{const m=st.clock;return `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`};
const tick=(n=1)=>{st.clock+=n};
const me=()=>USERS[st.user];
const ui=(k,v)=>v===undefined?st.ui[k]:(st.ui[k]=v);

/* ===== language ===== */
const AR={'Home':'الرئيسية','Grades':'الدرجات','Attendance':'الحضور','Messages':'الرسائل','Fees & payments':'الرسوم والمدفوعات','Timetable':'الجدول','Homework':'الواجبات','Meetings':'المقابلات','Documents':'المستندات','Sign out':'تسجيل الخروج','Notifications':'الإشعارات','Automation feed':'سجل الأتمتة','Approvals':'الموافقات','Daily report':'التقرير اليومي','Students':'الطلاب','Search':'بحث','Today':'اليوم','School life':'الحياة المدرسية','Calendar':'التقويم','Applications':'الطلبات','My application':'طلبي','Clinic':'العيادة','Gate scanner':'بوابة الدخول','Buses':'الحافلات','Finance':'المالية','Gradebook':'سجل الدرجات','Posting':'النشر','Online classes':'الحصص الأونلاين','Past papers':'امتحانات سابقة','Quizzes':'الاختبارات القصيرة','Uniform':'الزي المدرسي','Trips & events':'الرحلات والفعاليات','Command centre':'مركز القيادة','Monthly report':'التقرير الشهري','Pickup & bus':'الاستلام والحافلة','Overview':'نظرة عامة'};
const t=s=>st&&st.lang==='ar'&&AR[s]?AR[s]:s;

/* ===== notifications & automation ===== */
function push(uk,title,body='',icn='bell'){if(uk==='admissions'||uk==='affairs')uk='gehan';if(uk==='head'&&/grade|absence|lesson plan|observation|report/i.test(title))(st.ntf.british=st.ntf.british||[]).unshift({title,body,icn,time:nowT(),read:false});(st.ntf[uk]=st.ntf[uk]||[]).unshift({title,body,icn,time:nowT(),read:false})}
function wa(to,name,text,uk){st.wa.unshift({to,name,text,time:nowT()});if(uk)push(uk,'WhatsApp from AAST IEP',text,'wa')}
function auto(name,trigger,rules,action,notify){st.auto.unshift({name,trigger,rules,action,notify,time:nowT()});st.log.unshift({who:'Automation',what:name,time:nowT()});toast(`Automation ran: ${name}`,'auto')}
function logA(what,who){st.log.unshift({who:who||(me()?me().name:'System'),what,time:nowT()})}
function toast(msg,k=''){const w=$('#toasts');if(!w)return;const d=document.createElement('div');d.className='toast '+k;d.innerHTML=(k==='auto'?ic('layers'):k==='wa'?ic('wa'):ic('check'))+`<span>${esc(msg)}</span>`;w.appendChild(d);setTimeout(()=>d.remove(),4200)}

/* ===== overlays ===== */
function modal(title,body,foot='',wide=false){$('#ov').innerHTML=`<div class="ov" data-a="ovbg"><div class="mdl ${wide?'wide':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="mh"><h3>${esc(title)}</h3><button class="ib" data-a="closeM" aria-label="Close">${ic('x')}</button></div><div class="mb">${body}</div>${foot?`<div class="mf">${foot}</div>`:''}</div></div>`}
function closeM(){$('#ov').innerHTML=''}
function drawer(title,body){$('#ov').innerHTML=`<div class="ov" data-a="ovbg" style="place-items:stretch end;padding:0"><div class="drw"><div class="mh"><h3>${esc(title)}</h3><button class="ib" data-a="closeM" aria-label="Close">${ic('x')}</button></div><div class="db">${body}</div></div></div>`}
ACT.closeM=closeM;ACT.ovbg=(el,e)=>{if(e.target===el)closeM()};

/* ===== router ===== */
function go(h){if(location.hash.slice(1)===h)render();else location.hash=h}
function render(){const h=location.hash.slice(1)||'site';AFTER.length=0;document.documentElement.lang=st.lang;document.documentElement.dir=st.lang==='ar'?'rtl':'ltr';
const root=$('#root');
if(h==='site'||h.startsWith('site-')){root.innerHTML=renderSite();const sec=h.slice(5);if(sec){const el=document.getElementById('s-'+sec);if(el)setTimeout(()=>el.scrollIntoView(),0)}else window.scrollTo(0,0)}
else if(h.startsWith('login-')){root.innerHTML=renderLogin(h.slice(6));window.scrollTo(0,0)}
else if(h.startsWith('app-')){if(!st.user){go('login-student');return}const u=me();const pg=h.slice(4);const nav=NAV[u.role];const ok=nav.find(n=>n.id===pg);st.page=ok?pg:nav.find(n=>n.id).id;root.innerHTML=renderShell();window.scrollTo(0,0)}
else{go('site');return}
AFTER.forEach(f=>{try{f()}catch(e){console.error(e)}})}
window.addEventListener('hashchange',render);
const rerender=()=>{const y=window.scrollY;render();window.scrollTo(0,y)};

/* ===== shell ===== */
function renderShell(){const u=me(),nav=NAV[u.role],pg=st.page,item=nav.find(n=>n.id===pg);
const nn=(st.ntf[u.key]||[]).filter(n=>!n.read).length;
let body='';try{body=PAGES[u.role][pg]()}catch(e){console.error(e);body=`<div class="note bad">${ic('alert')} This screen hit an error: ${esc(e.message)}</div>`}
const navH=nav.map(n=>n.sec?`<div class="sec">${esc(t(n.sec))}</div>`:`<a class="${n.id===pg?'on':''}" href="#app-${n.id}" data-a="navgo">${ic(n.ic)}<span>${esc(t(n.l))}</span>${n.b&&n.b()?`<span class="cnt">${n.b()}</span>`:''}</a>`).join('');
return `<div class="shell"><aside class="side" id="side"><div class="brand"><img src="assets/aast.jpg" alt="AAST logo"><div><b>AAST IEP</b><small>${esc(u.portal)}</small></div></div>
<div class="who">${av(u.name)}<div><b>${esc(u.name)}</b><small>${esc(u.roleLabel)}</small></div></div><nav>${navH}</nav>
<div class="pw"><img src="assets/smarvex.png" alt="SmarvexAI logo"><span>Powered by <b style="color:#fff">SmarvexAI</b></span></div></aside>
<div class="main">${st.closed?`<div class="closed-banner">${ic('alert')} School closed today — all lessons have moved online. Join links are in Online classes.</div>`:''}
<header class="top"><button class="ib menu-btn" data-a="menu" aria-label="Menu">${ic('menu')}</button><div class="ttl">${ic(item.ic)}<span>${esc(t(item.l))}</span></div>
${u.role==='parent'?kidSwitch():''}
<button class="ib" data-a="lang" title="English / العربية" aria-label="Language">${ic('globe')}</button>
<button class="ib" data-a="autofeed" title="${t('Automation feed')}" aria-label="Automation feed">${ic('layers')}${st.auto.length?`<span class="dot">${st.auto.length}</span>`:''}</button>
<button class="ib" data-a="bell" title="${t('Notifications')}" aria-label="Notifications">${ic('bell')}${nn?`<span class="dot">${nn}</span>`:''}</button>
<button class="ib" data-a="logout" title="${t('Sign out')}" aria-label="Sign out">${ic('out')}</button></header>
<main class="content">${typeof principalBar==='function'?principalBar():''}${body}</main></div></div>`}
function kidSwitch(){const u=me();return `<div class="kid">${u.kids.map(k=>{const s=stu(k);return `<button class="${st.kid===k?'on':''}" data-a="kid" data-k="${k}">${av(s.name)}<span>${esc(s.first)} · ${esc(s.cls)}</span></button>`}).join('')}</div>`}
ACT.navgo=(el,e)=>{e.preventDefault();$('#side')?.classList.remove('open');go(el.getAttribute('href').slice(1))};
ACT.menu=()=>$('#side').classList.toggle('open');
ACT.kid=el=>{st.kid=el.dataset.k;rerender()};
ACT.lang=()=>{st.lang=st.lang==='ar'?'en':'ar';rerender()};
ACT.logout=()=>{logA('Signed out');st.user=null;go('site')};
ACT.bell=()=>{const u=me(),L=st.ntf[u.key]||[];L.forEach(n=>n.read=true);
drawer(t('Notifications'),L.length?L.map(n=>`<div class="ntf"><span class="ic">${ic(n.icn)}</span><div><b>${esc(n.title)}</b><div class="sm">${esc(n.body)}</div><div class="xs mut">${n.time}</div></div></div>`).join(''):'<div class="empty">No notifications yet.</div>');
$$('.top .ib .dot').forEach(d=>{if(d.parentElement.dataset.a==='bell')d.remove()})};
ACT.autofeed=()=>{const tb=ui('feedtab')||'auto';drawer(t('Automation feed'),`<div class="seg" style="margin-bottom:12px"><button class="${tb==='auto'?'on':''}" data-a="feedtab" data-t="auto">Automations (${st.auto.length})</button><button class="${tb==='wa'?'on':''}" data-a="feedtab" data-t="wa">WhatsApp sent (${st.wa.length})</button><button class="${tb==='log'?'on':''}" data-a="feedtab" data-t="log">Activity log</button></div>${feedBody(tb)}`)};
ACT.feedtab=el=>{ui('feedtab',el.dataset.t);ACT.autofeed()};
function feedBody(tb){if(tb==='wa')return `<div class="wa-phone"><div class="wa-head">${ic('wa')}<b>AAST IEP · WhatsApp Business</b></div>${st.wa.length?st.wa.map(m=>`<div class="wa-msg"><div class="xs b" style="color:var(--wa)">To ${esc(m.name)} · ${esc(m.to)}</div>${esc(m.text)}<div class="tm">${m.time} ✓✓</div></div>`).join(''):'<div class="empty">Nothing sent yet. Try scanning a card at the gate, logging a clinic visit or approving grades.</div>'}</div>`;
if(tb==='log')return st.log.length?st.log.slice(0,80).map(l=>`<div class="li"><span class="mut xs nw">${l.time}</span><div class="grow sm"><b>${esc(l.who)}</b> — ${esc(l.what)}</div></div>`).join(''):'<div class="empty">No activity yet.</div>';
return st.auto.length?st.auto.map(a=>`<div class="card" style="padding:12px 14px;margin-bottom:10px"><div class="row sp"><b>${esc(a.name)}</b><span class="xs mut">${a.time}</span></div>
<div class="auto-step"><b>Trigger</b><span>${esc(a.trigger)}</span></div><div class="auto-step"><b>Rules</b><span>${esc(a.rules)}</span></div><div class="auto-step"><b>Action</b><span>${esc(a.action)}</span></div><div class="auto-step"><b>Notify</b><span>${esc(a.notify)}</span></div><div class="auto-step"><b>Log</b><span>Recorded in the activity log at ${a.time}</span></div></div>`).join(''):'<div class="empty">No automations have run yet in this session. They run on their own when something happens — for example a gate scan, a clinic visit or an approval.</div>'}

/* ===== demo switcher ===== */
const DEMO_GROUPS=[['Families',['applicant','parent','omar','laila']],['Leadership',['head','british','gehan']],['Staff',['teacher','clinic','gate','finance']]];
ACT.demo=()=>modal('Demo accounts',`<p class="mut sm" style="margin-top:0">Jump straight into any portal. Everything you do is shared across portals, so you can act as one user and see the result as another.</p>
<button class="acc" data-a="demoSite">${ic('globe','lg')}<div><b>Public website</b><div class="sm mut">iep.aast.edu — the school's website</div></div></button>
${DEMO_GROUPS.map(([g,ks])=>`<h3 style="margin:18px 0 8px;font-size:16px">${g}</h3>${ks.map(k=>{const u=USERS[k];return `<button class="acc" data-a="demoAs" data-u="${k}">${av(u.name)}<div class="grow"><b>${esc(u.name)}</b><div class="sm mut">${esc(u.roleLabel)} · ${esc(u.portal)}</div></div>${ic('chev')}</button>`}).join('')}`).join('')}`,
`<button class="btn" data-a="resetDemo">${ic('refresh')} Reset demo data</button>`);
ACT.demoSite=()=>{closeM();go('site')};
ACT.demoAs=el=>{closeM();signIn(el.dataset.u)};
ACT.resetDemo=()=>{const l=st.lang;load();st.lang=l;closeM();toast('Demo data reset');go('site')};
function signIn(k){st.asPrincipal=false;st.user=k;const u=USERS[k];if(u.role==='parent')st.kid=u.kids[0];logA('Signed in','');st.log[0].who=u.name;go('app-'+NAV[u.role].find(n=>n.id).id)}

/* ===== global events ===== */
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const f=ACT[el.dataset.a];if(f){f(el,e)}});
document.addEventListener('input',e=>{const el=e.target.closest('[data-in]');if(el&&INP[el.dataset.in])INP[el.dataset.in](el,e)});
document.addEventListener('change',e=>{const el=e.target.closest('[data-ch]');if(el&&CHG[el.dataset.ch])CHG[el.dataset.ch](el,e)});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-f]');if(!f)return;e.preventDefault();const d=Object.fromEntries(new FormData(f));FORM[f.dataset.f]&&FORM[f.dataset.f](f,d)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});

/* ===== shared building blocks ===== */
const ph=(title,sub,act='')=>`<div class="ph"><div><h2>${esc(title)}</h2>${sub?`<p>${sub}</p>`:''}</div><div class="row">${act}</div></div>`;
const kpi=(v,l,cls='')=>`<div class="kpi ${cls}"><div class="v">${v}</div><div class="l">${esc(l)}</div></div>`;
const tbl=(heads,rows,cls='')=>`<div class="tw"><table class="t ${cls}"><thead><tr>${heads.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.join('')||`<tr><td colspan="${heads.length}" class="empty">Nothing here yet.</td></tr>`}</tbody></table></div>`;
const bar=(p,k='')=>`<div class="bar ${k}"><i style="width:${Math.max(0,Math.min(100,p))}%"></i></div>`;
const tabs=(key,list)=>{const cur=ui(key)||list[0][0];return `<div class="tabs">${list.map(([id,l])=>`<button class="${cur===id?'on':''}" data-a="tab" data-k="${key}" data-v="${id}">${esc(l)}</button>`).join('')}</div>`};
const tabv=(key,def)=>ui(key)||def;
ACT.tab=el=>{ui(el.dataset.k,el.dataset.v);rerender()};
const grade2letter=p=>p>=90?'A*':p>=80?'A':p>=70?'B':p>=60?'C':p>=50?'D':p>=40?'E':'U';
const gtag=p=>tag(`${p}% · ${grade2letter(p)}`,p>=70?'ok':p>=50?'warn':'bad');
const sel=(name,opts,val,attrs='')=>`<select class="inp" name="${name}" ${attrs}>${opts.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${String(v)===String(val)?'selected':''}>${esc(l)}</option>`}).join('')}</select>`;
const fld=(label,inner)=>`<label class="fld"><span>${esc(label)}</span>${inner}</label>`;
const inp=(name,val='',attrs='')=>`<input class="inp" name="${name}" value="${esc(val)}" ${attrs}>`;
