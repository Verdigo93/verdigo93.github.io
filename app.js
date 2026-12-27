/* Verdigo site. No libraries.
   Content you may want to edit lives at the top of this file:
   FORM_ENDPOINT, PROJECTS, VIDEOS, RESEARCH, STACK, and the Ukrainian texts (UK).
   English static texts live in index.html. */

/* Where the contact form sends its data (JSON POST).
   Leave empty until a real receiver is set up: the form then copies the brief
   and opens Telegram instead, and never pretends that it was sent. */
const FORM_ENDPOINT = '';
const TELEGRAM = 'https://t.me/Verdigo93';
const UPWORK = 'https://www.upwork.com/freelancers/verdigo93';
const DEMO_VIDEO = 'https://youtu.be/i6127KbMTaY';

document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------------- Ukrainian texts for static parts ---------------- */
const UK = {
  'nav.services':'Послуги','nav.projects':'Проєкти','nav.video':'Відео','nav.research':'Аналітика','nav.about':'Про мене','nav.contact':'Контакти',
  'hero.eyebrow':'Анатолій · Verdigo · відкритий до проєктів',
  'hero.l1':'Telegram-боти.','hero.l2':'Mini Apps і автоматизація.','hero.l3':'Відеопродакшн.',
  'hero.sub':'Я Анатолій, незалежний розробник і відеомонтажер. Створюю цифрові інструменти під задачу та відеоконтент для бізнесу, авторів і Web3-проєктів. Від Telegram-ботів та інтеграцій з API до коротких роликів, подкастів і промо.',
  'cta.explore':'Подивитися роботи','cta.discuss':'Обговорити проєкт','cta.or':'Зручніше через Upwork?','cta.upwork':'Мій профіль на Upwork ↗',
  'hv.bot':'Telegram-бот · працює','hv.app':'Mini App','hv.video':'Рілс · 9:16','hv.web':'Вебзастосунок · дашборд','hv.code':'Фрагмент коду · Kash Alerts',
  'services.title':'Що я можу для вас зробити','services.lead':'Цифрові інструменти й відео під ваш проєкт, аудиторію та цілі.',
  'svc1.t':'Telegram-боти й Mini Apps','svc1.d':'Telegram-боти та інтерактивні Mini Apps для бізнесу, авторів і спільнот. Сповіщення, моніторинг, особисті кабінети, адмінпанелі, інтеграції з API й автоматизовані процеси.',
  'svc2.t':'Відеомонтаж і продакшн','svc2.d':'Короткі й довгі відео для YouTube, TikTok, Instagram та інших соцмереж. Подкасти, інтерв\'ю, монтаж з кількох камер, 3D-реклама в Blender, промо, субтитри, моушн-графіка, звук і колір.',
  'svc3.t':'Автоматизація й вебзастосунки','svc3.d':'Python-скрипти, автоматизовані процеси, інтеграції з API, збір даних, дашборди й вебзастосунки, які знімають рутину й роблять інформацію доступнішою.',
  'svc4.t':'Рішення для Web3 і спільнот','svc4.d':'Інструменти для Web3-проєктів, тестування продукту, структурований фідбек від користувачів, налаштування спільноти, рішення для Telegram і Discord, контент для соцмереж і дослідження на даних.',
  'svc.seeBots':'Боти й застосунки →','svc.seeVideo':'Відеороботи →','svc.seeWeb':'Вебзастосунки →','svc.seeWeb3':'Досвід у Web3 →','svc.discuss':'Обговорити проєкт',
  'about.title':'Про мене',
  'about.p1':'До розробки я прийшов через Web3. Довгий час був з боку користувача: проходив тестнети, запускав ноди, тестував продукти до запуску, писав фідбек і допомагав людям у спільнотах проєктів. Так я зрозумів, яким продукт бачить людина, що відкриває його вперше, і де вона застрягає.',
  'about.p2':'Згодом почав робити своє: Telegram-боти, скрипти автоматизації, вебзастосунки, аналітику й відео. Один із моїх ботів цілодобово працює на сервері з API Kash. Також монтую відео: від вертикальних шортсів до документального подкасту з двох камер.',
  'about.p3':'Працюю із сучасними інструментами, зокрема з ШІ, і перевіряю результат сам, перш ніж віддати. Якщо задача виходить за межі того, що я роблю добре, скажу про це одразу.',
  'fact.base.k':'Де','fact.base.v':'Україна · віддалено','fact.lang.k':'Мови','fact.lang.v':'англійська · українська · російська',
  'fact.work.k':'З ким працюю','fact.work.v':'Бізнес, стартапи, автори, освітні проєкти, Web3-команди','fact.where.k':'Як найняти','fact.where.v':'Upwork (Rising Talent · Verified) або напряму',
  'projects.title':'Вибрані проєкти','projects.lead':'Боти, Mini Apps і цифрові інструменти, які я створив: від робочих продуктів до прототипів.',
  'projects.note':'Демо-ботів я вмикаю на запит: напишіть, і я запущу потрібного, щоб ви спробували. «Власний проєкт» означає, що я зробив його з власної ініціативи, а не на замовлення.',
  'video.title':'Відеомонтаж і продакшн','video.lead':'Вибрані відеороботи: 3D-анімація, соцмережі, подкасти, промо й візуальні історії.',
  'video.note':'Прев\'ю — короткі беззвучні уривки, 3D-роботи відкриваються повністю зі звуком. ШІ-візуали й стокові відео позначені на картках. Відео RenFest © Sonnyboo / Cinestudy, використано за умовами Cinestudy; демо про фітнес, їжу й мотивацію зроблені з безкоштовного стоку mixkit. Бренди з позначкою «вигаданий» несправжні.',
  'video.cta':'Потрібне таке відео? Поговорімо.','video.yt':'YouTube · Verdigo Works',
  'web3.title':'Досвід у Web3 і участь у спільнотах','web3.lead':'Практичний досвід учасника спільнот і раннього користувача: тестнети, ноди, тестування продуктів, фідбек і допомога іншим. Я не був співробітником цих проєктів і не є їхнім офіційним партнером.',
  'w.op':'Тестування мережі й активність як учасник спільноти.','w.tia':'Налаштування й підтримка ноди, участь у тестнеті.','w.dym':'Тестнети й фідбек раннього користувача.','w.towns':'Тестування продукту й допомога людям у спільноті.','w.sol':'Активність в екосистемі та квестах спільноти.',
  'kc.tag':'Де сходяться мої навички',
  'kc.d':'Kash — найкращий приклад того, як мої навички працюють разом. Я активний учасник спільноти (роль Kash OG, топ-6 у Kash Voice). Зробив Telegram-бота на API Kash, промо-ролики й шортси про продукт, проаналізував дані ринків і написав про це в X. Усе це незалежна робота учасника спільноти, а не офіційна посада.',
  'kc.s1t':'Розробка бота','kc.s1':'Verdigo Kash Alerts, працює 24/7','kc.s2t':'Робота з API','kc.s2':'Kash REST і публічні дані ринків','kc.s3t':'Відео','kc.s3':'Промо, трейлер, шортси','kc.s4t':'Аналітика','kc.s4':'Дослідження 302 ринків спільноти','kc.s5t':'Спільнота','kc.s5':'Ринки, обговорення, пости в X',
  'research.title':'Дослідження й аналіз даних','research.lead':'Беру дані з публічних API, дивлюся, як поводяться користувачі й ринки, і перетворюю це на графіки та статті, з якими можна щось робити.',
  'stack.title':'Технології','stack.lead':'Інструменти, якими я справді користувався в проєктах з цієї сторінки.',
  'proc.title':'Як ми працюємо',
  'p1.t':'Обговорення проєкту','p1.d':'Обговорюємо ваші цілі, вимоги, бюджет і що саме ви маєте отримати.',
  'p2.t':'Перша версія','p2.d':'Роблю першу робочу версію або чернетку відео в погоджених межах.',
  'p3.t':'Фідбек і правки','p3.d':'Разом переглядаємо результат і доопрацьовуємо його відповідно до погоджених вимог.',
  'p4.t':'Здача й передача','p4.d':'Ви отримуєте готовий проєкт, потрібні файли й документацію, де вона доречна.',
  'contact.title':'Маєте ідею проєкту?','contact.lead':'Потрібен Telegram-бот, Mini App, автоматизація чи якісно змонтоване відео? Розкажіть про проєкт, і обговоримо.',
  'f.name':'Ім\'я','f.contact':'Як з вами зв\'язатися','f.contact.ph':'Telegram, email або Upwork','f.type':'Тип проєкту','f.desc':'Опис проєкту','f.desc.ph':'Що потрібно, для кого й до якого строку?','f.budget':'Орієнтовний бюджет','f.optional':'необов\'язково','f.budget.ph':'наприклад, $100–300',
  't.choose':'Оберіть','t.bot':'Telegram-бот','t.miniapp':'Telegram Mini App','t.automation':'Автоматизація / інтеграція з API','t.web':'Вебзастосунок або дашборд','t.video':'Відеомонтаж','t.podcast':'Монтаж подкасту','t.promo':'Промо-ролик / моушн-графіка','t.web3':'Web3 / спільнота','t.research':'Аналіз даних / дослідження','t.other':'Інше',
  'foot.top':'Нагору ↑'
};

