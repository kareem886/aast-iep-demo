/* ===== demo data (all names are invented sample data) ===== */
let _seed=20261207;const rnd=()=>(_seed=(_seed*1103515245+12345)&0x7fffffff)/0x7fffffff;const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));const pick=a=>a[Math.floor(rnd()*a.length)];
const SLOTS={A:[[480,520],[520,560],[560,600],[600,640],[660,700],[700,740],[740,780],[780,820]],B:[[480,530],[530,580],[580,630],[650,700],[700,750],[750,800],[800,850]]};
const BREAK={A:[640,660],B:[630,650]};
const tm=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
const grpOf=g=>g<=9?'A':'B';
const CLASSES=['7A','7B','8A','8B','9A','9B','10A','11A','12A'];
const gradeOf=c=>parseInt(c);
const SUBJ_A=[['Mathematics',6],['English',6],['Arabic',5],['Science',5],['Social Studies',3],['French',3],['ICT',2],['PE',2],['Religion',2],['Art',2]];
const SUBJ_B=[['Mathematics',6],['English',5],['Physics',4],['Chemistry',4],['Biology',4],['Business',3],['Computer Science',3],['Arabic',3],['Economics',3]];
const subjectsOf=c=>(gradeOf(c)<=9?SUBJ_A:SUBJ_B).map(s=>s[0]);
const TEACH={T1:['Mr. Tarek Nabil','Mathematics'],T2:['Ms. Nadia Fawzy','English'],T3:['Mr. Hossam Ali','Science'],T4:['Ms. Reem Saad','Arabic'],T5:['Mr. Ayman Gad','Physics'],T6:['Ms. Salma Nour','Chemistry & Biology'],T7:['Mr. Walid Hamdy','ICT & Computer Science'],T8:['Ms. Heba Lotfy','Social Studies & Business'],T9:['Mr. Sameh Fikry','PE'],T10:['Ms. Yara Mansour','French & Art'],T11:['Ms. Dalia Ramzy','Mathematics'],T13:['Ms. Lina Farid','English'],T14:['Mr. Mahmoud Saleh','Religion']};
function tOf(subj,g){return({Mathematics:g<=8?'T11':'T1',English:g<=9?'T2':'T13',Arabic:'T4',Science:'T3','Social Studies':'T8',Business:'T8',Economics:'T8',French:'T10',Art:'T10',ICT:'T7','Computer Science':'T7',PE:'T9',Religion:'T14',Physics:'T5',Chemistry:'T6',Biology:'T6'})[subj]}
const tName=id=>(TEACH[id]||['Staff'])[0];
const FN_M=['Omar','Youssef','Ali','Seif','Ziad','Karim','Mostafa','Adham','Hamza','Marwan','Yahia','Malek','Hassan','Tamer','Fares','Nour El-Din','Ibrahim','Khaled','Adam','Yassin'];
const FN_F=['Malak','Hana','Mariam','Nour','Farida','Salma','Jana','Laila','Habiba','Sara','Lina','Rawan','Jumana','Dalia','Hla','Yasmin','Rana','Aya','Nada','Celine'];
const LN=['Samir','Tarek','Adel','Khaled','Mostafa','Ibrahim','Wael','Hesham','Fathy','Mansour','Gaber','Shawky','Nassar','Elsayed','Ragab','Fouda','Salem','Zaki','Lotfy','Kamel'];
const HOUSES=[['Nile','#1f5fa6'],['Pharos','#b8892b'],['Sinai','#8f2f4f'],['Delta','#2f7a55']];

