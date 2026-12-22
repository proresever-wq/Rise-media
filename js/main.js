/* Rise Media site content and behaviour.
   Content lives in the arrays below, each text as {ar, en}. Edit there to change services, work, prices or questions.
   Static page text has its English in data-en attributes in index.html. */
{
const WA = '962782485015';
let lang = 'ar';
try { if (localStorage.getItem('rm-lang') === 'en') lang = 'en'; } catch (e) {}
const T = x => (typeof x === 'string' ? x : x[lang]);

/* Full management stages, A to Z. i = key in ICONS */
const STAGES = [
  {i:'search', t:{ar:'تحليل الصفحة', en:'Page analysis'}, d:{ar:'بنشوف وين صفحتك هسا، وشو اللي موقّفها عن جلب الزباين.', en:'Where your page stands today, and what is stopping it from bringing in customers.'}},
  {i:'user', t:{ar:'تجهيز البروفايل', en:'Profile setup'}, d:{ar:'البايو، الهايلايتس، صورة البروفايل والإعدادات.', en:'Bio, highlights, profile picture and settings.'}},
  {i:'palette', t:{ar:'الهوية والشكل', en:'Identity and look'}, d:{ar:'ألوان وخط وقوالب ثابتة، عشان صفحتك تنعرف من أول نظرة.', en:'Consistent colours, fonts and templates, so your page is recognised at a glance.'}},
  {i:'calendar', t:{ar:'خطة المحتوى', en:'Content plan'}, d:{ar:'شو بننشر كل شهر، ومتى، حسب محلك وزباينك.', en:'What we post each month, and when, built around your shop and customers.'}},
  {i:'image', t:{ar:'تصميم البوستات والريلز', en:'Posts and reels'}, d:{ar:'تصاميم بهوية محلك، وريلز بدون ما توقف شغلك للتصوير.', en:'Designs in your brand, and reels without stopping work for a shoot.'}},
  {i:'send', t:{ar:'الكابشن والجدولة والنشر', en:'Captions and scheduling'}, d:{ar:'كابشن بيبيع، وكل إشي بينزل بوقته.', en:'Captions that sell, and everything goes out on time.'}},
  {i:'chat', t:{ar:'الرد على الزباين', en:'Replying to customers'}, d:{ar:'التعليقات والرسائل، وما في سؤال بيضل بدون رد.', en:'Comments and messages, so no question goes unanswered.'}},
  {i:'mega', t:{ar:'الإعلانات الممولة', en:'Paid ads'}, d:{ar:'حملات على انستغرام وفيسبوك، والميزانية من حسابك.', en:'Instagram and Facebook campaigns, with the budget from your own account.'}},
  {i:'chart', t:{ar:'التقرير والمتابعة', en:'Report and follow-up'}, d:{ar:'تقرير شهري، وبنعدّل الخطة حسب النتائج.', en:'A monthly report, and we adjust the plan to the results.'}}
];

/* Who we work with */
const AUDIENCE = [
  {i:'cup', t:{ar:'كافيهات ومطاعم', en:'Cafés and restaurants'}, d:{ar:'بوستات وريلز لمشروباتك وأكلك ومكانك، بدون يوم تصوير، وإعلانات بتوصل لناس قريبين منك.', en:'Posts and reels of your drinks, food and space, with no photo shoot, and ads that reach people nearby.'}},
  {i:'cross', t:{ar:'عيادات', en:'Clinics'}, d:{ar:'مساعد الحجز، ورد سريع على أسئلة الأسعار والمواعيد، وتذكير قبل الموعد.', en:'The booking assistant, quick answers on prices and appointments, and reminders before each visit.'}},
  {i:'scissors', t:{ar:'صالونات', en:'Salons'}, d:{ar:'رابط حجز بالبايو، وصفحة بتعرض شغلك بشكل مرتب بيقنع الزبونة تحجز.', en:'A booking link in your bio, and a page that shows off your work and convinces clients to book.'}},
  {i:'bag', t:{ar:'محلات وصيدليات وسوبرماركت', en:'Shops, pharmacies, supermarkets'}, d:{ar:'رد تلقائي على الأسعار والموقع والدوام، وعروضك بتوصل لأهل المنطقة.', en:'Auto replies on prices, location and hours, and your offers reach the neighbourhood.'}}
];

const ICONS = {
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.3"/><circle cx="12" cy="7" r="1.3"/><circle cx="16" cy="10" r="1.3"/><path d="M12 21a3 3 0 0 1 0-6h2"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
  send:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4Z"/>',
  chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
  mega:'<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1Z"/><path d="M17 8a5 5 0 0 1 0 8"/>',
  chart:'<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/>',
  cup:'<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 2v3M12 2v3"/>',
  cross:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
  scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
  bag:'<path d="M5 7h14l-1 14H6Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>'
};

const SERVICES = [
  {img:'s1-booking', ex:[{src:'ex-01'},{src:'ex-09a'},{src:'ex-09b'}], t:{ar:'أتمتة الحجوزات للعيادات والصالونات', en:'Booking automation for clinics and salons'}, d:{ar:'الزبون بيحجز لحاله، وإنت ما بتضيّع موعد.', en:'Customers book on their own, and you never miss an appointment.'}, pts:[{ar:'رد تلقائي على انستغرام وواتساب', en:'Auto replies on Instagram and WhatsApp'},{ar:'الزبون بيحجز من رابط بدون مكالمات', en:'Booking from a link, no phone calls'},{ar:'تذكير قبل الموعد', en:'Reminder before the appointment'}]},
  {img:'s2-dm', ex:[{src:'ex-02'}], t:{ar:'رد تلقائي على رسائل انستغرام', en:'Instagram auto replies'}, d:{ar:'لأي محل: ولا رسالة بتضل بدون رد.', en:'For any shop: no message left unanswered.'}, pts:[{ar:'الأسعار والموقع والدوام بثواني', en:'Prices, location and hours in seconds'},{ar:'شغّال حتى وإنت مسكّر', en:'Works even when you are closed'},{ar:'بنجمعلك أرقام الزباين المهتمين', en:'We collect the numbers of interested customers'}]},
  {img:'s3-ads', ex:[{src:'ex-05'},{src:'ex-06'}], t:{ar:'إدارة الإعلانات الممولة', en:'Paid ads management'}, d:{ar:'على انستغرام وفيسبوك، لناس بمنطقتك ممكن يصيروا زباينك.', en:'On Instagram and Facebook, aimed at people in your area who could become your customers.'}, pts:[{ar:'الميزانية من حسابك إنت', en:'The budget stays in your own account'},{ar:'إدارة الحملة 25 دينار بالشهر، أو 20 مع أي خدمة شهرية', en:'Campaign management: 25 JOD a month, or 20 with any monthly service'},{ar:'تقرير كل أسبوع', en:'A report every week'}]},
  {img:'s4-reels', ex:[{video:'reel-example'}], t:{ar:'باقة الريلز', en:'Reels pack'}, d:{ar:'فيديو قصير بيعرّف بمحلك، بدون ما توقف شغلك للتصوير.', en:'A short video that introduces your shop, without stopping work for a shoot.'}, pts:[{ar:'صوت عربي احترافي', en:'Professional Arabic voice-over'},{ar:'بدون يوم تصوير', en:'No filming day'},{ar:'جاهز للنشر على الريلز والستوري', en:'Ready for reels and stories'}]},
  {img:'s5-identity', ex:[{src:'ex-identity'}], own:true, t:{ar:'ترتيب الهوية البصرية', en:'Brand identity cleanup'}, d:{ar:'محلك بيصير إله شكل ثابت بيعرفه الزبون من أول نظرة.', en:'A consistent look customers recognise at first glance.'}, pts:[{ar:'ترتيب شعارك الحالي، مش شعار من الصفر', en:'Your current logo refined, not a new one from scratch'},{ar:'ألوان وخطوط ثابتة', en:'Consistent colours and fonts'},{ar:'قوالب بوستات جاهزة', en:'Ready post templates'},{ar:'قوالب ستوري جاهزة', en:'Ready story templates'}]}
];

const START = [
  {n:{ar:'باقة الافتتاح', en:'Opening pack'}, p:75, m:{ar:'بدل 90 دينار', en:'Instead of 90 JOD'}, d:{ar:'صفحة انستغرام جاهزة، وواتساب بزنس، ومحلك على Google Maps. خلال 7 أيام.', en:'A ready Instagram page, WhatsApp Business, and your shop on Google Maps. Within 7 days.'}},
  {n:{ar:'حزمة تصاميم السوشال', en:'Social design pack'}, p:40, d:{ar:'10 تصاميم بستايل واحد على هوية محلك، مع كابشن لكل تصميم.', en:'10 designs in one style on your brand, with a caption for each.'}},
  {n:{ar:'باقة الريلز', en:'Reels pack'}, p:0, ask:true, d:{ar:'ريلز بصوت عربي وكتابة على الشاشة، بدون يوم تصوير.', en:'Reels with an Arabic voice-over and on-screen text, with no filming day.'}},
  {n:{ar:'تصاميم الإعلانات', en:'Ad designs'}, p:0, ask:true, d:{ar:'3 نسخ لنفس الإعلان عشان تعرف أي وحدة بتجيب رسائل أكثر.', en:'3 versions of the same ad, so you see which one brings more messages.'}},
  {n:{ar:'ترتيب الهوية', en:'Identity cleanup'}, p:80, d:{ar:'نرتب شعارك الحالي ونعطيك ألوان وخطوط وقوالب ثابتة.', en:'We refine your current logo and give you consistent colours, fonts and templates.'}},
  {n:{ar:'تجهيز الصفحة', en:'Page setup'}, p:30, d:{ar:'ترتيب البايو والهايلايتس وصورة البروفايل والإعدادات.', en:'Bio, highlights, profile picture and settings, sorted.'}},
  {n:{ar:'تقرير كامل', en:'Full report'}, p:25, d:{ar:'تحليل مفصّل لصفحتك وشو لازم يتغيّر.', en:'A detailed analysis of your page and what to change.'}},
  {n:{ar:'تجهيز واتساب بزنس', en:'WhatsApp Business setup'}, p:25, d:{ar:'كتالوج، ردود جاهزة، ساعات الدوام والموقع.', en:'Catalogue, quick replies, opening hours and location.'}},
  {n:{ar:'محلك على Google Maps', en:'Your shop on Google Maps'}, p:35, d:{ar:'تجهيز صفحة المحل على الخرائط بالصور والدوام ورقم التواصل.', en:'Your Maps listing set up with photos, hours and contact number.'}},
  {n:{ar:'منيو QR', en:'QR menu'}, p:40, m:{ar:'+ 5 دنانير بالشهر للتعديلات', en:'+ 5 JOD a month for edits'}, d:{ar:'منيو أونلاين بهوية محلك، والزبون بيفتحه من كود على الطاولة.', en:'An online menu in your brand, opened from a code on the table.'}},
  {n:{ar:'منيو QR + Google Maps', en:'QR menu + Google Maps'}, p:55, m:{ar:'+ 15 دينار بالشهر', en:'+ 15 JOD a month'}, d:{ar:'المنيو وصفحة الخرائط مع بعض، ومتابعة شهرية للتقييمات والتعديلات.', en:'The menu and the Maps listing together, with monthly upkeep of reviews and edits.'}},
  {n:{ar:'ردود الصفحة الخفيفة', en:'Light page replies'}, p:40, mo:true, d:{ar:'حدا من فريقنا بيرد على رسائل الخاص بأوقات الدوام.', en:'Someone from our team answers your DMs during working hours.'}},
  {n:{ar:'ردود وطلبات كاملة', en:'Full replies and orders'}, p:90, mo:true, d:{ar:'بنرد على الرسائل، وبنستلم الطلبات وبنتابعها مع الزبون.', en:'We answer messages, take orders and follow them up with the customer.'}},
  {n:{ar:'بطاقة ختم رقمية للكافيهات', en:'Digital stamp card for cafés'}, p:0, d:{ar:'بطاقة ولاء على موبايل الزبون: كل فنجان ختم، والمكافأة بتوصله لحاله.', en:'A loyalty card on the customer\'s phone: a stamp per cup, and the reward arrives on its own.'}}
];

const PLANS = [
  {n:'Basic', p:50, items:[{ar:'فيسبوك أو انستغرام', en:'Facebook or Instagram'},{ar:'خطة شهرية بتوافق عليها', en:'A monthly plan you approve'},{ar:'8 تصاميم + ريل واحد بالشهر', en:'8 designs + 1 reel a month'},{ar:'كتابة الكابشن والجدولة', en:'Captions and scheduling'},{ar:'تقرير شهري مختصر', en:'Short monthly report'}]},
  {n:'Business', p:90, hot:true, items:[{ar:'فيسبوك + انستغرام', en:'Facebook + Instagram'},{ar:'خطة شهرية بتوافق عليها', en:'A monthly plan you approve'},{ar:'12 تصميم + 3 ريلز', en:'12 designs + 3 reels'},{ar:'كتابة الكابشن والجدولة', en:'Captions and scheduling'},{ar:'الرد على التعليقات + رد تلقائي بالخاص', en:'Comment replies + automatic DM replies'},{ar:'إدارة حملة إعلانية وحدة', en:'One ad campaign managed'},{ar:'تقرير شهري مفصّل', en:'Detailed monthly report'}]},
  {n:'Premium', p:150, items:[{ar:'فيس + انستا + واتساب بزنس', en:'Facebook + Instagram + WhatsApp Business'},{ar:'خطة شهرية بتوافق عليها', en:'A monthly plan you approve'},{ar:'20 تصميم + 6 ريلز + ستوري يومي', en:'20 designs + 6 reels + daily stories'},{ar:'كتابة الكابشن والجدولة', en:'Captions and scheduling'},{ar:'الرد على التعليقات + رد تلقائي بالخاص', en:'Comment replies + automatic DM replies'},{ar:'إدارة لحد 3 حملات', en:'Up to 3 ad campaigns managed'},{ar:'تقرير مفصّل + اجتماع', en:'Detailed report + a meeting'}]}
];

const FAQ = [
  {q:{ar:'التحليل المجاني بالزبط شو هو؟', en:'What exactly is the free analysis?'}, a:{ar:'بتبعتلنا رابط صفحتك على الواتساب، وخلال 24 ساعة بنبعتلك شو اللي لازم يتغيّر فيها عشان تجيب زباين.', en:'Send us your page link on WhatsApp, and within 24 hours we tell you what needs to change for it to bring in customers.'}},
  {q:{ar:'لازم أشترك شهري؟', en:'Do I need a monthly plan?'}, a:{ar:'لا. في خدمات لمرة وحدة زي باقة الافتتاح أو حزمة التصاميم أو ترتيب الهوية، والباقات الشهرية إلها إذا بدك الصفحة كلها علينا.', en:'No. There are one-time services like the opening pack, the design pack or an identity cleanup. Monthly packages are for when you want us to run the whole page.'}},
  {q:{ar:'ميزانية الإعلان من ضمن السعر؟', en:'Is the ad budget included?'}, a:{ar:'لا، ميزانية الإعلان الممول على صاحب المحل ومن حسابه. إحنا بنديرها بـ 25 دينار بالشهر للحملة، أو 20 إذا معها أي خدمة شهرية، وبنبعتلك تقرير.', en:'No. The ad budget is paid by the shop owner from their own account. We manage the campaign for 25 JOD a month, or 20 with any other monthly service, and send you a report.'}},
  {q:{ar:'إمتى بنبلش، وبشوف الشغل قبل ما ينزل؟', en:'When do you start, and do I see the work first?'}, a:{ar:'بنبلش خلال يومين من الاتفاق، وكل بوست وريل بتشوفه وبتوافق عليه قبل النشر.', en:'We start within two days of agreeing, and you see and approve every post and reel before it goes live.'}},
  {q:{ar:'كيف بدفع؟', en:'How do I pay?'}, a:{ar:'الدفع مقدماً عن طريق كليك أو زين كاش أو أورنج موني.', en:'In advance, by CliQ, Zain Cash or Orange Money.'}}
];

const MSG = {
  hello:{ar:'مرحبا Rise Media', en:'Hi Rise Media'},
  svc:{ar:'مرحبا، بدي أسأل عن خدمة ', en:'Hi, I have a question about '},
  plan:{ar:'مرحبا، بدي أسأل عن باقة ', en:"Hi, I'd like to ask about the package: "}
};
const UI = {
  ask:{ar:'اسأل عن هاي الخدمة', en:'Ask about this service'},
  want:{ar:'بدي هاي الباقة', en:'I want this package'},
  popular:{ar:'الأكثر طلباً', en:'Most popular'},
  jod:{ar:'دينار', en:'JOD'}, month:{ar:'دينار/شهر', en:'JOD/month'},
  reel:{ar:'غلاف ريل: ', en:'Reel cover: '},
  ex:{ar:'شوف مثال', en:'See an example'},
  exTag:{ar:'مثال توضيحي', en:'Illustrative example'},
  exNote:{ar:'هاد مثال توضيحي من Rise Media. المحلات والأسماء والأرقام فيه مش حقيقية، ومش شغل لزبون.', en:'This is an illustrative example by Rise Media. The shops, names and numbers in it are not real, and it is not client work.'},
  exOwn:{ar:'مثال من هوية Rise Media نفسها، مش شغل لزبون.', en:'An example from Rise Media\'s own identity, not client work.'},
  fLink:{ar:'اكتب رابط صفحتك أو اسمها على انستغرام', en:'Enter your page link or Instagram handle'},
  fPhone:{ar:'اكتب رقم واتساب صحيح، مثل 0791234567', en:'Enter a valid WhatsApp number, e.g. 0791234567'},
  fOpen:{ar:'جهّزنا الرسالة على واتساب، بس اضغط إرسال هناك.', en:'Your message is ready in WhatsApp, just press send there.'},
  fReq:{ar:'مرحبا، بدي تحليل مجاني لصفحتي.\nرابط الصفحة: ', en:"Hi, I'd like a free page analysis.\nPage link: "},
  fNum:{ar:'\nرقم الواتساب: ', en:'\nWhatsApp number: '},
  perShop:{ar:'السعر حسب المحل', en:'Priced per shop'},
  askPrice:{ar:'اسأل عن السعر', en:'Ask for the price'},
  title:{ar:'Rise Media | تسويق ومحتوى سوشال ميديا للمشاريع', en:'Rise Media | Social media marketing and content'}
};

const wa = msg => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg || T(MSG.hello));
const $ = id => document.getElementById(id);
const svg = k => `<svg aria-hidden="true" viewBox="0 0 24 24">${ICONS[k]}</svg>`;

