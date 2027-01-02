// حوش: إدارة المتجر الكاملة (الملخص، البضاعة، البيع من المحل، الديون، الحسابات)
// بيشتغل مع index.html، وبيتحمّل بعده. محتاج shop-manage.sql يكون شغال في Supabase
document.head.insertAdjacentHTML('beforeend',`<style>
.stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}.stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px;min-width:0;overflow-wrap:anywhere}.stat small,.stat b{display:block}.stat b{font-size:1.1rem}
.neg{color:#c62828!important}.price2{color:var(--price)}@media(prefers-color-scheme:dark){.neg{color:#ff8a80!important}}
.mkt{width:100%;border-collapse:collapse}.mkt td,.mkt th{text-align:start;padding:8px 4px;border-bottom:1px solid var(--line);overflow-wrap:anywhere;vertical-align:top}.mkt th{font-size:.8rem;color:var(--mute);font-weight:400}.mkt tr:last-child td{border-bottom:0}.mkt .sum td{font-weight:800}.mkt td:not(:first-child){white-space:nowrap}.mkt td:last-child:not(:first-child),.mkt th:last-child{text-align:end}.mkt button{padding:5px 10px;font-size:.85rem}
.mkdates{display:flex;gap:8px;align-items:end;margin:12px 0}.mkdates label{flex:1;min-width:0;margin:0}.mkdates input{padding:8px 6px;min-width:0}.mkbtns{display:flex;flex-wrap:wrap;gap:6px;width:100%}.mkbtns button{flex:1}
</style>`);
Object.assign(EN,{"الملخص":"Overview","البضاعة":"Stock","بيع من المحل":"In-store sale","الحسابات":"Accounts","مبيعات اليوم":"Sales today","مبيعات الشهر":"Sales this month","صافي ربح الشهر":"Net profit this month","ديون على الزبائن":"Owed by customers","طلبات جديدة منتظرة":"New orders waiting","سجّل بيع":"Record sale","سجّل مصروف":"Record expense","بضاعة قربت تخلص":"Running low","زيد الكمية":"Add stock","✓ كل البضاعة متوفرة.":"✓ Everything is in stock.","ابدأ بإضافة منتجاتك، واكتب سعر الشراء عشان التطبيق يحسب ليك الربح.":"Start by adding products. Enter the buying price so the app can work out your profit.","الأكثر مبيعاً الشهر دا":"Best sellers this month","الأكثر مبيعاً":"Best sellers","المنتج":"Product","العدد":"Quantity","عدد القطع في المخزن":"Pieces in stock","قيمة البضاعة بسعر الشراء":"Stock value at buying price","قيمة البضاعة بسعر البيع":"Stock value at selling price","في منتجات ما مكتوب سعر شرائها، فالربح ما هيكون مضبوط.":"Some products have no buying price, so profit will not be exact.","القطع":"Pieces","اتباع":"Sold","ابحث في بضاعتك":"Search your stock","كل البضاعة":"All stock","قربت تخلص":"Running low","خلصت":"Out of stock","مخفية":"Hidden","سعر البيع":"Selling price","سعر الشراء":"Buying price","سعر الشراء ما مكتوب":"No buying price","الكمية":"Quantity","ما في بضاعة بالاختيار دا.":"Nothing matches.","كمية المنتج":"Product quantity","المتوفر:":"In stock:","الحصل شنو؟":"What happened?","بضاعة جديدة":"New stock arrived","راجع من زبون":"Returned by customer","تالف أو ضايع":"Damaged or lost","جرد":"Stock count","العدد الموجود فعلاً في المحل":"Number actually in the shop","سعر شراء القطعة بالجنيه (اختياري)":"Buying price per piece in SDG (optional)","حركة المنتج":"Product history","التاريخ":"Date","الحركة":"Change","الباقي":"Remaining","الباقي:":"Remaining:","ما في حركة مسجلة لسه.":"No history yet.","العدد مطابق، ما في تغيير":"The number matches, nothing changed","طلب من التطبيق":"App order","طلب ملغي":"Cancelled order","فاتورة ملغية":"Cancelled bill",
"سجّل هنا البيع المباشر في محلك. الكمية بتنقص براها، وما عليه عمولة لأن الزبون ما جا من التطبيق.":"Record direct sales in your shop here. Stock goes down by itself, and there is no commission because the customer did not come from the app.","تخفيض بالجنيه (اختياري)":"Discount in SDG (optional)","دفع كامل":"Paid in full","دين، أو دفع جزء":"On credit, or part paid","المبلغ المدفوع هسي":"Amount paid now","اسم الزبون (اختياري)":"Customer name (optional)","اسم الزبون":"Customer name","رقم الزبون (اختياري)":"Customer number (optional)","ملاحظات (اختياري)":"Notes (optional)","آخر الفواتير":"Recent bills","اختار":"Pick","الفاتورة":"Bill","اختار البضاعة من القائمة فوق.":"Pick items from the list above.","اختار منتج واحد على الأقل":"Pick at least one product","التخفيض ما صحيح":"The discount is not valid","تم تسجيل البيع":"Sale recorded","فاتورة رقم":"Bill no.","تخفيض":"Discount","المجموع":"Total","المدفوع":"Paid","أرسل الفاتورة":"Send bill","إلغاء الفاتورة":"Cancel bill","تلغي الفاتورة؟ البضاعة بترجع للمخزن.":"Cancel the bill? Items go back to stock.","الزبون دفع كم؟":"How much did the customer pay?",
"اليوم":"Today","آخر 7 أيام":"Last 7 days","الشهر دا":"This month","الشهر الفات":"Last month","السنة دي":"This year","عرض":"Show","مبيعات التطبيق":"App sales","مبيعات المحل":"In-store sales","إجمالي المبيعات":"Total sales","سعر شراء البضاعة المباعة":"Cost of goods sold","عمولة حوش":"Hosh commission","المصروفات":"Expenses","التالف وفرق الجرد":"Damaged goods and count difference","خسارة":"Loss","صافي الربح":"Net profit","في بضاعة اتباعت بدون سعر شراء مكتوب، فالربح الحقيقي أقل من دا.":"Some goods were sold with no buying price entered, so real profit is lower than this.","نزّل ملف Excel":"Download for Excel","سجّل دفعة":"Record payment","ذكّره في واتساب":"Remind on WhatsApp","✓ ما في ديون.":"✓ No debts.","ما في مصروفات في الفترة دي.":"No expenses in this period.","مصروف جديد":"New expense","نوع المصروف":"Expense type","المبلغ بالجنيه":"Amount in SDG","ما تكتب هنا شراء البضاعة ولا عمولة حوش، لأن التطبيق بيحسبهم براهو.":"Do not enter stock purchases or the Hosh commission here. The app counts them by itself.","تحذف المصروف؟":"Delete the expense?","مصروف":"Expense","الرقم":"Number","الزبون أو الملاحظة":"Customer or note","مرتبات":"Salaries","كهرباء وموية":"Electricity and water","ضرائب ورسوم":"Taxes and fees","إعلانات":"Advertising","مصروفات تانية":"Other expenses",
"سعر شراء القطعة بالجنيه (بيظهر ليك بس)":"Buying price per piece in SDG (only you see it)","سعر البيع بالجنيه":"Selling price in SDG","نبهني لما الكمية تصل":"Warn me when stock reaches","الكمية أكبر من الموجود في المخزن":"That is more than you have in stock","السعر اتغير، حدّث الصفحة":"The price changed, refresh the page","المبلغ المدفوع ما صحيح":"The paid amount is not valid","اكتب اسم الزبون عشان تسجل الدين":"Enter the customer name to record the debt","الفاتورة ما موجودة":"Bill not found","المبلغ أكبر من الدين أو ما صحيح":"The amount is more than the debt, or not valid","التاريخ ما صحيح":"The date is not valid","المصروف ما موجود":"Expense not found"});
// اسم التطبيق في أعلى الصفحة بخط عريض، بالعربي والإنجليزي
document.head.insertAdjacentHTML('beforeend','<style>.brand h1{font-weight:800}.brand h1 span[dir=ltr]{font-weight:800!important;font-size:1.1rem!important;letter-spacing:.02em}</style>');
mkTab='home';
const WHYS={'بضاعة جديدة':1,'راجع من زبون':1,'تالف أو ضايع':-1,'جرد':0};
const EKINDS=['إيجار','مرتبات','كهرباء وموية','ترحيل','ضرائب ورسوم','إعلانات','مصروفات تانية'];
// التواريخ بتوقيت السودان
const mkDay=(n=0)=>new Date(Date.now()-n*864e5).toLocaleDateString('en-CA',{timeZone:'Africa/Khartoum'});
const mkRange=k=>{const d=mkDay(),[y,m]=d.split('-').map(Number),iso=(a,b,c)=>new Date(Date.UTC(a,b,c)).toISOString().slice(0,10);
  return {today:[d,d],week:[mkDay(6),d],month:[d.slice(0,8)+'01',d],last:[iso(y,m-2,1),iso(y,m-1,0)],year:[y+'-01-01',d]}[k]};
