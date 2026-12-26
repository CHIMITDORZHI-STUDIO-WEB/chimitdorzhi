// Статьи под запросы «касса ошибка фн / настройка весов 1с / настройка frontol / настройка контур маркета / настройка r keeper» (партия 26.12.2026, пакет C).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-cash-register', label: 'Настройка кассы и учётных программ' },
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-barcode', label: 'Маркировка и ЕГАИС' },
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

  E({ slug: 'oshibka-fn-na-kasse-kody-234-235-resurs-ischerpan-2027', heroIcon: 'ph-fill ph-warning',
    ctaInternal: CENA('moysklad-evotor-i-drugie-uchetnye-sistemy', 'Разобрать ошибку кассы: цены и заявка'),
    title: 'Ошибка ФН на кассе: коды 234 и 235, ресурс исчерпан',
    metaTitle: 'Ошибка ФН на кассе: коды 234 и 235, что делать',
    metaDescription: 'Ошибка ФН на кассе: что значат коды 234 и 235 у Эвотора, проверка передачи в ОФД, замена накопителя, перерегистрация и когда звать мастера.',
    excerpt: 'Что проверить при ошибке ФН, чем 234 отличается от 235, как осторожно менять накопитель и что не стоит нажимать наугад.',
    tags: ['ошибка ФН', 'касса ошибка ФН', 'ФН 234', 'ФН 235', 'замена фискального накопителя'],
    relatedSlugs: ['kassovoe-obsluzhivanie-fn-napominaniya-2026', 'onlayn-kassa-54-fz-2026', 'podklyuchit-kassu-k-1s-cheki-i-obmen-bez-ruchnogo-vvoda-2026', 'nastrojka-evotora-na-zakaz-kassa-tovary-markirovka-i-1s-2026'] }),

  E({ slug: 'nastroyka-torgovyh-vesov-shtrih-cas-massa-k-i-1s-2027', heroIcon: 'ph-fill ph-scales',
    ctaInternal: CENA('dorabotka-1s', 'Настроить весы и обмен с 1С'),
    title: 'Настройка торговых весов: Штрих-Принт, CAS, Масса-К и 1С',
    metaTitle: 'Настройка весов Штрих-Принт, CAS, Масса-К с 1С',
    metaDescription: 'Настройка весов с 1С: связь по сети или COM-порту, драйвер, правило обмена, выгрузка товаров, штрихкод на этикетке, поверка и частые сбои.',
    excerpt: 'Как связать весы с печатью этикеток и 1С, настроить правило обмена, не стереть товары в весах и проверить штрихкод на кассе.',
    tags: ['настройка весов 1С', 'настройка весов Штрих-Принт', 'Масса-К', 'CAS', 'весы с печатью этикеток'],
    relatedSlugs: ['vesovoy-tovar-i-sroki-godnosti-v-1c-2026', 'nastroyka-printera-etiketok-shablony-i-pechat-iz-ucheta-2027', 'nastroyka-1s-roznica-dlya-magazina-2027', 'pechat-etiketok-iz-1c-i-s-tsd-2026'] }),

  E({ slug: 'nastroyka-frontol-obmen-s-1s-i-markirovka-2027', heroIcon: 'ph-fill ph-cash-register',
    ctaInternal: CENA('dorabotka-1s', 'Настроить Frontol и обмен с 1С'),
    title: 'Настройка Frontol 6: оборудование, обмен с 1С и маркировка',
    metaTitle: 'Настройка Frontol: обмен с 1С и маркировка',
    metaDescription: 'Настройка Frontol 6 по порядку: база и пользователи, ККТ, обмен с 1С через FrontolService, маркировка и ТС ПИоТ, частые сбои и цена.',
    excerpt: 'Порядок настройки Frontol: копия базы, оборудование, каталоги обмена и служба, проверка маркированных товаров и таблица сбоев.',
    tags: ['Frontol', 'настройка Frontol', 'обмен с 1С', 'ТС ПИоТ', 'маркировка'],
    relatedSlugs: ['nastrojka-kassy-atol-na-zakaz-drajver-1s-i-markirovka-2026', 'podklyuchit-kassu-k-1s-cheki-i-obmen-bez-ruchnogo-vvoda-2026', 'tc-piot-kassa-ne-probivaet-markirovannyy-tovar-2026', 'nastrojka-chestnogo-znaka-v-1s-i-na-kasse-skaner-i-lokalnyj-modul-2026'] }),

  E({ slug: 'nastroyka-kontur-marketa-kassa-markirovka-egais-2027', heroIcon: 'ph-fill ph-storefront',
    ctaInternal: CENA('moysklad-evotor-i-drugie-uchetnye-sistemy', 'Настроить Контур.Маркет: цены и заявка'),
    title: 'Настройка Контур.Маркета: касса, маркировка и ЕГАИС',
    metaTitle: 'Настройка Контур Маркета: касса и маркировка',
    metaDescription: 'Настройка Контур Маркета: кассиры и касса, код активации, синхронизация, маркировка, ТС ПИоТ, подключение ЕГАИС через УТМ и частые сбои.',
    excerpt: 'Порядок настройки Контур.Маркета от кассы до ЕГАИС: что подготовить, какие шаги проверить и где искать причину сбоя.',
    tags: ['Контур.Маркет', 'настройка Контур Маркета', 'ЕГАИС', 'маркировка', 'ТС ПИоТ'],
    relatedSlugs: ['egais-magazin-kafe-alkogol-chto-nuzhno-2026', 'chestnyy-znak-podklyuchenie-poshagovo-2026', 'tc-piot-kassa-ne-probivaet-markirovannyy-tovar-2026', 'programma-dlya-magazina-bez-1c-uchet-ostatki-kassa-2027'] }),

  E({ slug: 'nastroyka-r-keeper-dlya-restorana-2027', heroIcon: 'ph-fill ph-fork-knife',
    ctaInternal: P('obshchepit', 'Настроить r_keeper под заведение'),
    title: 'Настройка r_keeper для ресторана: меню, кухня и копии',
    metaTitle: 'Настройка r_keeper: меню, печать на кухне, копии',
    metaDescription: 'Настройка r_keeper по документации: копии базы, станции и права, меню и цены, сервис-печать на кухню, Честный знак, сбои и цена работ.',
    excerpt: 'Что сделать перед изменениями в r_keeper, как настроить меню и печать на кухню, что проверить при сбоях и когда звать дилера.',
    tags: ['r_keeper', 'настройка r_keeper', 'ресторан', 'сервис-печать', 'общепит'],
    relatedSlugs: ['iiko-ili-r-keeper-chto-vybrat-2026', 'iiko-r-keeper-otchety-vladelcu-2026', 'nastroyka-iiko-dlya-kafe-i-restorana-2027', 'egais-magazin-kafe-alkogol-chto-nuzhno-2026'] }),

];