function render() {
  $('stages').innerHTML = STAGES.map((st, i) => `
    <li class="stage-item reveal on"><span class="ico">${svg(st.i)}</span><span class="step-n">${String(i + 1).padStart(2, '0')}</span>
    <h3>${T(st.t)}</h3><p>${T(st.d)}</p></li>`).join('');

  $('aud').innerHTML = AUDIENCE.map(a => `
    <article class="aud-card reveal on"><span class="ico">${svg(a.i)}</span><h3>${T(a.t)}</h3><p>${T(a.d)}</p></article>`).join('');

  $('svc').innerHTML = SERVICES.map((s, i) => `
    <article class="tile reveal on${i < 2 ? ' big' : ''}">
      <div class="pic"><img src="assets/img/${s.img}.webp" alt="${T(s.t)}" width="560" height="700" loading="lazy"></div>
      <div class="txt"><span class="num">${i + 1}</span><h3>${T(s.t)}</h3><p>${T(s.d)}</p>
        <ul>${s.pts.map(x => `<li>${T(x)}</li>`).join('')}</ul>
        <div class="tile-acts"><button type="button" class="ex-btn" data-ex="${i}">${svg('eye')}${T(UI.ex)}</button>
        <a class="link" target="_blank" rel="noopener" href="${wa(T(MSG.svc) + T(s.t))}">${T(UI.ask)}</a></div></div>
    </article>`).join('');


  $('start').innerHTML = START.map(s => `
    <div class="price reveal on"><div class="n">${T(s.n)}</div>${s.p ? `<div class="p">${s.p} <small>${T(s.mo ? UI.month : UI.jod)}</small></div>` : `<div class="p ask">${T(s.ask ? UI.askPrice : UI.perShop)}</div>`}${s.m ? `<p class="m">${T(s.m)}</p>` : ''}<p>${T(s.d)}</p></div>`).join('');

  $('plans').innerHTML = PLANS.map(p => `
    <div class="price reveal on${p.hot ? ' hot' : ''}">${p.hot ? `<span class="badge">${T(UI.popular)}</span>` : ''}
      <div class="n ltr">${p.n}</div><div class="p">${p.p} <small>${T(UI.month)}</small></div>
      <ul>${p.items.map(x => `<li>${T(x)}</li>`).join('')}</ul>
      <a class="btn ${p.hot ? 'wa' : 'ghost'}" target="_blank" rel="noopener" href="${wa(T(MSG.plan) + p.n)}">${T(UI.want)}</a>
    </div>`).join('');

  $('faqs').innerHTML = FAQ.map(f => `<details><summary>${T(f.q)}</summary><p>${T(f.a)}</p></details>`).join('');
}

