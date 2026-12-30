// 30.12.2026: Калининградская область.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));
const KIND = {
  c1: { icon: 'ph-fill ph-database', cta: ['/predlozheniya/integraciya-sistem/', 'Интеграция 1С и других систем'], title: 'Что я делаю с 1С', s: [['ph-gear', 'Настройка и доработка'], ['ph-arrows-clockwise', 'Обмен с сайтом и другими базами'], ['ph-chart-bar', 'Отчёты для руководителя'], ['ph-hard-drives', 'Копия базы и резервные копии']] },
  cz: { icon: 'ph-fill ph-barcode', cta: ['/predlozheniya/chestnyy-znak-markirovka/', 'Маркировка «Честный знак»'], title: 'Что я делаю по маркировке', s: [['ph-gear', 'Настройка 1С и кассы'], ['ph-barcode', 'Сканеры, терминалы и этикетки'], ['ph-arrows-clockwise', 'Обмен документами с кодами'], ['ph-magnifying-glass', 'Разбор расхождений']] },
  crm: { icon: 'ph-fill ph-users-three', cta: ['/predlozheniya/vnedrenie-crm-1s-sklad-dlya-kompanii/', 'CRM, 1С и склад'], title: 'Что я делаю для CRM', s: [['ph-funnel', 'Этапы сделки и отчёты'], ['ph-arrows-clockwise', 'Связь с 1С, сайтом и телефоном'], ['ph-table', 'Перенос из таблиц'], ['ph-graduation-cap', 'Обучение на ваших сделках']] },
  bot: { icon: 'ph-fill ph-chat-circle-dots', cta: ['/predlozheniya/bot-dlya-biznesa/', 'Бот для бизнеса'], title: 'Что я делаю для бота', s: [['ph-chat-circle-dots', 'Бот в MAX и Telegram'], ['ph-users', 'Роли и уведомления'], ['ph-arrows-clockwise', 'Связь с CRM и 1С'], ['ph-hard-drives', 'Запуск на вашем сервере']] },
  app: { icon: 'ph-fill ph-device-mobile', cta: ['/development/native-mobile/', 'Мобильные приложения'], title: 'Что я делаю для приложения', s: [['ph-pencil-ruler', 'Сценарий и прототип'], ['ph-device-mobile', 'Веб, мини и мобильное приложение'], ['ph-arrows-clockwise', 'Связь с вашими программами'], ['ph-code', 'Код и доступы у вас']] },
  site: { icon: 'ph-fill ph-globe', cta: ['/development/sites/', 'Разработка сайтов'], title: 'Что я делаю для сайта', s: [['ph-browser', 'Лендинг и корпоративный сайт'], ['ph-calculator', 'Калькуляторы и бронирование'], ['ph-arrows-clockwise', 'Перенос с конструктора'], ['ph-bell', 'Заявки в мессенджер и CRM']] },
  b24: { icon: 'ph-fill ph-kanban', cta: ['/predlozheniya/integraciya-sistem/', 'Интеграция 1С и других систем'], title: 'Что я делаю с Битрикс24', s: [['ph-funnel', 'Воронки, задачи и права'], ['ph-robot', 'Роботы и автоматические действия'], ['ph-arrows-clockwise', 'Связь с 1С и сайтом'], ['ph-table', 'Перенос из таблиц и amoCRM']] },
};
const E = (kind, slug, title, metaTitle, metaDescription, excerpt, tags, related) => {
  const k = KIND[kind];
  const html = C(slug);
  return {
    slug, title, metaTitle, metaDescription, excerpt, published: true, datePublished: D, dateModified: D, readingMinutes: 4, category: 'development',
    heroIcon: k.icon, tags: tags.split(', '), relatedSlugs: related.split(' '), toc: tocFrom(html), contentHtml: html,
    ctaInternal: { url: S + k.cta[0], label: k.cta[1] },
    servicesOffer: { title: k.title, services: k.s.map(([icon, label]) => ({ icon: 'ph-fill ' + icon, label })) },
  };
};

