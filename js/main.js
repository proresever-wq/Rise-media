/* Rise Media site v2. All text is in the HTML (made by build/build.py); this file only adds behaviour. */
{
const WA = '962782485015';
/* Each free-analysis request is saved as a row in the Google Sheet through this Zapier hook, then WhatsApp opens. */
const SHEET_URL = 'https://hooks.zapier.com/hooks/catch/29695507/Cw8e7tDE4LyS8RzAR/';
const $ = id => document.getElementById(id);
const root = document.documentElement;
let lang = 'ar';
try { if (localStorage.getItem('rm-lang') === 'en') lang = 'en'; } catch (e) {}
const T = (ar, en) => (lang === 'en' ? en : ar);

/* ---- Language: swap text, labels, image descriptions and WhatsApp messages ---- */
const titleAr = document.title;
const swap = (sel, key, get, set) => document.querySelectorAll(sel).forEach(el => {
  const k = key + 'Ar';
  if (el.dataset[k] === undefined) el.dataset[k] = get(el);
  set(el, lang === 'en' ? el.dataset[key + 'En'] : el.dataset[k]);
});
function setLang(l) {
  lang = l; root.lang = l; root.dir = l === 'en' ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;
    el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.ar;
  });
  swap('[data-href-en]', 'href', e => e.getAttribute('href'), (e, v) => e.setAttribute('href', v));
  swap('[data-aria-en]', 'aria', e => e.getAttribute('aria-label'), (e, v) => e.setAttribute('aria-label', v));
  swap('[data-alt-en]', 'alt', e => e.alt, (e, v) => { e.alt = v; });
  document.title = l === 'en' ? root.dataset.titleEn : titleAr;
  const b = $('lang'); b.textContent = l === 'en' ? 'عربي' : 'EN'; b.lang = l === 'en' ? 'ar' : 'en';
  b.setAttribute('aria-label', l === 'en' ? 'عربي، غيّر اللغة' : 'EN, switch to English');
  try { localStorage.setItem('rm-lang', l); } catch (e) {}
}
$('lang').addEventListener('click', () => setLang(lang === 'en' ? 'ar' : 'en'));

/* ---- Phone menu: close after a choice, on Escape or on a tap outside ---- */
const menu = document.querySelector('.menu');
menu.addEventListener('click', e => { if (e.target.closest('nav a')) menu.open = false; });
document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });

/* ---- Before / after: drag, tap or arrow keys. Opens fully on "before" and slides to "after" once. ---- */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, ba = $('ba');
if (ba) {
  const r = $('ba-r'), set = v => ba.style.setProperty('--v', v + '%');
  let auto = !still;
  r.addEventListener('input', () => { auto = false; set(r.value); });
  if (auto) {
    set(100);
    const after = ba.querySelector('img'), go = () => {
      let t0; const step = t => {
        if (!auto) return;
        t0 = t0 || t; const k = Math.min(1, Math.max(0, (t - t0 - 900) / 1500)), v = 100 - 66 * (1 - (1 - k) ** 3);
        set(v); if (k < 1) requestAnimationFrame(step); else r.value = 34;
      };
      requestAnimationFrame(step);
    };
    after.complete ? go() : after.addEventListener('load', go, {once: true});
  }
}

/* ---- Silent sample reels: load and play only while on screen ---- */
const clips = document.querySelectorAll('[data-loop]');
if (clips.length && !still) {
  const vo = new IntersectionObserver(x => x.forEach(e => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), {threshold: .3});
  clips.forEach(v => vo.observe(v));
}

/* ---- Examples ---- */
const EX = {
  booking: ['ex-01', 'ex-09a', 'ex-09b'], dm: ['ex-02'], ads: ['ex-05', 'ex-06'],
  reels: ['nuqta.mp4', 'reel-example.mp4'], identity: ['w-shoe1', 'w-shoe2', 'w-shoe3', 'w-shoe4']
};
const box = $('exbox');
if (box) {
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ex]'); if (!b) return;
    const k = b.dataset.ex, title = b.closest('article, .btxt').querySelector('h2, h3').textContent;
    $('ex-title').textContent = k === 'booking' ? T('مساعد الحجز', 'Booking assistant') : title;
    const body = $('ex-body'); body.className = k; body.textContent = '';
    EX[k].forEach(f => {
      const v = f.endsWith('.mp4'), el = document.createElement(v ? 'video' : 'img');
      if (v) { el.controls = true; el.playsInline = true; el.preload = 'metadata'; el.src = 'assets/video/' + f; }
      else { el.src = 'assets/img/' + f + '.webp'; el.alt = T('مثال توضيحي: ', 'Illustrative example: ') + $('ex-title').textContent; }
      body.append(el);
    });
    box.showModal(); box.scrollTop = 0;
  });
  $('ex-close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => { $('ex-body').textContent = ''; });
}

