/* Upendi Logistics site. Plain JS, no dependencies. Photos: Unsplash (free licence). */
{
document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = (id, w = 1600) => { const m = innerWidth <= 640; return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${m ? Math.min(w, 800) : Math.min(w, 1600)}&q=${m ? 60 : 75}`; };

/* backgrounds + lazy images from Unsplash ids */
$$('[data-img]').forEach(el => { const paint = () => { el.style.backgroundImage = `linear-gradient(90deg,rgba(6,24,52,.88) 0%,rgba(6,24,52,.55) 45%,rgba(6,24,52,.15) 100%),url(${IMG(el.dataset.img, 2200)})`; }; if (!el.classList.contains('slide') || el.classList.contains('is-on')) paint(); else addEventListener('load', () => setTimeout(paint, 1500)); });
$$('[data-bg]').forEach(el => el.style.setProperty('--bg', `url(${IMG(el.dataset.bg, 2000)})`));
$$('img[data-src]').forEach(im => { im.src = IMG(im.dataset.src, +im.dataset.w || 900); im.loading = 'lazy'; });

/* services */
const SVC = [
  ['1605745341112-85968b19335b', 'Sea Freight', 'Reliable ocean freight solutions', 'FCL and LCL shipping to and from all major ports worldwide, with weekly sailings from Alexandria, Damietta and Port Said.'],
  ['1676927196948-1260f7b3b3fb', 'Air Freight', 'Fast and secure delivery worldwide', 'Express and consolidated air cargo for time-critical shipments, with door-to-door options and full tracking.'],
  ['1766785368863-f2188a8c8b32', 'Land Transportation', 'Flexible inland transport across Egypt', 'A modern fleet of trucks and trailers for full and part loads across Egypt and cross-border routes.'],
  ['1678182451047-196f22a4143e', 'Customs Clearance', 'Hassle-free documentation', 'Licensed brokers handle declarations, permits and inspections so your cargo clears on time.'],
  ['1586528116022-aeda1613c63d', 'Warehousing', 'Safe and efficient storage', 'Secure bonded and general warehousing with inventory management, pick and pack, and distribution.'],
  ['1783428673297-17e7fc9f85fb', 'Project Cargo', 'Handling oversized cargo', 'Engineering, route surveys and specialised equipment for heavy-lift and out-of-gauge shipments.'],
];
$('#svcGrid').innerHTML = SVC.map(([img, t, s], i) => `
  <article class="svc rv"><div class="svc-img"><img src="${IMG(img, 600)}" alt="" loading="lazy"></div>
    <div class="svc-b"><h3>${t}</h3><p>${s}</p><button class="svc-go" data-svc="${i}" aria-label="More about ${t}"><svg class="ic"><use href="#i-arrow"/></svg></button></div></article>`).join('');

/* projects */
const PRJ = [
  ['1785695924834-29245f6e6951', 'Industrial Equipment Shipment', 'Alexandria, Egypt'],
  ['1773415314118-0dfdfb36ce36', 'Construction Materials Export', 'Cairo, Egypt'],
  ['1597399069243-e782acdca4d6', 'Machinery Import', 'Port Said, Egypt'],
  ['1780940359464-3469e931dfe5', 'Project Cargo Handling', 'Suez, Egypt'],
];
$('#projGrid').innerHTML = PRJ.map(([img, t, l]) => `
  <article class="prj rv"><div class="prj-img"><img src="${IMG(img, 700)}" alt="" loading="lazy"></div>
    <div class="prj-b"><div><h3>${t}</h3><small>${l}</small></div><svg class="ic"><use href="#i-arrow"/></svg></div></article>`).join('');

/* partners: text wordmarks (no official logos) */
const PART = ['MAERSK', 'MSC', 'CMA CGM', 'Hapag-Lloyd', 'DP WORLD', 'COSCO SHIPPING', 'ONE', 'Evergreen'];
$('#pRail').innerHTML = PART.map(p => `<span class="partner">${p}</span>`).join('');
const rail = $('#pRail');
$$('[data-rail]').forEach(b => b.onclick = () => rail.scrollBy({left: +b.dataset.rail * rail.clientWidth * .6, behavior: 'smooth'}));

/* service detail modal (reuses quote dialog) */
const modal = $('#quote');
const openQuote = svc => { if (svc) $('#qSvc').value = svc; $('#qOut').textContent = ''; modal.showModal ? modal.showModal() : modal.setAttribute('open', ''); };
document.addEventListener('click', e => {
  const q = e.target.closest('[data-quote]'); if (q) { e.preventDefault(); setMenu(false); openQuote(); return; }
  const s = e.target.closest('[data-svc]'); if (s) openQuote(SVC[+s.dataset.svc][1]);
});
$('[data-mclose]').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

/* hero slider */
const slides = $$('.slide'); let cur = 0, timer;
$('#dots').innerHTML = slides.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join('');
const dots = $$('#dots button');
const go = i => {
  cur = (i + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle('is-on', k === cur));
  dots.forEach((d, k) => d.classList.toggle('is-on', k === cur));
  clearInterval(timer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(cur + 1), 7000);
};
dots.forEach((d, i) => d.onclick = () => go(i)); go(0);

/* counters */
const cObs = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, to = +el.dataset.count, t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / 1400); el.textContent = '+' + Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US'); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cObs.unobserve(el);
}), {threshold: .5});
$$('[data-count]').forEach(el => cObs.observe(el));

/* forms (demo: nothing is sent) */
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const say = (el, ok, t) => { el.className = 'msg ' + (ok ? 'is-ok' : 'is-err'); el.textContent = t; };
$('#cForm').onsubmit = e => {
  e.preventDefault(); const o = $('#cOut');
  if ($('#cName').value.trim().length < 2) return say(o, 0, 'Please enter your full name.');
  if (!isEmail($('#cEmail').value)) return say(o, 0, 'Please enter a valid email address.');
  if ($('#cMsg').value.trim().length < 5) return say(o, 0, 'Please write a short message.');
  say(o, 1, 'Thank you! Your message has been received. We will get back to you shortly.'); e.target.reset();
};
$('#qForm').onsubmit = e => {
  e.preventDefault(); const o = $('#qOut');
  if ($('#qName').value.trim().length < 2) return say(o, 0, 'Please enter your full name.');
  if (!isEmail($('#qEmail').value)) return say(o, 0, 'Please enter a valid email address.');
  if (!$('#qSvc').value) return say(o, 0, 'Please choose a service.');
  say(o, 1, 'Request received! Our team will send your quote within one business day.'); e.target.reset();
};
$('#nForm').onsubmit = e => {
  e.preventDefault(); const o = $('#nOut');
  isEmail($('#nEmail').value) ? (say(o, 1, 'Subscribed. Thank you!'), e.target.reset()) : say(o, 0, 'Enter a valid email.');
};

/* search, menu, header, reveal */
$('#srchBtn').onclick = () => { $('#srch').classList.toggle('is-open'); $('#srch input').focus(); };
$('#srch').onsubmit = e => { e.preventDefault(); location.hash = 'services'; $('#srch').classList.remove('is-open'); };
$('#mnav').innerHTML = $('#nav').innerHTML;
const drawer = $('#drawer'), ovl = $('#ovl');
function setMenu(on) { drawer.classList.toggle('is-open', on); ovl.classList.toggle('is-open', on); drawer.setAttribute('aria-hidden', !on); document.body.style.overflow = on ? 'hidden' : ''; }
$('#burger').onclick = () => setMenu(true);
ovl.onclick = () => setMenu(false);
drawer.addEventListener('click', e => { if (e.target.closest('nav a,[data-close]')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
const hd = $('#hd'), top = $('#totop');
addEventListener('scroll', () => { hd.classList.toggle('is-stuck', scrollY > 40); top.classList.toggle('is-show', scrollY > 700); }, {passive: true});
top.onclick = () => scrollTo({top: 0, behavior: 'smooth'});
const rv = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); rv.unobserve(en.target); } }), {threshold: .12});
$$('.rv').forEach(el => rv.observe(el));
$('#yr').textContent = new Date().getFullYear();
}
