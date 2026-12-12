// Статьи про обратную связь: опрос сотрудников eNPS, оценка после услуги с рейтингом мастеров, опрос B2B-клиентов после этапа (декабрь 2026).
// Бюджеты складываются из позиций tools/prices-data.js, лицензии и услуги третьих сторон считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-robot', label: 'Боты для опросов и обратной связи в Telegram и MAX' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка бота с CRM, записью и 1С' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты и дашборды собственнику' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и 152-ФЗ' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 9, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'opros-sotrudnikov-enps-cherez-bota-anonimnost-2026', heroIcon: 'ph-fill ph-users-three', category: 'development', readingMinutes: 10,
    ctaInternal: P('nps-obratnaya-svyaz', 'Оставить заявку на опрос сотрудников'),
    title: 'Опрос сотрудников через бота: eNPS и честная анонимность',
    metaTitle: 'Опрос сотрудников eNPS через бота: анонимность и порог',
    metaDescription: 'Как провести опрос сотрудников через бота: формула eNPS, анонимность в базе, порог группы 5 ответов, частота, вопросы, разбор итогов, 152-ФЗ и бюджет.',
    excerpt: 'eNPS считается по одному вопросу, а вся работа вокруг него. Разбираю, как устроить анонимность в базе бота, почему порог группы пять ответов, как часто спрашивать, что делать с итогами и что говорят 152-ФЗ и ТК РФ.',
    tags: ['eNPS', 'опрос сотрудников', 'анонимность', 'боты', '152-ФЗ'],
    relatedSlugs: ['anonimnaya-obratnaya-svyaz-sotrudnikov-2026', 'nps-indeks-loyalnosti-2026', 'oprosy-v-max-dlya-biznesa-2026', 'pochemu-uhodyat-sotrudniki-v-uslugah-2026'] }),

  E({ slug: 'ocenka-posle-uslugi-csat-reyting-masterov-i-filialov-2026', heroIcon: 'ph-fill ph-chart-bar', category: 'sales', readingMinutes: 10,
    ctaInternal: P('nps-obratnaya-svyaz', 'Оставить заявку на оценку после визита'),
    title: 'Оценка после услуги (CSAT): рейтинг мастеров и точек для собственника',
    metaTitle: 'Оценка после услуги CSAT: рейтинг мастеров и филиалов',
    metaDescription: 'Оценка после каждой услуги через бот или SMS: привязка к мастеру и филиалу, сглаженный рейтинг, отчёт собственнику, связь с отзывами на картах и бюджет.',
    excerpt: 'Оценка 1-5 после визита ложится на мастера и филиал. Показываю, где ломается привязка, как считать рейтинг без наказания за единичные двойки, что класть в отчёт собственнику и как это связано с отзывами на Яндекс Картах и 2ГИС.',
    tags: ['CSAT', 'оценка после визита', 'рейтинг мастеров', 'отзывы', 'отчёты собственнику'],
    relatedSlugs: ['bot-ocenka-posle-vizita-negativ-upravlyayushchemu-2026', 'nps-indeks-loyalnosti-2026', 'uchet-zhalob-klientov-2026', 'ii-otvety-na-otzyvy-2026'] }),

  E({ slug: 'obratnaya-svyaz-b2b-klientov-posle-etapa-signaly-ottoka-2026', heroIcon: 'ph-fill ph-handshake', category: 'sales', readingMinutes: 10,
    ctaInternal: P('nps-obratnaya-svyaz', 'Оставить заявку на опрос B2B-клиентов'),
    title: 'Обратная связь B2B-клиентов после этапа: недовольство до разрыва',
    metaTitle: 'Обратная связь B2B-клиентов после этапа и сигналы оттока',
    metaDescription: 'Как подрядчику, интегратору или агентству узнать о недовольстве B2B-клиента заранее: опрос после этапа, сигналы оттока, кто звонит, учёт в CRM, бюджет.',
    excerpt: 'B2B-клиент редко ругается вслух, он просит прислать доступы. Разбираю короткий опрос после этапа двум людям у клиента, сигналы оттока без опроса, кто и в какой срок звонит и как вести всё это в Битрикс24 или amoCRM.',
    tags: ['B2B', 'обратная связь', 'отток клиентов', 'CRM', 'NPS'],
    relatedSlugs: ['ottok-uderzhanie-churn-retention-2026', 'nps-indeks-loyalnosti-2026', 'uchet-zhalob-klientov-2026', 'bitrix24-telefoniya-ii-razbor-zvonkov-kartochka-sdelki-2026'] }),

];
