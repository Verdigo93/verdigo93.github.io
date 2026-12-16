/* Verdigo site: language, theme, animations, video portfolio. No libraries. */
document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Texts. English lives in index.html; here only Ukrainian + dynamic bits ---------- */
const UK = {
  'nav.services':'Послуги','nav.bots':'Боти','nav.video':'Відео','nav.web3':'Web3','nav.contact':'Контакти',
  'hero.eyebrow':'Відкритий до проєктів · Україна, віддалено',
  'hero.l1':'Роблю','hero.l2':'і монтую відео,','hero.l3':'які досиджують до кінця.',
  'hero.sub':'Я Анатолій, він же Verdigo. Боти, що працюють 24/7 на реальних API, Mini Apps, автоматизація на Python і короткі ролики для авторів та крипто-проєктів. А до цього роки тестнетів, нод і Web3-спільнот.',
  'cta.upwork':'Найняти на Upwork','cta.tg':'Написати в Telegram',
  'badge.upwork':'Rising Talent · Verified','badge.kash':'OG · топ-6 Kash Voice','badge.live':'бот у роботі цілодобово',
  'services.title':'Що я роблю','services.lead':'Чотири напрями, і кожен до кінця. Ви отримуєте робочий результат, а не презентацію.',
  'svc1.t':'Telegram-боти й Mini Apps','svc1.d':'Сповіщення, моніторинг, меню, оплати, адмінки, Mini Apps з власним інтерфейсом. Підключаю до API, якими ви вже користуєтесь.',
  'svc2.t':'Відеомонтаж','svc2.d':'Шортси й рілси, нарізки подкастів, інтерв\'ю з двох камер, промо й моушн-графіка. Субтитри, звук, колір, гачок у перші секунди.',
  'svc3.t':'Автоматизація й вебзастосунки','svc3.d':'Python-скрипти, вебхуки, дашборди й невеликі вебзастосунки, які забирають рутину.',
  'svc4.t':'Підтримка Web3-запусків','svc4.d':'Тестування, відгук очима живого користувача, боти для спільноти, контент для X. Я знаю крипто-спільноти зсередини.',
  'bots.title':'Боти й застосунки','bots.lead':'Один працює цілодобово. Демо-ботів я вмикаю, коли ви хочете їх спробувати: просто напишіть.',
  'status.live':'Працює 24/7','status.dev':'Активна розробка','status.demo':'Демо на запит','status.pilot':'Пілот','status.web':'Вебзастосунки',
  'kash.d':'Telegram-бот для ринків прогнозів Kash. Бере дані з Kash API і нагадує за 60, 30 і 15 хвилин до закриття ринку, фільтрує за обсягом, стежить за угодами китів, веде ваш список обраного й дає пряме посилання на ринок.',
  'kash.f1':'Нагадування до закриття: 60 / 30 / 15 хв','kash.f2':'Моніторинг китів зі своїми порогами','kash.f3':'Фільтр обсягу, обране, новини, аналітика','kash.f4':'Працює на сервері, є панель статусу',
  'kash.cta':'Відкрити бота',
  'mock.a1':'Ринок скоро закриється','mock.a1s':'Обсяг вищий за ваш фільтр · відкрити в Kash →',
  'mock.a2':'Відкрито велику позицію','mock.a2s':'Вище вашого порогу · подробиці →',
  'mock.a3':'3 ринки в обраному','mock.a3s':'Оновлено щойно',
  'emo.t':'«У світі емоцій»','emo.d':'Telegram Mini App для української блогерки про виховання зі 150 тис. підписників в Instagram. Малюки знайомляться з 11 емоціями через героїв, пісні й ігри на дотик; у кожної емоції свій світ і свої механіки. Зроблено так, щоб трирічна дитина впоралась сама.',
  'emo.cta':'Відкрити застосунок →',
  'cp.d':'Помічник трейдера: розмір позиції, плече й ліквідація одним повідомленням, журнал угод, тижневий звіт, ціни з трьох бірж, графіки й сповіщення про ціну.',
  'an.d':'Аніме-гід трьома мовами: пошук, картки з постерами, де дивитися легально, обране, сповіщення про нові серії.',
  'en.d':'Англійська за 30 днів: урок щодня з озвучкою, вправи, повторення слів, тести й нагадування.',
  'hub.d':'Бот-вітрина: усі боти з описом і стеком, кнопка «Відкрити» й форма замовлення, яка приходить мені в Telegram.',
  'web.d':'Pulse шукає й відстежує події на ринках прогнозів. Base Activity Hub аналізує активність гаманця в мережі Base: статистика, світла й темна тема, NFT трьох рівнів за USDC, платний звіт через x402, шеринг у соцмережі.',
  'video.title':'Відеороботи','video.lead':'Семисекундні уривки з реальних монтажів. Наведіть або торкніться, щоб увімкнути, натисніть, щоб відкрити більше. Повні версії на YouTube.',
  'f.all':'Усе','f.shorts':'Шортси й рілси','f.podcast':'Подкасти','f.multicam':'2 камери','f.ads':'Реклама й моушн',
  'video.yt':'YouTube-канал · Verdigo Works',
  'web3.title':'Web3 ще з часів тестнетів','web3.lead':'Задовго до ботів і монтажу я був по той бік: ставив ноди, проходив тестнети, ловив баги й писав фідбек, допомагав людям у Discord і Telegram. Тому знаю, що проєкту потрібно від ранніх користувачів.',
  'w.op':'Тестування й активність у спільноті L2','w.tia':'Встановлення й підтримка нод, участь у тестнеті','w.dym':'Тестнети й фідбек раннього користувача','w.towns':'Тестування продукту й допомога спільноті','w.sol':'Активний в екосистемі та її квестах','w.kash':'Kash OG, топ-6 Kash Voice. Бот сповіщень, відео, огляди ринків і статті в X',
  'web3.note':'Пишу в X про ринки прогнозів: місячна статистика, топ-трейдери, розбори ринків.','web3.x':'Читати в X · @prokopkor',
  'proc.title':'Як ми працюватимемо',
  'p1.t':'Коротке ТЗ','p1.d':'Ви кажете мету. Я ставлю потрібні питання й чесно називаю ціну й строк. Або кажу, що це не моє.',
  'p2.t':'Швидка перша версія','p2.d':'Робочий бот або перша чернетка монтажу, щоб ви реагували на живе, а не на опис.',
  'p3.t':'Правки до результату','p3.d':'Ваші коментарі, мої виправлення. Усе перевіряю, перш ніж віддати.',
  'p4.t':'Передача','p4.d':'Код з README або готове відео в потрібному форматі. Ключі й паролі лишаються у вас.',
  'contact.title':'Є ідея бота чи відео?','contact.lead':'Пишіть. Відповідаю англійською, українською чи російською.',
  'foot.top':'Нагору ↑'
};
const ROT = { en:['Telegram bots','Mini Apps','automations','API integrations'], uk:['Telegram-боти','Mini Apps','автоматизації','інтеграції з API'] };