let mkPer='month',mkDates=null,mkAcc=null,mkSale={},mkInv={q:'',cat:'',f:''};
// لما يطلع من حسابه، ما يفضل شي من حسابات المحل في الذاكرة
{const old=window.logout;window.logout=()=>{pushOk='';mkAcc=null;mkAt=0;mkSale={};mkTab='home';mkInv={q:'',cat:'',f:''};return old()}}
const mkNum=n=>Number(n).toLocaleString('en');
const mkNet=a=>a.online.total+a.store.total-a.online.cost-a.store.cost-a.online.fee-a.spent-a.loss;
const mkStat=(l,v,cls='')=>`<div class="stat"><small>${l}</small><b class="${cls}" translate="no">${v}</b></div>`;
const isLow=p=>!p.removed&&p.stock<=p.low_at;
async function mkRun(fn,args,then){const {error}=await sb.rpc(fn,args);if(error){alert(arabicMk(error.message));return false}await then?.();return true}
let mkAt=0; // متين آخر مرة جبنا بيانات المتجر
async function myShop(tab_=mkTab,quick){
  if(!user)return login();mkTab=tab_;
  const t=mkOpen('🏪 متجري',mkBack('market()')),acct=([a,b])=>sb.rpc('shop_accounts',{p_from:a,p_to:b});
  drawNav('shop');
  // التنقل بين الأزرار ما محتاج نسأل الخادم من جديد لو البيانات لسه جديدة
  const fresh=quick&&mkMine&&Date.now()-mkAt<30000&&['products','sell','info'].includes(tab_);
  const [mine,...acc]=await Promise.all([fresh?{data:mkMine}:sb.rpc('my_shop'),...(tab_==='home'?[acct(mkRange('today')),acct(mkRange('month'))]:tab_==='money'?[acct(mkDates||mkRange(mkPer))]:[])]);
  if(t!==turn)return;if(mine.error)return mkFail(mine.error);
  const data=mine.data;if(!fresh)mkAt=Date.now();
  mkMine=data;if(!data)return shopForm();
  const bad=acc.find(x=>x.error);if(bad)return mkFail(bad.error);
  const s=data.shop,stop=Number(s.debt)>=Number(s.debt_limit),open_=data.orders.filter(o=>!['تم التسليم','ملغي'].includes(o.status)).length;
  app.innerHTML=`${mkBack('market()')} <button onclick="myShop()">تحديث</button><div class="head mkrow">${s.logo?img(s.logo):'<span class="noimg">🏪</span>'}<div><h2 translate="no">${esc(s.name)}</h2><p>${s.approved?(s.active?'✓ متجرك شغال':'متجرك مقفول مؤقتاً'):s.rejected?'الإدارة أوقفت المتجر':'منتظر موافقة الإدارة'}</p></div></div>
  ${s.debt>0?box(`${stop?'<b class="neg">متجرك ما ظاهر للزبائن</b><br>':''}عليك عمولة: <b class="price" translate="no">${money(s.debt)}</b><br><small>${stop?'ادفع العمولة عشان يرجع متجرك.':'لو العمولة وصلت الحد دا، المتجر بيختفي لحدي ما تدفع:'}</small>${stop?'':` <small translate="no">${money(s.debt_limit)}</small>`}${s.paid_claim?'<p>✓ بلّغت الإدارة إنك دفعت، منتظر التأكيد.</p>':''}<div class="contact"><button class="gold" onclick="shopDebt()">ادفع العمولة</button></div>`):''}
  <div class="menu mk3">${[['home','الملخص'],['orders','الطلبات'+(open_?` (${open_})`:'')],['products','البضاعة'],['sell','بيع من المحل'],['money','الحسابات'],['info','بيانات المتجر']].map(([k,l])=>`<button aria-pressed="${k===tab_}" onclick="myShop('${k}',1)">${l}</button>`).join('')}</div>${tab_==='orders'?'<div id="pushBox"></div>':''}<div id="mkBody"></div>`;
  const el=document.getElementById('mkBody');
  if(tab_==='home')el.innerHTML=shopHome(acc[0].data,acc[1].data);
  if(tab_==='orders')el.innerHTML=data.orders.map(shopOrder).join('')||'<p>ما في طلبات لسه.</p>';
  if(tab_==='products')shopStock(el);
  if(tab_==='sell')shopSell(el);
  if(tab_==='money'){mkAcc=acc[0].data;el.innerHTML=shopMoney(mkAcc)}
  if(tab_==='info')el.innerHTML=`<div class="menu"><button onclick="shopForm()">✏️ تعديل بيانات المتجر</button><button onclick="shopActive(${!s.active})">${s.active?'اقفل المتجر مؤقتاً':'افتح المتجر'}</button>${s.approved?`<button onclick="shopPage(${s.id})">🏪 شوف متجرك زي الزبون</button>`:''}</div>${s.approved?`<div class="contact"><a class="btn main" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(s.name+'\nhttps://sudandar.pages.dev/?shop='+s.id)}">📤 مشاركة في واتساب</a></div>`:''}`;
  pushBox();
}
// "متجري" في الشريط التحت: سبعة أزرار، و"أضف إعلان" في النص
document.head.insertAdjacentHTML('beforeend',`<style>#nav>div{grid-template-columns:repeat(7,minmax(0,1fr))}#nav button{padding-inline:0;font-size:clamp(.58rem,2.7vw,.75rem);white-space:nowrap}</style>`);
if(!TABS.some(x=>x[0]==='shop'))TABS.splice(4,0,['shop','🏪','متجري']);
{const old=window.go;window.go=t=>{if(t!=='shop')return old(t);turn++;listY=0;drawNav('shop');scrollTo(0,0);return myShop()}}
if(document.getElementById('nav').children.length)drawNav();
// ===== مؤشر التحميل: خط فوق الشاشة لما تضغط حاجة ولسه البيانات جاية =====
document.head.insertAdjacentHTML('beforeend',`<style>#busy{position:fixed;inset:var(--bar,0px) 0 auto;height:4px;z-index:80;overflow:hidden;background:#efbd5555}#busy::before{content:"";position:absolute;inset-block:0;width:40%;background:#efbd55;animation:busy 1s linear infinite}@keyframes busy{from{left:-40%}to{left:100%}}@media(prefers-reduced-motion:reduce){#busy::before{animation:none;width:100%}}</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="busy" role="progressbar" aria-label="جاري التحميل..." hidden></div>');
{
  let n=0,armed=false,timer=0;
  const el=document.getElementById('busy'),draw=()=>{clearTimeout(timer);if(armed&&n>0)timer=setTimeout(()=>{el.hidden=!(armed&&n>0)},120);else timer=setTimeout(()=>{if(!n){el.hidden=true;armed=false}},150)};
  addEventListener('click',e=>{if(e.target.closest?.('button,a,select')){armed=true;draw()}},true);
  addEventListener('submit',()=>{armed=true;draw()},true);
  const watch=b=>{const then=b?.then;if(typeof then!=='function')return b;
    b.then=function(ok,no){n++;draw();const end=()=>{n--;draw()};return then.call(this,v=>{end();return ok?ok(v):v},e=>{end();if(no)return no(e);throw e})};return b};
  const rpc=sb.rpc.bind(sb);sb.rpc=(...a)=>watch(rpc(...a));
  if(sb.from){const from=sb.from.bind(sb);sb.from=(...a)=>{const q=from(...a);for(const m of ['select','insert','update','delete']){const f=q[m];if(f)q[m]=(...x)=>watch(f.apply(q,x))}return q}}
}
// ===== الإشعارات: تفعّلها مرة واحدة، وبعدها بتشتغل براها مع كل دخول =====
var pushOk='';
Object.assign(EN,{'لحظة، بنشغّل الإشعارات...':'One moment, turning notifications on...','ما رجعت براها. السبب:':'They did not come back on their own. Reason:'});
{
  let job=null,why='',soft=false,armed=false;
  const flag=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}return ''};
  const off=()=>flag('push_off')==='1',on=()=>flag('push_on')==='1';
  // المتصفح أحياناً بيقول "ما في إذن" مع إن الاشتراك موجود، فبنعتمد على موافقتك المحفوظة كمان
  const may=()=>!!user&&!off()&&canPush()&&!(isIOS&&!installed())&&Notification.permission!=='denied'&&(Notification.permission==='granted'||on());
  const slow=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Error('الشبكة بطيئة')),ms))]);
  async function link(me,tap){
    if(tap&&Notification.permission!=='granted'&&await Notification.requestPermission()!=='granted')throw Error('الجوال ما أدى الإذن');
    const reg=await navigator.serviceWorker.register('/sw.js').then(()=>navigator.serviceWorker.ready);
    let sub=await reg.pushManager.getSubscription();
    if(sub&&pushOwner()===me&&Date.now()-(Number(flag('push_at'))||0)<864e5)return true;
    if(!sub){
      const {data:key,error}=await sb.rpc('push_key');if(error)throw error;if(!key)return false;
      sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))});
    }
    // لو طلع من حسابه وإحنا شغالين، ما نسجّل الجهاز
    if(user?.id!==me)return false;
    const j=sub.toJSON(),{error}=await sb.rpc('save_push',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh.replace(/=+$/,''),p_auth:j.keys.auth.replace(/=+$/,'')});
    if(error)throw error;
    if(user?.id!==me){await sb.rpc('drop_push',{p_endpoint:j.endpoint});return false}
    pushOwner(me);flag('push_at',String(Date.now()));return true;
  }
  // لو الزول وافق قبل كدا وما وقّفها بنفسه، بنرجّعها بدون ما يضغط حاجة
  window.autoPush=(tap=false)=>{
    const me=user?.id;
    if(job)return job.then(()=>{if(user&&user.id!==me)return autoPush()});
    if(!may()||pushOk===me)return Promise.resolve();
    job=slow(link(me,tap),20000).then(ok=>{why='';if(ok&&user?.id===me){pushOk=me;flag('push_on','1')}},e=>{why=e?.message||String(e);if(!tap)arm()}).finally(()=>{job=null;if(user?.id===me)paint()});
    return job;
  };
  // في جوالات ما بتقبل إلا بعد لمسة: بنجرب تاني مع أول لمسة في أي مكان
  function arm(){if(armed)return;armed=true;addEventListener('click',()=>{armed=false;autoPush(true)},{once:true,capture:true})}
  const draw=window.pushBox;
  async function paint(){
    await draw();const el=document.getElementById('pushBox');if(!el)return;
    el.querySelector('[onclick^="stopPush()"]')?.setAttribute('onclick','pushOff()');
    if(why&&el.querySelector('.main'))el.insertAdjacentHTML('beforeend',`<p><small>ما رجعت براها. السبب: <span dir="auto" translate="no">${esc(why)}</span></small></p>`);
  }
  // صفحة حسابي بترجّعها كمان، وبتكتب "لحظة" بدل ما تطلب منك تضغط
  window.pushBox=async()=>{
    const el=document.getElementById('pushBox');
    if(el&&may()&&pushOk!==user.id){el.innerHTML='<p>لحظة، بنشغّل الإشعارات...</p>';await autoPush();return paint()}
    return paint();
  };
  window.pushOff=async()=>{flag('push_off','1');flag('push_on','');pushOk='';why='';await stopPush();paint()};
  const start=window.startPush;window.startPush=async btn=>{flag('push_off','');why='';await start(btn);if(user&&pushOwner()===user.id){pushOk=user.id;flag('push_on','1');flag('push_at',String(Date.now()))}};
  // الخروج: بنشيل الجوال من حسابك في السيرفر بس، وبنخلي اشتراك الجوال جاهز للدخول الجاي
  const stop=window.stopPush;window.stopPush=async()=>{
    if(soft)try{
      const sub=await mySub();if(!sub){pushOwner(null);return}
      const {error}=await slow(sb.rpc('drop_push',{p_endpoint:sub.endpoint}),8000);
      if(!error){pushOwner(null);return}
    }catch{}
    return stop(); // لو السيرفر ما رد، بنلغي الاشتراك كله عشان ما تصل إشعارات حسابك لزول تاني
  };
  const out=window.logout;window.logout=async()=>{soft=true;pushOk='';why='';try{if(job)await job;pushOk='';return await out()}finally{soft=false}};
  const count=window.countNotes;window.countNotes=(...a)=>{autoPush();return count(...a)};
  if(user)autoPush();
}
// ===== لوحة الإدارة: كل الأقسام بتتطلب مع بعض، وكل قسم بيظهر أول ما يصل =====
Object.assign(EN,{"المراجعة":"Review","السواقين":"Drivers","الإعدادات":"Settings"});
const ADM=[
  ['backup',()=>backupAdmin()],
  ['wait',()=>{const l=ads.filter(a=>!a.approved&&!a.rejected&&!a.deleted);return '<h2>منتظرة المراجعة</h2>'+(l.map(a=>`<p>${admInfo(a)}<button onclick="show(${a.id})">التفاصيل</button> <button class="main" onclick="reviewAd(${a.id},true)">موافقة</button> <button onclick="reviewAd(${a.id},false)">رفض</button></p>`).join('')||'<p>ما في إعلانات منتظرة.</p>')},1],
  ['want',()=>wantAdmin()],['star',()=>starAdmin()],['market',()=>marketAdmin()],['drive',()=>transportAdmin()],
  ['report',()=>reportSection(),1],['banned',()=>bannedSection(),1],['deed',()=>deedSection(),1],['debt',()=>debtSection()],
  ['fee',paid=>{const l=ads.filter(a=>a.status==='تم البيع'||a.status==='تم التأجير');return '<h2>العمولة</h2>'+(l.map(a=>`<p>${admInfo(a)}${esc(a.status)}، العمولة: <span class="price">${money(fee(a.price,rate(a)))}</span> (${rate(a)}%) ${paid.has(a.id)?'تم التحصيل':`<button onclick="markPaid(${a.id})">تم التحصيل</button>`}</p>`).join('')||'<p>ما في إعلانات تم بيعها أو تأجيرها.</p>')},1],
  ['bank',async()=>`<h2>حساب استلام العمولة</h2><form onsubmit="saveBank(event)"><label>اسم البنك ورقم الحساب واسم صاحبه<textarea name="bank" rows="3">${esc(await getBank())}</textarea></label><button class="main">حفظ</button></form>`],
  ['push',()=>pushAdmin()],['banner',()=>bannerAdmin()],['chat',()=>typeof chAdmin==='function'?chAdmin():'']];
const admInfo=a=>`<b translate="no">${esc(a.title)}</b>${a.deleted?' (حذفه المعلن)':''}${a.edited_at?' <span class="tag">✏️ معدّل</span>':''}<br>${a.price_was&&Number(a.price_was)!==Number(a.price)?`<small>السعر الأول: ${money(a.price_was)}</small><br>`:''}${esc(label(a))}، ${esc(a.city)}، ${money(a.price)}<br>المعلن: <bdi dir="ltr">${esc(a.phone)}</bdi><br>`;
async function openAdmin(){
  // لو اللوحة مفتوحة أصلاً، بنحدّث الأقسام في مكانها وما بنرجعك لأول الصفحة
  const open_=document.getElementById('adm'),t=open_?turn:++turn;dirty();
  if(!open_){
    app.innerHTML=`<button onclick="go('home')">رجوع</button><h2>🛠️ لوحة الإدارة</h2><div class="cats">${[['wait','المراجعة'],['market','المتاجر'],['drive','السواقين'],['report','البلاغات'],['fee','العمولة'],['bank','الإعدادات']].map(([k,l])=>`<button onclick="document.getElementById('adm-${k}').scrollIntoView({behavior:'smooth'})">${l}</button>`).join('')}</div><div id="adm">${ADM.map(([k])=>`<section id="adm-${k}" style="scroll-margin-top:12px">${k==='wait'?'<p>جاري التحميل...</p>':''}</section>`).join('')}</div>`;scrollTo(0,0);
  }
  const base=Promise.all([sb.from('listings').select('*').order('id'),sb.from('commissions').select('*')]).then(([l,c])=>{
    if(l.error||c.error)throw l.error||c.error;if(t===turn)ads=l.data;return new Set(c.data.map(x=>x.listing_id))});
  await Promise.all(ADM.map(async([k,draw,needs])=>{
    let h;try{const paid=needs?await base:null;if(t!==turn)return;h=await draw(paid)}catch(e){h=`<p>${esc(e.message)}</p>`}
    const el=document.getElementById('adm-'+k);if(t===turn&&el&&el.innerHTML!==h)el.innerHTML=h||'';
  }));
}
// ===== الملخص =====
function shopHome(d,m){
  const o=mkMine.orders.filter(o=>o.status==='جديد').length,low=mkMine.products.filter(isLow),debt=mkMine.debts.reduce((n,x)=>n+x.total-x.paid,0);
  return `<div class="stats">${mkStat('مبيعات اليوم',money(d.online.total+d.store.total))}${mkStat('مبيعات الشهر',money(m.online.total+m.store.total))}${mkStat('صافي ربح الشهر',money(mkNet(m)),mkNet(m)<0?'neg':'price2')}${mkStat('ديون على الزبائن',money(debt))}</div>
  ${o?`<button class="gold wide" onclick="myShop('orders')">طلبات جديدة منتظرة: ${o}</button>`:''}
  <div class="menu mk3"><button onclick="productForm()">➕ أضف منتج</button><button onclick="myShop('sell')">🛒 سجّل بيع</button><button onclick="expenseForm()">💰 سجّل مصروف</button></div>
  ${mkMine.products.length?`<h2>بضاعة قربت تخلص</h2>${low.slice(0,20).map(p=>`<div class="mkline">${mkPic(p.photos[0])}<span><b translate="no">${esc(p.name)}</b><small>${p.stock?`المتوفر: ${p.stock}`:'خلص'}</small></span><span><button onclick="stockForm(${p.id})">زيد الكمية</button></span></div>`).join('')||'<p>✓ كل البضاعة متوفرة.</p>'}`:'<p>ابدأ بإضافة منتجاتك، واكتب سعر الشراء عشان التطبيق يحسب ليك الربح.</p>'}
  ${topList(m.top,'الأكثر مبيعاً الشهر دا')}`;
}
const topList=(list,title)=>list.length?`<h2>${title}</h2>${box(`<table class="mkt"><tr><th>المنتج</th><th>العدد</th><th>المبلغ</th></tr>${list.map(x=>`<tr><td translate="no">${esc(x.name)}</td><td>${mkNum(x.q)}</td><td>${money(x.total)}</td></tr>`).join('')}</table>`)}`:'';
// ===== البضاعة =====
function shopStock(el){
  const ps=mkMine.products,sum=f=>ps.reduce((n,p)=>n+f(p),0),cats=[...new Set(ps.map(p=>p.cat))];
  if(!cats.includes(mkInv.cat))mkInv.cat='';
  el.innerHTML=`<button class="gold wide" onclick="productForm()">➕ أضف منتج</button>
  <div class="stats">${mkStat('عدد المنتجات',mkNum(ps.length))}${mkStat('عدد القطع في المخزن',mkNum(sum(p=>p.stock)))}${mkStat('قيمة البضاعة بسعر الشراء',money(sum(p=>p.stock*(p.cost||0))))}${mkStat('قيمة البضاعة بسعر البيع',money(sum(p=>p.stock*p.price)))}</div>
  ${ps.some(p=>p.cost==null)?'<p>⚠️ <small>في منتجات ما مكتوب سعر شرائها، فالربح ما هيكون مضبوط.</small></p>':''}
  ${cats.length?box(`<table class="mkt"><tr><th>النوع</th><th>المنتجات</th><th>القطع</th><th>اتباع</th></tr>${cats.map(c=>{const l=ps.filter(p=>p.cat===c);return `<tr><td>${esc(c)}</td><td>${l.length}</td><td>${mkNum(l.reduce((n,p)=>n+p.stock,0))}</td><td>${mkNum(l.reduce((n,p)=>n+p.sold,0))}</td></tr>`}).join('')}</table>`):''}
  <div class="search"><input style="grid-column:1/-1" type="search" aria-label="كلمة البحث" placeholder="ابحث في بضاعتك" value="${esc(mkInv.q)}" oninput="mkInv.q=this.value;stockList()"><select style="grid-column:auto" aria-label="النوع" onchange="mkInv.cat=this.value;stockList()"><option value="">كل الأنواع</option>${pick(cats,mkInv.cat)}</select>
  <select style="grid-column:auto" aria-label="الحالة" onchange="mkInv.f=this.value;stockList()">${[['','كل البضاعة'],['low','قربت تخلص'],['out','خلصت'],['hidden','مخفية'],['best','الأكثر مبيعاً']].map(([v,l])=>`<option value="${v}" ${v===mkInv.f?'selected':''}>${l}</option>`).join('')}</select></div><div id="stockList"></div>`;
  stockList();
}
function stockList(){
  const f=mkInv;let l=mkMine.products.filter(p=>(!f.cat||p.cat===f.cat)&&(!f.q||norm(p.name+' '+p.about).includes(norm(f.q).trim()))&&(f.f==='low'?isLow(p)&&p.stock:f.f==='out'?!p.stock:f.f==='hidden'?p.hidden||p.removed:true));
  if(f.f==='best')l=[...l].sort((a,b)=>b.sold-a.sold);
  document.getElementById('stockList').innerHTML=l.map(p=>`<div class="mkline">${mkPic(p.photos[0])}<span><b translate="no">${esc(p.name)}</b><small>${esc(p.cat)}</small><small>سعر البيع: ${money(p.price)}</small><small>${p.cost==null?'سعر الشراء ما مكتوب':`سعر الشراء: ${money(p.cost)}`}</small><small class="${isLow(p)?'neg':''}">${p.stock?`المتوفر: ${p.stock}`:'خلص'}</small><small>اتباع: ${mkNum(p.sold)}</small>${p.removed?'<small>أوقفته الإدارة</small>':p.hidden?'<small>مخفي</small>':''}</span><span class="mkbtns"><button class="main" onclick="stockForm(${p.id})">الكمية</button>${p.removed?'':`<button onclick="productForm(${p.id})">تعديل</button><button onclick="productAct(${p.id},'${p.hidden?'show':'hide'}')">${p.hidden?'إظهار':'إخفاء'}</button><button class="danger" onclick="productAct(${p.id},'delete')">حذف</button>`}</span></div>`).join('')||(mkMine.products.length?'<p>ما في بضاعة بالاختيار دا.</p>':'<p>ما في منتجات لسه.</p>');
}
async function stockForm(id){
  const p=mkMine.products.find(p=>p.id===id),t=++turn;
  app.innerHTML=`${mkBack("myShop('products')")}<h2>كمية المنتج</h2><div class="head"><b translate="no">${esc(p.name)}</b><p>المتوفر: <b class="price" translate="no">${p.stock}</b></p></div>
  <form onsubmit="saveStock(event,${id})"><label>الحصل شنو؟<select name="why" onchange="stockWhy(this.form)">${options(Object.keys(WHYS))}</select></label>
  <label><span id="stockQ">العدد</span><input name="n" type="number" min="1" max="100000" inputmode="numeric" required></label>
  <label id="stockCost">سعر شراء القطعة بالجنيه (اختياري)<input name="cost" type="number" min="0" step="any" inputmode="decimal" value="${esc(p.cost)}"></label><button class="main wide">حفظ</button></form>
  <h2>حركة المنتج</h2><div id="moves"><p>جاري التحميل...</p></div>`;scrollTo(0,0);
  const {data,error}=await sb.rpc('my_stock_moves',{p_id:id});const el=document.getElementById('moves');if(t!==turn||!el)return;
  if(error){el.firstElementChild.textContent=arabicMk(error.message);return}
  el.innerHTML=data.length?box(`<table class="mkt"><tr><th>التاريخ</th><th>الحركة</th><th>العدد</th><th>الباقي</th></tr>${data.map(x=>`<tr><td>${day(x.at)}</td><td>${esc(x.why)}</td><td class="${x.change<0?'neg':'price2'}"><bdi dir="ltr">${x.change>0?'+':''}${x.change}</bdi></td><td>${x.after}</td></tr>`).join('')}</table>`):'<p>ما في حركة مسجلة لسه.</p>';
}
function stockWhy(f){
  const count=f.why.value==='جرد';f.n.min=count?0:1;
  document.getElementById('stockQ').textContent=count?'العدد الموجود فعلاً في المحل':'العدد';
  document.getElementById('stockCost').hidden=f.why.value!=='بضاعة جديدة';
}
async function saveStock(e,id){
  e.preventDefault();const f=e.target.elements,btn=e.submitter,why=f.why.value,p=mkMine.products.find(p=>p.id===id),n=Number(f.n.value),change=why==='جرد'?n-p.stock:n*WHYS[why];
  if(!change)return alert('العدد مطابق، ما في تغيير');
  btn.disabled=true;
  if(!await mkRun('stock_change',{p_id:id,p_change:change,p_why:why,p_cost:why==='بضاعة جديدة'&&f.cost.value!==''?Number(f.cost.value):null},()=>myShop('products')))btn.disabled=false;
}
function productForm(id){
  const p=mkMine.products.find(p=>p.id===id)||{};mkEdit=p;edPics=(p.photos||[]).map(path=>({path}));turn++;
  app.innerHTML=`${mkBack("myShop('products')")}<h2>${id?'تعديل المنتج':'منتج جديد'}</h2><form onsubmit="saveProduct(event)"><b>صور المنتج</b><div id="edPics" class="pics"></div>
  <label>أضف صور (من 1 إلى 6)<input name="pics" type="file" accept="image/*" multiple onchange="addPics(this)"></label>
  <label>اسم المنتج<input name="name" minlength="2" maxlength="120" value="${esc(p.name)}" required></label>
  <label>التصنيف<select name="cat" required><option value="">اختر</option>${pick(MCATS,p.cat)}</select></label>
  <label>سعر البيع بالجنيه<input name="price" type="number" min="1" step="any" inputmode="decimal" value="${esc(p.price)}" required></label>
  <label>سعر شراء القطعة بالجنيه (بيظهر ليك بس)<input name="cost" type="number" min="0" step="any" inputmode="decimal" value="${esc(p.cost)}"></label>
  <label>الكمية المتوفرة<input name="stock" type="number" min="0" max="100000" inputmode="numeric" value="${esc(p.stock??1)}" required></label>
  <label>نبهني لما الكمية تصل<input name="low" type="number" min="0" max="100000" inputmode="numeric" value="${esc(p.low_at??3)}" required></label>
  <label>وصف ومواصفات<textarea name="about" maxlength="2000">${esc(p.about)}</textarea></label><button class="main wide">حفظ</button></form>`;drawPics();scrollTo(0,0);
}
async function saveProduct(e){
  e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),btn=e.submitter;
  if(!edPics.length)return alert('أضف صورة واحدة على الأقل');
  const fail=m=>{btn.disabled=false;btn.textContent='حفظ';alert(m)};btn.disabled=true;btn.textContent='جاري الحفظ...';
  try{for(const p of edPics)if(!p.path)p.path=await upPhoto(p.file)}catch(err){return fail('تعذر رفع الصورة: '+err.message)}
  const photos=edPics.map(p=>p.path);
  const {error}=await sb.rpc('save_product',{p_id:mkEdit.id??null,p_name:f.name,p_about:f.about,p_cat:f.cat,p_price:Number(f.price),p_stock:Number(f.stock),p_photos:photos,p_cost:f.cost===''?null:Number(f.cost),p_low:Number(f.low),p_seen:mkEdit.id?mkEdit.stock:null});
  if(error)return fail(arabicMk(error.message));
  await dropPics((mkEdit.photos||[]).filter(p=>!photos.includes(p)));myShop('products');
}
// ===== البيع من المحل =====
function shopSell(el){
  for(const k in mkSale){const p=mkMine.products.find(p=>p.id===Number(k));p?.stock?mkSale[k]=Math.min(mkSale[k],p.stock):delete mkSale[k]}
  el.innerHTML=`<p><small>سجّل هنا البيع المباشر في محلك. الكمية بتنقص براها، وما عليه عمولة لأن الزبون ما جا من التطبيق.</small></p>
  <input type="search" aria-label="كلمة البحث" placeholder="ابحث في بضاعتك" style="width:100%" oninput="sellList(this.value)"><div id="sellList"></div>
  <form onsubmit="saveSale(event)" style="margin-top:12px"><div id="sellBox"></div>
  <label>تخفيض بالجنيه (اختياري)<input name="discount" type="number" min="0" step="any" inputmode="decimal" oninput="sellBox()"></label>
  <label>الدفع<select name="how" onchange="sellBox()"><option value="full">دفع كامل</option><option value="debt">دين، أو دفع جزء</option></select></label>
  <div id="debtBox" hidden><label>المبلغ المدفوع هسي<input name="paid" type="number" min="0" step="any" inputmode="decimal" value="0"></label></div>
  <label><span id="custText">اسم الزبون (اختياري)</span><input name="customer" maxlength="60"></label>
  <label>رقم الزبون (اختياري)<input name="phone" type="tel" maxlength="20"></label>
  <label>ملاحظات (اختياري)<input name="note" maxlength="200"></label>
  <button class="gold wide">سجّل البيع</button></form>
  ${mkMine.sales.length?'<h2>آخر الفواتير</h2>'+mkMine.sales.map(saleBox).join(''):''}`;
  sellList('');sellBox();
}
function sellList(q){
  const l=mkMine.products.filter(p=>p.stock&&(!q||norm(p.name).includes(norm(q).trim())));
  document.getElementById('sellList').innerHTML=l.slice(0,8).map(p=>`<div class="mkline">${mkPic(p.photos[0])}<span><b translate="no">${esc(p.name)}</b><small>${money(p.price)}</small><small>المتوفر: ${p.stock}</small></span><span><button class="main" onclick="sellQ(${p.id},1)">اختار</button></span></div>`).join('')||'<p>ما في بضاعة بالاختيار دا.</p>';
}
function sellQ(id,n){
  const p=mkMine.products.find(p=>p.id===id),q=(mkSale[id]||0)+n;
  if(q>p.stock)return alert('دي كل الكمية المتوفرة');
  q>0?mkSale[id]=q:delete mkSale[id];sellBox();
}
const sellSum=()=>Object.entries(mkSale).reduce((n,[id,q])=>n+mkMine.products.find(p=>p.id===Number(id)).price*q,0);
function sellBox(){
  const el=document.getElementById('sellBox'),f=el.closest('form').elements,debt=f.how.value==='debt';
  document.getElementById('debtBox').hidden=!debt;f.customer.required=debt;document.getElementById('custText').textContent=debt?'اسم الزبون':'اسم الزبون (اختياري)';
  el.innerHTML='<b>الفاتورة</b>'+(Object.entries(mkSale).map(([id,q])=>{const p=mkMine.products.find(p=>p.id===Number(id));return `<div class="mkline"><span style="flex:1"><b translate="no">${esc(p.name)}</b><small>${money(p.price*q)}</small></span><span class="mkq"><button type="button" aria-label="نقص" onclick="sellQ(${p.id},-1)">−</button><b>${q}</b><button type="button" aria-label="زيد" onclick="sellQ(${p.id},1)">+</button></span></div>`}).join('')||'<p><small>اختار البضاعة من القائمة فوق.</small></p>')+`<p>المجموع: <b class="price">${money(Math.max(0,sellSum()-Number(f.discount.value||0)))}</b></p>`;
}
async function saveSale(e){
  e.preventDefault();const f=e.target.elements,btn=e.submitter,items=Object.entries(mkSale).map(([id,q])=>({id:Number(id),q})),d=Number(f.discount.value||0),total=sellSum()-d;
  if(!items.length)return alert('اختار منتج واحد على الأقل');if(total<0)return alert('التخفيض ما صحيح');
  btn.disabled=true;
  if(!await mkRun('shop_sell',{p_items:items,p_discount:d,p_paid:f.how.value==='debt'?Number(f.paid.value||0):total,p_customer:f.customer.value,p_phone:f.phone.value,p_note:f.note.value,p_total:total},()=>{mkSale={};alert('تم تسجيل البيع');return myShop('sell')}))btn.disabled=false;
}
const billText=x=>[mkMine.shop.name,`${tr('فاتورة رقم')} ${x.id}`,...x.items.map(i=>`${i.name} × ${i.q} = ${money(i.price*i.q)}`),...(x.discount>0?[`${tr('تخفيض')}: ${money(x.discount)}`]:[]),`${tr('المجموع')}: ${money(x.total)}`,...(x.paid<x.total?[`${tr('المدفوع')}: ${money(x.paid)}`,`${tr('الباقي')}: ${money(x.total-x.paid)}`]:[])].join('\n');
const billLink=x=>(x.phone?wa(x.phone):'https://wa.me/')+'?text='+encodeURIComponent(billText(x));
const saleBox=x=>box(`<b>فاتورة رقم: ${x.id}</b> <small>${day(x.at)}</small>${x.cancelled?' <b class="neg">ملغي</b>':''}<br>${x.items.map(i=>`<span translate="no">${esc(i.name)}</span> × ${i.q} <small>${money(i.price*i.q)}</small>`).join('<br>')}${x.discount>0?`<br>تخفيض: ${money(x.discount)}`:''}<br>المجموع: <b class="price">${money(x.total)}</b>${x.customer?`<br>الزبون: <span translate="no">${esc(x.customer)}</span>`:''}${!x.cancelled&&x.paid<x.total?`<br>الباقي: <b class="neg">${money(x.total-x.paid)}</b>`:''}
  ${x.cancelled?'':`<div class="contact"><a class="btn" target="_blank" rel="noopener" href="${esc(billLink(x))}">📤 أرسل الفاتورة</a><button class="danger" onclick="cancelSale(${x.id})">إلغاء الفاتورة</button></div>`}`);
const cancelSale=id=>confirm('تلغي الفاتورة؟ البضاعة بترجع للمخزن.')&&mkRun('sale_cancel',{p_id:id},()=>myShop());
function payDebtOf(id){
  const x=mkMine.debts.find(x=>x.id===id),v=prompt(`${tr('الباقي')}: ${money(x.total-x.paid)}\n${tr('الزبون دفع كم؟')}`,x.total-x.paid);
  if(v===null)return;const n=Number(v);if(!(n>0))return alert('اكتب رقم صحيح');mkRun('sale_pay',{p_id:id,p_amount:n},()=>myShop('money'));
}
// ===== الحسابات =====
function shopMoney(a){
  const [x,y]=mkDates||mkRange(mkPer),row=(l,v,c='')=>`<tr class="${c}"><td>${l}</td><td><bdi>${v}</bdi></td></tr>`,minus=v=>(v?'− ':'')+money(v),net=mkNet(a),debts=mkMine.debts;
  return `<div class="cats">${[['today','اليوم'],['week','آخر 7 أيام'],['month','الشهر دا'],['last','الشهر الفات'],['year','السنة دي']].map(([k,l])=>`<button aria-pressed="${!mkDates&&mkPer===k}" onclick="mkDates=null;mkPer='${k}';myShop('money')">${l}</button>`).join('')}</div>
  <form onsubmit="event.preventDefault();mkDates=[this.a.value,this.b.value];myShop('money')" class="mkdates"><label>من<input type="date" name="a" value="${x}" required></label><label>إلى<input type="date" name="b" value="${y}" required></label><button>عرض</button></form>
  ${box(`<table class="mkt">${row(`مبيعات التطبيق (${a.online.n})`,money(a.online.total))}${row(`مبيعات المحل (${a.store.n})`,money(a.store.total))}${row('إجمالي المبيعات',money(a.online.total+a.store.total),'sum')}${row('سعر شراء البضاعة المباعة',minus(a.online.cost+a.store.cost))}${row('عمولة حوش',minus(a.online.fee))}${row('المصروفات',minus(a.spent))}${row('التالف وفرق الجرد',a.loss<0?'+ '+money(-a.loss):minus(a.loss))}${row(net<0?'خسارة':'صافي الربح',money(Math.abs(net)),'sum '+(net<0?'neg':'price2'))}</table>${a.online.no_cost||a.store.no_cost?'<p>⚠️ <small>في بضاعة اتباعت بدون سعر شراء مكتوب، فالربح الحقيقي أقل من دا.</small></p>':''}`)}
  <div class="contact"><button class="gold" onclick="expenseForm()">💰 سجّل مصروف</button><button onclick="accCsv()">نزّل ملف Excel</button></div>
  <h2>ديون على الزبائن</h2>${debts.length?`<p>المجموع: <b class="price">${money(debts.reduce((n,d)=>n+d.total-d.paid,0))}</b></p>`+debts.map(d=>box(`<b translate="no">${esc(d.customer)}</b> <small>${day(d.at)}</small><br>فاتورة رقم: ${d.id}<br>الباقي: <b class="neg">${money(d.total-d.paid)}</b><br><small>المجموع: ${money(d.total)}</small><div class="contact"><button class="main" onclick="payDebtOf(${d.id})">سجّل دفعة</button><a class="btn" target="_blank" rel="noopener" href="${esc(billLink(d))}">📤 ذكّره في واتساب</a></div>`)).join(''):'<p>✓ ما في ديون.</p>'}
  <h2>المصروفات</h2>${a.expenses.length?box(`<table class="mkt">${a.expenses.map(x=>`<tr><td><b>${esc(x.kind)}</b>${x.note?`<br><small translate="no">${esc(x.note)}</small>`:''}<br><small translate="no">${x.day}</small></td><td>${money(x.amount)}</td><td><button class="danger" onclick="delExpense(${x.id})">حذف</button></td></tr>`).join('')}</table>`):'<p>ما في مصروفات في الفترة دي.</p>'}
  ${topList(a.top,'الأكثر مبيعاً')}`;
}
function expenseForm(){
  turn++;app.innerHTML=`${mkBack('myShop()')}<h2>مصروف جديد</h2><form onsubmit="saveExpense(event)"><label>نوع المصروف<select name="kind">${options(EKINDS)}</select></label><label>المبلغ بالجنيه<input name="amount" type="number" min="1" step="any" inputmode="decimal" required></label><label>التاريخ<input name="day" type="date" value="${mkDay()}" max="${mkDay()}" required></label><label>ملاحظات (اختياري)<input name="note" maxlength="200"></label><p><small>ما تكتب هنا شراء البضاعة ولا عمولة حوش، لأن التطبيق بيحسبهم براهو.</small></p><button class="main wide">حفظ</button></form>`;scrollTo(0,0);
}
async function saveExpense(e){
  e.preventDefault();const f=e.target.elements,btn=e.submitter;btn.disabled=true;
  if(!await mkRun('expense_add',{p_kind:f.kind.value,p_amount:Number(f.amount.value),p_note:f.note.value,p_day:f.day.value},()=>myShop('money')))btn.disabled=false;
}
const delExpense=id=>confirm('تحذف المصروف؟')&&mkRun('expense_delete',{p_id:id},()=>myShop('money'));
function accCsv(){
  // الخلية البتبدا بـ = أو + ممكن Excel يشغّلها كمعادلة، فبنحطها كنص
  const cell=v=>'"'+(typeof v==='string'&&/^[=+\-@\t\r]/.test(v)?"'":'')+String(v??'').replace(/"/g,'""')+'"',d=t=>new Date(t).toLocaleDateString('en-CA',{timeZone:'Africa/Khartoum'});
  const rows=[['النوع','الرقم','التاريخ','الزبون أو الملاحظة','المبلغ','سعر الشراء','العمولة','المدفوع'].map(tr),...mkAcc.rows.map(r=>[tr(r.kind),r.id,d(r.at),r.customer,r.total,r.cost,r.fee,r.paid]),...mkAcc.expenses.map(x=>[tr('مصروف')+': '+tr(x.kind),x.id,x.day,x.note,-x.amount,'','',''])];
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv'})),[x,y]=mkDates||mkRange(mkPer);
  a.href=url;a.download=`sudandar-accounts-${x}-${y}.csv`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
// قسم التواصل في ملف براهو
{const s=document.createElement('script');s.src='/messages.js';document.head.append(s)}