/* Language: swap static text (data-en / saved Arabic), direction, title, WhatsApp messages */
function setLang(l) {
  lang = l;
  const root = document.documentElement;
  root.lang = l; root.dir = l === 'en' ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;
    el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.ar;
  });
  document.title = T(UI.title);
  const b = $('lang'); b.textContent = l === 'en' ? 'عربي' : 'EN'; b.setAttribute('aria-label', l === 'en' ? 'التبديل للعربي' : 'Switch to English');
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = wa(l === 'en' ? (a.dataset.msgEn || '') : (a.dataset.msg || ''));
    a.target = '_blank'; a.rel = 'noopener';
  });
  render();
  try { localStorage.setItem('rm-lang', l); } catch (e) {}
}
$('lang').addEventListener('click', () => setLang(lang === 'en' ? 'ar' : 'en'));

/* "See an example" viewer: every sample is labelled as an illustrative example */
const box = $('exbox');
function openEx(i) {
  const sv = SERVICES[i];
  $('ex-title').textContent = T(sv.t);
  $('ex-tag').textContent = T(UI.exTag);
  $('ex-note').textContent = sv.own ? T(UI.exOwn) : T(UI.exNote);
  $('ex-body').innerHTML = sv.ex.map(x => x.video
    ? `<video src="assets/video/${x.video}.mp4" controls playsinline preload="metadata"></video>`
    : `<img src="assets/img/${x.src}.webp" alt="${T(UI.exTag)}: ${T(sv.t)}" loading="lazy">`).join('');
  if (box.showModal) box.showModal(); else box.setAttribute('open', '');
  document.body.classList.add('noscroll');
}
function closeEx() {
  box.querySelectorAll('video').forEach(v => v.pause());
  if (box.close) box.close(); else box.removeAttribute('open');
  document.body.classList.remove('noscroll');
}
$('svc').addEventListener('click', e => { const b = e.target.closest('[data-ex]'); if (b) openEx(+b.dataset.ex); });
$('ex-close').addEventListener('click', closeEx);
box.addEventListener('click', e => { if (e.target === box) closeEx(); });
box.addEventListener('close', () => { box.querySelectorAll('video').forEach(v => v.pause()); document.body.classList.remove('noscroll'); });