const VIDEOS = [
  {id:'why_kash', c:'ads', r:'16:9', en:['“Why Kash” ad','Photoreal 59-sec promo for a prediction market'], uk:['Реклама «Чому Kash»','Фотореалістичне промо на 59 с для ринку прогнозів']},
  {id:'multicam', c:'multicam', r:'16:9', en:['Two-camera podcast','A-cam / B-cam switching on dialogue'], uk:['Подкаст з двох камер','Перемикання камер за діалогом']},
  {id:'solana', c:'shorts', r:'9:16', en:['Kash × Solana quests','Vertical promo with motion graphics'], uk:['Kash × Solana квести','Вертикальне промо з моушн-графікою']},
  {id:'tokens', c:'podcast', r:'9:16', en:['Podcast short','“Why tokens kill products”, captions and hook'], uk:['Шортс з подкасту','«Чому токени вбивають продукти», субтитри й гачок']},
  {id:'doomsday', c:'ads', r:'1:1', en:['Doomsday $450M market','Hand-drawn comic style for X'], uk:['Ринок Doomsday $450M','Мальований комікс для X']},
  {id:'fitness', c:'shorts', r:'9:16', en:['Fitness reel','Beat-synced cuts and captions'], uk:['Фітнес-рілс','Склейки в такт і субтитри']},
  {id:'colour', c:'multicam', r:'16:9', en:['Colour grade','Before / after on the same footage'], uk:['Кольорокорекція','До / після на тому самому відео']},
  {id:'podcast', c:'podcast', r:'9:16', en:['Podcast clip','Animated word-by-word captions'], uk:['Кліп з подкасту','Анімовані субтитри по словах']},
  {id:'trailer', c:'ads', r:'16:9', en:['Kash trailer','Founder interview + product, Full HD'], uk:['Трейлер Kash','Інтерв\'ю засновника й продукт, Full HD']},
  {id:'wedding', c:'multicam', r:'9:16', en:['Documentary short','Cut from a two-camera shoot'], uk:['Документальний шортс','З матеріалу двох камер']},
  {id:'news', c:'ads', r:'9:16', en:['Crypto news reel','Motion graphics, no footage'], uk:['Крипто-новини','Моушн-графіка без зйомки']},
  {id:'boxing', c:'shorts', r:'9:16', en:['Boxing story','Story-driven reel'], uk:['Історія боксера','Рілс з сюжетом']},
  {id:'bots', c:'ads', r:'16:9', en:['Bots presentation','Screen recordings + voice-over'], uk:['Презентація ботів','Записи екрана й диктор']},
  {id:'stavka', c:'shorts', r:'9:16', en:['Meme short','Screenshots + memes, 23 sec'], uk:['Мем-шортс','Скріни й меми, 23 с']},
];

