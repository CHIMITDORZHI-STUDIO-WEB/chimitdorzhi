// Статьи «как выбрать программу» (партия 23.12.2026, пакет «d»): программа производственного контроля для кофейни
// и пекарни, CRM для юристов, CRM для онлайн-школы, программа для автомойки, личная CRM для мастера-одиночки.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-23';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка учёта, CRM, сайта и мессенджеров' },
  { icon: 'ph-fill ph-robot', label: 'Боты и ИИ-помощники для рутины' },
  { icon: 'ph-fill ph-code', label: 'Сайты, боты и системы под задачу' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'industries',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-proizvodstvennogo-kontrolya-dlya-kofeyni-i-pekarni-2027', heroIcon: 'ph-fill ph-clipboard-text', readingMinutes: 7,
    ctaInternal: P('bot-dlya-biznesa', 'Журналы контроля в телефоне: заявка'),
    title: 'Программа производственного контроля для кофейни и пекарни',
    metaTitle: 'Программа производственного контроля для кофейни и пекарни',
    metaDescription: 'Программа производственного контроля для кофейни и пекарни: что это за документ по СП 1.1.1058-01, что в нём и как вести журналы в телефоне.',
    excerpt: 'Что такое программа производственного контроля для кофейни и пекарни, на каких нормах она держится, какие в ней разделы и как перевести гигиенический журнал и температуры в бот или приложение.',
    tags: ['программа производственного контроля', 'кофейня', 'пекарня', 'ХАССП', 'гигиенический журнал'],
    relatedSlugs: ['elektronnyy-zhurnal-temperatur-chek-listy-2026', 'it-dlya-kofeyni-obshchepita-2026', 'mini-pekarnya-s-tochkoy-prodazh-s-nulya-pomeshchenie-merkuriy-kassa-2026', 'peredacha-smeny-zhurnal-v-bote-2026'] }),

  E({ slug: 'crm-dlya-yuristov-i-yuridicheskoy-firmy-kak-vybrat-2027', heroIcon: 'ph-fill ph-scales', readingMinutes: 7,
    ctaInternal: P('it-yuridicheskaya-firma', 'CRM для юридической фирмы: заявка'),
    title: 'CRM для юристов и юридической фирмы: как выбрать систему',
    metaTitle: 'CRM для юристов и юридической фирмы: как выбрать',
    metaDescription: 'CRM для юристов и юридической фирмы: что должна уметь, готовые программы и когда нужна своя, адвокатская тайна, 152-ФЗ, перенос дел и цены.',
    excerpt: 'Как выбрать CRM-систему для юриста: дела, сроки и гонорары, отраслевые программы и универсальные CRM, адвокатская тайна и 152-ФЗ, три расчёта за год.',
    tags: ['CRM для юристов', 'юридическая фирма', 'адвокатская тайна', '152-ФЗ', 'выбор CRM'],
    relatedSlugs: ['it-dlya-yuridicheskoy-firmy-2026', 'sayt-i-crm-dlya-yurfirmy-po-bankrotstvu-fizlic-2026', 'svoya-crm-na-servere-vs-oblachnaya-2026', 'sayt-dlya-yurista-2026'] }),

  E({ slug: 'crm-dlya-onlayn-shkoly-kak-vybrat-sistemu-2027', heroIcon: 'ph-fill ph-graduation-cap', readingMinutes: 7,
    ctaInternal: P('crm-obrazovatelnogo-centra', 'CRM для онлайн-школы: заявка'),
    title: 'CRM для онлайн-школы: как выбрать систему и не потерять учеников',
    metaTitle: 'CRM для онлайн-школы: как выбрать систему в 2027',
    metaDescription: 'CRM для онлайн-школы: что должна уметь, GetCourse, Битрикс24, amoCRM или своя система, связка с оплатой и уроками, перенос базы и цены.',
    excerpt: 'Чем CRM отличается от платформы уроков, какие готовые варианты есть у онлайн-школы, когда их не хватает, как перенести базу и сколько стоит первый год.',
    tags: ['CRM для онлайн-школы', 'онлайн-школа', 'GetCourse', 'Битрикс24', 'выбор CRM'],
    relatedSlugs: ['platforma-onlayn-shkoly-2026', 'avtomatizaciya-onlayn-shkoly-2026', 'onlayn-shkola-praktik-koncepciya-predlozhenie-keys-2026', 'bitrix24-vs-amocrm-2026'] }),

  E({ slug: 'programma-dlya-avtomoyki-i-crm-kak-vybrat-2027', heroIcon: 'ph-fill ph-car', readingMinutes: 7,
    ctaInternal: P('avtomoyka-deteyling', 'Программа для автомойки: заявка'),
    title: 'Программа для автомойки и CRM: как выбрать под свой формат',
    metaTitle: 'Программа для автомойки и CRM: как выбрать в 2027',
    metaDescription: 'Программа для автомойки и CRM для мойки: что должна уметь, готовые YCLIENTS и РС:Автомойка, самообслуживание, касса, перенос базы и цены.',
    excerpt: 'Выбираем программу для автомойки: ручная мойка и самообслуживание, боксы и зарплата мойщиков, две готовые программы с ценами и когда заказывать своё.',
    tags: ['программа для автомойки', 'CRM для автомойки', 'мойка самообслуживания', 'детейлинг', 'онлайн-запись'],
    relatedSlugs: ['cifrovizaciya-avtomoyki-detailing-2026', 'avtomatizaciya-detailing-crm', 'avtomoyka-samoobsluzhivaniya-s-nulya-uchastok-oborudovanie-razresheniya-2026', 'skolko-zarabatyvaet-avtomoyka-2026'] }),

  E({ slug: 'lichnaya-crm-dlya-frilansera-i-mastera-odinochki-2027', heroIcon: 'ph-fill ph-address-book', readingMinutes: 7, category: 'sales',
    ctaInternal: P('crm-chastnoy-praktiki', 'Личная CRM: разбор задачи'),
    title: 'Личная CRM для фрилансера и мастера-одиночки',
    metaTitle: 'Личная CRM для фрилансера и мастера: что выбрать',
    metaDescription: 'Личная CRM для фрилансера и мастера-одиночки: шаблон таблицы, честно о бесплатных вариантах, 152-ФЗ и когда имеет смысл заказать свою.',
    excerpt: 'Личная CRM без лишнего: когда хватит таблицы, что дают бесплатные варианты, что помнить про персональные данные и сколько стоит свой бот или запись.',
    tags: ['личная CRM', 'фрилансер', 'мастер-одиночка', 'самозанятый', 'бесплатная CRM'],
    relatedSlugs: ['personal-crm-lichnaya-crm-2026', 'crm-dlya-chastnogo-praktika-2026', 'vsyo-v-odnom-dlya-mastera-odinochki-2027', 'master-na-domu-zapis-bez-administratora-2026'] }),

];
