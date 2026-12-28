// Метаданные: программы для договоров, премий, техкарт, контроля качества и исполнения, партия b.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-28';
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
  E({
    slug: 'programma-dlya-sostavleniya-dogovorov-2027',
    heroIcon: 'ph-fill ph-file-text',
    ctaInternal: P('upravlenie-dogovorami-clm', 'Управление договорами'),
    title: 'Программа для составления договоров: из карточки клиента в готовый файл',
    metaTitle: 'Программа для составления договоров: что выбрать',
    metaDescription: 'Программа для составления договоров по шаблону из карточки клиента: что должна уметь, Word, 1С, Битрикс24 или своя, цена «от» и переезд с папки.',
    excerpt: 'Как собрать договор из карточки клиента по утвержденному шаблону, когда хватит Word или 1С и когда нужна своя программа.',
    tags: ['договоры', 'шаблон договора', 'документы', '1С', 'автоматизация'],
    relatedSlugs: ['generator-dogovorov-i-kp-2026', 'programma-dlya-ucheta-dogovorov-sroki-oplaty-prodleniya-2027', 'uchet-dogovorov-sroki-prodleniya-2026', 'podpisanie-dogovora-po-kodu-iz-sms-prostaya-elektronnaya-podpis-2026'],
  }),
  E({
    slug: 'programma-dlya-rascheta-premiy-2027',
    heroIcon: 'ph-fill ph-calculator',
    title: 'Программа для расчета премий: ваши правила, KPI и расшифровка для сотрудника',
    metaTitle: 'Программа для расчета премий по KPI и своим правилам',
    metaDescription: 'Программа для расчета премий: правила и KPI, расшифровка для сотрудника, нормы ТК РФ, что выбрать из Excel, 1С, Битрикс24 и своей разработки.',
    excerpt: 'Что должна уметь программа расчета премий, что записать в положении и когда хватит таблицы или 1С.',
    tags: ['расчет премий', 'KPI', 'мотивация', 'зарплата', 'учет'],
    relatedSlugs: ['raschet-zarplaty-masterov-po-uslugam-2026', 'kpi-chto-eto-kak-stavit-2026', 'bot-i-kabinet-agentov-po-prodazham-keys-2026', 'programma-dlya-kontrolya-ispolneniya-2027'],
  }),
  E({
    slug: 'programma-dlya-sostavleniya-tehnologicheskih-kart-2027',
    heroIcon: 'ph-fill ph-list-checks',
    title: 'Программа для составления технологических карт: общепит и производство',
    metaTitle: 'Программа для составления технологических карт',
    metaDescription: 'Программа для составления технологических карт в общепите и на производстве: нормы, версии, СанПиН и ГОСТ, варианты от Excel до своей разработки.',
    excerpt: 'Что вносить в технологическую карту, что требуют СанПиН и ГОСТ для общепита и когда нужна своя программа.',
    tags: ['технологические карты', 'общепит', 'производство', 'рецептуры', 'учет'],
    relatedSlugs: ['tandoor-menyu-tehkarty-kafe-2026', 'programma-dlya-rascheta-sebestoimosti-2027', 'programma-dlya-ucheta-proizvodstva-2027', 'programma-proizvodstvennogo-kontrolya-dlya-kofeyni-i-pekarni-2027'],
  }),
  E({
    slug: 'programma-dlya-kontrolya-kachestva-2027',
    heroIcon: 'ph-fill ph-check-circle',
    title: 'Программа для контроля качества: проверки с фото и замечания до исправления',
    metaTitle: 'Программа для контроля качества: проверки с фото',
    metaDescription: 'Программа для контроля качества: проверки по списку с фото, замечания, сроки и приемка исправлений. Готовые сервисы, 1С и своя, цены «от».',
    excerpt: 'Как устроить проверки по списку и довести каждое замечание до исправления, что есть из готового и когда писать свое.',
    tags: ['контроль качества', 'чек-листы', 'проверки', 'замечания', 'бот'],
    relatedSlugs: ['chek-listy-dlya-sotrudnikov-v-bote-2026', 'uchet-braka-i-reklamaciy-na-proizvodstve-2026', 'crm-stroitelnoy-kompanii-almaznaya-rezka-keys-2026', 'programma-dlya-kontrolya-ispolneniya-2027'],
  }),
  E({
    slug: 'programma-dlya-kontrolya-ispolneniya-2027',
    heroIcon: 'ph-fill ph-clock',
    title: 'Программа для контроля исполнения поручений: сроки, приемка, напоминания',
    metaTitle: 'Программа для контроля исполнения поручений и сроков',
    metaDescription: 'Программа для контроля исполнения поручений: ответственный, срок, напоминания и приемка результата. Трекеры, 1С или своя разработка, цены «от».',
    excerpt: 'Как вести поручения, чтобы они не терялись после планерки, и когда хватит готового трекера или 1С.',
    tags: ['контроль исполнения', 'поручения', 'задачи', 'напоминания', 'руководителю'],
    relatedSlugs: ['prilozhenie-rukovoditelya-komandy-telegram-max-keys-2026', 'protokol-soveshchaniya-ii-2026', 'vikunja-zadachi-dlya-komandy-2026', 'zadachi-sotrudnikam-iz-1s-android-predlozhenie-keys-2026'],
  }),
];