/* ---------------- Dynamic UI strings ---------------- */
const T = {
  en: {
    live:'Live', dev:'In Development', proto:'Prototype', pilot:'Pilot', demo:'Demo Available',
    own:'Own project', client:'Built for a brand', features:'Key features', tech:'Built with', purpose:'Why it exists',
    open:'Open in Telegram', openApp:'Open the app', source:'Source code', watch:'Watch demo video', ask:'Request a demo',
    all:'All', d3:'3D', cuts:'Clips from long videos', shorts:'Shorts & Reels', long:'Long-form Videos', podcast:'Podcasts & Interviews', multicam:'Multicam Editing', promo:'Promotional Videos', motion:'Motion Graphics',
    ctaT:'Have an idea for a bot?', ctaD:'Tell me what it should do. I’ll show you a similar demo and suggest how to build yours.', ctaB:'Discuss a project',
    full:'Watch the full version ↗', ai:'AI-generated visuals', stock:'Stock footage · demo', concept:'Concept brand', personal:'Personal project', sound:'Watch with sound', site:'Open the website', play:'Play in browser', did:'What I did',
    readX:'More on X ↗', data:'Data', send:'Send request', sendTg:'Copy & open Telegram', sending:'Sending…',
    sent:'Thank you! Your request has been sent. I usually reply within a day.',
    failed:'The request could not be sent. Please message me on Telegram instead.',
    copied:'Your brief is copied. Paste it into the Telegram chat that has just opened (Ctrl+V).',
    copyFail:'Telegram is opening. Copy your text from the form and send it there.',
    noEndpoint:'This form doesn\'t send anything by itself yet. The button copies your brief and opens my Telegram.',
    required:'Please fill in your name, contact, project type and description.',
    sheet:'Brief from verdigo93.github.io'
  },
  uk: {
    live:'Працює', dev:'У розробці', proto:'Прототип', pilot:'Пілот', demo:'Демо доступне',
    own:'Власний проєкт', client:'Зроблено для бренду', features:'Основні функції', tech:'Технології', purpose:'Навіщо',
    open:'Відкрити в Telegram', openApp:'Відкрити застосунок', source:'Код на GitHub', watch:'Дивитися демо-відео', ask:'Запросити демо',
    all:'Усе', d3:'3D', cuts:'Нарізка з довгих відео', shorts:'Шортси й рілси', long:'Довгі відео', podcast:'Подкасти й інтерв\'ю', multicam:'Кілька камер', promo:'Промо-ролики', motion:'Моушн-графіка',
    ctaT:'Маєте ідею для бота?', ctaD:'Розкажіть, що він має робити. Покажу схоже демо й підкажу, як зробити ваш.', ctaB:'Обговорити проєкт',
    full:'Дивитися повністю ↗', ai:'ШІ-візуали', stock:'Сток · демо', concept:'Вигаданий бренд', personal:'Власний проєкт', sound:'Дивитися зі звуком', site:'Відкрити сайт', play:'Грати в браузері', did:'Що я зробив',
    readX:'Більше в X ↗', data:'Дані', send:'Надіслати заявку', sendTg:'Скопіювати й відкрити Telegram', sending:'Надсилаю…',
    sent:'Дякую! Заявку надіслано. Зазвичай відповідаю протягом доби.',
    failed:'Не вдалося надіслати заявку. Напишіть мені, будь ласка, у Telegram.',
    copied:'Заявку скопійовано. Вставте її в чат Telegram, що щойно відкрився (Ctrl+V).',
    copyFail:'Відкривається Telegram. Скопіюйте текст із форми й надішліть його там.',
    noEndpoint:'Поки що форма сама нічого не надсилає. Кнопка копіює заявку й відкриває мій Telegram.',
    required:'Заповніть, будь ласка, ім\'я, контакт, тип і опис проєкту.',
    sheet:'Заявка з verdigo93.github.io'
  }
};