function seedData(){_seed=20261207;
const S=[],fam={};
const add=o=>{S.push(Object.assign({allergies:[],leave:false,photo:true,bus:null,needs:'',susp:[],house:pick(HOUSES)[0],phone:'+20 10'+ri(10000000,99999999),parent:null},o))};
add({id:'S1',name:'Omar Ahmed Hassan',first:'Omar',ar:'عمر أحمد حسن',cls:'9A',sid:'IEP-24017',dob:'2012-03-14',allergies:['Penicillin'],leave:false,bus:'R3',house:'Nile',parent:'P1',phone:'+20 100 555 0177'});
add({id:'S2',name:'Laila Ahmed Hassan',first:'Laila',ar:'ليلى أحمد حسن',cls:'12A',sid:'IEP-21004',dob:'2009-07-02',leave:true,bus:'R3',house:'Nile',parent:'P1',phone:'+20 100 555 0188'});
add({id:'K1',name:'Yassin Ahmed Hassan',first:'Yassin',ar:'ياسين أحمد حسن',cls:'KG2',sid:'IEP-K2031',dob:'2021-05-20',parent:'P1',bus:null,house:'—'});
add({id:'S3',name:'Youssef Samir Gaber',first:'Youssef',cls:'9A',sid:'IEP-24021'});
add({id:'S4',name:'Malak Tarek Fouda',first:'Malak',cls:'9A',sid:'IEP-24025',allergies:['Peanuts']});
add({id:'S5',name:'Hana Adel Mansour',first:'Hana',cls:'9A',sid:'IEP-24029',leave:true});
add({id:'S6',name:'Seif Wael Kamel',first:'Seif',cls:'9A',sid:'IEP-24033'});
add({id:'S7',name:'Mariam Khaled Zaki',first:'Mariam',cls:'9A',sid:'IEP-24037',needs:'Dyslexia — extra time in exams (report on file)'});
add({id:'S8',name:'Ali Mostafa Ragab',first:'Ali',cls:'9A',sid:'IEP-24041'});
add({id:'S9',name:'Farida Hesham Salem',first:'Farida',cls:'9A',sid:'IEP-24045'});
add({id:'S10',name:'Ziad Fathy Nassar',first:'Ziad',cls:'8A',sid:'IEP-25012'});
let n=11;for(const c of CLASSES){const have=S.filter(s=>s.cls===c).length;for(let k=have;k<(c==='9A'?10:6);k++){const f=rnd()<.5;const first=pick(f?FN_F:FN_M);add({id:'S'+n,name:`${first} ${pick(LN)} ${pick(LN)}`,first,cls:c,sid:`IEP-${20+(12-gradeOf(c))+ (gradeOf(c)===12?0:0)}${String(100+n)}`,leave:gradeOf(c)>=10&&rnd()<.6});n++}}
S.forEach(s=>{s.grade=s.cls==='KG2'?0:gradeOf(s.cls);if(!s.parent){s.parent='PX'+s.id;fam[s.parent]={name:'Parent of '+s.first,phone:'+20 11'+ri(10000000,99999999)}}});
fam.P1={name:'Ahmed Hassan',phone:'+20 100 555 0142',email:'ahmed.hassan@example.com',kids:['S1','S2','K1']};

/* timetable: greedy, clash-free by real time overlap */
const TT={},busy={};
const free=(tid,d,iv)=>!(busy[tid+'|'+d]||[]).some(b=>b[0]<iv[1]&&iv[0]<b[1]);
const book=(tid,d,iv)=>(busy[tid+'|'+d]=busy[tid+'|'+d]||[]).push(iv);
const FIX={'9A':{1:{0:'English',1:'Science',2:'Arabic',3:'French',4:'Mathematics'}}};
for(const c of CLASSES){const g=gradeOf(c),G=grpOf(g),sl=SLOTS[G];TT[c]=[...Array(5)].map(()=>Array(sl.length).fill(null));
const fx=FIX[c]||{};for(const d in fx)for(const s in fx[d]){const sub=fx[d][s],tid=tOf(sub,g);TT[c][d][s]={sub,tid};book(tid,+d,sl[s])}}
for(const c of CLASSES){const g=gradeOf(c),G=grpOf(g),sl=SLOTS[G];const need={};(g<=9?SUBJ_A:SUBJ_B).forEach(([s,k])=>need[s]=k);
for(let d=0;d<5;d++)for(let s=0;s<sl.length;s++){const cell=TT[c][d][s];if(cell)need[cell.sub]--}
for(let d=0;d<5;d++)for(let s=0;s<sl.length;s++){if(TT[c][d][s])continue;const today=TT[c][d].filter(Boolean).map(x=>x.sub);
const cands=Object.keys(need).filter(k=>need[k]>0).sort((a,b)=>(today.filter(x=>x===a).length-today.filter(x=>x===b).length)||(need[b]-need[a])||(rnd()-.5));
let placed=false;for(const sub of cands){const tid=tOf(sub,g);if(today.filter(x=>x===sub).length>=2)continue;if(free(tid,d,sl[s])){TT[c][d][s]={sub,tid};book(tid,d,sl[s]);need[sub]--;placed=true;break}}
if(!placed)TT[c][d][s]={sub:'Study period',tid:null}}}

/* attendance today (Mon = day 1) */
const att={};const k9=S.filter(s=>s.cls==='9A');
for(let s=0;s<4;s++){const m={};k9.forEach(x=>m[x.id]='P');if(s>=3)m.S4='C';if(s>=2)m.S5='E';att[`9A|${s}`]={done:true,by:TT['9A'][1][s].tid,at:tm(SLOTS.A[s][0]+6),m}}
att['9A|0'].m.S9='L';
const k8=S.filter(s=>s.cls==='8A');for(let s=0;s<4;s++){const m={};k8.forEach(x=>m[x.id]='P');if(s===3)m.S10='A';att[`8A|${s}`]={done:true,by:TT['8A'][1][s].tid,at:tm(SLOTS.A[s][0]+5),m}}
for(const c of CLASSES){if(c==='9A'||c==='8A')continue;const G=grpOf(gradeOf(c));const ks=S.filter(s=>s.cls===c);const upto=SLOTS[G].filter(iv=>iv[1]<=665).length;
for(let s=0;s<upto;s++){if(c==='7B'&&s===3)continue;if(c==='11A'&&s===2)continue;const m={};ks.forEach(x=>m[x.id]=rnd()<.06?'A':'P');att[`${c}|${s}`]={done:true,by:TT[c][1][s].tid,at:tm(SLOTS[G][s][0]+ri(3,9)),m}}}
const phone={'9A':{done:true,by:'T2',m:Object.fromEntries(k9.map(x=>[x.id,x.id!=='S6']))}};

/* grades */
const A=[];let aid=1;const types=[['Homework',20],['Quiz',30],['Monthly test',50]];
for(const c of CLASSES)for(const sub of subjectsOf(c)){if(['PE','Religion','Art'].includes(sub))continue;const ks=S.filter(s=>s.cls===c);
types.forEach(([ty,mx],j)=>{const marks={};ks.forEach(s=>{const base=s.id==='S1'?.82:s.id==='S2'?.88:.55+rnd()*.4;marks[s.id]=Math.min(mx,Math.round(mx*(base+(rnd()-.5)*.14)))});
A.push({id:'A'+aid++,cls:c,sub,tid:tOf(sub,gradeOf(c)),title:`${ty} ${j+1}`,type:ty,date:addD('2026-11-03',j*9),max:mx,deadline:addD('2026-11-10',j*9),status:'approved',marks})})}
const ks9=k9;const mk=(mx,b)=>Object.fromEntries(ks9.map(s=>[s.id,Math.round(mx*(s.id==='S1'?b:.5+rnd()*.45))]));
A.push({id:'A'+aid++,cls:'9A',sub:'Mathematics',tid:'T1',title:'Monthly test — November',type:'Monthly test',date:'2026-12-01',max:50,deadline:'2026-12-06',status:'submitted',marks:mk(50,.86)});
A.push({id:'A'+aid++,cls:'9A',sub:'Mathematics',tid:'T1',title:'Quiz 4 — Algebra',type:'Quiz',date:'2026-12-03',max:30,deadline:TODAY,status:'draft',marks:{}});
A.push({id:'A'+aid++,cls:'9A',sub:'English',tid:'T2',title:'Essay — Persuasive writing',type:'Homework',date:'2026-12-01',max:20,deadline:'2026-12-05',status:'draft',marks:{}});
A.push({id:'A'+aid++,cls:'12A',sub:'Physics',tid:'T5',title:'Mock paper 4',type:'Monthly test',date:'2026-12-02',max:80,deadline:'2026-12-06',status:'submitted',marks:Object.fromEntries(S.filter(s=>s.cls==='12A').map(s=>[s.id,Math.round(80*(s.id==='S2'?.84:.5+rnd()*.4))]))});

/* posts & homework */
const posts=[
{id:'H1',cls:['9A'],sub:'Mathematics',tid:'T1',kind:'Homework',title:'Simultaneous equations — exercise 6B',body:'Questions 1–12 from the textbook. Show full working.',date:'2026-12-03',due:'2026-12-08',mode:'Online or offline',subs:{S1:{at:'2026-12-06 19:40',file:'omar_6B.pdf'},S4:{at:'2026-12-06 20:10',file:'malak_6B.jpg'}},cat:'Practice'},
{id:'H2',cls:['9A'],sub:'English',tid:'T2',kind:'Homework',title:'Persuasive essay: school uniforms',body:'350–400 words. Use at least three rhetorical devices.',date:'2026-12-01',due:'2026-12-05',mode:'Online',subs:{S1:{at:'2026-12-04 21:02',file:'omar_essay.docx'}},cat:'Writing'},
{id:'H3',cls:['9A','9B'],sub:'Science',tid:'T3',kind:'Homework',title:'Lab report: rates of reaction',body:'Use the template. Include a graph of your results.',date:'2026-12-02',due:'2026-12-09',mode:'Online',subs:{},cat:'Lab'},
{id:'N1',cls:['9A','9B'],sub:'Mathematics',tid:'T1',kind:'Notes',title:'Chapter 6 notes — Algebraic fractions',body:'Summary notes with worked examples.',date:'2026-12-02',files:['Ch6_algebraic_fractions.pdf']},
{id:'N2',cls:['9A'],sub:'Mathematics',tid:'T1',kind:'Classified',title:'Classified past-paper questions: Quadratics',body:'All Paper 2 quadratics questions 2018–2025, sorted by topic.',date:'2026-11-28',files:['Classified_Quadratics_P2.pdf']},
{id:'AN1',cls:['9A','9B','8A','8B','7A','7B'],sub:'Announcement',tid:'T8',kind:'Announcement',title:'Science fair — registration open',body:'Teams of 3. Register with your Science teacher by 15 December.',date:'2026-12-04'},
{id:'H4',cls:['12A'],sub:'Physics',tid:'T5',kind:'Homework',title:'Paper 4 — Electromagnetism practice',body:'Complete the classified set and self-mark using the mark scheme.',date:'2026-12-03',due:'2026-12-10',mode:'Online',subs:{S2:{at:'2026-12-05 18:22',file:'laila_p4.pdf'}},cat:'Exam practice'},
{id:'N3',cls:['12A'],sub:'Chemistry',tid:'T6',kind:'Classified',title:'Classified: Organic chemistry P2',body:'Topic-sorted questions with mark schemes.',date:'2026-11-30',files:['Organic_P2_classified.pdf']}];

/* past papers */
const PP=[];const boards=['Cambridge IGCSE','Edexcel IGCSE'];const subsPP=['Mathematics','Physics','Chemistry','Biology','English','Computer Science','Business','Economics'];
for(const sb of subsPP)for(const y of [2025,2024,2023,2022])for(const se of ['May/June','Oct/Nov'])for(const v of [1,2]){if(rnd()<.35)continue;PP.push({id:'PP'+PP.length,sub:sb,board:sb==='Business'||sb==='Economics'?boards[1]:boards[0],year:y,session:se,variant:v,paper:pick(['Paper 1','Paper 2','Paper 4'])})}

/* quizzes & question bank */
const quizzes=[{id:'Q1',cls:'9A',sub:'Mathematics',title:'Quiz — Linear graphs',mins:10,status:'open',live:false,qs:[
{q:'What is the gradient of the line y = 3x − 2?',o:['−2','3','2/3','−3'],a:1,topic:'Linear graphs'},{q:'The line y = 2x + 5 crosses the y-axis at:',o:['(0, 5)','(5, 0)','(0, 2)','(2, 5)'],a:0,topic:'Linear graphs'},
{q:'Parallel lines have equal gradients.',o:['True','False'],a:0,topic:'Linear graphs'},{q:'Solve 2x + 6 = 14',o:['x = 3','x = 4','x = 10','x = 7'],a:1,topic:'Equations'},{q:'Which point lies on y = x²?',o:['(2, 4)','(3, 6)','(4, 8)','(1, 2)'],a:0,topic:'Quadratics'}]},
{id:'Q2',cls:'9A',sub:'Science',title:'Live quiz — Rates of reaction',mins:5,status:'live',live:true,qs:[{q:'Increasing temperature usually makes a reaction…',o:['Slower','Faster','Stop','No change'],a:1,topic:'Rates'},{q:'A catalyst is used up in the reaction.',o:['True','False'],a:1,topic:'Rates'},{q:'Smaller particles have…',o:['Less surface area','More surface area'],a:1,topic:'Rates'}]}];
const QB=[];const topics={Mathematics:['Algebra','Quadratics','Linear graphs','Probability','Trigonometry','Statistics'],Physics:['Electricity','Forces','Waves','Thermal'],Chemistry:['Organic','Rates','Bonding','Moles'],English:['Persuasive writing','Comprehension','Grammar']};
for(const sb in topics)for(const tp of topics[sb])for(let k=0;k<ri(4,9);k++)QB.push({id:'QB'+QB.length,sub:sb,topic:tp,diff:pick(['Easy','Medium','Hard']),type:pick(['Multiple choice','True / false','Free text']),text:`${tp}: practice question ${k+1}`,year:pick([2023,2024,2025,2026])});

/* exams */
const exams=[['Mathematics','2027-01-10','09:00',90],['English','2027-01-11','09:00',90],['Science','2027-01-12','09:00',75],['Arabic','2027-01-13','09:00',75],['Social Studies','2027-01-14','09:00',60],['French','2027-01-17','09:00',60],['ICT','2027-01-18','09:00',60]].map(([sub,d,t,m],i)=>({id:'E'+i,grp:'7–9',sub,date:d,time:t,mins:m,room:pick(['Hall A','Hall B','Lab 2']),inv:[]}));
[['Physics','2027-01-10','11:00',120],['Mathematics','2027-01-11','11:00',120],['Chemistry','2027-01-12','11:00',105],['Biology','2027-01-13','11:00',105],['English','2027-01-14','11:00',120],['Business','2027-01-17','11:00',90],['Computer Science','2027-01-18','11:00',105]].forEach(([sub,d,t,m],i)=>exams.push({id:'EB'+i,grp:'10–12',sub,date:d,time:t,mins:m,room:pick(['Hall A','Hall C']),inv:[]}));

/* meetings */
const slots=[];['T1','T2','T3','T4','T5','T6','T13'].forEach(tid=>{[['2026-12-08','12:20'],['2026-12-09','13:00'],['2026-12-10','12:20']].slice(0,tid==='T1'?3:2).forEach(([d,tt])=>slots.push({id:'M'+slots.length,tid,date:d,time:tt,mins:20,booked:null,urgent:false}))});
slots[1].booked={p:'P1',kid:'S1',topic:'Progress in algebra'};
const reqMeet=[{id:'RM1',tid:'T2',kid:'S1',p:'P1',reason:'Missed two essay deadlines this month',urgent:true,status:'open'}];

/* messages */
const threads=[{id:'TH1',tid:'T1',p:'P1',kid:'S1',msgs:[{f:'T1',x:'Good afternoon Mr. Ahmed, Omar did very well in today\'s algebra lesson.',t:'2026-12-06 14:10'},{f:'P1',x:'Thank you, Mr. Tarek. He has been practising at home.',t:'2026-12-06 15:02'}]},
{id:'TH2',tid:'T2',p:'P1',kid:'S1',msgs:[{f:'T2',x:'Omar\'s persuasive essay was submitted late. Please remind him of the deadline.',t:'2026-12-07 09:12'}]},
{id:'TH3',tid:'T5',p:'P1',kid:'S2',msgs:[{f:'T5',x:'Laila scored 84% in the Paper 4 mock — excellent work.',t:'2026-12-03 12:40'}]},
{id:'TH4',tid:'T3',p:'PXS3',kid:'S3',msgs:[{f:'T3',x:'Youssef has not brought his lab book for two lessons.',t:'2026-12-07 08:55'}]},
{id:'TH5',tid:'T4',p:'PXS7',kid:'S7',msgs:[{f:'T4',x:'Mariam will get her extra time in Thursday\'s Arabic test as agreed.',t:'2026-12-07 10:05'}]}];

/* fees */
const fees=[{id:'F1',fam:'P1',kid:'S1',item:'Tuition — Term 2 instalment',amt:68000,due:'2026-12-15',paid:false},{id:'F2',fam:'P1',kid:'S2',item:'Tuition — Term 2 instalment',amt:74000,due:'2026-12-15',paid:false},
{id:'F3',fam:'P1',kid:'S1',item:'Bus — Term 2 (Route 3)',amt:9500,due:'2026-12-15',paid:false},{id:'F4',fam:'P1',kid:'S1',item:'Tuition — Term 1 instalment',amt:68000,due:'2026-09-01',paid:true,on:'2026-08-27',rc:'RC-2026-0841'},
{id:'F5',fam:'P1',kid:'S2',item:'Tuition — Term 1 instalment',amt:74000,due:'2026-09-01',paid:true,on:'2026-08-27',rc:'RC-2026-0842'},{id:'F6',fam:'P1',kid:'S2',item:'Cap and gown',amt:1800,due:'2026-12-20',paid:false}];
const finance={collected:41800000,outstanding:9650000,students:900,overdue:46};

/* trips, events, clubs */
const trips=[{id:'TR1',title:'Grand Egyptian Museum visit',grades:'7–9',date:'2026-12-17',price:850,places:60,taken:47,booked:[]},
{id:'TR2',title:'Ain Sokhna marine biology day',grades:'10–12',date:'2027-01-21',price:1400,places:40,taken:38,booked:[]},
{id:'TR3',title:'Science Week — Bibliotheca Alexandrina',grades:'9–12',date:'2027-02-04',price:1100,places:45,taken:12,booked:[]}];
const events=[['2026-12-10','Science fair','e'],['2026-12-17','GEM trip (Grades 7–9)','t'],['2026-12-18','Winter concert','e'],['2026-12-24','Parents\' evening','e'],['2026-12-31','Last day of Term 1','h'],['2027-01-07','Coptic Christmas — school closed','h'],['2027-01-10','Midterm exams begin','x'],['2027-01-18','Midterm exams end','x'],['2026-12-14','Student council elections','e'],['2026-12-21','Sports day','e'],['2026-12-09','Grade 12 university fair','e']].map(([d,ti,k])=>({date:d,title:ti,k}));
const clubs=[{id:'C1',name:'Robotics club',day:'Tuesday 14:30',places:16,taken:15,wait:['S12'],members:['S1']},{id:'C2',name:'Model United Nations',day:'Wednesday 14:30',places:24,taken:19,wait:[],members:['S2']},{id:'C3',name:'Drama society',day:'Sunday 14:30',places:20,taken:20,wait:['S15','S18'],members:[]},{id:'C4',name:'Football academy',day:'Thursday 14:30',places:30,taken:22,wait:[],members:['S1']},{id:'C5',name:'Debate club',day:'Monday 14:30',places:18,taken:11,wait:[],members:[]},{id:'C6',name:'Art studio',day:'Tuesday 14:30',places:14,taken:9,wait:[],members:[]}];
const housePts={Nile:1284,Pharos:1340,Sinai:1197,Delta:1262};
const tickets=[{id:'EV1',title:'Winter concert',date:'2026-12-18',time:'18:00',venue:'Main hall',seats:240,sold:[ 'A1','A2','A3','B5','B6','C1','C2','C3','C4']},{id:'EV2',title:'Graduation ceremony 2027',date:'2027-06-24',time:'17:00',venue:'Conference centre',seats:300,sold:['A1','A2']}];
const lost=[{id:'L1',item:'Navy school blazer, size 14',where:'Sports hall',date:'2026-12-03',status:'Unclaimed'},{id:'L2',item:'Casio fx-991 calculator',where:'Lab 2',date:'2026-12-06',status:'Unclaimed'},{id:'L3',item:'Water bottle (blue)',where:'Bus route 3',date:'2026-12-01',status:'Claimed'}];
const election={open:true,closes:'2026-12-14',posts:[{post:'Head Girl',cands:[['S2','Laila Ahmed Hassan'],['S60','Rana Salem'],['S61','Jumana Zaki']]},{post:'Head Boy',cands:[['S62','Hamza Fouda'],['S63','Karim Lotfy']]},{post:'Events captain',cands:[['S64','Aya Kamel'],['S65','Fares Ragab']]}],votes:{}};
const capgown={sizes:['XS','S','M','L','XL'],apps:[{sid:'S2',size:null,paid:false}]};

/* uniform */
const uniCat=[{id:'U1',item:'Navy blazer',price:1450,sizes:['10','12','14','16','S','M','L']},{id:'U2',item:'White shirt (pack of 2)',price:520,sizes:['10','12','14','16','S','M','L']},{id:'U3',item:'Grey trousers',price:610,sizes:['26','28','30','32','34']},{id:'U4',item:'Pleated skirt',price:580,sizes:['24','26','28','30']},{id:'U5',item:'PE kit',price:690,sizes:['S','M','L','XL']},{id:'U6',item:'School tie',price:160,sizes:['One size']}];
const uniOrders=[{id:'UO-3311',fam:'PXS20',kid:'S20',items:[['Navy blazer','14',1],['School tie','One size',2]],total:1770,status:'Delivered',date:'2026-11-20'},{id:'UO-3318',fam:'PXS25',kid:'S25',items:[['PE kit','M',1]],total:690,status:'Ready',date:'2026-12-02'},{id:'UO-3320',fam:'PXS31',kid:'S31',items:[['White shirt (pack of 2)','12',2]],total:1040,status:'Preparing',date:'2026-12-05'}];

/* bus */
const buses=[{id:'R3',name:'Route 3 — Sheikh Zayed',matron:'Mrs. Samia',driver:'Mr. Nabil',stops:['Beverly Hills gate','Allegria','Casa','Palm Hills','Dreamland','School'],pos:2.4,riders:['S1','S2','S14','S22','S30']},{id:'R5',name:'Route 5 — New Cairo',matron:'Mrs. Hoda',driver:'Mr. Fathy',stops:['5th Settlement','Rehab gate 6','Madinaty','Ring road','School'],pos:4,riders:['S16','S27','S33']}];

/* gate, clinic, early leave */
const gate=[];S.filter(s=>s.grade>0).forEach(s=>{if(['S10'].includes(s.id))return;gate.push({sid:s.id,dir:'in',time:tm(445+ri(0,40)),via:s.bus?'Bus '+s.bus:'Gate 1'})});
gate.push({sid:'S5',dir:'out',time:'10:31',via:'Gate 1 — early leave, collected by mother'});
gate.sort((a,b)=>a.time<b.time?1:-1);
const clinic=[{id:'CV1',sid:'S4',in:'10:52',out:null,reason:'Headache and dizziness',med:'Paracetamol 500 mg',dose:'1 tablet',outcome:'Resting in clinic',nurse:'Nurse Mona'},{id:'CV2',sid:'S27',in:'09:15',out:'09:40',reason:'Grazed knee in PE',med:'Antiseptic and plaster',dose:'—',outcome:'Back to class',nurse:'Nurse Mona'}];
const early=[{id:'EL1',sid:'S5',time:'10:30',reason:'Dental appointment',by:'Mrs. Mansour (mother)',approved:'Parent request in app'}];
const pickup={S1:[['Ahmed Hassan','Father','+20 100 555 0142'],['Mona Ibrahim','Mother','+20 100 555 0143'],['Samir (driver)','Family driver','+20 122 330 9911']]};
const passes=[];

/* applications */
const apps=[{id:'APP-1042',child:'Adam Sara Fouad',parent:'Sara Fouad',grade:7,step:3,status:'Draft',score:null,submitted:null,docs:[],needs:null,sibling:false,ref:null,fee:false,exam:null,interview:null,phone:'+20 101 222 7788'},
{id:'APP-1031',child:'Jana Wael Shawky',parent:'Wael Shawky',grade:7,step:6,status:'Shortlisted',score:88,submitted:'2026-11-18',docs:['Birth certificate','Passport','Report card 2025','Report card 2026'],needs:'None',sibling:true,ref:'Ahmed Hassan',fee:true,exam:'2026-12-09 10:00',interview:'2026-12-10 12:00',flags:[]},
{id:'APP-1033',child:'Malek Hany Zaki',parent:'Hany Zaki',grade:8,step:6,status:'Under review',score:74,submitted:'2026-11-20',docs:['National ID card','Birth certificate','Report card 2026'],needs:'ADHD — assessment report uploaded',sibling:false,ref:null,fee:true,exam:null,interview:null,flags:['Report card name differs: "Malik" vs "Malek"']},
{id:'APP-1036',child:'Rawan Tamer Elsayed',parent:'Tamer Elsayed',grade:10,step:6,status:'Exam booked',score:81,submitted:'2026-11-24',docs:['Passport','Birth certificate','IGCSE predicted grades','Report card 2026'],needs:'None',sibling:false,ref:null,fee:true,exam:'2026-12-09 10:00',interview:null,flags:[]},
{id:'APP-1038',child:'Hamza Khaled Lotfy',parent:'Khaled Lotfy',grade:9,step:6,status:'Under review',score:62,submitted:'2026-11-27',docs:['Birth certificate','Report card 2026'],needs:'None',sibling:false,ref:null,fee:false,exam:null,interview:null,flags:['Passport or national ID missing','Report card image is blurred — re-upload requested']},
{id:'APP-1027',child:'Celine Adel Kamel',parent:'Adel Kamel',grade:7,step:6,status:'Accepted',score:91,submitted:'2026-11-10',docs:['Birth certificate','Passport','Report card 2025','Report card 2026'],needs:'None',sibling:false,ref:null,fee:true,exam:'2026-11-25 10:00',interview:'2026-11-26 11:00',flags:[]},
{id:'APP-1029',child:'Yahia Sameh Nassar',parent:'Sameh Nassar',grade:7,step:6,status:'Waitlisted',score:79,submitted:'2026-11-12',docs:['Birth certificate','Passport','Report card 2026'],needs:'None',sibling:false,ref:null,fee:true,exam:'2026-11-25 10:00',interview:'2026-11-26 12:00',flags:[],wl:1},
{id:'APP-1030',child:'Nada Ibrahim Ragab',parent:'Ibrahim Ragab',grade:7,step:6,status:'Waitlisted',score:77,submitted:'2026-11-14',docs:['Birth certificate','Report card 2026','National ID card'],needs:'None',sibling:false,ref:null,fee:true,exam:'2026-11-25 10:00',interview:'2026-11-26 13:00',flags:[],wl:2}];
const appForm={student:{first:'',last:'',dob:'',nationality:'Egyptian',grade:'7',languages:'Arabic, English'},schools:[{name:'',from:'',to:'',reason:''}],parents:{father:'',mother:'Sara Fouad',phone:'+20 101 222 7788',email:'sara.fouad@example.com',job:''},needs:{has:'no',details:'',support:'',report:null},sibling:'no',referral:''};
const grad={batch:200,done:0,running:false,students:[{sid:'S2',name:'Laila Ahmed Hassan',docs:50,ok:49,issues:['Grade 10 transcript stamp missing']},{sid:'S66',name:'Hamza Fouda',docs:50,ok:50,issues:[]},{sid:'S67',name:'Rana Salem',docs:48,ok:47,issues:['Missing: Ministry equivalency letter','Missing: Grade 11 attendance certificate','Name on birth certificate differs in Arabic spelling']},{sid:'S68',name:'Karim Lotfy',docs:50,ok:50,issues:[]},{sid:'S69',name:'Aya Kamel',docs:50,ok:48,issues:['IGCSE certificate date does not match session','Passport copy expired']}]};

/* approvals & requests */
const absences=[{id:'AB1',tid:'T2',date:'2026-12-08',reason:'Medical appointment (certificate attached)',status:'pending',lessons:[]}];
const discipline=[{id:'DS1',kind:'Detention',sid:'S6',tid:'T1',reason:'Did not hand in phone; third time this month',date:'2026-12-07',status:'pending'},{id:'DS2',kind:'Parent summons',sid:'S3',tid:'T3',reason:'Repeated missing lab work and lateness',date:'2026-12-06',status:'pending'}];
const newsQ=[{id:'NW1',title:'Grade 12 results: 94% A*–B in IGCSE Mathematics',by:'Ms. Dalia Ramzy',date:'2026-12-06',status:'pending',body:'Congratulations to the class of 2026 on outstanding Mathematics results.'}];
const behaviour=[{sid:'S1',tid:'T1',kind:'Positive',note:'Helped classmates with simultaneous equations',date:'2026-12-03'},{sid:'S6',tid:'T1',kind:'Concern',note:'Phone not handed in at first period',date:'2026-12-07'}];
const certs=[{id:'CR1',kid:'S2',p:'P1',purpose:'Embassy visa application',date:'2026-12-05',status:'Issued',no:'IEP/EC/2026/0412'}];
const contracts={S1:{signed:true,on:'2026-08-30'},S2:{signed:true,on:'2026-08-30'},K1:{signed:false}};
const slips=[{id:'PS1',kid:'S1',title:'Grand Egyptian Museum visit — 17 Dec',status:'pending',due:'2026-12-12'},{id:'PS2',kid:'S1',title:'Robotics competition (off-site) — 20 Dec',status:'signed',due:'2026-12-15'},{id:'PS3',kid:'S2',title:'University fair — 9 Dec',status:'signed',due:'2026-12-08'}];
const surveys=[{id:'SV1',title:'Term 1 parent satisfaction',open:true,qs:['Communication from teachers','Homework load','Safety and pick-up','Use of the parent app'],res:[4.4,3.7,4.6,4.5],n:412}];
const nursery={date:TODAY,meals:[['Breakfast','Ate all'],['Snack','Fruit — ate half'],['Lunch','Rice and chicken — ate all']],nap:'12:30 – 13:45',mood:'Happy and settled',acts:['Phonics: letter S','Sand play','Story circle: The Gruffalo'],teacher:'Ms. Doaa',note:'Yassin shared his toys nicely today.'};
const alumni=[{name:'Mohamed Fathy',year:2025,uni:'University of Toronto',prog:'Engineering Science'},{name:'Salma Ragab',year:2025,uni:'American University in Cairo',prog:'Computer Science'},{name:'Nour Lotfy',year:2025,uni:'King\'s College London',prog:'Medicine'},{name:'Adham Kamel',year:2024,uni:'Nile University',prog:'Business Informatics'},{name:'Farah Zaki',year:2024,uni:'University of Manchester',prog:'Economics'}];
const tutoring=[{id:'PT1',tutor:'S2',sub:'Physics',topic:'Electricity — circuits',slot:'Wednesday 14:30',seats:4,taken:2},{id:'PT2',tutor:'S70',sub:'Mathematics',topic:'Quadratics',slot:'Sunday 14:30',seats:5,taken:5},{id:'PT3',tutor:'S71',sub:'English',topic:'Essay structure',slot:'Monday 14:30',seats:4,taken:1}];
const library=[['The Great Gatsby','F. Scott Fitzgerald','English literature','Available'],['IGCSE Physics (3rd ed.)','Tom Duncan','Physics','Borrowed — due 12 Dec'],['A Brief History of Time','Stephen Hawking','Science','Available'],['Men in the Sun','Ghassan Kanafani','Arabic literature','Available'],['Cambridge IGCSE Maths Core','Ric Pimentel','Mathematics','e-book'],['Sapiens','Yuval Noah Harari','History','Available']];
const online=[{id:'OC1',cls:'9A',sub:'Mathematics',tid:'T1',date:TODAY,time:'15:30',mins:45,title:'Revision session — Algebra',rec:false},{id:'OC2',cls:'12A',sub:'Physics',tid:'T5',date:'2026-12-08',time:'16:00',mins:60,title:'Paper 4 walk-through',rec:false},{id:'OC3',cls:'9A',sub:'English',tid:'T2',date:'2026-12-03',time:'15:30',mins:45,title:'Essay clinic',rec:true}];
const officeHours=[{kid:'S1',tid:'T1',date:'2026-12-08',time:'14:20',mins:30,topic:'Algebra catch-up'}];
const revision={S1:[]};
const affairsReq=[{id:'PH1',name:'Parent of Ali Mostafa',old:'+20 112 004 5521',nw:'+20 109 774 2210',status:'pending',checked:false}];
const roles=[['Principal',1,'Everything in the school, every panel, lifetime tracking'],['Head of British Programme',1,'Curriculum, lesson plans, assessments, predicted grades, exam entries, staff development'],['Head of Admissions & Student Affairs',1,'Admissions, enrolment, student files, behaviour, attendance follow-up, family relations'],['Teacher',58,'Own classes: attendance, posting, grades'],['Admissions',3,'Applications, shortlist, graduate files'],['Student Affairs',4,'Student files, contracts, early leave'],['Clinic',2,'Clinic log, allergy view'],['Gate & transport',6,'Gate, pickup passes, buses'],['Finance & admin',4,'Fees, uniform, timetable, settings'],['Parent',1520,'Own children only'],['Student',900,'Own data only']];
return {S,fam,TT,att,phone,A,posts,PP,quizzes,QB,exams,slots,reqMeet,threads,fees,finance,trips,events,clubs,housePts,tickets,lost,election,capgown,uniCat,uniOrders,uniCart:[],buses,gate,clinic,early,pickup,passes,apps,appForm,grad,absences,discipline,newsQ,behaviour,certs,contracts,slips,surveys,nursery,alumni,tutoring,library,online,officeHours,revision,affairsReq,roles,quizRes:{},bot:[{f:'bot',x:'Hello Mr. Ahmed 👋 I\'m SchoolBot. Ask me about Omar, Laila or Yassin — attendance, homework, grades, events, clinic visits or uniform orders.'}],missing:[{sid:'S10',cls:'8A',slot:3,time:'10:06',seen:false}],standbyList:['T3','T8'],ttGen:false,year:{name:'2026/2027',term:'Term 1',start:'2026-09-13',end:'2026-12-31'}}}

