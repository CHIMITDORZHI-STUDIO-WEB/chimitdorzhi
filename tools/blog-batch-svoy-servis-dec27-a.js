// Статьи «свой сервис»: соцсеть, клининг со своим заказом уборки, сайт знакомств, бот или приложение знакомств (партия 27.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-27';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });

const SVC = { title: 'Что я делаю для своего сервиса', services: [
  { icon: 'ph-fill ph-app-window', label: 'Мини-приложения и боты в MAX и Telegram' },
  { icon: 'ph-fill ph-globe', label: 'Веб-сервисы с кабинетами и подписками' },
  { icon: 'ph-fill ph-shield-check', label: 'Модерация, жалобы и админка' },
  { icon: 'ph-fill ph-credit-card', label: 'Приём платежей' },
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

  E({ slug: 'kak-sozdat-socialnuyu-set-2027', heroIcon: 'ph-fill ph-users-three',
    ctaInternal: P('socialnaya-set-platforma', 'Соцсеть и платформа сообщества'),
    title: 'Как создать социальную сеть для своей аудитории',
    metaTitle: 'Как создать социальную сеть для своей аудитории',
    metaDescription: 'Как создать социальную сеть или сообщество: первая версия, роли, мини-приложение или веб-сервис, цены от 150 000 ₽, закон и первые участники.',
    excerpt: 'С чего начать свою нишевую соцсеть, что взять в первую версию, что требует закон и когда хватит чата.',
    tags: ['социальная сеть', 'сообщество', 'мини-приложение', 'веб-сервис', 'модерация'],
    relatedSlugs: ['sozdat-svoy-veb-servis-saas-2026', 'zakrytyy-klub-po-podpiske-2026', 'discourse-soobschestvo-forum-2026', 'sozdat-sayt-znakomstv-2027'] }),

  E({ slug: 'kak-otkryt-kliningovuyu-kompaniyu-svoy-servis-zakaza-2027', heroIcon: 'ph-fill ph-broom',
    ctaInternal: P('zayavki-klining-uslugi', 'Заявки и расписание для клининга'),
    title: 'Как открыть клининговую компанию со своим сервисом заказа уборки',
    metaTitle: 'Как открыть клининговую компанию: свой сервис заказа',
    metaDescription: 'Как открыть клининговую компанию: шаги, свой сервис заказа уборки, кабинет бригад, цены от 80 000 ₽, расходы после запуска и требования закона.',
    excerpt: 'Порядок запуска клининга и устройство своего приёма заказов: расчёт, расписание, кабинет бригады.',
    tags: ['клининговая компания', 'заказ уборки', 'кабинет бригад', 'бот для клининга', 'свой сервис'],
    relatedSlugs: ['klining-s-nulya-brigady-zakazy-akty-2026', 'skolko-zarabatyvaet-klining-2026', 'kalkulyator-klininga-2026', 'it-dlya-kliningovoy-kompanii-2026'] }),

  E({ slug: 'sozdat-sayt-znakomstv-2027', heroIcon: 'ph-fill ph-heart',
    ctaInternal: SV('web-development', 'Разработка веб-сервиса'),
    title: 'Как создать сайт знакомств: первая версия, цена и закон',
    metaTitle: 'Создать сайт знакомств: первая версия, цена, закон',
    metaDescription: 'Создать сайт знакомств под свою аудиторию: роли, первая версия, цены от 150 000 ₽, модерация, персональные данные и где взять первых людей.',
    excerpt: 'Какой сервис знакомств имеет шанс, что в него входит, сколько стоит и что требует закон.',
    tags: ['сайт знакомств', 'сервис знакомств', 'модерация', '152-ФЗ', 'разработка'],
    relatedSlugs: ['bot-znakomstv-ili-prilozhenie-2027', 'mdating-znakomstva-diaspory-bot-mini-app-adminka-keys-2026', 'kak-sozdat-socialnuyu-set-2027'] }),

  E({ slug: 'bot-znakomstv-ili-prilozhenie-2027', heroIcon: 'ph-fill ph-chats-circle',
    ctaInternal: SV('telegram-bots', 'Бот под ключ'),
    title: 'Приложение для знакомств или бот: что выбрать и как запустить',
    metaTitle: 'Приложение для знакомств или бот знакомств: выбор',
    metaDescription: 'Приложение для знакомств или бот знакомств в Telegram и MAX: сравнение, цены от 80 000 ₽, порядок запуска, правила площадок и закон.',
    excerpt: 'Сравнение бота, мини-приложения и приложения из магазина для знакомств и порядок запуска первой версии.',
    tags: ['бот знакомств', 'приложение для знакомств', 'MAX', 'Telegram', 'мини-приложение'],
    relatedSlugs: ['sozdat-sayt-znakomstv-2027', 'odin-bot-v-telegram-i-max-chto-obshchee-i-chto-raznoe-2026', 'bot-ili-mini-prilozhenie-v-max-chto-vybrat-biznesu-2027'] }),

];
