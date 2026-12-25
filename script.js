'use strict';

/* ---------- Content (edit here) ---------- */
const GITHUB = 'https://github.com/dev-anshu11';
const EMAIL = 'Anshumanmittal3@gmail.com';
const FORM_ENDPOINT = 'https://formspree.io/f/mvkajqed';

const experience = [
  { icon: 'fa-chart-simple', title: 'Data Analyst', time: '6 Months',
    text: 'Developing skills in Excel, SQL, Python and data visualization through academic and personal projects.' },
  { icon: 'fa-brain', title: 'Data Science (AI/ML)', time: 'Learning now',
    text: 'Learning machine learning with Python, Pandas and scikit-learn, and building an ML capstone project.' },
  { icon: 'fa-code', title: 'Frontend Development', time: '6 Months',
    text: 'Building responsive, modern, user-friendly web experiences with HTML, CSS and JavaScript through personal and academic projects.' },
  { icon: 'fa-warehouse', title: 'SAP', time: '1 Year',
    text: 'Used SAP for logistics, warehousing, inventory and finance operations with third-party partners, and led a team to keep daily work on schedule.' },
];

const skills = [
  ['Excel', 85], ['SQL', 72], ['Python', 70], ['Pandas & NumPy', 65],
  ['Machine Learning', 50], ['HTML5 & CSS3', 85], ['JavaScript', 75], ['SAP', 80],
];

const tools = ['Excel', 'SQL', 'Python', 'Pandas', 'NumPy', 'scikit-learn', 'Power BI', 'Hadoop', 'Spark', 'HTML5', 'Tailwind CSS', 'JavaScript', 'SAP'];

// tag is "Web" or "Data"
const projects = [
  {
    title: 'Customer Churn Prediction',
    tag: 'Data',
    text: 'A customer-retention classification case study using the public IBM Telco sample.',
    stack: ['Python', 'Pandas', 'scikit-learn'],
    link: 'https://github.com/dev-anshu11/Customer-Churn-Prediction',
    notebook: 'https://github.com/dev-anshu11/Customer-Churn-Prediction/blob/main/customer_churn_prediction_.ipynb',
    featured: true,
    caseStudy: {
      problem: 'A retention team needs to identify customers who may cancel so it can prioritize outreach before they leave.',
      did: 'Analyzed 7,043 customers across 21 columns. Cleaned 11 blank TotalCharges entries (all belonged to tenure-0 customers), engineered average monthly charges and service-count features, encoded categories, and compared Logistic Regression with Random Forest. Used a stratified 80/20 split, class weights and 5-fold cross-validation on training data; scaling stayed inside the Logistic Regression pipeline.',
      outcome: 'On 1,409 held-out customers, Logistic Regression achieved 74.0% accuracy, 78.6% recall, 50.6% precision and 0.842 ROC-AUC. Random Forest achieved 76.1% accuracy, 77.8% recall, 53.4% precision and 0.844 ROC-AUC. Logistic Regression identified 294 of 374 churners (three more than Random Forest), so I selected it for its interpretability and near-equal ROC-AUC.',
      insight: 'Month-to-month customers had 42.7% churn, compared with 11.3% for one-year and 2.8% for two-year contracts. These are associations in this dataset, not proof of cause.',
      limitation: '287 of the 581 customers flagged by Logistic Regression stayed. Contact costs and the effect of retention outreach were not tested; the 0.5 threshold was not tuned, and results come from one held-out split of a public sample.'
    }
  },
  { title: 'Sales Dashboard', tag: 'Data', text: 'Excel and SQL dashboard summarising sales by region and month.', stack: ['Excel', 'SQL'], link: GITHUB },
  { title: 'Portfolio Website', tag: 'Web', text: 'This responsive site built with Tailwind CSS and vanilla JS.', stack: ['HTML5', 'Tailwind', 'JS'], link: 'https://dev-anshu11.github.io/anshugportfolio/' },
];

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const toastEl = $('#toast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('translate-y-24', 'opacity-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('translate-y-24', 'opacity-0'), 2600);
}

/* ---------- Render sections ---------- */
$('#marquee').innerHTML = [...tools, ...tools].map(t =>
  `<span class="flex items-center gap-10">${t}<i class="fa-solid fa-asterisk text-amber text-sm"></i></span>`).join('');