module.exports = [
  E('c1', 'nastroyka-1s-v-kaliningrade-2027', 'Настройка 1С в Калининграде: товар в пути, склад и себестоимость', 'Настройка 1С в Калининграде',
    'Настройка и доработка 1С в Калининграде: товар в пути, себестоимость с доставкой, обмен, права. От 2 700 ₽ за час, удалённо.',
    'Как перестать продавать то, что ещё едет, и видеть настоящую себестоимость.',
    'настройка 1с калининград, программист 1с калининград, сопровождение 1с калининград, товар в пути 1с',
    '1s-dlya-rezidentov-oez-v-kaliningrade-2027 sozdanie-saytov-v-kaliningrade-2027 chestnyy-znak-v-1s-v-kaliningrade-2027 nastroyka-1s-v-sovetske-chernyahovske-i-guseve-2027'),
  E('site', 'sozdanie-saytov-v-kaliningrade-2027', 'Создание сайтов в Калининграде: для города и для всей страны', 'Создание сайтов в Калининграде',
    'Разработка сайтов в Калининграде: услуги для горожан или продажи в другие регионы с расчётом доставки. От 40 000 ₽.',
    'Местному клиенту и покупателю с основной части страны нужны разные сайты.',
    'создание сайтов калининград, разработка сайтов калининград, интернет магазин калининград, сайт с доставкой по россии',
    'crm-v-kaliningrade-2027 sozdanie-saytov-v-zelenogradske-i-svetlogorske-2027 sayt-dlya-gostinicy-v-kaliningradskoy-oblasti-2027 nastroyka-1s-v-kaliningrade-2027'),
  E('b24', 'bitrix24-v-kaliningrade-2027', 'Битрикс24 в Калининграде: заказы с поставкой и монтажом', 'Битрикс24 в Калининграде: внедрение',
    'Внедрение Битрикс24 в Калининграде: этапы заказа с ожиданием комплектующих, задачи, сообщения клиенту. От 50 000 ₽.',
    'Как всегда знать, на каком этапе заказ и когда приедут комплектующие.',
    'битрикс24 калининград, внедрение битрикс24 калининград, настройка битрикс24, crm для заказов с монтажом',
    'crm-v-kaliningrade-2027 roboty-bitrix24-10-scenariev-2026 vnedrenie-bitrix24-ulan-ude-krasnoyarsk-kaliningrad-2026 nastroyka-1s-v-kaliningrade-2027'),
  E('crm', 'crm-v-kaliningrade-2027', 'CRM в Калининграде: одна карточка на каждого клиента', 'CRM в Калининграде: внедрение и цены',
    'CRM для компаний Калининграда: туры, производство с дилерами, услуги по записи, монтаж. От 50 000 ₽, удалённо.',
    'Какой отчёт нужен именно вашему бизнесу и что перенести из таблиц.',
    'crm калининград, внедрение crm калининград, crm система для бизнеса, amocrm калининград',
    'bitrix24-v-kaliningrade-2027 boty-dlya-biznesa-v-kaliningrade-2027 sozdanie-saytov-v-kaliningrade-2027 crm-tablica-klientov-iz-excel-2026'),
  E('app', 'razrabotka-prilozheniy-v-kaliningrade-2027', 'Разработка приложений в Калининграде: для тех, кто работает с телефона', 'Разработка приложений в Калининграде',
    'Приложения для бизнеса Калининграда: мини-приложение в мессенджере, веб и мобильное, работа без связи. От 150 000 ₽.',
    'Какую форму приложения выбрать под ваш ежедневный сценарий.',
    'разработка приложений калининград, мобильное приложение калининград, приложение для сотрудников, мини приложение',
    'boty-dlya-biznesa-v-kaliningrade-2027 prilozhenie-dlya-obekta-bez-interneta-oflayn-rezhim-pwa-2026 crm-v-kaliningrade-2027 sozdanie-saytov-v-kaliningrade-2027'),
  E('cz', 'chestnyy-znak-v-1s-v-kaliningrade-2027', 'Честный знак в 1С в Калининграде: приёмка поставки с материка', 'Честный знак в 1С в Калининграде',
    'Настройка маркировки в 1С в Калининграде: приёмка по факту поступления, расхождения, касса, остатки. От 15 000 ₽.',
    'Документ пришёл раньше коробок: как принимать и не путаться в кодах.',
    'честный знак 1с калининград, маркировка калининград, настройка честного знака, приемка маркированного товара',
    'nastroyka-1s-v-kaliningrade-2027 markirovka-ostatkov-na-sklade-2026 chestnyy-znak-podklyuchenie-poshagovo-2026 chestnyy-znak-v-1s-v-omske-2027'),
  E('bot', 'boty-dlya-biznesa-v-kaliningrade-2027', 'Боты для бизнеса в Калининграде: даты, заказы и статусы', 'Боты для бизнеса в Калининграде',
    'Разработка ботов в MAX и Telegram для бизнеса Калининграда: бронь, статус заказа, заявки с фото. От 30 000 ₽.',
    'Какие сезонные вопросы отдать боту, а какие оставить сотруднику.',
    'боты для бизнеса калининград, разработка ботов калининград, бот max калининград, бот для записи',
    'crm-v-kaliningrade-2027 razrabotka-prilozheniy-v-kaliningrade-2027 sayt-dlya-gostinicy-v-kaliningradskoy-oblasti-2027 bot-v-max-v-novosibirske-2027'),
  E('c1', '1s-dlya-rezidentov-oez-v-kaliningrade-2027', '1С для резидентов ОЭЗ в Калининграде: раздельный учёт по инвестпроекту', '1С для резидентов ОЭЗ в Калининграде',
    'Настройка 1С для резидентов особой экономической зоны: раздельный учёт доходов и расходов по инвестпроекту. Удалённо.',
    'Как сделать так, чтобы признак проекта был в каждом документе, а не восстанавливался в конце года.',
    '1с для резидентов оэз, раздельный учет оэз калининград, учет инвестиционного проекта в 1с, настройка 1с резидент оэз',
    'nastroyka-1s-v-kaliningrade-2027 nastroyka-proizvodstva-v-1s-s-chego-nachat-2027 nastroyka-1s-v-severske-2027 bitrix24-v-kaliningrade-2027'),
  E('site', 'sayt-dlya-gostinicy-v-kaliningradskoy-oblasti-2027', 'Сайт для гостиницы в Калининграде и Светлогорске с бронированием', 'Сайт для гостиницы в Калининграде',
    'Сайт гостиницы или гостевого дома в Калининградской области: цены на даты, бронирование, предоплата. От 40 000 ₽.',
    'Прямые брони рядом с площадками и без двойных заселений.',
    'сайт для гостиницы калининград, сайт гостевого дома светлогорск, бронирование на сайте, сайт апартаментов',
    'sozdanie-saytov-v-zelenogradske-i-svetlogorske-2027 boty-dlya-biznesa-v-kaliningrade-2027 sozdanie-saytov-v-kaliningrade-2027 1s-i-sayty-v-elizovo-i-vilyuchinske-2027'),
  E('site', 'sozdanie-saytov-v-zelenogradske-i-svetlogorske-2027', 'Создание сайтов в Зеленоградске и Светлогорске: кафе, прокату, мастерам', 'Сайты в Зеленоградске и Светлогорске',
    'Сайты для малого бизнеса Зеленоградска и Светлогорска: меню, прокат, фотограф, сувениры. Лендинг от 40 000 ₽.',
    'Одна быстрая страница для гостя, который уже в городе.',
    'создание сайтов зеленоградск, создание сайтов светлогорск, сайт кафе, сайт проката',
    'sayt-dlya-gostinicy-v-kaliningradskoy-oblasti-2027 sozdanie-saytov-v-kaliningrade-2027 sozdanie-saytov-v-yurge-2027 boty-dlya-biznesa-v-kaliningrade-2027'),
  E('c1', 'nastroyka-1s-v-sovetske-chernyahovske-i-guseve-2027', 'Настройка 1С в Советске, Черняховске и Гусеве: удалённо', 'Настройка 1С в Советске и Черняховске',
    'Настройка 1С в Советске, Черняховске и Гусеве: производство, магазин, перевозки, обновления. От 2 700 ₽ за час.',
    'Вопросы, которые копятся, пока программист далеко, и порядок удалённой работы.',
    'настройка 1с советск, настройка 1с черняховск, настройка 1с гусев, программист 1с калининградская область',
    'nastroyka-1s-v-kaliningrade-2027 nastroyka-proizvodstva-v-1s-s-chego-nachat-2027 nastroyka-1s-roznica-dlya-magazina-2027 1s-dlya-rezidentov-oez-v-kaliningrade-2027'),
];