/* Free analysis form: two fields.
   Each request is saved as a row in the Google Sheet
   "Rise Media - طلبات التحليل المجاني" through a Zapier catch hook (see README),
   then WhatsApp opens with both values filled in. */
const SHEET_URL = 'https://hooks.zapier.com/hooks/catch/29695507/Cw8e7tDE4LyS8RzAR/';
const form = $('free-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const link = form.page.value.trim();
  const phone = form.phone.value.replace(/[^\d+]/g, '');
  const err = $('f-err'), ok = $('f-ok');
  err.textContent = ''; ok.hidden = true;
  if (link.length < 3) { err.textContent = T(UI.fLink); form.page.focus(); return; }
  if (!/^(\+?962|00962|0)?7[789]\d{7}$/.test(phone) && !/^\+?\d{9,15}$/.test(phone)) { err.textContent = T(UI.fPhone); form.phone.focus(); return; }
  if (SHEET_URL) {
    const fd = new FormData(); fd.append('page', link); fd.append('phone', phone); fd.append('lang', lang); fd.append('time', new Date().toISOString());
    fetch(SHEET_URL, {method: 'POST', mode: 'no-cors', keepalive: true, body: fd}).catch(() => {});
  }
  const url = wa(T(UI.fReq) + link + T(UI.fNum) + phone);
  const a = $('f-wa'); a.href = url;
  ok.hidden = false; $('f-ok-t').textContent = T(UI.fOpen);
  try { window.open(url, '_blank', 'noopener'); } catch (x) {}
});

