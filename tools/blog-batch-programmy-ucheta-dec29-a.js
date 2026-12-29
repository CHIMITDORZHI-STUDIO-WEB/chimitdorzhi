// Статьи «программа для учёта …»: основные средства, авансовые отчеты, командировки (партия 29.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-29';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для учёта', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы учёта под ваш процесс' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и учётными системами' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram для заявок и отметок' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и напоминания руководителю' },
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

  E({ slug: 'programma-dlya-ucheta-osnovnyh-sredstv-2027', heroIcon: 'ph-fill ph-buildings',
    title: 'Программа для учета основных средств: ответственные, перемещения и QR',
    metaTitle: 'Программа для учета основных средств: что выбрать',
    metaDescription: 'Программа для учета основных средств: что уже делает 1С, как вести ответственных, перемещения и QR по местам и когда нужна своя, от 300 000 ₽.',
    excerpt: 'Чем бухгалтерский учет отличается от учета по местам, что держать в инвентарной карточке, как сверять перемещения с 1С и когда нужна своя программа.',
    tags: ['основные средства', 'инвентарная карточка', 'материально ответственные', 'QR', '1С'],
    relatedSlugs: ['programma-dlya-inventarizacii-2027', 'programma-dlya-ucheta-oborudovaniya-2027', 'uchet-imushchestva-i-garantiy-homebox-2026', 'crm-stroitelnoy-kompanii-almaznaya-rezka-keys-2026'] }),

  E({ slug: 'programma-dlya-avansovyh-otchetov-2027', heroIcon: 'ph-fill ph-receipt',
    title: 'Программа для авансовых отчетов: заполнение по чекам, подотчет и 1С',
    metaTitle: 'Программа для авансовых отчетов и их заполнения',
    metaDescription: 'Программа для авансовых отчетов: заполнение по QR и фото чеков, остаток подотчета, согласование и 1С. Когда хватит 1С и своя от 60 000 ₽.',
    excerpt: 'Откуда берутся строки отчета, какие правила подотчета заложить, как выглядит реестр остатков и когда кроме 1С нужна своя надстройка.',
    tags: ['авансовый отчет', 'подотчетные суммы', 'чеки', '1С', 'согласование'],
    relatedSlugs: ['podotchet-i-cheki-sotrudnikov-2026', 'programma-dlya-ucheta-komandirovok-2027', 'programma-dlya-ucheta-denezhnyh-sredstv-2027', 'ii-razbiraet-cheki-v-tablicu-2026'] }),

  E({ slug: 'programma-dlya-ucheta-komandirovok-2027', heroIcon: 'ph-fill ph-suitcase',
    title: 'Программа для учета командировок: заявка, приказ, суточные и табель',
    metaTitle: 'Программа для учета командировок: от заявки до табеля',
    metaDescription: 'Программа для учета командировок: заявка, решение, аванс, суточные, табель и сроки по Положению № 501. Когда хватит 1С и своя от 60 000 ₽.',
    excerpt: 'Этапы поездки в программе, нормы Положения о командировках и ТК, расчет суточных, отметки в табеле и когда нужна своя система.',
    tags: ['командировки', 'суточные', 'табель', 'авансовый отчет', 'кадры'],
    relatedSlugs: ['programma-dlya-avansovyh-otchetov-2027', 'programma-dlya-ucheta-rabochego-vremeni-i-tabel-2027', 'programma-dlya-kadrovogo-ucheta-chto-vybrat-2027', 'programma-dlya-ucheta-otpuskov-2027'] }),

];
