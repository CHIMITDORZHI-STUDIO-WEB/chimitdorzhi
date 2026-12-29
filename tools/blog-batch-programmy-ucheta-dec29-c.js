// Статьи «программа для учёта …»: посещаемость, займы, арендные платежи (партия 29.12.2026, пакет C).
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

  E({ slug: 'programma-dlya-ucheta-poseshchaemosti-2027', heroIcon: 'ph-fill ph-list-checks',
    title: 'Программа для учета посещаемости секций, курсов и учебных центров',
    metaTitle: 'Программа для учета посещаемости секций и курсов',
    metaDescription: 'Программа для учета посещаемости: отметки с телефона, пропуски, отработки и связь с оплатой. Когда хватит таблицы или готовой и своя от 300 000 ₽.',
    excerpt: 'Статусы отметок, правила отработок, связь с оплатой, готовые программы, отдельный порядок для школ и данные детей по 152-ФЗ.',
    tags: ['учет посещаемости', 'отработки', 'абонементы', 'учебный центр', 'секции'],
    relatedSlugs: ['programma-dlya-detskogo-centra-zapis-abonementy-poseshcheniya-2027', 'avtomatizaciya-sportshkoly-sekciy-2027', 'kruzhki-i-sekcii-zapis-navigator-pfdo-2026', 'programma-dlya-sostavleniya-raspisaniya-2027'] }),

  E({ slug: 'programma-dlya-ucheta-zaymov-2027', heroIcon: 'ph-fill ph-hand-coins',
    title: 'Программа для учета займов и кредитов: графики, проценты, сроки',
    metaTitle: 'Программа для учета займов: графики и проценты',
    metaDescription: 'Программа для учета кредитов и займов компании: графики, проценты, напоминания и выгрузка в 1С. Кто вправе выдавать займы и своя от 300 000 ₽.',
    excerpt: 'Полученные и выданные займы: карточка договора, расчет процентов, ограничения 353-ФЗ, что уже умеет 1С и когда нужна своя программа.',
    tags: ['учет займов', 'учет кредитов', 'проценты по займу', 'график платежей', '1С'],
    relatedSlugs: ['programma-dlya-ucheta-platezhey-2027', 'platezhnyy-kalendar-malyy-biznes-2026', 'programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027', 'programma-dlya-lombarda-2026'] }),

  E({ slug: 'programma-dlya-ucheta-arendnyh-platezhey-2027', heroIcon: 'ph-fill ph-receipt',
    title: 'Программа для учета арендных платежей: начисления, долги, индексация',
    metaTitle: 'Программа для учета арендных платежей и долгов',
    metaDescription: 'Программа для учета арендных платежей: начисления, разноска оплат, долги, индексация и напоминания. Готовые варианты и своя программа от 300 000 ₽.',
    excerpt: 'Как строить начисления, разносить частичные оплаты, следить за долгом и датой индексации, что вести арендатору и когда нужна своя программа.',
    tags: ['арендные платежи', 'учет аренды', 'долги арендаторов', 'индексация аренды', 'начисления'],
    relatedSlugs: ['1s-arenda-i-upravlenie-nedvizhimostyu-2027', 'programma-dlya-upravleniya-arendoy-2026', 'kabinet-arendatora-kommercheskoy-nedvizhimosti-2026', 'programma-dlya-ucheta-platezhey-2027'] }),

];