/* ---------------- Projects ---------------- */
const PROJECTS = [
  {
    id:'kash', featured:true, status:'live', owner:'own', title:'Verdigo Kash Alerts Bot',
    imgs:['img/kash_feed.jpg','img/kash_menu.jpg'],
    cat:{en:'Telegram bot · prediction markets', uk:'Telegram-бот · ринки прогнозів'},
    purpose:{
      en:'Kash markets stop trading at a fixed time, and it is easy to miss the moment. The bot watches the markets for you: it reminds you before trading freezes, shows where the volume is, flags large public positions and links straight to the market. It has been running on a server 24/7 and works with the Kash API.',
      uk:'Торги на ринках Kash зупиняються у визначений час, і цей момент легко пропустити. Бот стежить за ринками замість вас: нагадує перед зупинкою торгів, показує, де обсяг, помічає великі публічні позиції й дає пряме посилання на ринок. Працює на сервері 24/7 з API Kash.'},
    features:{
      en:['Personal reminders 60, 30 and 15 minutes before trading freezes','Next closings, top markets by volume, price movers, categories','Volume filter with presets and custom ranges','Alerts on high volume, unusual changes and newly observed large positions','Watchlists, Kash news, settings for every user','Read-only by design: no trading, no wallet connection'],
      uk:['Особисті нагадування за 60, 30 і 15 хвилин до зупинки торгів','Найближчі закриття, топ ринків за обсягом, рух цін, категорії','Фільтр обсягу з готовими варіантами й власним діапазоном','Сповіщення про великий обсяг, незвичні зміни й нові великі позиції','Списки обраного, новини Kash, налаштування для кожного користувача','Лише читання: без торгівлі й підключення гаманця']},
    tech:['Python','Telegram Bot API','Kash REST API','Docker','24/7 server'],
    links:[{k:'open',href:'https://t.me/VerdigoKashAlertsBot',primary:true},{k:'source',href:'https://github.com/Verdigo93/Verdigo-Kash-Alerts'}],
    note:{en:'Independent community tool, not official Kash support. Notifications are informational, not trading advice.', uk:'Незалежний інструмент спільноти, не офіційна підтримка Kash. Сповіщення інформаційні, це не торгові поради.'}
  },
  {
    id:'emotions', status:'dev', owner:'client', title:{en:'In the World of Emotions', uk:'У світі емоцій'},
    imgs:['img/emotions_ui.jpg'], tall:true,
    cat:{en:'Telegram Mini App · education for kids', uk:'Telegram Mini App · освіта для дітей'},
    purpose:{
      en:'An interactive educational Mini App for young children, made for a Ukrainian education brand with an audience of about 150,000 followers on Instagram. Kids get to know emotions through characters, songs and simple touch games. It is designed for small children to play with a parent nearby.',
      uk:'Інтерактивний освітній Mini App для малюків, який я розробляю для українського освітнього бренду з аудиторією близько 150 000 підписників в Instagram. Діти знайомляться з емоціями через героїв, пісні й прості ігри на дотик. Розрахований на малюків, які граються поруч із батьками.'},
    features:{
      en:['11 emotion characters, each with its own world','Different touch games for every emotion, no repeated mechanics','Counting games for ages 2–5: numbers with dots, no reading needed','Page for parents and a button to order the full collection'],
      uk:['11 героїв-емоцій, у кожного свій світ','Різні ігри на дотик для кожної емоції, без повторів механік','Ігри на лічбу для 2–5 років: цифри з крапочками, без читання','Сторінка для батьків і кнопка замовлення збірника']},
    tech:['Telegram Mini App','JavaScript','HTML · CSS','aiogram','GitHub Pages'],
    links:[{k:'openApp',href:'https://verdigo93.github.io/kraina-emociy/',primary:true}]
  },
  {
    id:'cryptopulse', status:'demo', owner:'own', title:'CryptoPulse',
    imgs:['img/cryptopulse_ui.jpg'],
    cat:{en:'Telegram bot · trading assistant', uk:'Telegram-бот · помічник трейдера'},
    purpose:{en:'Helps a futures trader plan a position before entering it and keep track of it afterwards.', uk:'Допомагає трейдеру ф\'ючерсів спланувати позицію до входу й стежити за нею після.'},
    features:{
      en:['Trade plan in buttons: size, leverage, liquidation, stop and targets','LONG vs SHORT odds by horizon from a model trained on 2 years of history','Chart signals on 4 timeframes, funding, open interest, Fear & Greed','Prices from Binance, Bybit and OKX, trade journal and weekly report'],
      uk:['План угоди кнопками: розмір, плече, ліквідація, стоп і цілі','Імовірність LONG/SHORT за горизонтами з моделі на 2 роках історії','Сигнали графіка на 4 таймфреймах, фандинг, відкритий інтерес, Fear & Greed','Ціни з Binance, Bybit і OKX, журнал угод і тижневий звіт']},
    tech:['Python','aiogram 3','ccxt','pandas','matplotlib','SQLAlchemy'],
    links:[{k:'watch',href:DEMO_VIDEO},{k:'ask',href:'#contact',type:'bot'}],
    note:{en:'Not financial advice.', uk:'Не є фінансовою порадою.'}
  },
  {
    id:'anime', status:'demo', owner:'own', title:'Verdigo Anime',
    imgs:['img/anime.jpg'], banner:true,
    cat:{en:'Telegram bot · content guide', uk:'Telegram-бот · гід по контенту'},
    purpose:{en:'An anime guide that answers “what is this and where can I watch it legally”, and reminds you about new episodes.', uk:'Аніме-гід, який відповідає на питання «що це й де дивитися легально» та нагадує про нові серії.'},
    features:{
      en:['Search in English, Ukrainian and Russian','Title cards with posters, sequels and trailers','Only official streaming services','Favourites with progress, new-episode alerts, news'],
      uk:['Пошук англійською, українською й російською','Картки з постерами, продовженнями й трейлерами','Лише офіційні сервіси для перегляду','Обране з прогресом, сповіщення про нові серії, новини']},
    tech:['Python','aiogram 3','AniList API','Hikka','SQLite'],
    links:[{k:'ask',href:'#contact',type:'bot'}]
  },
  {
    id:'english', status:'pilot', owner:'own', title:'English 30',
    imgs:['img/english_ui.jpg'],
    cat:{en:'Telegram bot · language learning', uk:'Telegram-бот · вивчення мови'},
    purpose:{en:'A 30-day English course that fits into 10–15 minutes a day inside Telegram.', uk:'Курс англійської на 30 днів, який займає 10–15 хвилин на день прямо в Telegram.'},
    features:{
      en:['Lesson of the day with generated phrase cards','Audio pronunciation for every phrase','Exercises checked instantly, word review','Progress tracking and reminders'],
      uk:['Урок дня зі згенерованими картками фраз','Озвучена вимова кожної фрази','Вправи з миттєвою перевіркою, повторення слів','Прогрес і нагадування']},
    tech:['Python','aiogram 3','edge-tts'],
    links:[{k:'watch',href:DEMO_VIDEO},{k:'ask',href:'#contact',type:'bot'}],
    note:{en:'Pilot: beginner level, week 1.', uk:'Пілот: рівень «новачок», перший тиждень.'}
  },
  {
    id:'hub', status:'demo', owner:'own', title:'Verdigo Hub',
    imgs:['img/hub_lead.jpg'],
    cat:{en:'Telegram bot · showcase and lead form', uk:'Telegram-бот · вітрина й форма заявки'},
    purpose:{en:'One entry point to all my bots, with a way to order a new one without leaving Telegram.', uk:'Одна точка входу до всіх моїх ботів і можливість замовити нового, не виходячи з Telegram.'},
    features:{
      en:['Card for every bot with description and stack','“Open” button for each bot','Order form: task, budget, contact','Requests go to my Telegram and are saved in a database'],
      uk:['Картка кожного бота з описом і стеком','Кнопка «Відкрити» для кожного бота','Форма замовлення: задача, бюджет, контакт','Заявки приходять мені в Telegram і зберігаються в базі']},
    tech:['Python','aiogram 3','SQLAlchemy','SQLite'],
    links:[{k:'watch',href:DEMO_VIDEO},{k:'ask',href:'#contact',type:'bot'}]
  },
  {
    id:'pulse', status:'proto', owner:'own', title:'Verdigo Pulse', wide:true,
    imgs:['img/pulse.jpg'],
    cat:{en:'Web app · event research', uk:'Вебзастосунок · пошук подій'},
    purpose:{en:'Finds upcoming events and fresh news that could become prediction-market questions, and keeps confirmed dates separate from guesses.', uk:'Шукає майбутні події та свіжі новини, з яких можуть вийти питання для ринків прогнозів, і не змішує підтверджені дати з припущеннями.'},
    features:{
      en:['Seven topics: crypto, football, sports, politics, finance, AI, gaming','Three separate feeds: scheduled events, dated headlines, research leads','Status of every source, so gaps are visible','Favourites and copyable draft market questions, EN/RU'],
      uk:['Сім тем: крипта, футбол, спорт, політика, фінанси, ШІ, ігри','Три окремі стрічки: заплановані події, новини з датами, ідеї для дослідження','Статус кожного джерела, щоб було видно прогалини','Обране й чернетки питань для ринків, EN/RU']},
    tech:['Python','JavaScript','RSS','Public calendar APIs'],
    links:[{k:'source',href:'https://github.com/Verdigo93/verdigo-pulse',primary:true}],
    note:{en:'Runs locally; independent research tool, not affiliated with Kash.', uk:'Працює локально; незалежний інструмент, не пов\'язаний з Kash.'}
  },
  {
    id:'klarblock', status:'live', owner:'own', title:'Klarblock', wide:true,
    imgs:['img/klarblock.jpg'],
    cat:{en:'Web app · Base network explorer', uk:'Вебзастосунок · провідник мережею Base'},
    purpose:{en:'Explains what is happening on Base in plain words. Paste a wallet, token, contract or transaction and see what it is, with the source of every number.', uk:'Простими словами пояснює, що відбувається в мережі Base. Вставте гаманець, токен, контракт чи транзакцію й побачите, що це таке, з джерелом кожної цифри.'},
    features:{
      en:['Plain-language pages for wallets, tokens and transactions','Wallet passport: a picture of your activity on Base','Live 3D scene built from real new blocks','App catalogue and Base news, no sign-up or wallet needed to look around'],
      uk:['Зрозумілі сторінки гаманців, токенів і транзакцій','Паспорт гаманця: картинка вашої активності в Base','Жива 3D-сцена зі справжніх нових блоків','Каталог застосунків і новини Base, для перегляду не потрібні реєстрація й гаманець']},
    tech:['JavaScript','Base RPC','Alchemy API','3D graphics','Vercel'],
    links:[{k:'site',href:'https://klarblock.vercel.app',primary:true}],
    note:{en:'Independent project, not affiliated with Base or Coinbase.', uk:'Незалежний проєкт, не пов\'язаний з Base чи Coinbase.'}
  },
  {
    id:'rooftop', status:'live', owner:'own', title:'KASH Rooftop Rush', wide:true,
    imgs:['img/rooftop.jpg'], pos:'0% 50%',
    cat:{en:'Browser game · pixel-art runner', uk:'Браузерна гра · піксельний ранер'},
    purpose:{en:'A free fan game for the Kash community. A fox runs across city rooftops, collects coins and dodges obstacles while the city and the weather change.', uk:'Безкоштовна фанатська гра для спільноти Kash. Лис біжить дахами міста, збирає монети й оминає перешкоди, а місто й погода змінюються.'},
    features:{
      en:['Five districts, each with its own light and weather','Helpers with abilities, power-ups and market events','Checkpoints: close the tab and continue the run later','Original 16-bit music and sound'],
      uk:['П\'ять районів, у кожного своє світло й погода','Помічники зі здібностями, бонуси й ринкові події','Чекпоінти: можна закрити вкладку й продовжити забіг пізніше','Власна 16-бітна музика й звуки']},
    tech:['Phaser 4','TypeScript','Vite','GitHub Pages'],
    links:[{k:'play',href:'https://verdigo93.github.io/kash-rooftop-rush/',primary:true}],
    note:{en:'Fan project, not an official Kash product.', uk:'Фанатський проєкт, не офіційний продукт Kash.'}
  },
  {
    id:'basehub', status:'dev', owner:'own', title:'Base Activity Hub', wide:true,
    imgs:['img/basehub.jpg'],
    cat:{en:'Web3 dashboard · Base network', uk:'Web3-дашборд · мережа Base'},
    purpose:{en:'A light dashboard for people active on Base: do common onchain actions in one place and track your activity.', uk:'Легкий дашборд для активних у мережі Base: звичні onchain-дії в одному місці й відстеження своєї активності.'},
    features:{
      en:['Wallet connection (EIP-1193), ETH and USDC balances','GM, daily check-in and onchain messages as real transactions','NFT mint and contract factory flows with Solidity contracts','Daily tasks, achievements, EN/UA interface'],
      uk:['Підключення гаманця (EIP-1193), баланси ETH і USDC','GM, щоденний чек-ін і onchain-повідомлення як справжні транзакції','Мінт NFT і фабрика контрактів на Solidity','Щоденні завдання, досягнення, інтерфейс EN/UA']},
    tech:['JavaScript','Node.js','Solidity · Foundry','Base','EIP-1193'],
    links:[{k:'source',href:'https://github.com/Verdigo93/base-activity-hub',primary:true}],
    note:{en:'Screenshot in preview mode with sample numbers. Mainnet contracts and paid features are not deployed yet; x402 payments are planned.', uk:'Скріншот у режимі перегляду з тестовими цифрами. Контракти в основній мережі й платні функції ще не розгорнуті; платежі x402 заплановані.'}
  }
];