const CHAT = {
  en:[
    {me:1, t:'/start'},
    {t:'<b>👋 Kash Alerts</b>I\'ll ping you before markets close and when whales move.<div class="kb"><span>Markets</span><span>Watchlist</span><span>Whales</span></div>'},
    {t:'<b>⏰ Closes in 15 min</b>A market from your watchlist<br><small>volume ↑ · open on Kash →</small>'},
    {t:'<b>🐋 Whale alert</b>A big position above your threshold<br><small>just now</small>'},
  ],
  uk:[
    {me:1, t:'/start'},
    {t:'<b>👋 Kash Alerts</b>Нагадаю перед закриттям ринків і коли рухаються кити.<div class="kb"><span>Ринки</span><span>Обране</span><span>Кити</span></div>'},
    {t:'<b>⏰ Закриття за 15 хв</b>Ринок з вашого обраного<br><small>обсяг ↑ · відкрити в Kash →</small>'},
    {t:'<b>🐋 Кит</b>Велика позиція понад ваш поріг<br><small>щойно</small>'},
  ]
};

/* ---------- Language ---------- */
const EN = {};
$$('[data-i18n]').forEach(el => EN[el.dataset.i18n] = el.innerHTML);
let lang = localStorage.getItem('lang') || ((navigator.language || '').startsWith('uk') ? 'uk' : 'en');
if (!['en','uk'].includes(lang)) lang = 'en';

function setLang(l, save) {
  lang = l;
  document.documentElement.lang = l;
  const dict = l === 'uk' ? UK : EN;
  $$('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (v) el.innerHTML = v; });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  $$('.vcard').forEach(card => {
    const v = VIDEOS.find(x => x.id === card.dataset.id);
    $('b', card).textContent = v[l][0]; $('small', card).textContent = v[l][1];
  });
  rotI = 0; $('#rot').textContent = ROT[l][0];
  if (save) { localStorage.setItem('lang', l); runChat(); }
}
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

/* ---------- Theme ---------- */
$('#themeBtn').addEventListener('click', () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  localStorage.setItem('theme', t);
  $('meta[name="theme-color"]').content = t === 'dark' ? '#0b0f0e' : '#f3f0e8';
});

/* ---------- Rotating word ---------- */
let rotI = 0;
const rot = $('#rot');
if (!reduce) setInterval(() => {
  rot.classList.add('out');
  setTimeout(() => {
    rotI = (rotI + 1) % ROT[lang].length;
    rot.textContent = ROT[lang][rotI];
    rot.classList.remove('out'); rot.classList.add('pre');
    requestAnimationFrame(() => requestAnimationFrame(() => rot.classList.remove('pre')));
  }, 450);
}, 2600);

/* ---------- Hero chat animation ---------- */
let chatRun = 0;
async function runChat() {
  const id = ++chatRun, box = $('#chat');
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  while (id === chatRun) {
    box.innerHTML = '';
    for (const m of CHAT[lang]) {
      if (id !== chatRun) return;
      if (!m.me) {
        const t = document.createElement('div');
        t.className = 'msg typing in'; t.innerHTML = '<i></i><i></i><i></i>';
        box.append(t); await wait(900); t.remove();
      }
      const el = document.createElement('div');
      el.className = 'msg' + (m.me ? ' me' : ''); el.innerHTML = m.t;
      box.append(el); requestAnimationFrame(() => el.classList.add('in'));
      await wait(m.me ? 700 : 1500);
    }
    if (reduce) return;
    await wait(4000);
  }
}

