// Региональные статьи под заказчиков: Барнаул, Кемерово, Новокузнецк, Благовещенск, Хабаровск, Абакан, Иркутск (поддержка), Рязань (08.12.2026).
// Бюджеты складываются из позиций tools/prices-data.js, лицензии и железо третьих сторон считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-08';
const S = 'https://chimitdorzhi.tech';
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
    { published: true, datePublished: D, dateModified: D, readingMinutes: 5, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'vnedrenie-bitrix24-1s-barnaul-kemerovo-novokuzneck-2027', heroIcon: 'ph-fill ph-handshake', category: 'sales', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Заказать технический аудит перед внедрением'),
    title: 'Битрикс24 (Bitrix24) и 1С в Барнауле, Кемерове, Новокузнецке: цена',
    metaTitle: 'Битрикс24 (Bitrix24) и 1С: Барнаул, Кемерово, Новокузнецк',
    metaDescription: 'Сколько стоит внедрение Битрикс24 и 1С в Барнауле, Кемерове или Новокузнецке: воронка для B2B и опта, контроль дебиторки, расчёт по позициям и сроки.',
    metaKeywords: 'битрикс24 барнаул, битрикс24 кемерово, битрикс24 новокузнецк, внедрение 1с и битрикс24, crm для b2b',
    excerpt: 'Компании из Барнаула, Кемерова и Новокузнецка часто продают предприятиям и оптом. Показываю воронку для длинной сделки, контроль дебиторки из 1С, бюджет суммой позиций и честно пишу, что офисов у меня там нет.',
    tags: ['Битрикс24', '1С', 'Барнаул', 'Кемерово', 'Новокузнецк', 'внедрение'],
    relatedSlugs: ['skolko-stoit-vnedrenie-bitrix24-2027', 'svyazat-1c-i-bitrix24-2026', 'crm-dlya-optovyh-prodazh-2026', 'bitrix24-novosibirsk-omsk-s-chego-nachat-2027'] }),

  E({ slug: 'avtomatizaciya-biznesa-blagoveshchensk-habarovsk-udalenno-2027', heroIcon: 'ph-fill ph-globe', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Автоматизация бизнеса в Благовещенске и Хабаровске: удалённо, цены',
    metaTitle: 'Автоматизация бизнеса в Благовещенске и Хабаровске',
    metaDescription: 'Как заказать автоматизацию в Благовещенске и Хабаровске при разнице с Москвой в 6 и 7 часов: окно связи, асинхронная работа, торговля с Китаем, расчёт цены.',
    metaKeywords: 'автоматизация бизнеса благовещенск, црм хабаровск, внедрение битрикс24 хабаровск, торговля с китаем благовещенск',
    excerpt: 'Благовещенск на 6 часов впереди Москвы, Хабаровск на 7. Считаю общее окно связи, показываю схему «задача вечером, результат утром», рассказываю про торговлю с Китаем и даю бюджет по позициям.',
    tags: ['Благовещенск', 'Хабаровск', 'автоматизация', 'Китай', 'удалённая работа'],
    relatedSlugs: ['it-torgovlya-s-kitaem-zabaykalsk-2026', 'ii-perevodchik-postavshchik-kitay-2026', 'oplata-postavshchiku-v-kitay-ved-2026', 'kak-vybrat-it-podryadchika-2027'] }),

  E({ slug: 'avtomatizaciya-malogo-biznesa-abakan-moysklad-bot-sayt-2027', heroIcon: 'ph-fill ph-storefront', readingMinutes: 9,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Автоматизация малого бизнеса в Абакане: МойСклад, бот, сайт, цены',
    metaTitle: 'Автоматизация бизнеса в Абакане: МойСклад, бот, сайт',
    metaDescription: 'Сколько стоит автоматизировать магазин, салон или базу отдыха в Абакане: МойСклад, бот в мессенджере, сайт, карточки на картах. Расчёт по позициям и сроки.',
    metaKeywords: 'автоматизация бизнеса абакан, мойсклад абакан, бот для бизнеса абакан, сайт абакан заказать, хакасия',
    excerpt: 'В Абакане нет смысла ставить тяжёлую CRM на одну точку. Собираю лёгкий набор: МойСклад, бот, одностраничный сайт и карточки на картах, отдельно считаю сезонный бизнес на озёрах Хакасии и даю расчёт по позициям.',
    tags: ['Абакан', 'Хакасия', 'МойСклад', 'бот', 'малый бизнес'],
    relatedSlugs: ['moysklad-ili-1s-unf-dlya-magazina-2027', 'moysklad-vmesto-1c-integraciya-2026', 'skolko-stoit-sayt-chita-ulan-ude-2026', 'bronirovanie-turov-ekskursiy-baykal-2026'] }),

  E({ slug: 'podderzhka-1s-i-it-irkutsk-udalenno-chto-bez-vyezda-2027', heroIcon: 'ph-fill ph-headset', readingMinutes: 10,
    ctaInternal: SV('it-audit', 'Заказать технический аудит'),
    title: 'Поддержка 1С и IT в Иркутске удалённо: что без выезда и цена',
    metaTitle: 'Поддержка 1С и IT в Иркутске удалённо: что без выезда, цена',
    metaDescription: 'Как организовать поддержку 1С и IT в Иркутске без выезда: что делается удалённо, что требует мастера на месте, безопасный доступ и расчёт бюджета по позициям.',
    metaKeywords: 'сопровождение 1с иркутск, it аутсорсинг иркутск, поддержка 1с удалённо, администратор иркутск',
    excerpt: 'Сопровождение 1С, резервные копии и права доступа делаются удалённо, а кабели, принтеры и камеры требуют мастера. Разбираю границу, правила безопасного доступа, окно связи с поясом +5 и бюджет по позициям.',
    tags: ['Иркутск', '1С', 'сопровождение', 'IT-аутсорсинг', 'удалённая поддержка'],
    relatedSlugs: ['it-soprovozhdenie-biznesa-2027', 'prihodyashchiy-sisadmin-vs-shtatnyy-2026', 'autsors-ili-svoy-it-shtat-2026', 'crm-bitrix24-irkutsk-2026'] }),

  E({ slug: 'avtomatizaciya-pishchevogo-proizvodstva-i-opta-ryazan-1c-merkuriy-2027', heroIcon: 'ph-fill ph-factory', category: 'industries', readingMinutes: 11,
    ctaInternal: SV('it-audit', 'Заказать технический аудит 1С'),
    title: 'Автоматизация производства и опта в Рязани: 1С, Меркурий, цена',
    metaTitle: 'Автоматизация производства и опта в Рязани: 1С, Меркурий',
    metaDescription: 'Сколько стоит автоматизация пищевого производства и опта в Рязани: 1С, Меркурий, Честный знак, ЭДО, склад. Расчёт по позициям и что делается удалённо.',
    metaKeywords: 'автоматизация производства рязань, 1с рязань, меркурий 1с, честный знак рязань, автоматизация склада рязань',
    excerpt: 'Рязань в 180-200 км от Москвы, а область сильная в агросекторе. Показываю, как связать 1С, Меркурий, Честный знак и ЭДО, что можно сделать удалённо, чем отличается местный подрядчик от удалённого и сколько это стоит.',
    tags: ['Рязань', '1С', 'Меркурий', 'Честный знак', 'пищевое производство', 'опт'],
    relatedSlugs: ['chestnyy-znak-u-optovika-s-tsd-2026', 'merkuriy-fgis-zerno-eis-iz-1s-oshibki-obmena-2026', 'palletnyy-uchet-tsd-1c-keys-2026', 'b2b-kabinet-zakazov-opt-1c-2026'] }),

];
