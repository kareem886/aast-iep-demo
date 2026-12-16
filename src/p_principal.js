/* ===== Principal (Dr. Magda Samaqya): full access + lifetime tracking ===== */
const _R=seed=>{let x=seed>>>0||1;return()=>(x=(x*1103515245+12345)&0x7fffffff)/0x7fffffff};
const _hs=s=>[...String(s)].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
const schoolDays=(from,to)=>{const out=[];let d=from;while(d<=to){const w=pd(d).getDay();if(w<=4)out.push(d);d=addD(d,1)}return out};
const YEAR_START='2026-09-13';
const PANELS=[['teacher','Teachers','Attendance, lessons, gradebook, British-programme tools','book'],['british','British Programme','Mrs. Ingy · curriculum, lesson plans, predicted grades, exam entries','cap'],['gehan','Admissions & Student Affairs','Mrs. Gehan · applications, enrolment, student files, behaviour','users'],['clinic','School clinic','Visits, allergies, medicines','heart'],['gate','Gate & transport','Gate scanner, buses, trips','door'],['finance','Finance & administration','Fees, uniform, timetable, users','chart'],['parent','Parent portal','See exactly what a family sees','home'],['omar','Student portal','See exactly what a student sees','user'],['applicant','Applicant portal','See exactly what an applying family sees','file']];

/* ---- "open any panel" ---- */
function principalBar(){if(!st.asPrincipal||st.user==='head')return '';const u=me();return `<div class="pbar">${ic('eye')}<span>You are viewing <b>${esc(u.roleLabel)}</b> as the Principal — anything you do here is recorded under your name.</span><button class="btn sm" data-a="backPrincipal">${ic('out')} Back to Principal panel</button></div>`}
ACT.viewAs=el=>{st.asPrincipal=true;logA('Opened the '+USERS[el.dataset.u].roleLabel+' panel','Dr. Magda Samaqya');st.user=el.dataset.u;if(USERS[el.dataset.u].role==='parent')st.kid=USERS[el.dataset.u].kids[0];go('app-'+NAV[USERS[el.dataset.u].role].find(n=>n.id).id)};
ACT.backPrincipal=()=>{st.user='head';st.asPrincipal=false;go('app-h-all')};
const _logA=logA;logA=function(what,who){_logA(what,who||(st.asPrincipal&&st.user!=='head'?`Dr. Magda Samaqya (as ${USERS[st.user].roleLabel})`:undefined))};