setLang(lang);

/* Reveal sections as they scroll in (rendered cards are already visible) */
const items = document.querySelectorAll('.reveal:not(.on)');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), {threshold: .12});
  items.forEach(el => io.observe(el));
} else items.forEach(el => el.classList.add('on'));

/* Latest reels. Zapier adds a row (permalink, ...) to the Google Sheet
   "Rise Media - ريلز الموقع" each time a reel is posted on @risemedia.jo.
   The sheet is readable by link, so the page reads it here; newest row = newest reel.
   LR_FALLBACK is used only if the sheet can't be read. */
const LR_SHEET = '1xxNwwGYzr_p0Mx3l4JwtUc-WJ_S2vubHPVFcEKjFi68';
const LR_MAX = 8;
const LR_FALLBACK = ['DhGCQeSwtXa', 'DhA4zu0yvRI', 'Dg7vBQmIpO3', 'DgvFdiUTR6s', 'Dgp7kS8tIjF'];
const LR_TXT = {play:{ar:'اضغط وشغّل الريل', en:'Tap to play the reel'}, open:{ar:'افتح الريل على انستغرام', en:'Open the reel on Instagram'}};
const lrRail = $('lr-rail');
const lrCode = u => { const m = String(u || '').match(/^https:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(?:reel|reels|p|tv)\/([\w-]{5,40})/); return m ? m[1] : null; };
const lrTxt = (k, tag, extra) => `<${tag} data-ar="${LR_TXT[k].ar}" data-en="${LR_TXT[k].en}"${extra || ''}>${T(LR_TXT[k])}</${tag}>`;
async function lrList() {
  try {
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${LR_SHEET}/gviz/tq?tqx=out:json&headers=1&tq=${encodeURIComponent('select A')}`, {cache: 'no-store'});
    const t = await r.text();
    const j = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
    const codes = (j.table.rows || []).map(row => lrCode(row.c && row.c[0] && row.c[0].v)).filter(Boolean);
    if (codes.length) return [...new Set(codes.reverse())];
  } catch (e) {}
  return LR_FALLBACK;
}
async function lrRender() {
  /* Fixed-size iframes, shown only once loaded: no embed.js, so the section no longer flashes white or jumps while it fills. */
  const codes = (await lrList()).slice(0, LR_MAX);
  lrRail.innerHTML = codes.map(c => {
    const url = `https://www.instagram.com/reel/${c}/`;
    return `<div class="lr-card">
      <div class="lr-frame"><span class="lr-ph" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
        <iframe src="${url}embed/" title="${T(LR_TXT.play)}" loading="lazy" scrolling="no" allowtransparency="true" onload="this.classList.add('ok')"></iframe></div>
      <a class="lr-open" href="${url}" target="_blank" rel="noopener">${lrTxt('open', 'span')}</a>
    </div>`;
  }).join('');
}
if (lrRail) {
  if ('IntersectionObserver' in window) {
    const lio = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { lio.disconnect(); lrRender(); } }, {rootMargin: '600px 0px'});
    lio.observe(lrRail);
  } else lrRender();
}
}