$('#exp-grid').innerHTML = experience.map(e => `
  <article class="spot rounded-3xl border-2 border-ink/80 dark:border-slate-600 p-7 transition hover:-translate-y-1">
    <i class="fa-solid ${e.icon} text-2xl text-cobalt dark:text-amber"></i>
    <h3 class="font-display font-bold text-2xl mt-3">${e.title}</h3>
    <p class="font-semibold text-amber">${e.time}</p>
    <p class="mt-3 opacity-80 leading-relaxed">${e.text}</p>
  </article>`).join('');

$$('.spot').forEach(card => card.addEventListener('pointermove', e => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--x', (e.clientX - r.left) + 'px');
  card.style.setProperty('--y', (e.clientY - r.top) + 'px');
}));

$('#skill-list').innerHTML = skills.map(([name, pct]) => `
  <div class="skill">
    <div class="flex justify-between mb-2 font-semibold"><span>${name}</span><span>${pct}%</span></div>
    <div class="h-2.5 rounded-full bg-white/15" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${name}">
      <div class="bar h-full rounded-full bg-amber" style="width:${reduceMotion ? pct + '%' : 0}" data-w="${pct}%"></div>
    </div>
  </div>`).join('');

const tags = ['All', ...new Set(projects.map(p => p.tag))];
$('#filters').innerHTML = tags.map((t, i) =>
  `<button data-tag="${t}" aria-pressed="${i === 0}" class="filter rounded-full border-2 border-ink dark:border-slate-400 px-5 py-2 text-sm font-semibold transition">${t}</button>`).join('');

function renderProjects(tag = 'All') {
  const list = tag === 'All' ? projects : projects.filter(p => p.tag === tag);
  $('#project-grid').innerHTML = list.map(p => `
    <article class="rounded-3xl bg-white dark:bg-slate-800 p-6 shadow-sm flex flex-col transition hover:-translate-y-1 hover:shadow-lg ${p.featured ? 'sm:col-span-2 lg:col-span-3' : ''}">
      <span class="self-start rounded-full bg-cobalt/10 text-cobalt dark:bg-amber/20 dark:text-amber text-xs font-semibold px-3 py-1">${p.tag}</span>
      <h3 class="font-display font-bold text-xl mt-4">${p.title}</h3>
      <p class="mt-2 opacity-80">${p.text}</p>
      <p class="mt-4 text-sm opacity-70">${p.stack.join(', ')}</p>
      ${p.caseStudy ? `
        <div class="mt-6 grid md:grid-cols-3 gap-4 text-sm leading-relaxed">
          <section class="rounded-2xl bg-paper dark:bg-slate-900/70 p-4">
            <h4 class="font-display font-bold text-base mb-2">1. The problem</h4>
            <p class="opacity-80">${p.caseStudy.problem}</p>
          </section>
          <section class="rounded-2xl bg-paper dark:bg-slate-900/70 p-4">
            <h4 class="font-display font-bold text-base mb-2">2. What I did</h4>
            <p class="opacity-80">${p.caseStudy.did}</p>
          </section>
          <section class="rounded-2xl bg-paper dark:bg-slate-900/70 p-4">
            <h4 class="font-display font-bold text-base mb-2">3. What came of it</h4>
            <p class="opacity-80">${p.caseStudy.outcome}</p>
            <p class="mt-3 opacity-80"><strong>Dataset insight:</strong> ${p.caseStudy.insight}</p>
          </section>
        </div>
        <p class="mt-4 rounded-2xl border border-amber/40 p-4 text-sm leading-relaxed"><strong>Limitations:</strong> ${p.caseStudy.limitation}</p>
      ` : ''}
      <div class="mt-5 flex flex-wrap gap-x-5 gap-y-2">
        <a href="${p.link}" target="_blank" rel="noopener" class="font-semibold text-cobalt dark:text-amber hover:underline">View project <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i></a>
        ${p.notebook ? `<a href="${p.notebook}" target="_blank" rel="noopener" class="font-semibold text-cobalt dark:text-amber hover:underline">Open notebook <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i></a>` : ''}
      </div>
    </article>`).join('');
  $$('.filter').forEach(b => {
    const on = b.dataset.tag === tag;
    b.setAttribute('aria-pressed', on);
    b.classList.toggle('bg-ink', on); b.classList.toggle('text-white', on);
  });
}
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('.filter'); if (b) renderProjects(b.dataset.tag);
});
renderProjects();