/* data access */
const stu=id=>st.S.find(s=>s.id===id);
const kidsOf=p=>p==='P1'?st.fam.P1.kids:st.S.filter(s=>s.parent===p).map(s=>s.id);
const clsStudents=c=>st.S.filter(s=>s.cls===c);
const slotTimes=c=>SLOTS[grpOf(gradeOf(c))];
const nowSlot=c=>{const sl=slotTimes(c);const i=sl.findIndex(iv=>st.clock>=iv[0]&&st.clock<iv[1]);return i};
const doneSlots=c=>slotTimes(c).filter(iv=>iv[1]<=st.clock).length;
function attStatus(sid,c,s){const r=st.att[`${c}|${s}`];if(st.clinic.some(v=>v.sid===sid&&!v.out&&toMin(v.in)<=slotTimes(c)[s][1]))return r&&r.m[sid]?r.m[sid]:'C';if(st.early.some(e=>e.sid===sid&&toMin(e.time)<=slotTimes(c)[s][0]))return 'E';return r?r.m[sid]||'P':null}
const toMin=s=>{const[h,m]=s.split(':').map(Number);return h*60+m};
const ATT_LBL={P:['Present','ok'],A:['Absent','bad'],L:['Late','warn'],C:['In clinic','info'],E:['Left early','gold'],X:['Cancelled','']};
function subjAvg(sid,sub){const L=st.A.filter(a=>a.sub===sub&&a.status==='approved'&&a.marks[sid]!=null);if(!L.length)return null;return Math.round(L.reduce((t,a)=>t+a.marks[sid]/a.max,0)/L.length*100)}
function stuSubjects(sid){const s=stu(sid);return subjectsOf(s.cls).filter(x=>!['PE','Religion','Art'].includes(x))}
function overall(sid){const v=stuSubjects(sid).map(x=>subjAvg(sid,x)).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):0}

