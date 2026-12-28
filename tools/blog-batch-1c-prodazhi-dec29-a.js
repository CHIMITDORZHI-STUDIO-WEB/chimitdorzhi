// Статьи про ЭДО для маркировки, интеграцию Тильды с 1С и автоматизацию отдела продаж (партия 29.12.2026, часть a).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-29';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });

const SVC = { title: 'Что я делаю с учетом и продажами', services: [
  { icon: 'ph-fill ph-scan', label: 'Маркировка и ЭДО в 1С' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка сайта, CRM и 1С' },
  { icon: 'ph-fill ph-funnel', label: 'Воронки и CRM для отдела продаж' },
  { icon: 'ph-fill ph-wrench', label: 'Доработка 1С и сопровождение' },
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

  E({ slug: 'nastroyka-edo-dlya-markirovki-chestnyy-znak-2027', heroIcon: 'ph-fill ph-scan',
    title: 'Настройка ЭДО для маркировки «Честный знак»: что подключить и как принять первый УПД',
    metaTitle: 'Настройка ЭДО для маркировки Честный знак: шаги и цена',
    metaDescription: 'Настройка ЭДО для маркировки по шагам: ЭДО Лайт или 1С, роуминг, приемка УПД с кодами, сроки, частые ошибки и цена настройки от 15 000 ₽.',
    excerpt: 'Зачем ЭДО при маркировке, что выбрать, порядок настройки, приемка и отгрузка, номера частых ошибок и когда хватит бесплатного сервиса.',
    tags: ['настройка эдо для маркировки', 'Честный знак', 'ЭДО Лайт', 'УПД', 'маркировка в 1С'],
    ctaInternal: P('/predlozheniya/chestnyy-znak-markirovka/', 'Настройка маркировки «Честный знак»'),
    relatedSlugs: ['edo-v-1s-diadok-sbis-1s-edo-rouming-2026', 'nastrojka-chestnogo-znaka-v-1s-i-na-kasse-skaner-i-lokalnyj-modul-2026', 'nastroyka-skanera-shtrihkodov-1s-i-chestnyy-znak-2027', 'chestnyy-znak-u-optovika-s-tsd-2026'] }),

  E({ slug: 'integraciya-tildy-s-1s-2027', heroIcon: 'ph-fill ph-plugs-connected',
    title: 'Тильда интеграция с 1С: что передается штатно и когда нужна своя связка',
    metaTitle: 'Тильда интеграция с 1С: обмен заказами и остатками',
    metaDescription: 'Тильда интеграция с 1С через CommerceML: что передается, какие конфигурации и ограничения, когда нужен вебхук и своя связка от 40 000 ₽.',
    excerpt: 'Штатный обмен по справке Тильды, его границы, настройка по шагам, своя схема через вебхук и HTTP-сервис 1С и что ломается.',
    tags: ['тильда интеграция с 1с', 'CommerceML', 'обмен с сайтом', 'интернет-магазин', 'вебхук Тильды'],
    ctaInternal: P('/predlozheniya/integraciya-sistem/', 'Связка сайта, CRM и 1С'),
    relatedSlugs: ['sayt-i-1s-obmen-zakazami-i-ostatkami-tri-sposoba-2026', 'obmen-1c-s-saytom-perestal-rabotat-2026', 'zakazy-iz-tilda-i-wordpress-v-moysklad-trek-statusy-2026', 'dorabotka-sayta-na-tilde-chto-mozhno-dobavit-2027'] }),

  E({ slug: 'avtomatizaciya-otdela-prodazh-2027', heroIcon: 'ph-fill ph-funnel', category: 'sales',
    title: 'Автоматизация отдела продаж: заявки, воронка, задачи и отчеты',
    metaTitle: 'Автоматизация отдела продаж: с чего начать и цена',
    metaDescription: 'Автоматизация отдела продаж: заявки из всех каналов, воронка, задачи и отчеты. Excel, готовая CRM, 1С или своя и цены от 50 000 ₽.',
    excerpt: 'Что автоматизировать первым, состав первой версии, роли, выбор между таблицей, готовой CRM, 1С и своей системой и переезд с Excel.',
    tags: ['автоматизация отдела продаж', 'CRM', 'воронка продаж', 'учет заявок', 'отчеты руководителю'],
    ctaInternal: P('/predlozheniya/integraciya-sistem/', 'Связка сайта, CRM и мессенджеров'),
    relatedSlugs: ['voronka-i-biznes-processy-v-bitriks24-nastroyka-pod-rabotu-2027', 'integraciya-crm-s-saytom-chtoby-zayavka-popadala-v-sdelku-2027', 'menedzhery-ne-perezvanivayut-2026', 'amocrm-ili-bitrix24-2026'] }),

];