/* ---------- Mobile menu ---------- */
const menuBtn = $('#menu-btn'), mobileNav = $('#mobile-nav');
function setMenu(open) {
  mobileNav.classList.toggle('hidden', !open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}
menuBtn.addEventListener('click', () => setMenu(mobileNav.classList.contains('hidden')));
mobileNav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Dark mode ---------- */
$('#theme-btn').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.theme = dark ? 'dark' : 'light'; } catch {}
});

/* ---------- Typing effect ---------- */
const roles = ['Data Analyst', 'Aspiring Data Scientist', 'Frontend Developer'];
const typed = $('#typed');
if (reduceMotion) { typed.textContent = roles[0]; }
else {
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 90);
  })();
}

/* ---------- Portrait tilt ---------- */
const tilt = $('#tilt');
if (!reduceMotion && matchMedia('(pointer: fine)').matches) {
  tilt.addEventListener('pointermove', e => {
    const r = tilt.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  tilt.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
}

/* ---------- Hero network background ---------- */
(function network() {
  const cv = $('#net'), ctx = cv.getContext('2d');
  let w, h, pts = [];
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = cv.offsetWidth; h = cv.offsetHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, w * h / 18000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    const dark = document.documentElement.classList.contains('dark');
    const rgb = dark ? '242,169,0' : '47,91,234';
    for (const p of pts) {
      if (!reduceMotion) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      ctx.fillStyle = `rgba(${rgb},.35)`;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 120) {
        ctx.strokeStyle = `rgba(${rgb},${.15 * (1 - d / 120)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener('resize', () => { size(); if (reduceMotion) draw(); });
  $('#theme-btn').addEventListener('click', () => { if (reduceMotion) draw(); });
})();

/* ---------- Scroll: progress, back-to-top, active link ---------- */
const progress = $('#progress'), toTop = $('#to-top');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  const show = scrollY > 600;
  toTop.classList.toggle('opacity-0', !show);
  toTop.classList.toggle('pointer-events-none', !show);
}, { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) $$('.nav-link').forEach(a => a.classList.toggle('active', a.hash === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section').forEach(s => spy.observe(s));

/* ---------- Skill bars ---------- */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const bar = $('.bar', en.target);
  bar.style.cssText = `width:${bar.dataset.w};transition:width 1s ease`;
  io.unobserve(en.target);
}), { threshold: 0.3 });
if (!reduceMotion) $$('.skill').forEach(el => io.observe(el));

/* ---------- Email link + copy ---------- */
$('#mail-link').href = 'mailto:' + EMAIL;
$('#mail-text').textContent = EMAIL;
$('#copy-mail').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(EMAIL); toast('Email address copied'); }
  catch { toast(EMAIL); }
});

/* ---------- Contact form (validation + Formspree) ---------- */
const form = $('#contact-form'), status = $('#form-status'), send = $('#send');
const fields = $$('#name, #email, #message', form);
const rules = {
  name: v => (v.trim().length >= 2 && v.length <= 100) || 'Enter your name (2 to 100 characters).',
  email: v => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 150) || 'Enter a valid email like name@example.com.',
  message: v => (v.trim().length >= 10 && v.length <= 2000) || 'Write 10 to 2000 characters.',
};
function check(field) {
  const res = rules[field.name](field.value);
  const err = $(`.err[data-for="${field.name}"]`);
  err.textContent = res === true ? '' : res;
  err.classList.toggle('hidden', res === true);
  field.setAttribute('aria-invalid', res !== true);
  return res === true;
}
fields.forEach(f => f.addEventListener('blur', () => check(f)));
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (send.disabled) return;
  if (!fields.map(check).every(Boolean)) {
    status.textContent = 'Fix the highlighted fields and send again.';
    status.className = 'text-sm font-medium text-red-600';
    return;
  }
  send.disabled = true; send.textContent = 'Sending…';
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    status.textContent = "Thanks, your message was sent. I'll reply by email.";
    status.className = 'text-sm font-medium text-green-600';
    toast('Message sent');
  } catch {
    status.textContent = `Something went wrong. Email me at ${EMAIL} instead.`;
    status.className = 'text-sm font-medium text-red-600';
  } finally {
    send.disabled = false; send.textContent = 'Send message';
  }
});

$('#year').textContent = new Date().getFullYear();