/* ---------------- Videos ----------------
   c: categories (shorts, long, podcast, multicam, promo, motion)
   r: aspect label, d: duration, yt: link to full version (optional)
   tag: 'ai' or 'stock' badge (optional) */
const VIDEOS = [
  {id:'desert', c:['d3','motion'], r:'16:9', d:'0:18', tag:'personal', wide:true, full:true,
    en:['Desert Traveler, a 3D short film','A lone traveler crosses the dunes past a crashed ship and an old stone gate. Every shot is a 3D scene built and rendered in Blender, with no AI video generator involved.'],
    uk:['Desert Traveler, короткий 3D-фільм','Самотній мандрівник іде дюнами повз розбитий корабель і стару кам\'яну браму. Кожен кадр — це 3D-сцена, зібрана й відрендерена в Blender, без ШІ-генераторів відео.'],
    facts:{
      en:['Real motion-capture walk, corrected until the steps looked natural','Ship, crawler and desert built for this scene','Wind on the cape and 162,000 simulated grains of sand','Rendered in Cycles at 1440p, 60 fps, with sound'],
      uk:['Справжня хода з motion capture, виправлена до природного кроку','Корабель, краулер і пустеля зроблені саме для цієї сцени','Вітер у плащі й 162 000 змодельованих піщинок','Рендер у Cycles, 1440p, 60 к/с, зі звуком']}},
  {id:'tallmorn', c:['d3','promo'], r:'16:9', d:'0:10', tag:'concept', full:true,
    en:['TALLMORN, 3D café ad','Breakfast stacks up on a coffee cup in one unbroken shot, and every landing hits the beat. Blender animation, lighting and original music. Food models: NVIDIA SimReady Assets, CC BY 4.0.'],
    uk:['TALLMORN, 3D-реклама кав\'ярні','Сніданок складається у вежу на стаканчику кави. Усе одним кадром, кожне приземлення в ритм музики. Анімація й світло в Blender, музика власна. Моделі їжі: NVIDIA SimReady Assets, CC BY 4.0.']},
  {id:'halvo', c:['d3','promo'], r:'16:9', d:'0:10', tag:'concept', full:true,
    en:['HALVO, 3D speaker ad','A round speaker splits into two and fills the frame with colour. Modelled, animated and rendered in Blender, with music made for the cut.'],
    uk:['HALVO, 3D-реклама колонки','Кругла колонка розділяється на дві й заповнює кадр кольором. Модель, анімація й рендер у Blender, музика зроблена під монтаж.']},
  {id:'cuts', c:['cuts','shorts','multicam'], r:'16:9', d:'3 shorts',
    en:['One film cut into three shorts','Three separate stories found in a 10-minute documentary. Each one got its own hook, vertical reframing, word-by-word captions and clean sound. Footage © Sonnyboo / Cinestudy.'],
    uk:['Один фільм, нарізаний на три шортси','Три окремі історії з десятихвилинного документального фільму. У кожної свій гачок, вертикальне кадрування, субтитри по словах і чистий звук. Відео © Sonnyboo / Cinestudy.']},
  {id:'zora', c:['d3','promo','shorts'], r:'9:16', d:'0:10', tag:'concept', full:true,
    en:['ZORA, 3D drink ad','Vertical product shot with a can, ice, citrus slices and drops in the air.'],
    uk:['ZORA, 3D-реклама напою','Вертикальний продуктовий ролик: банка, лід, часточки цитрусів і краплі в повітрі.']},
  {id:'desert_process', c:['d3'], r:'16:9', d:'breakdown', tag:'personal', full:true,
    en:['How Desert Traveler was made','The same shot in stages: motion capture, cloth and sand simulation, final render.'],
    uk:['Як зроблено Desert Traveler','Той самий кадр поетапно: motion capture, симуляція тканини й піску, фінальний рендер.']},
  {id:'aura', c:['d3','promo'], r:'16:9', d:'0:12', tag:'concept', full:true,
    en:['AURA, 3D perfume ad','Glass, liquid, gold and silk in a dark studio, ending on the bottle and the tagline.'],
    uk:['AURA, 3D-реклама парфумів','Скло, рідина, золото й шовк у темній студії, у фіналі флакон і слоган.']},
  {id:'klarblock', c:['promo','motion'], r:'16:9', d:'0:50', link:'https://klarblock.vercel.app',
    en:['Klarblock launch video','Presentation of my own web app. The graphics are drawn by the site\'s code from real Base network data.'],
    uk:['Ролик до запуску Klarblock','Презентація мого вебзастосунку. Графіку малює код самого сайту зі справжніх даних мережі Base.']},
  {id:'why_kash', c:['promo','motion'], r:'16:9', d:'0:59', tag:'ai',
    en:['“Why Kash” promo','Script, AI-generated photoreal stills, product UI placed into screens, animation, AI voice-over, captions.'],
    uk:['Промо «Чому Kash»','Сценарій, фотореалістичні ШІ-кадри, інтерфейс продукту в екранах, анімація, ШІ-озвучка, субтитри.']},
  {id:'renfest', c:['long','podcast','multicam'], r:'16:9', d:'10:42',
    en:['“Home for the Weekend”, documentary podcast','Two-camera edit: story structure, camera switching, colour grade, dialogue cleanup, captions, chapter and quote cards. Footage © Sonnyboo / Cinestudy.'],
    uk:['«Home for the Weekend», документальний подкаст','Монтаж з двох камер: структура історії, перемикання камер, кольорокорекція, чистка діалогів, субтитри, титри розділів і цитат. Відео © Sonnyboo / Cinestudy.']},
  {id:'kashpromo', c:['shorts','promo','motion'], r:'9:16', d:'0:42', yt:'https://youtube.com/shorts/foAxeoRGnec',
    en:['Kash Alerts bot promo','Every animation built in code, AI voice-over, captions, music and sound design.'],
    uk:['Промо бота Kash Alerts','Уся анімація зроблена кодом, ШІ-озвучка, субтитри, музика й звуковий дизайн.']},
  {id:'multicam', c:['multicam','podcast'], r:'16:9', d:'breakdown',
    en:['Multicam breakdown','A-cam, B-cam and the final programme cut side by side, from the same documentary.'],
    uk:['Розбір монтажу з двох камер','Камера A, камера B і фінальний монтаж поруч, з того самого документального фільму.']},
  {id:'trailer', c:['promo','motion'], r:'16:9', d:'1:24',
    en:['Kash brand trailer','Motion graphics, product screen recordings, founder interview excerpt, music and sound.'],
    uk:['Трейлер бренду Kash','Моушн-графіка, записи екрана продукту, уривок інтерв\'ю із засновником, музика й звук.']},
  {id:'wedding', c:['cuts','shorts','multicam'], r:'9:16', d:'short',
    en:['Documentary short','Vertical story cut from the two-camera film: reframing, captions, colour, sound. Footage © Sonnyboo / Cinestudy.'],
    uk:['Документальний шортс','Вертикальна історія з фільму на дві камери: кадрування, субтитри, колір, звук. Відео © Sonnyboo / Cinestudy.']},
  {id:'solana', c:['shorts','promo','motion'], r:'9:16', d:'0:21',
    en:['Kash × Solana quests promo','Beat-cut promo from app screen recordings, 3D ring of quest cards, synthesised music.'],
    uk:['Промо квестів Kash × Solana','Промо в ритм музики із записів екрана застосунку, 3D-кільце карток квестів, синтезована музика.']},
  {id:'colour', c:['multicam','long'], r:'16:9', d:'before/after',
    en:['Colour grade, before and after','Original camera files next to the graded result from the documentary.'],
    uk:['Кольорокорекція: до і після','Вихідні файли з камери поруч із фінальною корекцією в документальному фільмі.']},
  {id:'bots', c:['promo','motion'], r:'16:9', d:'1:27', yt:'https://youtu.be/i6127KbMTaY',
    en:['Telegram bots presentation','Screen recordings with zooms and callouts, AI voice-over, music and sound effects generated in code.'],
    uk:['Презентація Telegram-ботів','Записи екрана з наближеннями й підписами, ШІ-озвучка, музика й звукові ефекти, згенеровані кодом.']},
  {id:'fitness', c:['shorts'], r:'9:16', d:'0:22', tag:'stock', yt:'https://youtube.com/shorts/d86tg6hsCJs',
    en:['Workout reel (demo)','Stock footage edited to the beat, titles and sound. A demo, not client work.'],
    uk:['Фітнес-рілс (демо)','Стокові кадри, змонтовані в ритм, титри й звук. Демо, не робота для клієнта.']},
  {id:'boxing', c:['shorts'], r:'9:16', d:'0:21', tag:'stock', yt:'https://youtube.com/shorts/YnhtIFveFDc',
    en:['Boxing story (demo)','Short story reel from stock footage with AI voice-over.'],
    uk:['Історія боксера (демо)','Коротка історія зі стокових кадрів з ШІ-озвучкою.']},
  {id:'pizza', c:['shorts'], r:'9:16', d:'0:20', tag:'stock', yt:'https://youtube.com/shorts/xOxhMzgnyOA',
    en:['Pizza review (demo)','Food review format from stock footage: AI voice-over, scores that add up on screen and a final verdict.'],
    uk:['Огляд піци (демо)','Формат фуд-огляду зі стокових кадрів: ШІ-озвучка, оцінки, що накопичуються на екрані, і фінальний вердикт.']},
  {id:'motivation', c:['shorts'], r:'9:16', d:'0:22', tag:'stock', yt:'https://youtube.com/shorts/H3ZS3jAMo0Y',
    en:['The Whole Plan (demo)','Motivational short from stock footage with four chapters, a progress bar and captions.'],
    uk:['The Whole Plan (демо)','Мотиваційний шортс зі стокових кадрів: чотири розділи, смуга прогресу й субтитри.']},
  {id:'stavka', c:['shorts','motion'], r:'9:16', d:'0:23',
    en:['Meme short','Screenshots with zooms and highlights, meme inserts, captions and sound.'],
    uk:['Мем-шортс','Скріни з наближеннями й виділеннями, вставки мемів, субтитри й звук.']}
];
const VCATS = ['all','d3','cuts','shorts','long','podcast','multicam','promo','motion'];

