// Статьи про заказ игр и тренажёров: виртуальный тренажёр и игра в Telegram Mini App (партия 46, пакет B, 28.12.2026).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-28';
const S = 'https://chimitdorzhi.tech';

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-game-controller', label: 'Игры и геймификация под бренд' },
  { icon: 'ph-fill ph-student', label: 'Тренажёры и обучение в браузере' },
  { icon: 'ph-fill ph-robot', label: 'Боты и мини-приложения в Telegram, MAX' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и CRM' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'igry-dlya-biznesa',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'razrabotka-virtualnyh-trenazherov-2027', heroIcon: 'ph-fill ph-student',
    title: 'Разработка виртуального тренажера: в браузере, на телефоне или в VR-шлеме',
    metaTitle: 'Разработка виртуального тренажера и VR приложений: что выбрать',
    metaDescription: 'Разработка виртуального тренажера в браузере, на телефоне или для VR-шлема: когда хватит H5P или iSpring, что прислать и своя программа от 100 000 ₽.',
    excerpt: 'Два разных класса задач под одним словом: что отрабатывать по ссылке, когда нужен шлем, что должна уметь первая версия и сколько это стоит.',
    tags: ['виртуальный тренажер', 'VR приложения', 'обучение персонала', 'тренажер для сотрудников'],
    ctaInternal: { url: `${S}/predlozheniya/igrovoy-trenazher-obucheniya/`, label: 'Обсудить тренажёр' },
    relatedSlugs: ['razrabotka-obuchayushchih-igr-2027', 'igrovoy-trenazher-standartov-servisa-2026', 'godot-trenazhery-obucheniya-2026', 'a-frame-webxr-ar-vr-2026'] }),

  E({ slug: 'razrabotka-igry-v-telegram-mini-app-2027', heroIcon: 'ph-fill ph-game-controller',
    title: 'Разработка Telegram Mini App с игрой: форматы, платежи и ограничения в России',
    metaTitle: 'Разработка Telegram Mini App с игрой на заказ: что учесть',
    metaDescription: 'Разработка Telegram Mini App с игрой на заказ: форматы, что прислать, оплата в Stars, запрет рекламы с 2027 года и своя игра от 150 000 ₽.',
    excerpt: 'Какие игры заказывают в мини-приложении, что требует платформа, чем грозят ограничения Telegram в России и когда хватит @QuizBot.',
    tags: ['Telegram Mini App', 'разработка telegram mini app', 'игры в Telegram', 'игры для бизнеса'],
    ctaInternal: { url: `${S}/development/games/`, label: 'Обсудить игру' },
    relatedSlugs: ['skolko-stoit-telegram-mini-app-na-zakaz-2027', 'igra-v-telegram-i-max-dlya-biznesa-2026', 'tapalka-dlya-mestnogo-biznesa-2026', 'shagay-naadan-telegram-mini-app-keys-2026'] }),

];