/* users */
Object.assign(USERS,{
applicant:{key:'applicant',name:'Sara Fouad',role:'applicant',roleLabel:'Applicant parent',portal:'Admissions portal',login:'applicant',phone:'+20 101 222 7788'},
parent:{key:'parent',name:'Ahmed Hassan',role:'parent',roleLabel:'Parent · 3 children',portal:'Parent portal',login:'parent',fam:'P1',kids:['S1','S2','K1'],phone:'+20 100 555 0142'},
omar:{key:'omar',name:'Omar Ahmed Hassan',role:'student',roleLabel:'Student · Grade 9A',portal:'Student portal',login:'student',sid:'S1'},
laila:{key:'laila',name:'Laila Ahmed Hassan',role:'student',roleLabel:'Student · Grade 12A (senior)',portal:'Student portal',login:'student',sid:'S2'},
head:{key:'head',name:'Dr. Magda Samaqya',role:'head',roleLabel:'Principal · full access',portal:'Staff portal',login:'staff',email:'magda'},
british:{key:'british',name:'Mrs. Ingy',role:'british',roleLabel:'Head of the British Programme',portal:'Staff portal',login:'staff',email:'ingy'},
gehan:{key:'gehan',name:'Mrs. Gehan',role:'gehan',roleLabel:'Head of Admissions & Student Affairs',portal:'Staff portal',login:'staff',email:'gehan'},
teacher:{key:'teacher',name:'Mr. Tarek Nabil',role:'teacher',roleLabel:'Mathematics teacher',portal:'Staff portal',login:'staff',tid:'T1'},
admissions:{key:'admissions',name:'Ms. Dina Raafat',role:'admissions',roleLabel:'Admissions officer',portal:'Staff portal',login:'staff'},
affairs:{key:'affairs',name:'Mr. Sherif Galal',role:'affairs',roleLabel:'Student Affairs',portal:'Staff portal',login:'staff'},
clinic:{key:'clinic',name:'Nurse Mona Saber',role:'clinic',roleLabel:'School nurse',portal:'Staff portal',login:'staff'},
gate:{key:'gate',name:'Mr. Hany Mourad',role:'gate',roleLabel:'Gate & transport',portal:'Staff portal',login:'staff'},
finance:{key:'finance',name:'Ms. Rania Adly',role:'finance',roleLabel:'Finance & administration',portal:'Staff portal',login:'staff'}});
const studentUserOf=sid=>sid==='S1'?'omar':sid==='S2'?'laila':null;
const parentNotify=(sid,title,text)=>{const s=stu(sid);const p=s.parent;const ph=p==='P1'?st.fam.P1.phone:(st.fam[p]||{}).phone||'+20 1xx';wa(ph,p==='P1'?'Ahmed Hassan':`Parent of ${s.first}`,text,p==='P1'?'parent':null);if(p==='P1')st.ntf.parent[0].title=title};