/* ---------------- Research (add new items to the top of this list) ---------------- */
const RESEARCH = [
  {
    id:'kash302', img:'img/research_kash302.jpg', chart:'img/research_kash302_chart.jpg', date:'2026-12-13',
    link:'https://x.com/prokopkor',
    title:{en:'I analysed 302 Kash community markets. Here’s what attracts traders.', uk:'Я проаналізував 302 ринки спільноти Kash. Ось що приваблює трейдерів.'},
    summary:{
      en:'Every user-created market on Kash that had resolved by December 13, 2026: how many people joined each one, and what the busier ones have in common.',
      uk:'Усі ринки, створені користувачами Kash і закриті до 13 грудня 2026 року: скільки людей приєдналося до кожного й що спільного в найактивніших.'},
    points:{
      en:['Median participants grew from 9 (October) to 20 (from November)','Markets open 1–7 days drew more people than those open under a day','17 markets reached 30+ participants; only two were about a price','Two-way questions beat three-plus outcomes: median 20 vs 15'],
      uk:['Медіана учасників зросла з 9 (жовтень) до 20 (з листопада)','Ринки, відкриті 1–7 днів, зібрали більше людей, ніж відкриті менше доби','17 ринків набрали 30+ учасників; лише два з них про ціну','Питання з двома варіантами мають вищу медіану, ніж з трьома й більше: 20 проти 15']},
    source:{en:'Kash public API · 302 resolved markets · Python, pandas', uk:'Публічний API Kash · 302 закриті ринки · Python, pandas'}
  }
];

