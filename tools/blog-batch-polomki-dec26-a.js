// Статьи под поломки и задачи по кассам и маркировке (партия 26.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-barcode', label: 'Маркировка и Честный знак' },
  { icon: 'ph-fill ph-receipt', label: 'Связка кассы с 1С и учётом' },
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-desktop', label: 'Приходящий администратор' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'vyvod-iz-oborota-chestnyy-znak-kak-nastroit-2027', heroIcon: 'ph-fill ph-barcode',
    ctaInternal: P('chestnyy-znak-markirovka', 'Настроить маркировку и списание'),
    title: 'Вывод из оборота в Честном знаке: как настроить без ошибок',
    metaTitle: 'Вывод из оборота в Честном знаке для бизнеса',
    metaDescription: 'Вывод из оборота в Честном знаке: продажа через кассу, списание документом, статусы чеков, коды ошибок, отмена вывода и цена настройки учёта.',
    excerpt: 'Когда код уходит из оборота по чеку, когда нужен отдельный документ, что делать при отказе и как вернуть ошибочно списанный товар.',
    tags: ['вывод из оборота', 'Честный знак', 'маркировка', 'коды маркировки', 'ОФД'],
    relatedSlugs: ['chestnyy-znak-podklyuchenie-poshagovo-2026', 'nastrojka-chestnogo-znaka-v-1s-i-na-kasse-skaner-i-lokalnyj-modul-2026', 'markirovka-ostatkov-na-sklade-2026', 'tc-piot-kassa-ne-probivaet-markirovannyy-tovar-2026'] }),

  E({ slug: 'oshibka-na-kasse-atol-chto-proverit-2027', heroIcon: 'ph-fill ph-warning-circle',
    ctaInternal: CENA('dorabotka-1s', 'Разобрать ошибку кассы и 1С'),
    title: 'Ошибка АТОЛ на кассе: что значат коды и что проверить',
    metaTitle: 'Ошибка АТОЛ: коды кассы и что проверить',
    metaDescription: 'Ошибка АТОЛ: коды связи, смены, накопителя, лицензии и маркировки по документации, безопасный порядок проверки и когда нужен специалист.',
    excerpt: 'Таблица частых кодов АТОЛ, порядок проверки связи и порта, ошибки накопителя и ОФД и то, что нельзя нажимать.',
    tags: ['АТОЛ', 'ошибка АТОЛ', 'коды ошибок ККТ', 'онлайн-касса', '1С'],
    relatedSlugs: ['nastrojka-kassy-atol-na-zakaz-drajver-1s-i-markirovka-2026', 'oshibka-fn-na-kasse-kody-234-235-resurs-ischerpan-2027', 'dengi-spisali-a-chek-ne-probilsya-ili-zakaz-ne-sozdalsya-chto-proverit-2026', 'kassa-merkuriy-pokazyvaet-oshibku-2027'] }),

  E({ slug: 'kassa-merkuriy-pokazyvaet-oshibku-2027', heroIcon: 'ph-fill ph-cash-register',
    ctaInternal: CENA('prihodyaschiy-administrator', 'Помощь с кассой и компьютером'),
    title: 'Касса Меркурий показывает ошибку: коды и порядок проверки',
    metaTitle: 'Касса Меркурий показывает ошибку: коды',
    metaDescription: 'Касса Меркурий показывает ошибку: коды Incotex по бумаге, смене, SIM, Wi-Fi, ОФД и накопителю, безопасные проверки и когда нужен сервис.',
    excerpt: 'Расшифровка частых номеров по таблице производителя, порядок проверки связи и смены и границы самостоятельного ремонта.',
    tags: ['Меркурий', 'ошибка кассы Меркурий', 'коды ошибок ККТ', 'онлайн-касса', 'ОФД'],
    relatedSlugs: ['oshibka-fn-na-kasse-kody-234-235-resurs-ischerpan-2027', 'podklyuchit-kassu-k-1s-cheki-i-obmen-bez-ruchnogo-vvoda-2026', 'kassovoe-obsluzhivanie-fn-napominaniya-2026', 'oshibka-na-kasse-shtrih-m-2027'] }),

  E({ slug: 'oshibka-na-kasse-shtrih-m-2027', heroIcon: 'ph-fill ph-printer',
    ctaInternal: CENA('dorabotka-1s', 'Разобрать ошибку кассы и обмена'),
    title: 'Ошибка Штрих-М на кассе: коды, блокировка и связь',
    metaTitle: 'Ошибка Штрих-М: коды кассы и что делать',
    metaDescription: 'Ошибка Штрих-М: коды из руководства производителя, причины блокировки кассы, проверка связи тестом драйвера и когда обращаться в сервис.',
    excerpt: 'Коды кассы и накопителя в двух форматах, почему касса блокируется и как проверить связь с компьютером и ОФД.',
    tags: ['Штрих-М', 'ошибка Штрих-М', 'коды ошибок ККТ', 'тест драйвера', 'онлайн-касса'],
    relatedSlugs: ['oshibka-fn-na-kasse-kody-234-235-resurs-ischerpan-2027', 'podklyuchit-kassu-k-1s-cheki-i-obmen-bez-ruchnogo-vvoda-2026', 'tc-piot-kassa-ne-probivaet-markirovannyy-tovar-2026', 'oshibka-na-kasse-atol-chto-proverit-2027'] }),

  E({ slug: 'registraciya-kassy-v-nalogovoy-poryadok-i-oshibki-2027', heroIcon: 'ph-fill ph-stamp',
    ctaInternal: CENA('dorabotka-1s', 'Настроить кассу и учёт'),
    title: 'Регистрация кассы в налоговой: порядок, сроки и ошибки',
    metaTitle: 'Регистрация кассы в налоговой: порядок',
    metaDescription: 'Регистрация кассы в налоговой по 54-ФЗ: заявление, номер, отчёт о регистрации, карточка, сроки, причины отказа и перерегистрация кассы.',
    excerpt: 'Что подготовить, пять шагов регистрации, сроки по статье 4.2 54-ФЗ, частые ошибки и проверка после получения карточки.',
    tags: ['регистрация кассы', 'ККТ', '54-ФЗ', 'ФНС', 'ОФД'],
    relatedSlugs: ['onlayn-kassa-54-fz-2026', 'oshibka-fn-na-kasse-kody-234-235-resurs-ischerpan-2027', 'podklyuchit-kassu-k-1s-cheki-i-obmen-bez-ruchnogo-vvoda-2026', 'chto-sdelat-do-pervoy-prodazhi-registraciya-schet-kassa-uchet-2026'] }),

];
