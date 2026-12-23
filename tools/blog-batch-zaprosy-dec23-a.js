// Статьи под реальные поисковые запросы: MAX, мини-приложения, боты, ИИ-агенты, онлайн-консультант (партия 23.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-23';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка учёта, CRM, сайта и мессенджеров' },
  { icon: 'ph-fill ph-robot', label: 'Боты и ИИ-помощники для рутины' },
  { icon: 'ph-fill ph-code', label: 'Сайты, боты и системы под задачу' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'max-kalendar-bronirovaniya-zapis-klientov-bez-sayta-2027', heroIcon: 'ph-fill ph-calendar-check', category: 'development', readingMinutes: 8,
    ctaInternal: P('max-mini-app-bronirovanie', 'Запись и бронирование в MAX'),
    title: 'Календарь бронирования в MAX (Макс): запись клиентов без сайта',
    metaTitle: 'Календарь бронирования в MAX (Макс): запись без сайта',
    metaDescription: 'Календарь бронирования в MAX (Макс) без сайта: бот или мини-приложение, как считаются слоты, что есть из готового, сколько стоит и что нужно от вас.',
    excerpt: 'Как записывать клиентов в MAX без сайта: бот с кнопками или мини-приложение с календарём, правила слотов, напоминания, готовые сервисы и ориентиры по цене из моего прайса.',
    tags: ['MAX', 'Макс', 'запись клиентов', 'календарь бронирования', 'бот'],
    relatedSlugs: ['mini-app-v-max-dlya-biznesa-2026', 'onlayn-zapis-na-sayte-vidzhet-yclients-ili-svoya-forma-2026', 'zakazat-chat-bota-zapis-cena-2027', 'kak-sdelat-platezhnogo-bota-v-max-2027'] }),

  E({ slug: 'ii-agent-upravlyaet-telefonom-chto-mozhno-segodnya-i-predel-2027', heroIcon: 'ph-fill ph-device-mobile', category: 'expert', readingMinutes: 9,
    ctaInternal: P('ai-agent-kak-servis', 'Обсудить ИИ-агента'),
    title: 'ИИ-агент, который управляет телефоном: что можно сегодня и где предел',
    metaTitle: 'ИИ-агент управляет телефоном: что можно и где предел',
    metaDescription: 'ИИ-агент, который может управлять телефоном: три способа, что уже работает, где предел (банки, коды, скорость), как запускать безопасно и сколько стоит пилот.',
    excerpt: 'Агент управляет Android через ADB, службу специальных возможностей или API приложения. Разбираю, что запускается сегодня, где предел и как проверить идею пилотом без риска для личного телефона.',
    tags: ['ИИ-агент', 'смартфон', 'Android', 'автоматизация', 'ADB'],
    relatedSlugs: ['ii-agent-upravlyaet-smartfonom-2026', 'waydroid-android-prilozheniya-na-linux-kompyutere-bez-emulyatora-2026', 'hermes-agent-ai-assistent-na-servere-2026', 'android-sms-gateway-svoy-sms-shlyuz-na-telefone-s-api-dlya-uvedomleniy-klientam-2026'] }),

  E({ slug: 'adminka-dlya-chat-bota-na-svoem-servere-chto-dolzhno-byt-2027', heroIcon: 'ph-fill ph-gear', category: 'development', readingMinutes: 9,
    ctaInternal: P('bot-dlya-biznesa', 'Бот для бизнеса с админкой'),
    title: 'Админка для чат-бота на своём сервере: что в ней должно быть',
    metaTitle: 'Админка чат-бота на своём сервере: что должно быть',
    metaDescription: 'Админка для чат-бота на своём сервере (self-hosted): 10 функций, перехват диалога оператором, редактор текстов, роли, журнал, рассылки и ориентиры по цене.',
    excerpt: 'Что должно быть в админке бота, который живёт на вашем сервере: диалоги и перехват оператором, тексты без выкладки, роли, журнал, рассылки, контроль здоровья. Опыт из моих проектов и ориентиры по цене.',
    tags: ['админка', 'чат-бот', 'self-hosted', 'MAX', 'Telegram'],
    relatedSlugs: ['bot-peredaet-dialog-cheloveku-operator-istoriya-2026', 'botpress-ai-chat-boty-2026', 'self-hosted-infrastruktura-2026', 'bot-plus-rassylka-max-povtornye-prodazhi-2027'] }),

  E({ slug: 'vhod-i-avtorizaciya-v-mini-prilozhenii-max-initdata-telefon-2027', heroIcon: 'ph-fill ph-lock-key', category: 'development', readingMinutes: 9,
    ctaInternal: P('max-mini-app-pod-klyuch', 'Мини-приложение MAX под ключ'),
    title: 'Вход и авторизация в мини-приложении MAX (Макс): как сделать',
    metaTitle: 'Авторизация в мини-приложении MAX (Макс): как сделать',
    metaDescription: 'Как сделать вход в мини-приложении MAX (Макс): проверка initData, подпись hash, requestContact для телефона, срок auth_date, вход из браузера и ошибки.',
    excerpt: 'Как в мини-приложении MAX узнать, кто его открыл: проверка подписи initData на сервере, запрос номера через requestContact, срок действия данных, мост для входа из браузера и типичные ошибки.',
    tags: ['MAX', 'Макс', 'мини-приложение', 'авторизация', 'initData'],
    relatedSlugs: ['vhod-v-mini-prilozhenie-telegram-max-bez-parolya-2026', 'mini-app-v-max-dlya-biznesa-2026', 'referalnaya-mehanika-v-max-keys-2027', 'avtovse-max-bot-miniapp-keys-2026'] }),

  E({ slug: 'skolko-stoit-telegram-mini-app-na-zakaz-2027', heroIcon: 'ph-fill ph-calculator', category: 'development', readingMinutes: 8,
    ctaInternal: P('bot-dlya-biznesa', 'Рассчитать Mini App или бота'),
    title: 'Telegram (Телеграм) Mini App: сколько стоит разработка на заказ',
    metaTitle: 'Telegram (Телеграм) Mini App: сколько стоит разработка',
    metaDescription: 'Сколько стоит Telegram (Телеграм) Mini App на заказ: из чего складывается цена, ориентиры от 150 000 ₽, три примера со сложением и что платится отдельно.',
    excerpt: 'Цена Telegram Mini App складывается из бота, интерфейса, сервера, оплаты, админки и интеграций. Разбираю по позициям моего прайса, показываю три примера сметы и что оплачивается поставщикам отдельно.',
    tags: ['Telegram', 'Телеграм', 'Mini App', 'стоимость разработки', 'мини-приложение'],
    relatedSlugs: ['telegram-mini-app-chto-eto-2026', 'skolko-stoit-chat-bot-2026', 'skolko-stoit-mobilnoe-prilozhenie-2026', 'vk-mini-app-dlya-biznesa-2026'] }),

  E({ slug: 'besplatnyy-onlayn-konsultant-na-sayt-chto-vybrat-i-kogda-ne-hvataet-2027', heroIcon: 'ph-fill ph-chats-circle', category: 'sales', readingMinutes: 8,
    ctaInternal: P('ai-konsultant', 'Заказать ИИ-консультанта'),
    title: 'Бесплатный онлайн-консультант на сайт: что выбрать и когда мало',
    metaTitle: 'Бесплатный онлайн-консультант на сайт: что выбрать',
    metaDescription: 'Бесплатный онлайн-консультант на сайт: обзор Jivo (Живо), tawk.to, Crisp, Talk-Me и Битрикс24, лимиты на декабрь 2026 и когда бесплатного чата уже не хватает.',
    excerpt: 'Обзор бесплатных онлайн-консультантов для сайта по официальным страницам тарифов на декабрь 2026: лимиты, подводные камни с персональными данными и признаки, когда нужен ИИ-консультант.',
    tags: ['онлайн-консультант', 'чат на сайт', 'Jivo', 'Живо', 'бесплатно'],
    relatedSlugs: ['onlayn-chat-na-sayt-jivo-ili-svoy-vidzhet-otvety-v-messendzher-2026', 'svoy-vidzhet-onlayn-chata-2027', 'ai-konsultant-dlya-biznesa-2026', 'klienty-pishut-nochyu-ii-konsultant-2026'] }),

];