/* ---------- Video grid ---------- */
const grid = $('#vgrid');
VIDEOS.forEach(v => {
  const a = document.createElement('div');
  a.className = 'vcard reveal'; a.dataset.id = v.id; a.dataset.c = v.c; a.tabIndex = 0;
  a.setAttribute('role', 'button');
  a.innerHTML = `<video src="media/${v.id}.mp4" poster="media/${v.id}.jpg" muted loop playsinline preload="none"></video>
    <span class="ratio">${v.r}</span><span class="play"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></span>
    <div class="vmeta"><b></b><small></small></div>`;
  grid.append(a);
  const vid = $('video', a);
  const play = () => { vid.play().then(() => a.classList.add('playing')).catch(() => {}); };
  const stop = () => { vid.pause(); a.classList.remove('playing'); };
  a.addEventListener('mouseenter', play);
  a.addEventListener('mouseleave', stop);
  a.addEventListener('click', () => openLB(v));
  a.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLB(v); } });
});
// On touch screens: play whatever is in view
if (matchMedia('(hover: none)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = $('video', e.target);
    if (e.isIntersecting) v.play().then(() => e.target.classList.add('playing')).catch(() => {});
    else { v.pause(); e.target.classList.remove('playing'); }
  }), { threshold: .6 });
  $$('.vcard').forEach(c => io.observe(c));
}
$$('.filters button').forEach(b => b.addEventListener('click', () => {
  $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
  $$('.vcard').forEach(c => {
    const show = b.dataset.f === 'all' || c.dataset.c === b.dataset.f;
    if (show) { c.classList.remove('hidden'); c.style.opacity = 0; c.style.transform = 'scale(.96)';
      requestAnimationFrame(() => requestAnimationFrame(() => { c.style.opacity = ''; c.style.transform = ''; })); }
    else c.classList.add('hidden');
  });
}));

/* ---------- Lightbox ---------- */
const lb = $('#lb'), lbv = $('#lbv');
let lastFocus;
function openLB(v) {
  lastFocus = document.activeElement;
  lbv.src = `media/${v.id}.mp4`; lbv.poster = `media/${v.id}.jpg`;
  $('#lbc').textContent = `${v[lang][0]} — ${v[lang][1]}`;
  lb.hidden = false; requestAnimationFrame(() => lb.classList.add('open'));
  lbv.play().catch(() => {});
  $('.lb-close').focus();
  document.body.style.overflow = 'hidden';
}
function closeLB() {
  lb.classList.remove('open'); lbv.pause();
  setTimeout(() => { lb.hidden = true; lbv.removeAttribute('src'); }, 300);
  document.body.style.overflow = '';
  lastFocus && lastFocus.focus();
}
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-close')) closeLB(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLB(); });

/* ---------- Reveal on scroll ---------- */
const rio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
function observeReveals() {
  // stagger siblings in the same container
  const groups = new Map();
  $$('.reveal:not(.in), .steps li').forEach(el => {
    const p = el.parentElement; const i = groups.get(p) || 0; groups.set(p, i + 1);
    el.style.transitionDelay = Math.min(i * 70, 420) + 'ms';
    rio.observe(el);
  });
}

/* ---------- Pointer effects ---------- */
const glow = $('.glow');
if (!reduce && matchMedia('(hover: hover)').matches) {
  let gx = innerWidth / 2, gy = innerHeight / 3, tx = gx, ty = gy;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
  (function loop() { gx += (tx - gx) * .08; gy += (ty - gy) * .08;
    glow.style.transform = `translate(${gx - 320}px, ${gy - 320}px)`; requestAnimationFrame(loop); })();

  $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .25}px)`; });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
  $$('.svc').forEach(el => el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));

  const hv = $('.hero-visual');
  hv.addEventListener('pointermove', e => { const r = hv.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    $('.phone').style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
    $('.reel').style.transform = `rotate(4deg) rotateY(${x * 14}deg) rotateX(${-y * 10}deg) translateZ(20px)`; });
  hv.addEventListener('pointerleave', () => { $('.phone').style.transform = ''; $('.reel').style.transform = ''; });
} else glow.style.display = 'none';

/* ---------- Nav: hide on scroll down, highlight section ---------- */
const nav = $('.nav'); let lastY = 0;
addEventListener('scroll', () => {
  const y = scrollY;
  nav.classList.toggle('scrolled', y > 20);
  nav.classList.toggle('hide', y > lastY && y > 400 && lb.hidden);
  lastY = y;
}, { passive: true });
const sio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => sio.observe(s));

/* ---------- Start ---------- */
$('#yr').textContent = new Date().getFullYear();
setLang(lang, false);
observeReveals();
requestAnimationFrame(() => $('.hero-title').classList.add('in'));
runChat();