/* ---- lifetime data: built from this year's live records plus the school's history ---- */
const CATS=[['att','Attendance','check','ok'],['gate','Gate','door','info'],['clinic','Clinic','heart','bad'],['acad','Academics','chart','gold'],['adm','Admissions','file','info'],['sa','Student Affairs','flag','warn'],['comm','Communication','msg',''],['fin','Finance','card','ok'],['staff','Staff','briefcase',''],['auto','Automation','layers','gold']];
const CAT=Object.fromEntries(CATS.map(c=>[c[0],c]));
function schoolHistory(){if(st._hist)return st._hist;const out=[];const r=_R(31337);const days=schoolDays(YEAR_START,addD(TODAY,-1));const S=st.S.filter(s=>s.grade>0);const T=Object.keys(TEACH);
const subjFor=c=>subjectsOf(c)[Math.floor(r()*4)];
days.forEach((d,i)=>{const nT=27+Math.floor(r()*4);const miss=r()<.15?1:0;
out.push({d,t:'08:05',c:'gate',x:`${880+Math.floor(r()*18)} students arrived; ${2+Math.floor(r()*9)} late arrivals`,who:'Gate 1'});
out.push({d,t:'09:10',c:'att',x:`Registers: ${nT-miss}/${nT} lessons taken on time${miss?' — 1 reminder sent':''}`,who:'System'});
if(r()<.6){const s=S[Math.floor(r()*S.length)];out.push({d,t:'10:'+String(10+Math.floor(r()*40)).padStart(2,'0'),c:'clinic',x:`Clinic visit: ${s.name} (${s.cls}) — ${['Headache','Stomach ache','Minor cut','Fever check','Sports injury'][Math.floor(r()*5)]}`,who:'Nurse Mona Saber',sid:s.id})}
if(r()<.7){const c=CLASSES[Math.floor(r()*CLASSES.length)];const sb=subjFor(c);const tid=tOf(sb,gradeOf(c));out.push({d,t:'12:'+String(Math.floor(r()*50)).padStart(2,'0'),c:'acad',x:`${tName(tid)} posted homework for ${c} ${sb}`,who:tName(tid),tid})}
if(i%5===2){const c=CLASSES[Math.floor(r()*CLASSES.length)];const sb=subjFor(c);const tid=tOf(sb,gradeOf(c));out.push({d,t:'13:30',c:'acad',x:`Grades published: ${c} ${sb} · Quiz ${1+Math.floor(i/10)} (class average ${60+Math.floor(r()*30)}%)`,who:'Mrs. Ingy',tid})}
if(r()<.35){const s=S[Math.floor(r()*S.length)];const pos=r()<.6;out.push({d,t:'11:'+String(Math.floor(r()*59)).padStart(2,'0'),c:'sa',x:pos?`Positive note: ${s.name} — ${['Helped a classmate','Excellent project','Leadership in assembly','Top quiz score'][Math.floor(r()*4)]}`:`Concern logged: ${s.name} — ${['Late to lesson','Phone not handed in','Missing homework twice'][Math.floor(r()*3)]}`,who:'Mrs. Gehan',sid:s.id})}
if(r()<.45)out.push({d,t:'14:'+String(Math.floor(r()*59)).padStart(2,'0'),c:'adm',x:`Application APP-${1100+Math.floor(i*1.3)} received for Grade ${7+Math.floor(r()*6)}`,who:'Admissions'});
if(r()<.5)out.push({d,t:'15:'+String(Math.floor(r()*59)).padStart(2,'0'),c:'fin',x:`Payments received: ${2+Math.floor(r()*9)} families · ${money((40+Math.floor(r()*160))*1000)}`,who:'Finance'});
if(r()<.3)out.push({d,t:'16:00',c:'comm',x:`Announcement sent to ${['all parents','Grade 9 parents','Grade 12 students','all staff'][Math.floor(r()*4)]}`,who:'Dr. Magda Samaqya'});
if(r()<.12){const tid=T[Math.floor(r()*T.length)];out.push({d,t:'07:20',c:'staff',x:`${tName(tid)} absent (approved) — cover arranged automatically`,who:'Dr. Magda Samaqya',tid})}
if(r()<.25)out.push({d,t:'10:'+String(Math.floor(r()*59)).padStart(2,'0'),c:'auto',x:'Missing-from-class alert raised and resolved by Student Affairs',who:'Automation'})});
return st._hist=out}
function liveToday(){const out=[];
st.log.forEach(l=>out.push({d:TODAY,t:l.time,c:/attendance/i.test(l.what)?'att':/grade|homework|post/i.test(l.what)?'acad':/clinic/i.test(l.what)?'clinic':/application|admission/i.test(l.what)?'adm':/student file|early|detention|behaviour|certificate/i.test(l.what)?'sa':/message|announcement/i.test(l.what)?'comm':/absence|cover|observation|lesson plan/i.test(l.what)?'staff':l.who==='Automation'?'auto':'comm',x:l.what,who:l.who}));
st.gate.slice(-25).forEach(g=>out.push({d:TODAY,t:g.time,c:'gate',x:`${stu(g.sid).name} ${g.dir==='in'?'entered':'left'} · ${g.via}`,who:'Gate',sid:g.sid}));
st.clinic.forEach(v=>out.push({d:TODAY,t:v.in,c:'clinic',x:`Clinic: ${stu(v.sid).name} — ${v.reason}${v.out?' · '+v.outcome:' · resting'}`,who:'Nurse Mona Saber',sid:v.sid}));
st.missing.forEach(m=>out.push({d:TODAY,t:m.time,c:'att',x:`Missing from class: ${stu(m.sid).name} (${m.cls}, lesson ${m.slot+1})${m.resolved?' — '+m.resolved:''}`,who:'Automation',sid:m.sid}));
return out}
const allEvents=()=>liveToday().concat(schoolHistory()).sort((a,b)=>(b.d+b.t).localeCompare(a.d+a.t));

