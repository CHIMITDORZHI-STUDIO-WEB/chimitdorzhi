// 30.12.2026, партия 55 (пробелы по запросам Google и Яндекса), часть A: 1С.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development', toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: '1s-torgovlya-i-sklad-nastroyka-i-perehod-2027', heroIcon: 'ph-fill ph-package',
    title: '1С Торговля и склад: настройка старой базы и переход в 2027 году',
    metaTitle: '1С Торговля и склад: настройка и переход в 2027 году',
    metaDescription: '1С Торговля и склад 7.7: что настраивают и чинят, когда базу еще можно держать после 2026 года, куда переходить и что переносится. От 2 700 ₽ за час.',
    excerpt: 'Партии, склады, цены, касса и выгрузка в бухгалтерию: что чинят в старой базе и что придется делать заново при переходе на УТ, Розницу или УНФ.',
    tags: ['1С Торговля и склад', '1С 7.7', 'настройка 1С', 'переход на 1С 8', 'складской учет'],
    ctaInternal: { url: `${S}/predlozheniya/integraciya-sistem/`, label: '1С и обмены: обсудить задачу' },
    servicesOffer: { title: 'Что я делаю по старой базе', services: [
      { icon: 'ph-fill ph-wrench', label: 'Исправления и печатные формы в 1С 7.7' },
      { icon: 'ph-fill ph-arrows-left-right', label: 'Пробный и чистовой перенос на 1С 8' },
      { icon: 'ph-fill ph-check-square', label: 'Сверка остатков, партий и долгов' },
      { icon: 'ph-fill ph-arrows-clockwise', label: 'Обмен с кассой, бухгалтерией и сайтом' },
    ]},
    relatedSlugs: ['perehod-s-1s-7-7-na-8-3-perenos-dannyh-2027', 'staraya-1s-77-upp-i-markirovka-most-ili-pereezd-2026', 'nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', 'perenos-iz-ut-10-3-v-unf-3-0-2027'] }),

  E({ slug: 'perenos-iz-ut-10-3-v-unf-3-0-2027', heroIcon: 'ph-fill ph-arrows-left-right',
    title: 'Перенос из УТ 10.3 в УНФ 3.0: правила, порядок и проверка остатков',
    metaTitle: 'Перенос из УТ 10.3 в УНФ 3.0: правила и проверка остатков',
    metaDescription: 'Перенос УТ 10.3 в УНФ 3.0: штатная обработка и где ее взять, что переносится и что нет, порядок пробного переноса и сверка остатков. От 2 700 ₽ за час.',
    excerpt: 'Где взять обработку переноса, какие данные она забирает из УТ 10.3, как провести пробный и чистовой перенос и сверить склады, деньги и долги.',
    tags: ['перенос УТ 10.3 в УНФ', '1С УНФ', 'УТ 10.3', 'перенос данных', 'сверка остатков'],
    ctaInternal: { url: `${S}/services/accounting-automation/`, label: 'Перенос данных 1С: обсудить задачу' },
    servicesOffer: { title: 'Что я делаю при переносе', services: [
      { icon: 'ph-fill ph-broom', label: 'Разбор минусов и дублей в копии УТ' },
      { icon: 'ph-fill ph-arrows-left-right', label: 'Пробная и чистовая загрузка в УНФ' },
      { icon: 'ph-fill ph-check-square', label: 'Сверка складов, денег и долгов' },
      { icon: 'ph-fill ph-printer', label: 'Печатные формы и отчеты расширением' },
    ]},
    relatedSlugs: ['perenos-bp-v-unf-ut-10-3-v-roznicu-chto-perenositsya-2026', 'perehod-s-ut-10-3-na-ut-11-2026', 'dorabotka-1s-unf-2027', '1s-torgovlya-i-sklad-nastroyka-i-perehod-2027'] }),

];
