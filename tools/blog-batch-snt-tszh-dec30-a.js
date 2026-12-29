// Статьи про СНТ (партия 30.12.2026, пакет A): программа для СНТ, реестр членов, долги по взносам.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для СНТ', services: [
  { icon: 'ph-fill ph-house-line', label: 'Учет участков, собственников и взносов' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram: долг, показания, напоминания' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Перенос из Excel и связка с 1С' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчеты для правления и ревизора' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'industries',
      ctaInternal: P('snt-tszh', 'Автоматизация СНТ и ТСЖ'),
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-dlya-snt-vznosy-uchastki-dolzhniki-2027', heroIcon: 'ph-fill ph-house-line',
    title: 'Программа для СНТ: участки, взносы, выписка банка и должники',
    metaTitle: 'Программа для СНТ: учет участков, взносов и должников',
    metaDescription: 'Программа для СНТ: участки и собственники, начисления взносов, оплаты из выписки банка, долги и отчет ревизору. Начать можно с бота от 30 000 ₽.',
    excerpt: 'Что должна уметь программа для СНТ, как разносить оплаты из выписки, когда хватит таблицы или 1С:Садовод и сколько стоит свое решение.',
    tags: ['СНТ', 'программа для СНТ', 'взносы', 'участки', '217-ФЗ'],
    relatedSlugs: ['reestr-chlenov-snt-2027', 'dolgi-po-vznosam-v-snt-2027', 'cifrovizaciya-snt-tszh-vznosy-2026', 'garazhnyy-kooperativ-vznosy-i-dolzhniki-2026'] }),

  E({ slug: 'reestr-chlenov-snt-2027', heroIcon: 'ph-fill ph-address-book',
    title: 'Реестр членов СНТ: что в нем обязано быть, структура таблицы и выписка',
    metaTitle: 'Реестр членов СНТ: образец граф таблицы по 217-ФЗ',
    metaDescription: 'Реестр членов СНТ по 217-ФЗ: обязательные сведения, структура таблицы для Excel, выписка за 30 дней, персональные данные и обновление записей.',
    excerpt: 'Обязательные поля реестра по статьям 12 и 15 закона 217-ФЗ, графы таблицы, отличие от списка участков, выписка и требования 152-ФЗ.',
    tags: ['реестр членов СНТ', 'СНТ', '217-ФЗ', '152-ФЗ', 'выписка из реестра'],
    relatedSlugs: ['programma-dlya-snt-vznosy-uchastki-dolzhniki-2027', 'dolgi-po-vznosam-v-snt-2027', 'uvedomlenie-rkn-2026', 'cifrovizaciya-snt-tszh-vznosy-2026'] }),

  E({ slug: 'dolgi-po-vznosam-v-snt-2027', heroIcon: 'ph-fill ph-scales',
    title: 'Долг по взносам СНТ: учет, пени, претензия, судебный приказ и давность',
    metaTitle: 'Долг по взносам СНТ: пени, судебный приказ и давность',
    metaDescription: 'Долг по взносам СНТ: какие документы собрать, когда можно начислять пени, как получить судебный приказ и как считать срок давности по платежам.',
    excerpt: 'Чем подтвердить долг, кому можно начислить пени, что приложить к заявлению о судебном приказе и как вести учет должников по участкам.',
    tags: ['долг по взносам', 'СНТ', 'пени', 'судебный приказ', 'исковая давность'],
    relatedSlugs: ['programma-dlya-snt-vznosy-uchastki-dolzhniki-2027', 'reestr-chlenov-snt-2027', 'napominaniya-klientam-ob-oplate-2026', 'garazhnyy-kooperativ-vznosy-i-dolzhniki-2026'] }),

];
