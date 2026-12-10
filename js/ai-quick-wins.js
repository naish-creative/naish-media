(function(){
const IND={
 cre:{n:'creative studio',terms:{w:'project',c:'client',p:'project'},areas:['setup','prop','fb','hrs','case','img','meet','mon','check','voice','phone']},
 trd:{n:'trade business',terms:{w:'job',c:'customer',p:'job'},areas:['quote','enq','eod','social','check','phone']},
 pro:{n:'professional firm',terms:{w:'piece of work',c:'client',p:'job'},areas:['prop','tri','meet','mon','pcase','onb','check']},
 hb:{n:'health or beauty business',terms:{w:'treatment',c:'client',p:'appointment'},areas:['after','remind','rev','enq','ideas','check','phone']}
};
const BIZ=[
 ['Design and creative',[['des','cre','Design or branding studio'],['web','cre','Web design studio'],['photo','cre','Photography or retouching studio'],['ad','cre','Advertising or marketing agency'],['ocre','cre','Another creative service']]],
 ['Local trades',[['plum','trd','Plumber or heating engineer'],['elec','trd','Electrician'],['build','trd','Builder or joiner'],['dec','trd','Decorator'],['gard','trd','Gardener or landscaper'],['otrd','trd','Another trade']]],
 ['Professional services',[['arch','pro','Architect'],['acc','pro','Accountant'],['sol','pro','Solicitor'],['con','pro','Consultant'],['opro','pro','Another professional firm']]],
 ['Health and beauty',[['salon','hb','Hair or beauty salon'],['clinic','hb','Clinic or therapist'],['coach','hb','Fitness studio or coach'],['ohb','hb','Another health or beauty business']]]
];
const BMAP={};BIZ.forEach(g=>g[1].forEach(b=>BMAP[b[0]]={ind:b[1],n:b[2]}));
const AREAS={
 setup:'Setting up a new client',prop:'Quotes and proposals',fb:'Client feedback rounds',hrs:'Hours and billing review',case:'Case studies',img:'Images and files',meet:'Meetings and notes',mon:'Monday morning project report',check:'Website health check',voice:'Writing in our own voice',phone:'Answering the phone',
 quote:'Quotes from site visits',enq:'Replying to enquiries',eod:'End of day reports to the office',social:'Posts from job photos',
 tri:'Sorting new enquiries',pcase:'Project write-ups and case studies',onb:'Taking on a new client',
 after:'Aftercare and rebooking messages',remind:'Booking reminders',rev:'Asking for reviews',ideas:'Social media ideas'
};
const META={
 setup:{m:[30,60],u:[0.5,2],n:['new client','new clients']},
 prop:{m:[45,90],u:[1,3],n:['proposal','proposals']},
 fb:{m:[20,45],u:[2,5],n:['feedback round','feedback rounds']},
 hrs:{m:[60,120],u:[0.5,2],n:['job reviewed','jobs reviewed']},
 case:{m:[90,180],u:[0.25,0.5],n:['case study','case studies']},
 img:{m:[20,40],u:[1,3],n:['batch of images','batches of images']},
 meet:{m:[10,20],u:[3,8],n:['meeting','meetings']},
 mon:{m:[45,90],u:[1,1],n:['weekly report','weekly reports']},
 check:{m:[60,180],u:[0.25,0.5],n:['website checked','websites checked']},
 voice:{m:[10,20],u:[3,8],n:['piece of writing','pieces of writing']},
 phone:{m:[5,10],u:[10,25],n:['call','calls']},
 quote:{m:[30,60],u:[2,5],n:['quote','quotes']},
 enq:{m:[5,15],u:[8,25],n:['enquiry','enquiries']},
 eod:{m:[10,20],u:[5,15],n:['end of day report','end of day reports']},
 social:{m:[15,30],u:[1,3],n:['post','posts']},
 tri:{m:[5,15],u:[8,25],n:['enquiry','enquiries']},
 pcase:{m:[90,180],u:[0.25,0.5],n:['write-up','write-ups']},
 onb:{m:[45,90],u:[0.5,2],n:['new client','new clients']},
 after:{m:[2,5],u:[20,50],n:['message','messages']},
 remind:{m:[2,4],u:[20,60],n:['reminder','reminders']},
 rev:{m:[2,4],u:[15,40],n:['review request','review requests']},
 ideas:{m:[60,120],u:[0.25,0.5],n:['month of ideas','months of ideas']}
};
function freq(a){const u=META[a].u,n=META[a].n[1];return u[0]<1?`${Math.round(u[0]*4)} to ${Math.round(u[1]*4)} ${n} a month`:`${u[0]} to ${u[1]} ${n} a week`}
const SW='If the report shows the site needs more than fixes, Naish Creative can take it further with a site refresh.';
const OPT={
 setup:T=>({t:'Internal new client set-up',x:`You enter the ${T.c} details and the brief once. The project folders are set up and a brief document is drafted, with ${T.c} contacts, internal contacts, and specialists and contractors. Every ${T.c} and ${T.p} is set up the same way, with the same naming rules.`,h:'We agree your folder structure and naming rules, build the form and the brief template, and show your team how to use it.',need:'Your logins for the tools it connects to, which stay in your name.'}),
 prop:T=>({t:'Proposals from a call or meeting',x:`Your notes from a call become a finished proposal for the ${T.w}, in your layout and your wording. You read it, change anything and send it.`,h:'We build the proposal template from your best past proposals and set up the routine, then show you how to use it.'}),
 fb:T=>({t:'Feedback rounds into change lists',x:`A ${T.c}'s feedback email, however rambling, becomes a clear numbered list of changes for the ${T.w}, grouped by who does what. Questions are flagged for you to ask the ${T.c}.`,h:'We write the prompts around how you run feedback rounds, test them on real past emails and show you the routine.'}),
 hrs:T=>({t:'Job hours report for billing review',x:`The hours and notes on a ${T.p} are gathered onto one page, beside its agreed value. You see the over-runs and the quick wins, then decide what to bill. It does not create the invoice, so it sits alongside your accounting software and keeps billing on the value of the work.`,h:'We find where your hours are recorded, build the report and agree its layout with you.',need:'An export of your hours from wherever you record them.'}),
 case:T=>({t:'Case studies from project notes',x:`The notes and images from a finished ${T.w} become a draft case study and a social post in your voice. You edit and decide what goes out.`,h:'We set up the routine and a case study layout that matches your site, and write the prompts in your voice.'}),
 img:T=>({t:'Image descriptions and file tidying',x:`A batch of images gets draft image descriptions (alt text) and consistent file names, ready for your site and your archive. You check them before they are used.`,h:'We agree your naming rules, build the routine and test it on a real batch.'}),
 meet:T=>({t:'Meeting notes and action lists',x:`A transcript, a photo of handwritten notes or typed notes become a usable document: what was agreed, who does what and by when, and what is still open. Anything unclear or missing from the recording or your notes is listed at the end for you to confirm, so nothing is guessed.`,h:'We set up the routine to suit how you take notes, and a template for the list. You bring the recording or your notes, and any transcription tool stays in your own account.',need:'The transcript, photo or typed notes from each meeting.'}),
 mon:T=>({t:'Monday morning project report',x:`A one-page report for your weekly meeting: where every ${T.p} and proposal stands, what is due and what is stuck, drawn from the emails and documents you choose. It is for your team only. Nothing is sent to a ${T.c}. If your practice software already does this, we will tell you.`,h:'We agree what the report shows, connect the sources you choose and test it on a real week.',need:'Access to the email and folders you choose, set up with your own logins.'}),
 check:T=>({t:'Website health check',x:`A Lighthouse check of a website covering performance, accessibility, SEO, best practices and agentic browsing. Fixes that change neither the look nor the functionality are made. Anything that would change either is reported with what would change, so you can decide. It starts at £295 plus VAT.`,h:`We run the check, make the safe fixes and write the plain-English report. A full accessibility review is quoted separately, with specialists. ${SW}`,need:'Read-only access to the site, set up by you.'}),
 voice:T=>({t:'A brand voice kit',x:`A short guide to how you write, so anything AI drafts for you sounds like you and not like a robot.`,h:'We write it from your own writing, and show you and your team how to use it.'}),
 phone:T=>({t:'A basic AI receptionist',x:`It answers when you cannot, in a natural voice, and says it is a digital assistant. It takes the ${T.c}'s name, number and what they need, and sends you a written summary. Urgent calls are passed straight to you.`,h:'We choose and set up the service under your own account, write what it says, test it on your phone and agree the urgent rule with you. The service has its own monthly charge, paid by you to the provider. Remembering callers comes later, as a separate step.',need:'A phone number and an account with the service, in your name.'}),
 quote:T=>({t:'Site visit notes into a quote',x:`Your notes from a visit, typed, spoken or photographed, become a finished quote in your wording and your prices. You read it, change anything and send it. If you already quote in software like QuickBooks, we work alongside it.`,h:'We set up the quote layout and your price list, write the prompts and show you or whoever types your notes how to use it.'}),
 enq:T=>({t:'Enquiry replies',x:`Each enquiry gets a friendly reply drafted straight away, with the common answers and the details gathered, and a tidy list is kept for your call-backs. You read each reply and press send.`,h:'We write the replies in your voice, build the call-back list and test it on real enquiries.'}),
 eod:T=>({t:'End of day report to the office',x:`A member of your team sends a quick note of what they did and what they spent on materials. It becomes a tidy job record for the accounts team, with the cost lines ready to check. It suits larger firms. Small firms that invoice on the spot, often in QuickBooks, may not need it.`,h:'We build the template and the routine so your team can send a note by voice, text or photo and the office gets a clean record.'}),
 social:T=>({t:'Social posts from job photos',x:`A photo and a line become a post in your voice. You pick the ones you like and post them.`,h:'We write the prompts in your voice and show you how to use them.'}),
 tri:T=>({t:'Enquiry triage and reply',x:`Each enquiry is sorted by fit and urgency and a reply is drafted for you to check. It sorts and flags. It is never an emergency line, safety words are fixed rules, and anything unsure comes to you.`,h:'We write the sorting rules with you, test them on real past enquiries and show you how to use it.'}),
 pcase:T=>({t:'Project write-ups and case studies',x:`A finished job becomes a draft case study and a post. You edit and decide what goes out.`,h:'We set up the routine and a layout that matches your site, and write the prompts in your voice.'}),
 onb:T=>({t:'New client onboarding',x:`Client details are entered once, then a checklist shows what your firm needs before work starts, such as an engagement letter, identity documents or anti-money-laundering checks for an accountant. Missing items are flagged so you can chase them, and folders are set up the same way every time. The checks themselves stay with your firm or its approved provider.`,h:'We research what your profession requires, build the checklist and the folder set-up, and show you how to use it.',need:'Your list of required documents and checks, and logins for the tools it connects to.'}),
 after:T=>({t:'Aftercare and rebooking messages',x:`A short note after each appointment. Where clients rebook in the chair, it carries the booked time with an add-to-calendar link. Otherwise it prompts them to rebook. Your booking system may already send some of this, so we check first.`,h:'We write the messages in your voice and set them up around your booking system, only adding what it does not already do.'}),
 remind:T=>({t:'Booking reminders',x:`Automatic reminders that cut no-shows. Most booking software already does this, so we check first and only set it up if yours does not.`,h:'We check what your system already sends and only fill the gaps.'}),
 rev:T=>({t:'Review requests',x:`A message with your review link goes out after each visit, in your words.`,h:'We write the message and set it up around the way you already contact clients. Your booking software may already offer this, so we check first.'}),
 ideas:T=>({t:'Social content ideas',x:`A month of post ideas fitted to the season and your services.`,h:'We write the prompts around your business and show you how to use them each month.'})
};
const root=document.getElementById('aiqw-app');
if(root){
root.innerHTML='<p class="aiqw_lede">Pick your kind of business and the job that eats your time. You\'ll see how we\'d help, and a rough idea of the time it could give back. Tick the ones you like and send us your&nbsp;shortlist.</p><div id="aiqw-panel" class="aiqw_panel"><div class="aiqw_stage"><div class="aiqw_picker"><div><label class="aiqw_label" for="aiqw-trade">1. Your kind of business</label><select class="aiqw_select" id="aiqw-trade"></select></div><div><label class="aiqw_label" for="aiqw-area">2. What takes the most time?</label><select class="aiqw_select" id="aiqw-area"></select></div></div><div id="aiqw-out" class="aiqw_out" aria-live="polite" hidden></div></div><div id="aiqw-short" class="aiqw_shortwrap" aria-live="polite"></div><p class="aiqw_notice"><strong>This is a starting point, not a full list.</strong> Every business is different. The best quick wins often turn up once we look at how your week really runs.</p><p class="aiqw_fine">Our prices show where a package starts. Each one covers a clear, fixed outcome, so if you\'d like more included, or less, we\'ll adjust the price to match before any work begins.</p><p class="aiqw_fine">You approve everything before it reaches a customer. You own all accounts and logins. We never use sensitive customer data without a separate written agreement.</p></div>';
const bizSel=document.getElementById('aiqw-trade'),areaSel=document.getElementById('aiqw-area'),out=document.getElementById('aiqw-out'),shortEl=document.getElementById('aiqw-short');
bizSel.innerHTML='<option value="">Select business type</option>'+BIZ.map(g=>`<optgroup label="${g[0]}">${g[1].map(b=>`<option value="${b[0]}">${b[2]}</option>`).join('')}</optgroup>`).join('');
function fillAreas(){const b=BMAP[bizSel.value];areaSel.innerHTML='<option value="all">Show me everything</option>'+(b?IND[b.ind].areas.map(k=>`<option value="${k}">${AREAS[k]}</option>`).join(''):'');areaSel.value='all';areaSel.disabled=!b;areaSel.dispatchEvent(new Event('aiqw:sync'))}

/* Custom dropdowns on desktop (fine pointer, 992px and up). Touch devices keep the native menu, with a styled arrow. */
function enhance(sel){
 const mq=window.matchMedia('(min-width: 992px) and (pointer: fine)');
 const wrap=document.createElement('div');wrap.className='aiqw_dd';sel.parentNode.insertBefore(wrap,sel);wrap.appendChild(sel);
 const lab=document.querySelector(`label[for="${sel.id}"]`);if(lab&&!lab.id)lab.id=sel.id+'-label';
 const btn=document.createElement('button');btn.type='button';btn.className='aiqw_dd_btn';btn.id=sel.id+'-btn';
 btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
 const list=document.createElement('ul');list.className='aiqw_dd_list';list.id=sel.id+'-list';list.setAttribute('role','listbox');list.tabIndex=-1;list.hidden=true;
 if(lab){btn.setAttribute('aria-labelledby',lab.id+' '+btn.id);list.setAttribute('aria-labelledby',lab.id)}
 btn.setAttribute('aria-controls',list.id);
 wrap.appendChild(btn);wrap.appendChild(list);
 let opts=[],act=-1;
 function build(){list.innerHTML='';opts=[];
  [...sel.children].forEach(ch=>{
   if(ch.tagName==='OPTGROUP'){const g=document.createElement('li');g.setAttribute('role','presentation');g.className='aiqw_dd_group';g.textContent=ch.label;list.appendChild(g);[...ch.children].forEach(add)}else add(ch)});
  sync()}
 function add(o){if(o.value===''&&sel.id==='aiqw-trade'){return}
  const li=document.createElement('li');li.setAttribute('role','option');li.className='aiqw_dd_opt';li.id=sel.id+'-o-'+opts.length;li.textContent=o.textContent;li.dataset.value=o.value;
  li.addEventListener('mousedown',e=>e.preventDefault());li.addEventListener('click',()=>choose(opts.indexOf(li)));li.addEventListener('mousemove',()=>setAct(opts.indexOf(li)));
  list.appendChild(li);opts.push(li)}
 function sync(){const o=sel.options[sel.selectedIndex];btn.textContent=o?o.textContent:'';btn.disabled=sel.disabled;
  opts.forEach(li=>li.setAttribute('aria-selected',String(li.dataset.value===sel.value&&sel.value!=='')))}
 function setAct(i){act=i;opts.forEach((li,j)=>li.classList.toggle('is-active',j===i));if(opts[i]){list.setAttribute('aria-activedescendant',opts[i].id);opts[i].scrollIntoView({block:'nearest'})}}
 function open(){if(sel.disabled)return;list.hidden=false;btn.setAttribute('aria-expanded','true');const cur=opts.findIndex(li=>li.dataset.value===sel.value);setAct(cur<0?0:cur);list.focus()}
 function close(f){list.hidden=true;btn.setAttribute('aria-expanded','false');if(f)btn.focus()}
 function choose(i){const li=opts[i];if(!li)return;sel.value=li.dataset.value;sync();close(true);sel.dispatchEvent(new Event('change',{bubbles:true}))}
 btn.addEventListener('click',()=>list.hidden?open():close(true));
 btn.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','Enter',' '].includes(e.key)){e.preventDefault();open()}});
 list.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){e.preventDefault();setAct(Math.min(act+1,opts.length-1))}
  else if(e.key==='ArrowUp'){e.preventDefault();setAct(Math.max(act-1,0))}
  else if(e.key==='Home'){e.preventDefault();setAct(0)}else if(e.key==='End'){e.preventDefault();setAct(opts.length-1)}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(act)}
  else if(e.key==='Escape'){e.preventDefault();close(true)}else if(e.key==='Tab'){close(false)}
  else if(e.key.length===1){const k=e.key.toLowerCase();const n=opts.findIndex((li,j)=>j>act&&li.textContent.toLowerCase().startsWith(k));const f=n>=0?n:opts.findIndex(li=>li.textContent.toLowerCase().startsWith(k));if(f>=0)setAct(f)}});
 list.addEventListener('blur',()=>setTimeout(()=>{if(!wrap.contains(document.activeElement))close(false)},0));
 document.addEventListener('click',e=>{if(!wrap.contains(e.target))close(false)});
 sel.addEventListener('change',sync);sel.addEventListener('aiqw:sync',build);
 function mode(){wrap.classList.toggle('is-custom',mq.matches);sel.tabIndex=mq.matches?-1:0;sel.setAttribute('aria-hidden',mq.matches?'true':'false');if(!mq.matches)close(false)}
 (mq.addEventListener?mq.addEventListener('change',mode):mq.addListener(mode));build();mode()}

