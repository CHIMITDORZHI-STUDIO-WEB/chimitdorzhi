// Партия 51, часть e: учет приказов, учет давальческого сырья (30.12.2026).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SVC = { title: 'Что я делаю для учёта', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и учётными системами' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram для заявок и отметок' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и напоминания руководителю' },
]};
const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));
const E = (o) => { const html = C(o.slug); return Object.assign(
  { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учёта под ваш процесс'),
    servicesOffer: SVC, toc: tocFrom(html) }, o, { contentHtml: html }); };

module.exports = [
  E({
    slug: 'programma-ucheta-prikazov-2027',
    heroIcon: 'ph-fill ph-scroll',
    title: 'Программа для учета приказов: журналы, нумерация, ознакомление и сроки хранения',
    metaTitle: 'Программа для учета приказов: журналы, нумерация и сроки',
    metaDescription: 'Программа для учета приказов в организации: журналы и номера по видам, согласование, ознакомление под подпись, сроки хранения и связь с 1С.',
    excerpt: 'Три группы приказов, граф журнала, нумерация без дыр, сроки ознакомления по ТК и сроки хранения по перечню Росархива.',
    tags: ['учет приказов', 'журнал приказов', 'кадровые приказы', 'делопроизводство', '1С:Документооборот'],
    relatedSlugs: ['programma-ucheta-vhodyashchih-i-ishodyashchih-pisem-2027', 'programma-dlya-soglasovaniya-dokumentov-2027', 'kedo-kadrovyy-edo-perehod-2026', 'programma-dlya-kadrovogo-ucheta-chto-vybrat-2027'],
  }),
  E({
    slug: 'programma-ucheta-davalcheskogo-syrya-2027',
    heroIcon: 'ph-fill ph-factory',
    title: 'Программа для учета давальческого сырья: остатки по давальцам и отчет переработчика',
    metaTitle: 'Программа для учета давальческого сырья: остатки и отчет',
    metaDescription: 'Программа для учета давальческого сырья: договор переработки, приемка, остатки по давальцам, нормы и отходы, отчет переработчика, счет и 1С.',
    excerpt: 'Что перенести из договора переработки в программу, как вести чужое сырье по партиям и какой отчет отдавать заказчику.',
    tags: ['давальческое сырье', 'переработка', 'производство', 'отчет переработчика', '1С'],
    relatedSlugs: ['programma-dlya-ucheta-materialov-2027', 'programma-dlya-ucheta-proizvodstva-2027', 'programma-vhodnogo-kontrolya-materialov-2027', 'programma-dlya-rascheta-sebestoimosti-2027'],
  }),
];