/* ---------------- Stack (only what the projects above actually use) ---------------- */
const STACK = [
  {k:{en:'Bots & backend',uk:'Боти й бекенд'}, items:['Python','aiogram 3','Telegram Bot API','Telegram Mini Apps','SQLAlchemy','SQLite','httpx','Docker']},
  {k:{en:'Web',uk:'Веб'}, items:['JavaScript','HTML · CSS','Node.js','Solidity · Foundry','EIP-1193 wallets','GitHub Pages']},
  {k:{en:'Data & APIs',uk:'Дані й API'}, items:['REST APIs','pandas','matplotlib','ccxt','Kash API','AniList API','RSS']},
  {k:{en:'Video',uk:'Відео'}, items:['Remotion (React)','FFmpeg','Python edit pipelines','Whisper transcripts','Kokoro · edge-tts voice','Canva AI images']},
  {k:{en:'Workflow',uk:'Робочий процес'}, items:['Git · GitHub','Claude Code (AI-assisted)','Zapier']}
];

/* ================= Rendering ================= */
let lang = localStorage.getItem('lang') || ((navigator.language || '').startsWith('uk') ? 'uk' : 'en');
if (!['en','uk'].includes(lang)) lang = 'en';
const L = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[lang] ?? o.en) : o;
const t = k => T[lang][k];

