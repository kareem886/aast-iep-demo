/* ===== login panels: student, parent, staff, applicant ===== */
const LOGIN={
student:{t:'Student sign-in',sub:'Use your school ID. We send a one-time code to your WhatsApp — no password to remember.',idl:'School ID or phone number',accs:['omar','laila'],id:u=>stu(USERS[u].sid).sid},
parent:{t:'Parent sign-in',sub:'Sign in with the phone number registered with the school. One account shows all your children.',idl:'Registered phone number',accs:['parent'],id:u=>USERS[u].phone},
staff:{t:'Staff sign-in',sub:'Work email and password, confirmed with a WhatsApp code. Your role decides what you can see.',idl:'Work email',accs:['head','british','gehan','teacher','clinic','gate','finance'],id:u=>(USERS[u].email||USERS[u].name.replace(/^(Mr\.|Ms\.|Mrs\.|Dr\.|Nurse)\s+/,'').split(' ')[0].toLowerCase())+'@iep.aast.edu'},
applicant:{t:'Applicant portal',sub:'Apply for a place, upload documents, book your tour, exam and interview, and follow every step.',idl:'Mobile number',accs:['applicant'],id:u=>USERS[u].phone}};
const skyline=()=>`<svg class="sky" viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a5a92" stop-opacity=".0"/><stop offset="1" stop-color="#2a5a92" stop-opacity=".55"/></linearGradient></defs>
<rect width="800" height="300" fill="url(#lg1)"/>
<g fill="#1b416f"><rect x="40" y="150" width="120" height="150"/><rect x="170" y="110" width="160" height="190"/><rect x="345" y="70" width="110" height="230"/><rect x="470" y="125" width="150" height="175"/><rect x="635" y="160" width="130" height="140"/></g>
<g fill="#24507f"><path d="M345 70 400 34 455 70z"/><rect x="392" y="14" width="16" height="22"/></g>
<g fill="#c9a24a" opacity=".85">${[...Array(9)].map((_,i)=>`<rect x="${185+i*16}" y="130" width="7" height="10"/><rect x="${185+i*16}" y="160" width="7" height="10"/><rect x="${185+i*16}" y="190" width="7" height="10"/>`).join('')}${[...Array(4)].map((_,i)=>`<rect x="${360+i*22}" y="100" width="9" height="14"/><rect x="${360+i*22}" y="140" width="9" height="14"/><rect x="${360+i*22}" y="180" width="9" height="14"/>`).join('')}${[...Array(7)].map((_,i)=>`<rect x="${485+i*19}" y="150" width="7" height="10"/><rect x="${485+i*19}" y="185" width="7" height="10"/>`).join('')}</g>
<rect y="285" width="800" height="15" fill="#0b213c"/><g fill="#2f6b4f">${[30,175,330,460,625,780].map(x=>`<circle cx="${x}" cy="270" r="20"/><rect x="${x-2}" y="270" width="4" height="18" fill="#3b2a1a"/>`).join('')}</g></svg>`;
function renderLogin(kind){const L=LOGIN[kind];if(!L){setTimeout(()=>go('login-student'));return ''}
const step=ui('lstep_'+kind)||1;const acc=ui('lacc_'+kind)||L.accs[0];const nw=kind==='applicant'?(ui('appmode')||'new'):null;
const tabsH=`<div class="ltabs" role="tablist">${[['student','Student'],['parent','Parent'],['staff','Staff'],['applicant','Applicant']].map(([k,l])=>`<a href="#login-${k}" class="${k===kind?'on':''}">${l}</a>`).join('')}</div>`;
let f='';
if(step===1){f=`${kind==='applicant'?`<div class="seg" style="margin-bottom:16px"><button class="${nw==='new'?'on':''}" data-a="appmode" data-v="new">Start a new application</button><button class="${nw==='cont'?'on':''}" data-a="appmode" data-v="cont">Continue my application</button></div>${nw==='new'?fld('Your full name',inp('nm','Sara Fouad')):''}`:''}
${fld(L.idl,inp('id',L.id(acc),'autocomplete="username"'))}
${kind==='staff'?fld('Password',`<input class="inp" type="password" name="pw" value="demo-password" autocomplete="current-password">`):''}
<label class="chk"><input type="checkbox" checked><span>Keep me signed in on this device</span></label>
<button class="btn pri" style="width:100%;min-height:46px;margin-top:6px">${ic('wa')} ${kind==='staff'?'Sign in':'Send code on WhatsApp'}</button>
<div class="row sp" style="margin-top:12px"><a href="#login-${kind}" data-a="forgot" class="sm">${kind==='staff'?'Forgot password?':'Changed your phone number?'}</a><a href="#site" class="sm">Back to website</a></div>`}
else{f=`<div class="note ok" style="margin-bottom:14px">${ic('wa')}<span>We sent a 6-digit code to WhatsApp on the number ending <b>${esc(String(USERS[acc].phone||'+20 100 555 0177').slice(-4))}</b>. It expires in 5 minutes.</span></div>
<div class="fld"><span>Enter the code</span><div class="otp">${'482917'.split('').map((d,i)=>`<input inputmode="numeric" maxlength="1" aria-label="Digit ${i+1}" value="${ui('otpfill')?d:''}">`).join('')}</div></div>
<div class="note" style="margin:10px 0 14px">${ic('phone')}<span>Demo: the code is <b>482917</b>. <a href="#login-${kind}" data-a="otpfill">Fill it in for me</a></span></div>
<button class="btn pri" style="width:100%;min-height:46px">${ic('lock')} Verify and sign in</button>
<div class="row sp" style="margin-top:12px"><a href="#login-${kind}" data-a="lback" class="sm">Use a different account</a><span class="xs mut">Didn't get it? Resend in 0:45 · SMS backup</span></div>`}
return `<div class="login"><div class="art"><div><a href="#site" class="row" style="color:#fff;text-decoration:none;gap:12px"><img src="assets/aast.jpg" alt="AAST logo" style="width:54px;height:54px;border-radius:50%;background:#fff;padding:2px"><div><b style="font-size:17px">AAST International Education Programme</b><div style="color:#9fb3cc;font-size:13px">Grades 7–12 · Smart School Platform</div></div></a>
<h1 style="margin-top:44px">${esc(L.t)}</h1><p>${esc(L.sub)}</p></div>${skyline()}<div class="row" style="position:relative;gap:8px;color:#c3d2e5;font-size:13px"><img src="assets/smarvex.png" alt="" style="height:24px;background:#fff;border-radius:5px;padding:2px 4px">Powered by SmarvexAI</div></div>
<div class="frm"><div class="box">${tabsH}<h2 style="margin-bottom:6px">${step===1?'Welcome':'Check your WhatsApp'}</h2><p class="mut" style="margin-top:0">${step===1?'Choose a demo account below or use the details already filled in.':'One more step to confirm it is you.'}</p>
<form data-f="login" data-k="${kind}">${f}</form>
${step===1?`<div style="margin-top:22px"><div class="xs b mut" style="margin-bottom:8px">DEMO ACCOUNTS</div>${L.accs.map(k=>{const u=USERS[k];return `<button class="acc ${k===acc?'on':''}" data-a="lacc" data-k="${kind}" data-u="${k}" style="${k===acc?'border-color:var(--navy);background:var(--infob)':''}">${av(u.name)}<div class="grow"><b>${esc(u.name)}</b><div class="xs mut">${esc(u.roleLabel)}</div></div>${k===acc?ic('check'):''}</button>`}).join('')}</div>`:''}
</div></div></div>`}
ACT.lacc=el=>{ui('lacc_'+el.dataset.k,el.dataset.u);rerender()};
ACT.appmode=(el,e)=>{e.preventDefault();ui('appmode',el.dataset.v);rerender()};
ACT.otpfill=(el,e)=>{e.preventDefault();ui('otpfill',true);rerender()};
ACT.lback=(el,e)=>{e.preventDefault();const k=location.hash.slice(7);ui('lstep_'+k,1);ui('otpfill',false);rerender()};
ACT.forgot=(el,e)=>{e.preventDefault();modal('Reset access',`<p>Enter your registered phone number. We will send a one-time code on WhatsApp so you can set a new password.</p>${fld('Phone number',inp('ph','+20 100 555 0142'))}<div class="note">${ic('shield')}<span>Changed or lost your number? Student Affairs updates it after checking your identity — the phone number is your login, so it can't be changed by yourself.</span></div>`,`<button class="btn" data-a="closeM">Cancel</button><button class="btn wa" data-a="forgotSend">${ic('wa')} Send code</button>`)};
ACT.forgotSend=()=>{closeM();toast('Reset code sent on WhatsApp','wa')};
FORM.login=(f)=>{const k=f.dataset.k;const step=ui('lstep_'+k)||1;
if(step===1){ui('lstep_'+k,2);ui('otpfill',false);rerender();setTimeout(()=>{const i=$('.otp input');i&&i.focus()},50);return}
const code=$$('.otp input').map(i=>i.value).join('');if(code!=='482917'){toast('Enter the 6-digit code — or tap “Fill it in for me”');return}
ui('lstep_'+k,1);ui('otpfill',false);signIn(ui('lacc_'+k)||LOGIN[k].accs[0])};
document.addEventListener('input',e=>{if(e.target.closest('.otp')&&e.target.value){const n=e.target.nextElementSibling;n&&n.focus()}});
