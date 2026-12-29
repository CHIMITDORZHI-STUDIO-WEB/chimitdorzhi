// Статьи про 1С: аренда и управление недвижимостью, доработка ERP и Документооборота (партия 29.12.2026, часть b).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-29';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });

const SVC = { title: 'Что я делаю с 1С', services: [
  { icon: 'ph-fill ph-gear', label: 'Настройка под ваши документы и правила' },
  { icon: 'ph-fill ph-code', label: 'Отчеты, печатные формы, обработки и расширения' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Обмен 1С с сайтом, CRM и ботами' },
  { icon: 'ph-fill ph-arrows-clockwise', label: 'Проверка доработок после обновлений' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: '1s-arenda-i-upravlenie-nedvizhimostyu-2027', heroIcon: 'ph-fill ph-buildings',
    title: '1С:Аренда и управление недвижимостью: что настроить под свои договоры',
    metaTitle: '1С Аренда и управление недвижимостью: настройка и доработка',
    metaDescription: '1С Аренда и управление недвижимостью: договоры, начисления, счетчики и пени. Что настраивается штатно, что дописывают. Работы от 2 700 ₽ за час.',
    excerpt: 'Что умеет отраслевое решение, какие пункты договора ставятся настройкой, как идет месячный цикл начислений и где нужна разработка.',
    tags: ['1С Аренда и управление недвижимостью', 'учет аренды в 1С', 'арендные начисления', 'коммерческая недвижимость', 'настройка 1С'],
    ctaInternal: P('/predlozheniya/upravlenie-kommercheskoy-nedvizhimostyu/', 'Управление коммерческой недвижимостью'),
    relatedSlugs: ['kabinet-arendatora-kommercheskoy-nedvizhimosti-2026', 'programma-dlya-upravleniya-arendoy-2026', 'programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027', 'dorabotka-1s-dokumentooborot-2027'] }),

  E({ slug: 'dorabotka-1s-erp-2027', heroIcon: 'ph-fill ph-factory',
    title: 'Доработка 1С ERP: производство, себестоимость и обмены без лишних правок',
    metaTitle: 'Доработка 1С ERP: что менять в коде, от 2 700 ₽ за час',
    metaDescription: 'Доработка 1С ERP: что решается настройкой, что дописывают в производстве, где опасно трогать себестоимость. Работы по 1С от 2 700 ₽ за час.',
    excerpt: 'Что проверить до задания на разработку, как дорабатывать производство и обмены, почему к закрытию месяца стоит подходить последним.',
    tags: ['доработка 1С ERP', '1С ERP', 'производство в 1С', 'расширения 1С', 'себестоимость'],
    ctaInternal: P('/predlozheniya/integraciya-sistem/', 'Интеграция 1С, CRM и сайта'),
    relatedSlugs: ['nastroyka-1s-erp-s-chego-nachat-i-smeta-2027', 'nastroyka-proizvodstva-v-1s-s-chego-nachat-2027', 'ne-zakryvaetsya-mesyac-v-1s-chto-proverit-2027', 'dorabotka-1s-dokumentooborot-2027'] }),

  E({ slug: 'dorabotka-1s-dokumentooborot-2027', heroIcon: 'ph-fill ph-files',
    title: 'Доработка 1С:Документооборота: что решается без кода и что дописывают',
    metaTitle: 'Доработка 1С Документооборот: ПРОФ и КОРП, что дописать',
    metaDescription: 'Доработка 1С Документооборот: чем ПРОФ отличается от КОРП для изменений, какие проверки, отчеты и обмены дописывают. От 2 700 ₽ за час.',
    excerpt: 'Что собирается без программиста в ПРОФ и КОРП, что уходит в расширение, как подключить внешние системы и что делать со старыми доработками 2.1.',
    tags: ['доработка 1С Документооборот', '1С:Документооборот', 'согласование документов', 'DMService', 'расширения 1С'],
    ctaInternal: P('/predlozheniya/elektronnyy-arhiv-sed/', 'Электронный архив и документооборот'),
    relatedSlugs: ['nastrojka-1s-dokumentooborota-marshruty-soglasovaniya-na-zakaz-2026', 'ii-proverka-i-soglasovanie-dogovorov-v-1s-dokumentooborot-2026', 'programma-dlya-soglasovaniya-dokumentov-2027', 'dorabotka-1s-erp-2027'] }),

];