function statusChip(s) { return `<span class="status ${s === 'live' ? 'live' : ''}">${s === 'live' ? '<i class="live-dot"></i>' : ''}${esc(t(s))}</span>`; }
function linkBtns(p) {
  return (p.links || []).map(l => {
    const ext = /^https?:/.test(l.href);
    return `<a class="btn ${l.primary ? 'btn-primary' : 'btn-ghost'} btn-sm" href="${l.href}" ${ext ? 'target="_blank" rel="noopener"' : ''} ${l.type ? `data-type="${l.type}"` : ''}>${esc(t(l.k))}${ext ? ' ↗' : ''}</a>`;
  }).join('');
}
function renderProjects() {
  const f = PROJECTS.find(p => p.featured);
  $('#featured').innerHTML = `
  <article class="feature reveal in" id="p-${f.id}">
    <div class="feature-copy">
      <div class="chips">${statusChip(f.status)}<span class="chip">${esc(t(f.owner))}</span><span class="chip">${esc(L(f.cat))}</span></div>
      <h3>${esc(L(f.title))}</h3>
      <p>${esc(L(f.purpose))}</p>
      <h4>${esc(t('features'))}</h4>
      <ul class="checks">${L(f.features).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="tags">${f.tech.map(x => `<span>${esc(x)}</span>`).join('')}</div>
      <div class="actions">${linkBtns(f)}</div>
      <p class="small">${esc(L(f.note))}</p>
    </div>
    <div class="feature-shots">${f.imgs.map((s, i) => `<img src="${s}" width="487" height="${i ? 478 : 445}" loading="lazy" decoding="async" alt="${esc(L(f.title))} — screenshot ${i + 1}">`).join('')}</div>
  </article>`;
  $('#projectGrid').innerHTML = PROJECTS.filter(p => !p.featured).map(p => `
  <article class="proj reveal in ${p.wide ? 'wide' : ''}" id="p-${p.id}">
    <div class="proj-shot ${p.banner ? 'banner' : p.wide ? 'land' : 'phone'}"><img src="${p.imgs[0]}" ${p.pos ? `style="object-position:${p.pos}"` : ''} loading="lazy" decoding="async" alt="${esc(L(p.title))} — screenshot"></div>
    <div class="proj-body">
      <div class="chips">${statusChip(p.status)}<span class="chip ${p.owner === 'client' ? 'chip-hl' : ''}">${esc(t(p.owner))}</span></div>
      <h3>${esc(L(p.title))}</h3>
      <p class="cat">${esc(L(p.cat))}</p>
      <p>${esc(L(p.purpose))}</p>
      <ul class="checks sm">${L(p.features).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="tags">${p.tech.map(x => `<span>${esc(x)}</span>`).join('')}</div>
      ${p.note ? `<p class="small">${esc(L(p.note))}</p>` : ''}
      <div class="actions">${linkBtns(p)}</div>
    </div>
  </article>`).join('');
  // fill the empty grid cell before the wide cards with a call to action
  const firstWide = $('#projectGrid .proj.wide');
  firstWide.insertAdjacentHTML('beforebegin', `
  <article class="proj proj-cta reveal in">
    <div class="proj-body">
      <span class="svc-ico"><svg viewBox="0 0 24 24"><path d="M21 4L3 11l6 2 2 6 3-4 4 3z"/></svg></span>
      <h3>${esc(t('ctaT'))}</h3>
      <p>${esc(t('ctaD'))}</p>
      <div class="actions"><a class="btn btn-primary btn-sm" href="#contact" data-type="bot">${esc(t('ctaB'))}</a></div>
    </div>
  </article>`);
}

