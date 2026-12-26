// Статьи под запросы «эвотор не включается / касса не печатает чеки / отрицательные остатки / 1С не проводит документ / ошибка СУБД» (партия 26.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-cash-register', label: 'Настройка кассы и учёта товаров' },
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-database', label: 'Копии и восстановление баз' },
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

  E({ slug: 'evotor-ne-vklyuchaetsya-chto-delat-2027', heroIcon: 'ph-fill ph-power',
    ctaInternal: CENA('moysklad-evotor-i-drugie-uchetnye-sistemy', 'Настройка Эвотора: цены и заявка'),
    title: 'Эвотор не включается: что проверить до сервиса',
    metaTitle: 'Эвотор не включается: что делать по моделям',
    metaDescription: 'Эвотор не включается: проверки питания по моделям 6, 7.2, 7.3, 10, 5 и Power, когда нести в сервис, что с чеками и данными, пока касса стоит.',
    excerpt: 'Безопасные проверки по моделям, признаки, при которых нужен сервис, и что делать с продажами, пока терминал не работает.',
    tags: ['Эвотор', 'Эвотор не включается', 'смарт-терминал', 'онлайн-касса', 'ремонт кассы'],
    relatedSlugs: ['nastrojka-evotora-na-zakaz-kassa-tovary-markirovka-i-1s-2026', 'kassa-ne-pechataet-cheki-prichiny-2027', 'smart-terminal-evotor-chto-umeet-2026', 'evotor-atol-ili-oblachnaya-kassa-2026'] }),

  E({ slug: 'kassa-ne-pechataet-cheki-prichiny-2027', heroIcon: 'ph-fill ph-receipt',
    ctaInternal: CENA('moysklad-evotor-i-drugie-uchetnye-sistemy', 'Настройка кассы: цены и заявка'),
    title: 'Касса не печатает чеки: причины и порядок проверки',
    metaTitle: 'Касса не печатает чеки: причины и проверка',
    metaDescription: 'Касса не печатает чеки: лента и крышка, зависший чек, настройки печати, связь с ОФД. Таблица причин, чего не нажимать и когда нужен сервис.',
    excerpt: 'Как проверить ленту и настройки, не пробить чек дважды, разобрать зависшую операцию и понять, когда нужен мастер.',
    tags: ['онлайн-касса', 'касса не печатает чеки', 'термолента', 'Эвотор', 'ОФД'],
    relatedSlugs: ['tc-piot-kassa-ne-probivaet-markirovannyy-tovar-2026', 'oshibka-fn-na-kasse-kody-234-235-resurs-ischerpan-2027', 'evotor-ne-vklyuchaetsya-chto-delat-2027', 'nastrojka-kassy-atol-na-zakaz-drajver-1s-i-markirovka-2026'] }),

  E({ slug: 'otricatelnye-ostatki-v-1s-kak-nayti-i-ispravit-2027', heroIcon: 'ph-fill ph-minus-circle',
    ctaInternal: CENA('dorabotka-1s', 'Разобрать остатки в 1С: цены и заявка'),
    title: 'Отрицательные остатки в 1С: как найти и исправить',
    metaTitle: 'Отрицательные остатки в 1С: найти и исправить',
    metaDescription: 'Отрицательные остатки в 1С: отчеты для поиска, таблица причин, порядок исправления с копией базы, чего не делать и когда нужен программист.',
    excerpt: 'Как найти первый минус по дате, разобрать причину и исправить документы без оприходования из воздуха.',
    tags: ['1С', 'отрицательные остатки', 'учет товаров', 'склад в 1С', 'перепроведение'],
    relatedSlugs: ['1s-ne-provodit-dokument-chto-proverit-2027', 'uslugi-programmista-1s-chto-zakazat-razovo-2027', 'otchety-v-1s-na-zakaz-nastroyka-otchetov-2027', 'nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027'] }),

  E({ slug: '1s-ne-provodit-dokument-chto-proverit-2027', heroIcon: 'ph-fill ph-file-x',
    ctaInternal: CENA('dorabotka-1s', 'Разобрать ошибку 1С: цены и заявка'),
    title: '1С не проводит документ: что проверить по порядку',
    metaTitle: '1С не проводит документ: причины и проверка',
    metaDescription: '1С не проводит документ: как прочитать ошибку, дата запрета, незаполненные поля, остатки, права, расширения и когда звать программиста.',
    excerpt: 'Порядок проверки при ошибке проведения: сообщение, дата запрета, поля, остатки, права и опыты на копии базы.',
    tags: ['1С', '1С не проводит документ', 'ошибка при проведении', 'дата запрета', 'программист 1С'],
    relatedSlugs: ['otricatelnye-ostatki-v-1s-kak-nayti-i-ispravit-2027', 'oshibka-subd-v-1s-chto-delat-2027', 'obnovlenie-1s-na-zakaz-platforma-konfiguraciya-i-dorabotannaya-baza-2026', 'uslugi-programmista-1s-chto-zakazat-razovo-2027'] }),

  E({ slug: 'oshibka-subd-v-1s-chto-delat-2027', heroIcon: 'ph-fill ph-database',
    ctaInternal: CENA('soprovozhdenie-1s', 'Помощь с базой 1С: цены и заявка'),
    title: 'Ошибка СУБД 1С: что делать, чтобы не потерять базу',
    metaTitle: 'Ошибка СУБД 1С: что делать и в каком порядке',
    metaDescription: 'Ошибка СУБД 1С: сначала копия базы, затем разбор текста. Файловая база и chdbfl, MS SQL и PostgreSQL, место на диске и когда звать специалиста.',
    excerpt: 'Копия до любых действий, разбор сообщения по таблице и разные пути для файловой и серверной базы.',
    tags: ['1С', 'ошибка СУБД 1С', 'chdbfl', 'MS SQL', 'PostgreSQL'],
    relatedSlugs: ['kak-vosstanovit-bazu-1s-povrezhdena-ili-udalena-2026', 'oshibka-soedineniya-s-serverom-1s-chto-proverit-2027', 'rezervnoe-kopirovanie-1c-2026', 'nastrojka-postgresql-i-ms-sql-dlya-1s-na-zakaz-kopii-i-obsluzhivanie-2026'] }),

];
