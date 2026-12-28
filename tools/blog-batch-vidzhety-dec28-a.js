// Статьи про виджеты: MAX на сайт, форма заявки, виджет на экран телефона (партия 28.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-28';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для сайтов и приложений', services: [
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram, окна чата на сайте' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Заявки с сайта в мессенджер, CRM и 1С' },
  { icon: 'ph-fill ph-app-window', label: 'Виджеты и веб-программы под ваш процесс' },
  { icon: 'ph-fill ph-device-mobile', label: 'Мобильные приложения и PWA' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учёта под ваш процесс'),
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'vidzhet-max-na-sayt-2027', heroIcon: 'ph-fill ph-chat-circle',
    title: 'Виджет MAX (Макс) на сайт: кнопка, чат-бот и переписка с ответами из MAX',
    metaTitle: 'Виджет Макс на сайт: кнопка MAX, чат-бот и ответы из MAX',
    metaDescription: 'Виджет Макс на сайт: что MAX официально даёт, как поставить кнопку самому и когда нужен бот или окно чата с ответами из MAX от 30 000 ₽.',
    excerpt: 'Ссылки на профиль, канал и бота, что есть в документации MAX, как поставить кнопку самому и когда нужно своё окно чата.',
    tags: ['виджет MAX', 'MAX на сайт', 'чат на сайте', 'чат-бот', 'мессенджер MAX'],
    ctaInternal: P('bot-dlya-biznesa', 'Чат-бот для бизнеса'),
    relatedSlugs: ['onlayn-chat-na-sayt-jivo-ili-svoy-vidzhet-otvety-v-messendzher-2026', 'svoy-vidzhet-onlayn-chata-2027', 'kak-sozdat-bota-v-max-poshagovo-2026', 'vidzhet-formy-zayavki-na-sayt-2027'] }),

  E({ slug: 'vidzhet-formy-zayavki-na-sayt-2027', heroIcon: 'ph-fill ph-note-pencil',
    title: 'Виджет формы на сайт: заявки в мессенджер и CRM, защита от спама и 152-ФЗ',
    metaTitle: 'Виджет формы на сайт: заявки в мессенджер и CRM',
    metaDescription: 'Виджет формы на сайт: какие поля нужны, куда слать заявки, защита от спама и 152-ФЗ. Когда хватит конструктора и свой виджет от 20 000 ₽.',
    excerpt: 'Что должна уметь форма заявки, как не потерять обращение при сбое, что проверить по 152-ФЗ и почему с Telegram есть нюанс.',
    tags: ['форма на сайт', 'виджет формы', 'заявки с сайта', '152-ФЗ', 'защита от спама'],
    relatedSlugs: ['zayavki-s-sayta-v-telegram-i-celi-metriki-2026', 'kviz-voronka-zayavki-2026', 'cap-kapcha-bez-google-dlya-formy-na-sayte-2026', 'vidzhet-max-na-sayt-2027'] }),

  E({ slug: 'vidzhet-na-ekran-telefona-dlya-prilozheniya-2027', heroIcon: 'ph-fill ph-device-mobile',
    title: 'Создать виджет на экран телефона для своего приложения: Android, iPhone и смета',
    metaTitle: 'Создать виджет на экран телефона для своего приложения',
    metaDescription: 'Как создать виджет для своего приложения на Android и iPhone: что он умеет, как часто обновляется, что заложить в смету и цены от 3 000 ₽ за час.',
    excerpt: 'Что виджет умеет и чего не умеет по документации Google и Apple, частота обновления, примеры для бизнеса и статьи сметы.',
    tags: ['создать виджет', 'виджет на экран', 'мобильное приложение', 'Android', 'iPhone'],
    ctaInternal: { url: `${S}/services/mobile-apps/`, label: 'Разработка мобильных приложений' },
    relatedSlugs: ['razrabotka-mobilnogo-prilozheniya-etapy-i-chto-podgotovit-2027', 'prilozhenie-dlya-iphone-v-rossii-2027', 'bot-vmesto-mobilnogo-prilozheniya-2026', 'karta-loyalnosti-v-telefone-bez-prilozheniya-2026'] }),

];