/* ---- Free analysis: the short field on top carries its value to the form ---- */
const form = $('free-form'), quick = $('quick');
if (quick) quick.addEventListener('submit', e => {
  e.preventDefault();
  form.page.value = quick.page.value.trim();
  $('free').scrollIntoView();
  (form.page.value ? form.phone : form.page).focus({preventScroll: true});
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const link = form.page.value.trim(), phone = form.phone.value.replace(/[^\d+]/g, '');
  const err = $('f-err'), ok = $('f-ok');
  const bad = (field, msg) => { err.textContent = msg; field.setAttribute('aria-invalid', 'true'); field.focus(); };
  err.textContent = ''; ok.hidden = true;
  form.page.removeAttribute('aria-invalid'); form.phone.removeAttribute('aria-invalid');
  if (link.length < 3) return bad(form.page, T('اكتب رابط صفحتك أو اسمها على انستغرام', 'Enter your page link or Instagram handle'));
  if (!/^(\+?962|00962|0)?7[789]\d{7}$/.test(phone) && !/^\+?\d{9,15}$/.test(phone)) return bad(form.phone, T('اكتب رقم واتساب صحيح، مثل 0791234567', 'Enter a valid WhatsApp number, e.g. 0791234567'));
  if (SHEET_URL) {
    const fd = new FormData();
    fd.append('page', link); fd.append('phone', phone); fd.append('lang', lang); fd.append('time', new Date().toISOString());
    fetch(SHEET_URL, {method: 'POST', mode: 'no-cors', keepalive: true, body: fd}).catch(() => {});
  }
  const url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(
    T('مرحبا، بدي تحليل مجاني لصفحتي.\nرابط الصفحة: ', "Hi, I'd like a free page analysis.\nPage link: ") + link + T('\nرقم الواتساب: ', '\nWhatsApp number: ') + phone);
  $('f-wa').href = url; ok.hidden = false;
  try { window.open(url, '_blank', 'noopener'); } catch (x) {}
});

/* ---- Latest reels: Zapier adds each new reel's link to a Google Sheet that this page reads.
   A cover is shown first; Instagram loads only when someone presses play. ---- */
const LR_SHEET = '1xxNwwGYzr_p0Mx3l4JwtUc-WJ_S2vubHPVFcEKjFi68', LR_MAX = 8;
const LR_COVERS = ['DhGCQeSwtXa', 'DhA4zu0yvRI', 'Dg7vBQmIpO3', 'DgvFdiUTR6s', 'Dgp7kS8tIjF'];
const rail = $('lr-rail');
const code = u => { const m = String(u || '').match(/^https:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(?:reel|reels|p|tv)\/([\w-]{5,40})/); return m ? m[1] : null; };
async function reelCodes() {
  try {
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${LR_SHEET}/gviz/tq?tqx=out:json&headers=1&tq=${encodeURIComponent('select A')}`, {cache: 'no-store'});
    const s = await r.text(), j = JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1));
    const c = (j.table.rows || []).map(x => code(x.c && x.c[0] && x.c[0].v)).filter(Boolean);
    if (c.length) return [...new Set(c.reverse())];
  } catch (e) {}
  return LR_COVERS;
}
const frame = c => `<iframe src="https://www.instagram.com/reel/${c}/embed/" title="Instagram reel" loading="lazy" scrolling="no" allow="autoplay; fullscreen"></iframe>`;
async function reels() {
  const list = (await reelCodes()).slice(0, LR_MAX);
  rail.innerHTML = list.map(c => LR_COVERS.includes(c)
    ? `<li><button type="button" data-reel="${c}" aria-label="${T('شغّل الريل', 'Play the reel')}" data-aria-en="Play the reel"><img src="assets/img/reel-${c}.webp" alt="" width="480" height="676" loading="lazy"><svg class="ic" aria-hidden="true" viewBox="0 0 32 32"><path d="M10 6.5c0-1.600 1.700-2.600 3.100-1.800l14 8.500a2.100 2.100 0 0 1 0 3.600l-14 8.500c-1.400.8-3.100-.2-3.100-1.800z"/></svg></button></li>`
    : `<li>${frame(c)}</li>`).join('');
}
if (rail) {
  rail.addEventListener('click', e => { const b = e.target.closest('[data-reel]'); if (b) b.parentNode.innerHTML = frame(b.dataset.reel); });
  const io = new IntersectionObserver(x => { if (x.some(e => e.isIntersecting)) { io.disconnect(); reels(); } }, {rootMargin: '700px 0px'});
  io.observe(rail);
}
if (lang === 'en') setLang('en');
}