const picked=new Map(),store={};
function half(x){return Math.round(x*2)/2}
function est(a){const m=META[a];return [half(m.m[0]*m.u[0]/60),half(m.m[1]*m.u[1]/60)]}
function fmt(lo,hi){lo=Math.max(lo,0.5);if(hi<=lo)hi=lo+0.5;return `${lo} to ${hi} hours`}
function item(bk,a){const b=BMAP[bk],T=IND[b.ind].terms,o=OPT[a](T);return {key:`${bk}:${a}`,biz:b.n,a,title:o.t,text:o.x,help:o.h,need:o.need,time:est(a)}}
const TONE=['','is-white','is-white',''];
function card(it,i){const on=picked.has(it.key)?'checked':'';const m=META[it.a];const t=TONE[i%4];const L=t==='is-white'?'':' is-light';
return `<li class="ws2_svc${t?' '+t:''} aiqw_card"><p class="ws2_svc_label${L}">${AREAS[it.a]}</p><h3 class="ws2_svc_head${L}">${it.title}</h3><p class="ws2_card_text${L}">${it.text}</p><p class="ws2_card_text${L} aiqw_help"><b>How we help:</b> ${it.help}</p>${it.need?`<p class="ws2_card_text${L} aiqw_help"><b>What we need from you:</b> ${it.need}</p>`:''}<p class="ws2_card_inc${L}">Could save about ${m.m[0]} to ${m.m[1]} minutes per ${m.n[0]}. At ${freq(it.a)}, that is about ${fmt(it.time[0],it.time[1])}. The frequency is a guess, so use your own.</p><p class="ws2_card_inc${L}">You check it before anything goes out.</p><label class="aiqw_pick"><input type="checkbox" data-key="${it.key}" ${on}> Add to my shortlist</label></li>`}
function render(){const b=bizSel.value,a=areaSel.value;
if(!b){out.hidden=true;out.innerHTML='';return}out.hidden=false;
const bz=BMAP[b],keys=a==='all'?IND[bz.ind].areas:[a];const list=keys.map(k=>item(b,k));list.forEach(x=>store[x.key]=x);
const nm=bz.n.toLowerCase(),art=/^[aeiou]/.test(nm)?'an':'a';
const head=a==='all'?`${list.length} quick wins for ${art} ${nm}`:`${AREAS[a]}: a quick win for ${art} ${nm}`;
out.innerHTML=`<h3 class="aiqw_out_h">${head}</h3><p class="aiqw_sub">Time figures are rough estimates, per job and then for a typical week.</p><ul class="ws2_svcs aiqw_cards" role="list">${list.map(card).join('')}</ul>`}
function esc(t){return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function groups(){const g=new Map();picked.forEach(x=>{if(!g.has(x.biz))g.set(x.biz,[]);g.get(x.biz).push(x)});return g}
function summary(){const arr=[...picked.values()];let lo=0,hi=0;arr.forEach(x=>{lo+=x.time[0];hi+=x.time[1]});const g=groups();
const text=[...g].map(([b,xs])=>`${b}:\n`+xs.map(x=>`- ${x.title}`).join('\n')).join('\n\n');
return {arr,lo,hi,g,biz:[...g.keys()].join(', '),text:text+`\n\nRough time back: ${fmt(lo,hi)} a week (estimate).`}}
/* Webflow form (name "AI shortlist") sits after #aiqw-app in the Designer; it is moved into the shortlist panel. */
const fwrap=(document.querySelector('form[data-name="AI shortlist"]')||{}).parentElement||null;
const fform=fwrap&&fwrap.querySelector('form');
function hid(n){let i=fform.querySelector(`input[data-name="${n}"]`);if(!i){i=document.createElement('input');i.type='hidden';i.name=n;i.setAttribute('data-name',n);fform.prepend(i)}return i}
shortEl.innerHTML='<div class="aiqw_short" hidden><h3 class="aiqw_out_h">Your shortlist</h3><div id="aiqw-list"></div><p class="aiqw_total" id="aiqw-total"></p><p class="aiqw_small">A rough estimate, based on a typical week. In a Quick Start we measure your real figures and show you what is worth doing first.</p><div class="aiqw_send"><h4 class="aiqw_send_h">Send us your shortlist</h4><p class="aiqw_small">Add your email and we\'ll reply within one working day, so our first call starts from here.</p><div id="aiqw-formslot"></div><p class="aiqw_small">We only use your details to reply to you. See our <a class="aiqw_link" href="/privacy-policy">privacy policy</a>.</p></div><p class="aiqw_small aiqw_alt">Rather talk first? <a class="aiqw_link" href="/ai-contact">Book a Quick Start</a></p></div>';
const panel=shortEl.firstChild,listEl=panel.querySelector('#aiqw-list'),totEl=panel.querySelector('#aiqw-total');
if(fwrap){panel.querySelector('#aiqw-formslot').appendChild(fwrap);fwrap.classList.add('aiqw_form')}else{panel.querySelector('.aiqw_send').hidden=true}
function renderShort(){panel.hidden=!picked.size;if(!picked.size){listEl.innerHTML='';return}const s=summary(),many=s.g.size>1;
listEl.innerHTML=(many?'<p class="aiqw_small">You have picked ideas for more than one kind of business. We\'ll keep them all.</p>':'')+[...s.g].map(([b,xs])=>`<h4 class="aiqw_biz">${esc(b)}</h4><ul class="aiqw_list">${xs.map(x=>`<li><span>${esc(x.title)}</span><button type="button" class="aiqw_rm" data-rm="${esc(x.key)}" aria-label="Remove ${esc(x.title)} (${esc(b)})">Remove</button></li>`).join('')}</ul>`).join('');
totEl.textContent=`Could give back about ${fmt(s.lo,s.hi)} a week`;
if(fform){hid('Shortlist').value=s.text;hid('Businesses').value=s.biz;hid('Time back').value=`${fmt(s.lo,s.hi)} a week`}}
out.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.key;if(!k)return;if(e.target.checked)picked.set(k,store[k]);else picked.delete(k);renderShort()});
shortEl.addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.rm;if(!k)return;picked.delete(k);const cb=out.querySelector(`input[data-key="${CSS.escape(k)}"]`);if(cb)cb.checked=false;renderShort();if(picked.size){const f=listEl.querySelector('.aiqw_rm');if(f)f.focus()}else{const db=bizSel.parentElement.querySelector('.aiqw_dd_btn');(db&&db.offsetParent?db:bizSel).focus()}});
bizSel.addEventListener('change',()=>{fillAreas();render()});areaSel.addEventListener('change',render);
enhance(bizSel);enhance(areaSel);
fillAreas();render();renderShort();
}
})();