let vfilter = 'all';
function renderFilters() {
  $('#filters').innerHTML = VCATS.map(c => {
    const n = c === 'all' ? VIDEOS.length : VIDEOS.filter(v => v.c.includes(c)).length;
    return `<button data-f="${c}" class="${c === vfilter ? 'on' : ''}" aria-pressed="${c === vfilter}">${esc(t(c))} <small>${n}</small></button>`;
  }).join('');
  $$('#filters button').forEach(b => b.addEventListener('click', () => { vfilter = b.dataset.f; renderFilters(); applyFilter(); }));
}
function applyFilter() {
  $$('.vcard').forEach(c => {
    const show = vfilter === 'all' || c.dataset.c.split(' ').includes(vfilter);
    c.classList.toggle('hidden', !show);
  });
}
function renderVideos() {
  const grid = $('#vgrid');
  grid.innerHTML = VIDEOS.map(v => `
  <article class="vcard${v.wide ? ' vwide' : ''}" data-id="${v.id}" data-c="${v.c.join(' ')}">
    <div class="vmedia" tabindex="0" role="button" aria-label="${esc(v[lang][0])}">
      <video src="media/${v.id}.mp4" poster="media/${v.id}.jpg" muted loop playsinline preload="none" class="r${v.r.replace(':', 'x')}"></video>
      <span class="ratio">${v.r} · ${esc(v.d)}</span>
      ${v.tag ? `<span class="vtag">${esc(t(v.tag))}</span>` : ''}
      <span class="play"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></span>
    </div>
    <div class="vinfo">
      <small>${v.c.map(c => esc(t(c))).join(' · ')}</small>
      <b>${esc(v[lang][0])}</b>
      <p>${esc(v[lang][1])}</p>
      ${v.facts ? `<ul class="checks sm">${v.facts[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${v.full ? `<button type="button" class="vfull">${esc(t('sound'))}</button>` : ''}
      ${v.yt ? `<a href="${v.yt}" target="_blank" rel="noopener">${esc(t('full'))}</a>` : ''}
      ${v.link ? `<a href="${v.link}" target="_blank" rel="noopener">${esc(t('site'))} ↗</a>` : ''}
    </div>
  </article>`).join('');
  $$('.vcard').forEach(card => {
    const v = VIDEOS.find(x => x.id === card.dataset.id);
    const m = $('.vmedia', card), vid = $('video', card);
    const play = () => vid.play().then(() => card.classList.add('playing')).catch(() => {});
    const stop = () => { vid.pause(); card.classList.remove('playing'); };
    if (matchMedia('(hover: hover)').matches) { m.addEventListener('mouseenter', play); m.addEventListener('mouseleave', stop); }
    m.addEventListener('click', () => openLB(v));
    const fb = $('.vfull', card); if (fb) fb.addEventListener('click', () => openLB(v));
    m.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLB(v); } });
    if (touchIO) touchIO.observe(m);
  });
  applyFilter();
}
// On touch screens play the preview that is in view (one at a time is enough)
const touchIO = matchMedia('(hover: none)').matches && !reduce ? new IntersectionObserver(es => es.forEach(e => {
  const v = $('video', e.target), card = e.target.closest('.vcard');
  if (e.isIntersecting) v.play().then(() => card.classList.add('playing')).catch(() => {});
  else { v.pause(); card.classList.remove('playing'); }
}), { threshold: .75 }) : null;

function renderResearch() {
  $('#researchList').innerHTML = RESEARCH.map(r => `
  <article class="study reveal in">
    <div class="study-media">
      <img src="${r.img}" loading="lazy" decoding="async" alt="${esc(L(r.title))}">
      <img src="${r.chart}" loading="lazy" decoding="async" alt="Chart: ${esc(L(r.title))}">
    </div>
    <div class="study-body">
      <small class="mono">${esc(r.date)}</small>
      <h3>${esc(L(r.title))}</h3>
      <p>${esc(L(r.summary))}</p>
      <ul class="checks sm">${L(r.points).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="small">${esc(t('data'))}: ${esc(L(r.source))}</p>
      <a class="btn btn-ghost btn-sm" href="${r.link}" target="_blank" rel="noopener">${esc(t('readX'))}</a>
    </div>
  </article>`).join('');
}
function renderStack() {
  $('#stackList').innerHTML = STACK.map(g => `
  <div class="stack-group reveal in"><h4>${esc(L(g.k))}</h4><div class="tags">${g.items.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>`).join('');
}

/* ---------------- Language ---------------- */
const EN = {}, EN_PH = {};
$$('[data-i18n]').forEach(el => EN[el.dataset.i18n] = el.innerHTML);
$$('[data-i18n-ph]').forEach(el => EN_PH[el.dataset.i18nPh] = el.placeholder);
function setLang(l, save) {
  lang = l;
  document.documentElement.lang = l;
  const dict = l === 'uk' ? UK : EN;
  $$('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (v) el.innerHTML = v; });
  $$('[data-i18n-ph]').forEach(el => { const v = l === 'uk' ? UK[el.dataset.i18nPh] : EN_PH[el.dataset.i18nPh]; if (v) el.placeholder = v; });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  renderProjects(); renderFilters(); renderVideos(); renderResearch(); renderStack(); updateFormButton();
  bindTypeLinks();
  if (save) localStorage.setItem('lang', l);
}
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

/* ---------------- Theme ---------------- */
$('#themeBtn').addEventListener('click', () => {
  const th = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = th;
  localStorage.setItem('theme', th);
  $('meta[name="theme-color"]').content = th === 'dark' ? '#0b0f0e' : '#f3f0e8';
});

/* ---------------- Links that preset the project type ---------------- */
function bindTypeLinks() {
  $$('[data-type]').forEach(a => {
    if (a.dataset.bound) return; a.dataset.bound = 1;
    a.addEventListener('click', () => { const s = $('#ptype'); if (s && !s.value) s.value = a.dataset.type; });
  });
}

/* ---------------- Contact form ---------------- */
const form = $('#brief'), status = $('#briefStatus');
function updateFormButton() {
  $('#briefBtnText').textContent = FORM_ENDPOINT ? t('send') : t('sendTg');
  if (!FORM_ENDPOINT && !status.dataset.result) { status.textContent = t('noEndpoint'); status.className = 'form-status muted'; }
}
function briefText(d) {
  const type = $('#ptype').selectedOptions[0]?.textContent || d.type;
  return `${t('sheet')}\n\nName: ${d.name}\nContact: ${d.contact}\nType: ${type}\nBudget: ${d.budget || '—'}\n\n${d.description}`;
}
form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form).entries());
  if (d.company_site) return; // bot trap
  if (!d.name.trim() || !d.contact.trim() || !d.type || !d.description.trim()) {
    status.textContent = t('required'); status.className = 'form-status err'; return;
  }
  delete d.company_site;
  status.dataset.result = 1;
  if (!FORM_ENDPOINT) {
    const win = window.open(TELEGRAM, '_blank', 'noopener');
    try { await navigator.clipboard.writeText(briefText(d)); status.textContent = t('copied'); status.className = 'form-status ok'; }
    catch { status.textContent = t('copyFail'); status.className = 'form-status muted'; }
    if (!win) location.href = TELEGRAM;
    return;
  }
  const btn = $('#briefBtn'); btn.disabled = true; $('#briefBtnText').textContent = t('sending');
  try {
    const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...d, page: location.href, lang }) });
    if (!res.ok) throw new Error(res.status);
    status.textContent = t('sent'); status.className = 'form-status ok'; form.reset();
  } catch {
    status.innerHTML = `${esc(t('failed'))} <a href="${TELEGRAM}" target="_blank" rel="noopener">@Verdigo93</a>`; status.className = 'form-status err';
  } finally { btn.disabled = false; updateFormButton(); }
});

/* ---------------- Lightbox ---------------- */
const lb = $('#lb'), lbv = $('#lbv');
let lastFocus;
function openLB(v) {
  lastFocus = document.activeElement;
  // `full` videos have a complete version with sound in media/full/
  lbv.muted = !v.full; lbv.src = `media/${v.full ? 'full/' : ''}${v.id}.mp4`; lbv.poster = `media/${v.id}.jpg`;
  $('#lbt').textContent = v[lang][0]; $('#lbc').textContent = v[lang][1];
  const a = $('#lbl'); if (v.yt || v.link) { a.href = v.yt || v.link; a.textContent = v.yt ? t('full') : t('site') + ' ↗'; a.hidden = false; } else a.hidden = true;
  lb.hidden = false; requestAnimationFrame(() => lb.classList.add('open'));
  lbv.play().catch(() => {});
  $('.lb-close').focus();
  document.body.style.overflow = 'hidden';
}
function closeLB() {
  lb.classList.remove('open'); lbv.pause();
  setTimeout(() => { lb.hidden = true; lbv.removeAttribute('src'); lbv.load(); }, 300);
  document.body.style.overflow = '';
  lastFocus && lastFocus.focus();
}
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-close')) closeLB(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLB(); });

/* ---------------- Reveal on scroll ---------------- */
/* Plays every time a block enters the screen and resets once it has fully
   left, so scrolling up or down replays the animation. */
const rio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && e.intersectionRatio >= .08) e.target.classList.add('in');
  else if (!e.isIntersecting) e.target.classList.remove('in');
}), { threshold: [0, .08] });
const watched = new WeakSet();
function observeReveals() {
  const groups = new Map();
  $$('.reveal').forEach(el => {
    if (watched.has(el)) return;
    watched.add(el);
    const p = el.parentElement; const i = groups.get(p) || 0; groups.set(p, i + 1);
    el.style.transitionDelay = Math.min(i * 60, 300) + 'ms';
    rio.observe(el);
  });
}

/* ---------------- Hero video: play only while visible ---------------- */
const hv = $('#heroVideo');
if (!reduce) new IntersectionObserver(([e]) => { e.isIntersecting ? hv.play().catch(() => {}) : hv.pause(); }, { threshold: .3 }).observe(hv);

/* ---------------- Pointer effects (desktop only) ---------------- */
const glow = $('.glow');
if (!reduce && matchMedia('(hover: hover) and (min-width: 900px)').matches) {
  let gx = innerWidth / 2, gy = innerHeight / 3, tx = gx, ty = gy, raf = 0;
  const loop = () => { gx += (tx - gx) * .1; gy += (ty - gy) * .1;
    glow.style.transform = `translate(${gx - 320}px, ${gy - 320}px)`;
    raf = Math.abs(tx - gx) + Math.abs(ty - gy) > .5 ? requestAnimationFrame(loop) : 0; };
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
  $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .12}px, ${(e.clientY - r.top - r.height / 2) * .18}px)`; });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
  const hvis = $('.hero-visual');
  hvis.addEventListener('pointermove', e => { const r = hvis.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    $$('.tilt', hvis).forEach((el, i) => el.style.transform = `translate(${x * (8 + i * 6)}px, ${y * (8 + i * 6)}px)`); });
  hvis.addEventListener('pointerleave', () => $$('.tilt', hvis).forEach(el => el.style.transform = ''));
} else glow.style.display = 'none';

/* ---------------- Nav ---------------- */
const nav = $('.nav'); let lastY = 0;
addEventListener('scroll', () => {
  const y = scrollY;
  nav.classList.toggle('scrolled', y > 20);
  nav.classList.toggle('hide', y > lastY && y > 500 && lb.hidden);
  lastY = y;
}, { passive: true });
const sio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => sio.observe(s));

/* ---------------- Start ---------------- */
$('#yr').textContent = new Date().getFullYear();
setLang(lang, false);
observeReveals();
rio.observe($('.hero-title'));
