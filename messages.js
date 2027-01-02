// سودان دار: قسم التواصل (الرسائل، وتواصل معنا)
// بيتحمّل من shop-manage.js. محتاج messages.sql يكون شغال في Supabase
document.head.insertAdjacentHTML('beforeend',`<style>
.chtop{position:relative;flex:none;width:40px;height:40px;padding:0;border-radius:50%;background:transparent;color:#fff;border-color:#fff8;display:grid;place-items:center}.chtop .ic{width:20px;height:20px}
.chn{display:inline-block;min-width:20px;padding:0 6px;border-radius:99px;background:#c62828;color:#fff;font:700 .72rem/20px sans-serif;text-align:center}.chtop .chn{position:absolute;top:-6px;inset-inline-end:-6px}
.chrow{display:flex;gap:10px;align-items:center;width:100%;text-align:start;margin:8px 0;padding:12px}.chrow>span:first-child{flex:1;min-width:0}.chrow b,.chrow small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#chLog{display:flex;flex-direction:column;gap:6px;margin:12px 0}.chm{max-width:82%;padding:8px 12px;border-radius:16px;background:var(--card);border:1px solid var(--line);white-space:pre-wrap;overflow-wrap:anywhere;align-self:flex-start}.chm.me2{align-self:flex-end;background:#0f7a3a22;border-color:transparent}.chm small{display:block;font-size:.7rem}
#chForm{position:sticky;bottom:calc(74px + env(safe-area-inset-bottom));z-index:9;display:flex;gap:8px;align-items:end;padding:8px;box-shadow:0 4px 16px #0003}#chForm textarea{flex:1;min-width:0;resize:none}#chForm button{flex:none}
</style>`);
Object.assign(EN,{"الرسائل":"Messages","تواصل معنا":"Contact us","راسل المتجر":"Message the shop","رسالة خاصة":"Private message","راسل الإدارة":"Message the admin","ما في رسائل لسه. افتح أي متجر أو إعلان واضغط زر الرسالة.":"No messages yet. Open any shop or ad and press the message button.","إدارة سودان دار":"Sudan Dar admin","متجر":"Shop","إعلان":"Ad","الإدارة":"Admin","زبون":"Customer","مستخدم":"User","أنت:":"You:","اكتب رسالتك":"Write your message","اكتب أول رسالة.":"Write the first message.","حظر":"Block","إلغاء الحظر":"Unblock","بلّغ عن المحادثة":"Report conversation","المحادثة دي مقفولة بالحظر.":"This conversation is blocked.","✓ اتقرت":"✓ Read","ما ترسل رمز تأكيد ولا كلمة سر لأي زول، ولا تحوّل مبلغ قبل ما تتأكد.":"Never send a verification code or password to anyone, and do not transfer money before you check.","تحظر الطرف التاني؟ ما هيقدر يراسلك، وما هتشوف إعلاناته.":"Block the other person? They cannot message you, and you will not see their ads.","اكتب سبب البلاغ. الإدارة هتقدر تقرا المحادثة دي عشان تراجعها.":"Write the reason. The admin will be able to read this conversation to review it.","بتقرا محادثة مبلّغ عنها، وما بتقدر ترد فيها.":"You are reading a reported conversation and cannot reply.","المحادثة ما موجودة":"Conversation not found","ما بتقدر تراسل نفسك":"You cannot message yourself","الرسالة فاضية أو طويلة":"The message is empty or too long","محادثات كثيرة اليوم، حاول بكرة":"Too many conversations today, try tomorrow","ما بتقدر ترسل في المحادثة دي":"You cannot send in this conversation","المتجر أو الإعلان ما ظاهر حالياً":"This shop or ad is not visible right now","أرقام التلفون بتظهر بعد الطلب. أرسل طلبك من المتجر، وبيظهر رقم كل طرف للتاني":"Phone numbers appear after ordering. Place your order in the shop, and each side sees the other's number","الرسائل لسه ما اتجهزت من الإدارة":"Messages have not been set up by the admin yet","عندك سؤال، أو مشكلة، أو اقتراح؟ إحنا هنا.":"A question, a problem or a suggestion? We are here.","أوقات الرد":"Reply hours","فيسبوك":"Facebook","بيانات التواصل":"Contact details","رقم واتساب (مع مفتاح الدولة)":"WhatsApp number (with country code)","رابط فيسبوك يبدأ بـ https":"Facebook link starting with https","أوقات الرد (اختياري)":"Reply hours (optional)","أي خانة تخليها فاضية ما بتظهر للناس.":"Any field left empty is not shown.","🚨 بلاغات عن محادثات":"🚨 Conversation reports","اقرا المحادثة":"Read conversation","المبلّغ:":"Reported by:","ضد:":"Against:","حظر من التطبيق":"Ban from the app","بخصوص":"About"});
const CHI='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg>';
const chKind={support:'الإدارة',shop:'متجر',ad:'إعلان'};
let chNew=0,chNow=null,chTimer=0;
const chErr=m=>/find the function|does not exist/.test(m)?'الرسائل لسه ما اتجهزت من الإدارة':arabicMk(m);
const chBadge=()=>{document.querySelectorAll('.chcount').forEach(x=>{x.hidden=!chNew;x.textContent=chNew>99?'99+':chNew})};
const chCount='<span class="chn chcount" translate="no" hidden></span>';
async function chUnread(){
  if(!user){chNew=0;return chBadge()}
  const {data,error}=await sb.rpc('chat_unread');if(!error){chNew=data||0;chBadge()}
}
// ===== قائمة المحادثات =====
async function chats(){
  if(!user)return login();
  const t=++turn;drawNav('notes');app.innerHTML=`<button onclick="go('home')">رجوع</button><h2>الرسائل</h2><p>جاري التحميل...</p>`;scrollTo(0,0);
  const {data,error}=await sb.rpc('my_chats');if(t!==turn)return;
  if(error){app.lastElementChild.textContent=chErr(error.message);return}
  app.lastElementChild.remove();
  app.insertAdjacentHTML('beforeend',`${admin?'':`<button class="wide" onclick="openChat(null,'support',0)">${CHI} راسل الإدارة</button>`}`+(data.map(c=>`<button class="chrow" onclick="openChat(${c.id})"><span><b>${c.role==='user'?(c.kind==='support'?'إدارة سودان دار':`<span translate="no">${esc(c.title)}</span>`):c.person?`<span translate="no">${esc(c.person)}</span>`:c.role==='admin'?'مستخدم':'زبون'}</b><small>${chKind[c.kind]}${c.role==='other'?`: <span translate="no">${esc(c.title)}</span>`:''}</small><small>${c.mine?'أنت: ':''}<span translate="no">${esc(c.last)}</span></small></span><span><small>${day(c.at)}</small>${c.unread?'<span class="chn">●</span>':''}</span></button>`).join('')||'<p>ما في رسائل لسه. افتح أي متجر أو إعلان واضغط زر الرسالة.</p>'));
  chUnread();
}
// ===== المحادثة =====
async function openChat(id,kind,ref,draft=''){
  if(!user)return login();
  const t=++turn;drawNav('notes');app.innerHTML='<button onclick="chats()">رجوع</button><p>جاري التحميل...</p>';scrollTo(0,0);
  const {data:c,error}=await sb.rpc('chat_get',id?{p_thread:id}:{p_kind:kind,p_ref:ref});if(t!==turn)return;
  if(error){app.lastElementChild.textContent=chErr(error.message);return}
  c.ref??=ref;c.turn=t;chNow=c;
  const peer=c.role==='user'?(c.kind==='support'?'إدارة سودان دار':`<span translate="no">${esc(c.title)}</span>`):c.person?`<span translate="no">${esc(c.person)}</span>`:c.role==='admin'?'مستخدم':'زبون';
  app.innerHTML=`<button onclick="chats()">رجوع</button><div class="head"><h2>${peer}</h2><small>${chKind[c.kind]}${c.role==='user'?'':`: <span translate="no">${esc(c.title)}</span>`}</small>${c.contact?`<br><bdi dir="ltr" translate="no">${esc(c.contact)}</bdi>`:''}</div>
  ${c.kind==='support'?'':'<p><small>ما ترسل رمز تأكيد ولا كلمة سر لأي زول، ولا تحوّل مبلغ قبل ما تتأكد.</small></p>'}<div id="chLog" aria-live="polite"></div>
  ${c.role==='reader'?'<p>بتقرا محادثة مبلّغ عنها، وما بتقدر ترد فيها.</p>':c.blocked?'<p>المحادثة دي مقفولة بالحظر.</p>':`<form id="chForm" onsubmit="sendChat(event)"><textarea name="t" rows="2" maxlength="1000" aria-label="اكتب رسالتك" placeholder="اكتب رسالتك" required>${esc(draft)}</textarea><button class="main">إرسال</button></form>`}
  ${c.id&&c.kind!=='support'&&c.role!=='reader'?`<p><button onclick="blockChat(${!c.blocked})">${c.blocked?'إلغاء الحظر':'حظر'}</button> <button class="danger" onclick="reportChat()">بلّغ عن المحادثة</button></p>`:''}`;
  chDraw(true);chUnread();clearTimeout(chTimer);chTimer=setTimeout(chPoll,6000);
}
function chDraw(down){
  const el=document.getElementById('chLog');if(!el)return;
  const c=chNow,last=c.messages.at(-1);
  el.innerHTML=c.messages.map(m=>`<div class="chm ${m.mine?'me2':''}"><span translate="no" dir="auto">${esc(m.body)}</span><small translate="no">${new Date(m.at).toLocaleString(lang==='en'?'en-GB':'ar-EG-u-nu-latn',{day:'numeric',month:'numeric',hour:'numeric',minute:'2-digit'})}</small>${m===last&&m.mine&&c.role!=='reader'&&new Date(c.seen)>=new Date(m.at)?'<small>✓ اتقرت</small>':''}</div>`).join('')||'<small>اكتب أول رسالة.</small>';
  if(down)scrollTo(0,document.body.scrollHeight);
}
const chHere=c=>c&&c===chNow&&c.turn===turn&&document.getElementById('chLog');
// الجديد بس، عشان ما نستهلك الإنترنت
async function chFetch(c){
  const {data,error}=await sb.rpc('chat_get',{p_thread:c.id,p_after:c.messages.at(-1)?.id||0});
  if(error||!chHere(c))return;
  const ids=new Set(c.messages.map(m=>m.id)),fresh=data.messages.filter(m=>!ids.has(m.id)),seen=data.seen!==c.seen;
  c.seen=data.seen;c.messages.push(...fresh);if(fresh.length||seen)chDraw(fresh.length>0);
}
async function chPoll(){
  const c=chNow;if(!chHere(c))return;
  if(c.id&&!document.hidden)await chFetch(c);
  if(chHere(c)){clearTimeout(chTimer);chTimer=setTimeout(chPoll,6000)}
}
async function sendChat(e){
  e.preventDefault();const f=e.target,c=chNow,btn=e.submitter||f.querySelector('button'),body=f.t.value.trim();if(!body)return;
  btn.disabled=true;
  const {data,error}=await sb.rpc('chat_send',c.id?{p_body:body,p_thread:c.id}:{p_body:body,p_kind:c.kind,p_ref:c.ref||0});
  btn.disabled=false;if(error)return alert(chErr(error.message));
  if(!chHere(c))return;
  f.t.value='';
  if(!c.id)return openChat(data);
  await chFetch(c);
}
async function blockChat(on){
  if(on&&!confirm('تحظر الطرف التاني؟ ما هيقدر يراسلك، وما هتشوف إعلاناته.'))return;
  const id=chNow.id,{error}=await sb.rpc('chat_block',{p_thread:id,p_block:on});if(error)return alert(chErr(error.message));
  dirty();openChat(id);
}
async function reportChat(){
  const why=prompt(tr('اكتب سبب البلاغ. الإدارة هتقدر تقرا المحادثة دي عشان تراجعها.'));if(!why?.trim())return;
  const {error}=await sb.rpc('chat_report',{p_thread:chNow.id,p_reason:why.trim().slice(0,300)});
  alert(error?chErr(error.message):'وصل بلاغك للإدارة، شكراً');
}
// ===== تواصل معنا =====
async function contactPage(){
  const t=++turn;app.innerHTML=`<button onclick="go('home')">رجوع</button><h2>📞 تواصل معنا</h2><p>عندك سؤال، أو مشكلة، أو اقتراح؟ إحنا هنا.</p>`;scrollTo(0,0);
  const {data:i,error}=await sb.rpc('contact_info');if(t!==turn)return;if(error)return void(app.lastElementChild.textContent=chErr(error.message));
  const fb=/^https:\/\//.test(i.facebook)?i.facebook:'';
  app.insertAdjacentHTML('beforeend',`<div class="menu">${admin?'':`<button class="gold" onclick="openChat(null,'support',0)">${CHI} راسل الإدارة</button>`}
  ${i.whatsapp?`<a class="btn" target="_blank" rel="noopener" href="${esc(wa(i.whatsapp))}">واتساب: <bdi dir="ltr" translate="no">${esc(i.whatsapp)}</bdi></a>`:''}${i.email?`<a class="btn" href="mailto:${esc(i.email)}">الإيميل: <bdi dir="ltr" translate="no">${esc(i.email)}</bdi></a>`:''}${fb?`<a class="btn" target="_blank" rel="noopener" href="${esc(fb)}">فيسبوك</a>`:''}</div>
  ${i.hours?`<p><b>أوقات الرد</b><br><span translate="no" style="white-space:pre-line">${esc(i.hours)}</span></p>`:''}`);
}
// ===== لوحة الإدارة =====
async function chAdmin(){
  const [i,r]=await Promise.all([sb.rpc('contact_info'),sb.rpc('admin_chat_reports')]);if(i.error||r.error)return '';
  const f=(n,l,v,x='')=>`<label>${l}<input name="${n}" dir="ltr" value="${esc(v)}" ${x}></label>`;
  return (r.data.length?'<h2>🚨 بلاغات عن محادثات</h2>'+r.data.map(x=>box(`<b translate="no">${esc(x.reason)}</b><br>${chKind[x.kind]}: <span translate="no">${esc(x.title)}</span><br>المبلّغ: <span translate="no">${esc(x.by||'-')}</span><br>ضد: <span translate="no">${esc(x.against_name||'-')}</span><br><small>${day(x.at)}</small><br><button class="main" onclick="openChat(${x.thread})">اقرا المحادثة</button> <button class="danger" onclick="banUser('${esc(x.against)}',true)">حظر من التطبيق</button> <button onclick="closeChatReport(${x.id})">إغلاق البلاغ</button>`)).join(''):'')+
  `<h2>بيانات التواصل</h2><form onsubmit="saveContact(event)">${f('w','رقم واتساب (مع مفتاح الدولة)',i.data.whatsapp,'type="tel" maxlength="20"')}${f('m','الإيميل',i.data.email,'type="email" maxlength="120"')}${f('b','رابط فيسبوك يبدأ بـ https',i.data.facebook,'type="url" pattern="https://.*" maxlength="300"')}<label>أوقات الرد (اختياري)<input name="h" maxlength="200" value="${esc(i.data.hours)}"></label><p><small>أي خانة تخليها فاضية ما بتظهر للناس.</small></p><button class="main">حفظ</button></form>`;
}
async function saveContact(e){
  e.preventDefault();const f=e.target.elements,{error}=await sb.rpc('admin_contact',{p_whatsapp:f.w.value,p_email:f.m.value,p_facebook:f.b.value,p_hours:f.h.value});
  alert(error?chErr(error.message):'تم الحفظ');
}
async function closeChatReport(id){const {error}=await sb.rpc('admin_chat_close',{p_id:id});if(error)return alert(chErr(error.message));openAdmin()}
// ===== الأزرار في صفحات التطبيق =====
{
  // بيشغّل الصفحة الأصلية، وبعدها يضيف الزر
  const after=(name,add)=>{const old=window[name];window[name]=(...a)=>{const r=old(...a);if(r?.then)return r.then(v=>{add(...a);return v});add(...a);return r}};
  const top=()=>{const b=app.querySelector('.brand .lang');if(b&&user&&!app.querySelector('.chtop'))b.insertAdjacentHTML('afterend',`<button class="chtop" aria-label="الرسائل" onclick="chats()">${CHI}${chCount}</button>`);chBadge()};
  const foot=()=>{const p=app.lastElementChild;if(p?.tagName==='P'&&!p.querySelector('.chc'))p.insertAdjacentHTML('beforeend',` · <a class="chc" href="#" onclick="event.preventDefault();contactPage()">تواصل معنا</a>`)};
  after('drawHome',()=>{top();foot()});
  after('countNotes',chUnread);
  after('profile',()=>app.querySelector('.menu')?.insertAdjacentHTML('beforeend',`<button onclick="chats()">${CHI} الرسائل ${chCount}</button><button onclick="contactPage()">📞 تواصل معنا</button>`));
  after('notifications',()=>{const h=document.getElementById('pushBox');if(h&&!app.querySelector('.chin')){h.insertAdjacentHTML('beforebegin',`<button class="wide chin" onclick="chats()">${CHI} الرسائل ${chCount}</button>`);chUnread()}});
  const shopBtn=draft=>{if(mkShop&&!mkShop.mine)app.querySelector('.head')?.insertAdjacentHTML('afterend',`<button class="wide" id="chShop">${CHI} راسل المتجر</button>`);const b=document.getElementById('chShop');if(b){const id=mkShop.id;b.onclick=()=>openChat(null,'shop',id,draft)}};
  after('drawShop',()=>shopBtn(''));
  // لو المنتج ما موجود، productPage بيفتح المتجر، والزر بيكون اتضاف خلاص
  after('productPage',id=>{const p=mkShop?.products.find(p=>p.id===id);if(p&&!document.getElementById('chShop'))shopBtn(`${tr('بخصوص')}: ${p.name}\n`)});
  after('show',id=>{const a=ads.find(a=>a.id===id);if(a&&a.owner!==user?.id&&a.approved&&!a.archived)document.getElementById('comments')?.insertAdjacentHTML('beforebegin',`<button class="wide" onclick="openChat(null,'ad',${Number(id)})">${CHI} رسالة خاصة</button>`)});
  after('openAdmin',async()=>{const t=turn,h=await chAdmin();if(t===turn&&app.querySelector('[onsubmit^="saveBank"]')&&!app.querySelector('[onsubmit^="saveContact"]'))app.insertAdjacentHTML('beforeend',h)});
  const out=window.logout;window.logout=()=>{chNow=null;chNew=0;clearTimeout(chTimer);return out()};
  // الصفحة الرئيسية ممكن تكون اترسمت قبل ما الملف دا يتحمّل
  if(document.getElementById('filterBtn')){top();foot();chUnread()}
  // رابط الإشعار: /?chat=رقم المحادثة
  const q=new URLSearchParams(location.search),id=Number(q.get('chat'));
  if(id||q.get('go')==='contact'){
    history.replaceState(null,'','/');
    sb.auth.getSession().then(({data})=>{user??=data.session?.user??null;id?openChat(id):contactPage()});
  }
}