function joinedYear(s){const m=/IEP-(\d\d)/.exec(s.sid||'');return m?2000+Math.min(26,+m[1]):2024}
function lifeOf(sid){const s=stu(sid);const r=_R(_hs(sid));const jy=joinedYear(s);const startGrade=Math.max(7,s.grade-(2026-jy));const years=[];
for(let y=jy,g=startGrade;y<=2026&&g<=s.grade;y++,g++){const cur=y===2026;years.push({y,label:`${y}/${y+1}`,cls:cur?s.cls:`${g}${s.cls.slice(-1)}`,att:cur?null:+(92+r()*7).toFixed(1),avg:cur?overall(sid)||Math.round(62+r()*30):Math.round(60+r()*32),awards:r()<.4?['Honour roll','Science fair finalist','Sports captain','Perfect attendance'][Math.floor(r()*4)]:null})}
const ev=[];const app=addD(`${jy}-04-01`,Math.floor(r()*40));
ev.push({d:app,t:'10:12',c:'adm',x:`Application submitted for Grade ${startGrade}`},{d:addD(app,12),t:'09:00',c:'adm',x:`Entrance exam: ${70+Math.floor(r()*28)}% · interview done`},{d:addD(app,21),t:'12:30',c:'adm',x:'Offer accepted · entry fee paid'},{d:`${jy}-09-1${jy%2?4:3}`,t:'07:45',c:'sa',x:`First day at AAST IEP — joined ${startGrade}${s.cls.slice(-1)}`});
years.forEach(Y=>{if(Y.y<2026){ev.push({d:`${Y.y+1}-01-20`,t:'13:00',c:'acad',x:`Term 1 report ${Y.label}: average ${Y.avg-2}%`},{d:`${Y.y+1}-06-25`,t:'13:00',c:'acad',x:`End-of-year report ${Y.label}: average ${Y.avg}% · attendance ${Y.att}%`});if(Y.awards)ev.push({d:`${Y.y+1}-06-28`,t:'11:00',c:'sa',x:'Award: '+Y.awards});ev.push({d:`${Y.y}-11-0${3+Math.floor(r()*5)}`,t:'10:20',c:'clinic',x:'Clinic visit: '+['Headache','Sports injury','Fever check'][Math.floor(r()*3)]})}});
st.A.filter(a=>a.status==='approved'&&a.marks[sid]!=null).forEach(a=>ev.push({d:a.date,t:'13:30',c:'acad',x:`${a.sub} · ${a.title}: ${a.marks[sid]}/${a.max}`}));
st.behaviour.filter(b=>b.sid===sid).forEach(b=>ev.push({d:b.date,t:'11:00',c:'sa',x:`${b.kind}: ${b.note} (${tName(b.tid)})`}));
st.discipline.filter(b=>b.sid===sid).forEach(b=>ev.push({d:b.date,t:'12:00',c:'sa',x:`${b.kind} (${b.status}): ${b.reason}`}));
st.clinic.filter(v=>v.sid===sid).forEach(v=>ev.push({d:TODAY,t:v.in,c:'clinic',x:`Clinic: ${v.reason} · ${v.med||'no medicine'}`}));
st.early.filter(e=>e.sid===sid).forEach(e=>ev.push({d:TODAY,t:e.time,c:'sa',x:`Early leave: ${e.reason||''}`}));
st.gate.filter(g=>g.sid===sid).forEach(g=>ev.push({d:TODAY,t:g.time,c:'gate',x:`${g.dir==='in'?'Arrived':'Left'} · ${g.via}`}));
st.certs.filter(c=>c.kid===sid).forEach(c=>ev.push({d:c.date,t:'12:00',c:'sa',x:`Certificate issued: ${c.purpose} (${c.no||''})`}));
st.fees.filter(f=>f.kid===sid).forEach(f=>ev.push({d:f.due,t:'09:00',c:'fin',x:`${f.item}: ${money(f.amt)} · ${f.paid?'paid':'due'}`}));
schoolHistory().filter(e=>e.sid===sid).forEach(e=>ev.push(e));
ev.sort((a,b)=>(b.d+b.t).localeCompare(a.d+a.t));
const thisAtt=+(93+r()*6).toFixed(1);return {s,years,ev,jy,thisAtt}}
function staffLife(tid){const r=_R(_hs(tid));const jy=2015+Math.floor(r()*10);const L=lessonsOf(tid,1);const classes=[...new Set(CLASSES.filter(c=>st.TT[c].some(d=>d.some(x=>x.tid===tid))))];
const years=[];for(let y=Math.max(jy,2022);y<=2026;y++)years.push({y,label:`${y}/${y+1}`,res:y===2026?null:Math.round(64+r()*25),onTime:Math.round(88+r()*12),cpd:Math.round(10+r()*30)});
const ev=schoolHistory().filter(e=>e.tid===tid).slice(0,40);(st.obs||[]).filter(o=>o.tid===tid).forEach(o=>ev.unshift({d:o.date,t:'10:00',c:'staff',x:`Lesson observation by Mrs. Ingy: ${o.overall}`}));
return {jy,classes,years,ev,lessonsToday:L.length,onTime:years[years.length-1].onTime,absDays:Math.floor(r()*4)}}

