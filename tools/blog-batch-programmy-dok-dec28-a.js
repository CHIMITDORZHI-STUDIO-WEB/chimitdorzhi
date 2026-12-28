// Статьи «программа для …»: акты, график работы, расчет стоимости, расписание, отчеты (партия 28.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-28';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для учёта и документов', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы под ваш процесс' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и учётными системами' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram для отметок и напоминаний' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и уведомления руководителю' },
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

  E({ slug: 'programma-dlya-sostavleniya-aktov-2027', heroIcon: 'ph-fill ph-file-text',
    title: 'Программа для составления актов: выполненных работ, приема-передачи, списания и сверки',
    metaTitle: 'Программа для составления актов из заявок и заказов',
    metaDescription: 'Программа для составления актов из заявок и заказов: что должно быть в акте, когда хватит МойСклад, Битрикс24 или 1С и своя сборка от 60 000 ₽.',
    excerpt: 'Четыре вида актов и откуда для них берутся данные, реквизиты по закону, готовые программы и когда нужна своя.',
    tags: ['составление актов', 'акт выполненных работ', 'акт сверки', 'документы', '1С'],
    relatedSlugs: ['programma-dlya-ucheta-uslug-2027', 'avtogeneraciya-aktov-zakryvayushchih-2026', 'avtomatizaciya-schetov-aktov-2027', 'akt-sverki-avtomaticheski-2026'] }),

  E({ slug: 'programma-dlya-sostavleniya-grafika-raboty-2027', heroIcon: 'ph-fill ph-calendar',
    title: 'Программа для составления графика работы: смены, замены и нормы по ТК',
    metaTitle: 'Программа для составления графика работы и смен',
    metaDescription: 'Программа для составления графика работы: смены, замены, часы и проверки по ТК РФ. Когда хватит 1С или Битрикс24 и своя программа от 60 000 ₽.',
    excerpt: 'Что должна считать программа, какие нормы Трудового кодекса заложить в проверки и когда готового графика мало.',
    tags: ['график работы', 'график смен', 'сменный график', 'табель', 'ТК РФ'],
    ctaInternal: P('tabel-grafiki-smen', 'Табель и графики смен'),
    relatedSlugs: ['raspisanie-smen-dlya-pochasovogo-personala-2027', 'uchet-rabochego-vremeni-tabel-2026', 'programma-dlya-ucheta-otpuskov-2027', 'tabel-smen-qr-geolokaciya-2026'] }),

  E({ slug: 'programma-dlya-rascheta-stoimosti-2027', heroIcon: 'ph-fill ph-calculator',
    title: 'Программа для расчета стоимости заказа, работ и услуг по своим расценкам',
    metaTitle: 'Программа для расчета стоимости заказа, работ и услуг',
    metaDescription: 'Программа для расчета стоимости по своим расценкам: для менеджера и на сайт. Когда хватит таблицы, конструктора или 1С и своя от 20 000 ₽.',
    excerpt: 'Как описать расценки правилами, что показывать менеджеру и посетителю сайта, что говорит закон о цене на экране.',
    tags: ['расчет стоимости', 'калькулятор на сайт', 'прайс', 'коммерческое предложение', '1С'],
    relatedSlugs: ['programma-dlya-rascheta-sebestoimosti-2027', 'kalkulyator-stoimosti-na-sayt-2026', 'programma-rascheta-zakaza-i-kp-2026', 'programma-rascheta-procentov-i-sborki-zakaza-po-shablonam-kak-razrabotat-2026'] }),

  E({ slug: 'programma-dlya-sostavleniya-raspisaniya-2027', heroIcon: 'ph-fill ph-clock',
    title: 'Программа для составления расписания: группы, кабинеты и мастера без накладок',
    metaTitle: 'Программа для составления расписания занятий и записи',
    metaDescription: 'Программа для составления расписания учебного центра, студии или салона: накладки, переносы, напоминания. Готовые сервисы и своя от 30 000 ₽.',
    excerpt: 'Какие накладки ловить, что посмотреть из готового, как напоминать клиентам и когда нужна своя разработка.',
    tags: ['расписание занятий', 'учебный центр', 'студия', 'салон', 'напоминания'],
    relatedSlugs: ['programma-dlya-detskogo-centra-zapis-abonementy-poseshcheniya-2027', 'prilozhenie-dlya-fitnes-kluba-abonementy-i-raspisanie-2027', 'it-dlya-shkoly-tancev-vokala-2026', 'onlayn-zapis-salon-krasoty-keys-2026'] }),

  E({ slug: 'programma-dlya-sostavleniya-otchetov-2027', heroIcon: 'ph-fill ph-chart-bar',
    title: 'Программа для составления отчетов, которые собираются из данных и приходят сами',
    metaTitle: 'Программа для составления отчетов из ваших данных',
    metaDescription: 'Программа для составления отчетов из 1С, CRM и таблиц с доставкой в мессенджер: когда хватит рассылки в 1С и своя от 60 000 ₽.',
    excerpt: 'Как договориться о цифрах, кому какой отчет, откуда брать данные и когда нужна своя программа.',
    tags: ['отчеты', 'автоматические отчеты', 'отчет руководителю', '1С', 'CRM'],
    relatedSlugs: ['otchety-v-1s-na-zakaz-nastroyka-otchetov-2027', 'otchet-iz-1c-na-pochtu-i-v-messendzher-2026', 'vygruzka-iz-crm-v-tablicu-2026', 'svodka-otchetov-filialov-v-odnu-tablicu-2026'] }),

];