const spark=(vals,h=90,w=320,col='#1f5fa6')=>{const mx=Math.max(...vals)+4,mn=Math.min(...vals)-4;const pts=vals.map((v,i)=>`${(i/(vals.length-1||1)*w).toFixed(1)},${(h-((v-mn)/(mx-mn||1))*h).toFixed(1)}`).join(' ');return `<svg viewBox="0 0 ${w} ${h+4}" style="width:100%;max-width:${w}px;height:${h+4}px" aria-hidden="true"><polyline fill="none" stroke="${col}" stroke-width="2.5" points="${pts}"/></svg>`};
const evRow=e=>{const k=CAT[e.c]||CAT.comm;return `<div class="li"><span class="xs mut nw" style="width:150px">${fd(e.d)} ${e.d.slice(0,4)} · ${e.t}</span>${tag(k[1],k[3])}<span class="grow sm">${esc(e.x)}</span>${e.who?`<span class="xs mut">${esc(e.who)}</span>`:''}</div>`};

NAV.head.splice(1,0,{id:'h-all',l:'Every department',ic:'layers'},{id:'h-life',l:'Lifetime tracking',ic:'clock'});
Object.assign(PAGES.head,{
'h-all'(){seedBritish();seedGehan();const k={teacher:`${Object.keys(TEACH).length} teachers · ${pct(attTakenRows().filter(r=>r.done).length,attTakenRows().length)}% registers today`,british:`${(st.plans||[]).filter(p=>p.status==='submitted').length} lesson plans to review · ${(st.entries||[]).length} exam entries`,gehan:`${st.apps.filter(a=>a.status==='Submitted').length} applications new · ${st.discipline.filter(d=>d.status==='pending').length} discipline cases`,clinic:`${st.clinic.filter(c=>!c.out).length} in the clinic now`,gate:`${st.gate.filter(g=>g.dir==='in').length} arrivals today`,finance:`${money(st.finance.outstanding)} outstanding`,parent:'Ahmed Hassan · 3 children',omar:'Omar Ahmed Hassan · 9A',applicant:'Sara Fouad · applying'};
return ph('Every department','As Principal you can open any panel in the school and act inside it. Everything you do there is recorded under your name.')+`<div class="grid g3">${PANELS.map(([u,l,d,i])=>`<div class="card dept"><div class="row" style="margin-bottom:8px">${ic(i,'lg')}<h3 style="margin:0">${l}</h3></div><p class="sm mut" style="margin:0 0 8px">${d}</p><p class="sm"><b>${k[u]||''}</b></p><button class="btn pri sm" data-a="viewAs" data-u="${u}">${ic('eye','sm')} Open panel</button></div>`).join('')}</div>`},
'h-life'(){const tb=tabv('lft','school');let body='';
if(tb==='school'){const f=ui('tlf')||{};let E=allEvents();const total=E.length;if(f.c)E=E.filter(e=>e.c===f.c);if(f.q)E=E.filter(e=>(e.x+' '+(e.who||'')).toLowerCase().includes(f.q.toLowerCase()));if(f.from)E=E.filter(e=>e.d>=f.from);if(f.to)E=E.filter(e=>e.d<=f.to);
const byWeek={};schoolHistory().forEach(e=>{const w=e.d.slice(0,7);byWeek[w]=(byWeek[w]||0)+1});
body=`<div class="kpis">${kpi(total.toLocaleString('en-US'),'Events recorded this year')}${kpi(schoolDays(YEAR_START,TODAY).length,'School days so far')}${kpi(liveToday().length,'Events today (live)')}${kpi(CATS.length,'Departments tracked')}</div>
<div class="card"><div class="filters">${fld('Department',`<select class="inp" data-ch="tlf" data-k="c"><option value="">All departments</option>${CATS.map(c=>`<option value="${c[0]}" ${f.c===c[0]?'selected':''}>${c[1]}</option>`).join('')}</select>`)}${fld('Search a name or word',`<input class="inp" data-ch="tlf" data-k="q" value="${esc(f.q||'')}" placeholder="e.g. Omar, clinic, 9A">`)}${fld('From',`<input class="inp" type="date" data-ch="tlf" data-k="from" value="${f.from||''}" min="${YEAR_START}" max="${TODAY}">`)}${fld('To',`<input class="inp" type="date" data-ch="tlf" data-k="to" value="${f.to||''}" min="${YEAR_START}" max="${TODAY}">`)}</div></div>
<div class="card"><div class="row sp"><h3>Timeline · ${E.length.toLocaleString('en-US')} events</h3><button class="btn sm" data-a="dlNote">${ic('down')} Export</button></div>${E.slice(0,ui('tlN')||60).map(evRow).join('')||'<div class="empty">No events match.</div>'}${E.length>(ui('tlN')||60)?`<button class="btn" style="margin-top:10px" data-a="tlMore">Show more</button>`:''}</div>`}
if(tb==='student'){const sid=ui('lfS')||'S1';const L=lifeOf(sid);const s=L.s;const f=ui('lfc')||'';const E=f?L.ev.filter(e=>e.c===f):L.ev;
body=`<div class="card"><div class="filters">${fld('Student',`<select class="inp" data-ch="lfS">${st.S.filter(x=>x.grade>0).map(x=>`<option value="${x.id}" ${x.id===sid?'selected':''}>${esc(x.name)} · ${x.cls}</option>`).join('')}</select>`)}</div></div>
<div class="card"><div class="row">${av(s.name,'lg')}<div class="grow"><h3 style="margin:0">${esc(s.name)}</h3><div class="sm mut">${s.sid} · ${s.cls} · ${s.house} house · with AAST IEP since ${L.jy}${s.allergies.length?' · allergy: '+s.allergies.join(', '):''}${s.needs?' · '+esc(s.needs):''}</div></div><a class="btn sm" href="#app-h-data">${ic('search','sm')} All records</a></div></div>
<div class="kpis">${kpi(L.years.length,'Years at the school')}${kpi(L.thisAtt+'%','Attendance this year')}${kpi((overall(sid)||L.years[L.years.length-1].avg)+'%','Average this year')}${kpi(L.ev.filter(e=>e.c==='clinic').length,'Clinic visits, all years')}${kpi(L.ev.filter(e=>e.c==='sa'&&/Positive|Award/.test(e.x)).length,'Awards & positive notes')}</div>
<div class="grid g21"><div class="card"><h3>Year by year</h3>${tbl(['Year','Class','Average','Attendance','Highlight'],L.years.map(Y=>`<tr><td>${Y.label}</td><td>${Y.cls}</td><td>${gtag(Y.avg)}</td><td>${Y.att==null?tag('In progress','info'):Y.att+'%'}</td><td class="sm">${Y.awards||'—'}</td></tr>`))}</div>
<div class="card"><h3>Average over the years</h3>${spark(L.years.map(Y=>Y.avg))}<p class="sm mut">${L.years.length>1?(L.years[L.years.length-1].avg>=L.years[0].avg?'Improving since joining.':'Lower than when joining — worth a conversation.'):'First year at the school.'}</p></div></div>
<div class="card"><div class="row sp"><h3>Everything, from application to today · ${E.length}</h3><div class="seg">${[['','All'],['acad','Academics'],['sa','Student Affairs'],['clinic','Clinic'],['gate','Gate'],['adm','Admissions'],['fin','Finance']].map(([k,l])=>`<button class="${f===k?'on':''}" data-a="lfc" data-v="${k}">${l}</button>`).join('')}</div></div>${E.map(evRow).join('')}</div>`}
if(tb==='staff'){const tid=ui('lfT')||'T1';const L=staffLife(tid);
body=`<div class="card"><div class="filters">${fld('Staff member',`<select class="inp" data-ch="lfT">${Object.keys(TEACH).map(x=>`<option value="${x}" ${x===tid?'selected':''}>${tName(x)} · ${TEACH[x][1]}</option>`).join('')}</select>`)}</div></div>
<div class="card"><div class="row">${av(tName(tid),'lg')}<div class="grow"><h3 style="margin:0">${tName(tid)}</h3><div class="sm mut">${TEACH[tid][1]} · at AAST IEP since ${L.jy} · teaches ${L.classes.join(', ')}</div></div></div></div>
<div class="kpis">${kpi(2026-L.jy+1,'Years at the school')}${kpi(L.onTime+'%','Registers on time this year')}${kpi(L.absDays,'Absence days this year')}${kpi(L.years.reduce((a,y)=>a+y.cpd,0)+' h','Training (CPD) hours')}</div>
<div class="grid g2"><div class="card"><h3>Year by year</h3>${tbl(['Year','Class results','Registers on time','CPD hours'],L.years.map(Y=>`<tr><td>${Y.label}</td><td>${Y.res==null?tag('In progress','info'):gtag(Y.res)}</td><td>${Y.onTime}%</td><td>${Y.cpd}</td></tr>`))}</div>
<div class="card"><h3>Class results over the years</h3>${spark(L.years.filter(y=>y.res).map(y=>y.res))}</div></div>
<div class="card"><h3>Recent activity</h3>${L.ev.map(evRow).join('')||'<div class="empty">No activity yet.</div>'}</div>`}
if(tb==='year'){const months=['2026-09','2026-10','2026-11','2026-12'];const H=schoolHistory();const cnt=(c,m)=>H.filter(e=>e.c===c&&e.d.startsWith(m)).length;const mb=(c,l)=>`<div class="card"><h3>${l}</h3><div class="hbars">${months.map(m=>{const v=cnt(c,m);const mx=Math.max(...months.map(x=>cnt(c,x)),1);return `<div class="hb"><span>${MON[+m.slice(5)-1]}</span>${bar(v/mx*100)}<b>${v}</b></div>`}).join('')}</div></div>`;
body=`<div class="grid g2">${mb('clinic','Clinic visits by month')}${mb('adm','Applications by month')}${mb('sa','Student Affairs notes by month')}${mb('acad','Academic activity by month')}${mb('staff','Staff absences by month')}${mb('auto','Automations by month')}</div>`}
return ph('Lifetime tracking','Every event in the school is kept from the first day — for the whole school, for each student from application to graduation, and for each member of staff.')+tabs('lft',[['school','Whole school'],['student','Student lifetime'],['staff','Staff lifetime'],['year','Year in numbers']])+body}});
CHG.tlf=el=>{const f=ui('tlf')||{};f[el.dataset.k]=el.value;ui('tlf',f);ui('tlN',60);rerender()};ACT.tlMore=()=>{ui('tlN',(ui('tlN')||60)+80);rerender()};
CHG.lfS=el=>{ui('lfS',el.value);rerender()};CHG.lfT=el=>{ui('lfT',el.value);rerender()};ACT.lfc=el=>{ui('lfc',el.dataset.v);rerender()};
