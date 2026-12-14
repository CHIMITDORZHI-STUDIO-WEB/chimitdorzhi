// Пакет c от 08.12.2026: две статьи (LITE против конструктора, чек-лист заказчика) и один кейс (расширение ИИ-бухгалтера для 1С:Фреш).
// Условия конструкторов сверены 08.12.2026 по официальным страницам; цены ведения LITE и пакетов 2 и 3 не называются.
// Кейс: расширение собрано и отправлено на проверку, итога аудита нет, в боевых базах не работает.
const C = (s) => require('./blog-content-' + s + '.js');
const M = (s) => require('./_case-' + s + '.js').meta;
const D = '2026-12-08';
const S = 'https://chimitdorzhi.tech';

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-globe', label: 'Сайты и лендинги под ключ' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка учёта, CRM, сайта и мессенджеров' },
  { icon: 'ph-fill ph-robot', label: 'Боты и ИИ-помощники для рутины' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
]};

const SVC_ACC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-calculator', label: 'Автоматизация учёта и 1С' },
  { icon: 'ph-fill ph-robot', label: 'ИИ-помощники для бухгалтерии' },
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка 1С, CRM и мессенджеров' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
]};

const CTA_ACC = { url: `${S}/services/accounting-automation/`, label: 'Обсудить автоматизацию учёта' };

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'sales',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

const K = (slug) => {
  const html = C(slug);
  const { cta, ...m } = M(slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'cases',
      servicesOffer: SVC_ACC },
    m, { slug, ctaInternal: CTA_ACC, contentHtml: html, toc: tocFrom(html) });
};

module.exports = [

  E({ slug: 'lite-sayt-po-podpiske-ili-konstruktor-2026', heroIcon: 'ph-fill ph-browser', category: 'sales', readingMinutes: 6,
    ctaInternal: { url: `${S}/services/web-development/`, label: 'Обсудить сайт' },
    title: 'Сайт по подписке или конструктор: что входит и чем отличается',
    metaTitle: 'Сайт по подписке или конструктор: что входит, в чём разница',
    metaDescription: 'Сайт по подписке LITE или конструктор: что входит, кому принадлежит сайт, экспорт, домен и поддержка. Условия конструкторов сверены по официальным страницам.',
    excerpt: 'Парикмахерская или кофейня выбирает между конструктором и сайтом по подписке. Сравниваю, что входит в LITE и что дают Tilda, Wix, WordPress и Яндекс: подписка, владение, экспорт, домен, поддержка, поиск.',
    tags: ['LITE', 'сайт по подписке', 'конструктор сайтов', 'Tilda', 'малый бизнес'],
    relatedSlugs: ['lite-sayt-za-12000-po-podpiske-keys-2026', 'konstruktor-ili-zakazat-2026', 'eksport-sayta-s-konstruktora-rezervnaya-kopiya-2026', 'kak-vernut-domen-u-razrabotchika-2026'] }),

  E({ slug: 'chek-list-integratora-pered-oplatoy-2026', heroIcon: 'ph-fill ph-list-checks', category: 'sales', readingMinutes: 7,
    ctaInternal: { url: `${S}/services/it-audit/`, label: 'Показать смету и договор' },
    title: 'Что проверить у интегратора перед оплатой: чек-лист заказчика',
    metaTitle: 'Чек-лист: что проверить у интегратора перед оплатой',
    metaDescription: 'Чек-лист заказчика Битрикс24, 1С и автоматизации: договор и этапы, ТЗ, доступы, приёмка, гарантия, хостинг, копии, опыт и смета. Таблица на одну страницу.',
    excerpt: 'Вы ещё не подписали договор и не заплатили. Что просить у интегратора Битрикс24 или 1С: договор с этапами, ТЗ, доступы, приёмку, гарантию, копии, референсы и состав сметы. Таблица на одну страницу.',
    tags: ['интегратор', 'Битрикс24', '1С', 'чек-лист', 'договор', 'выбор подрядчика'],
    relatedSlugs: ['integrator-brosil-bitrix24-nedodelannym-kak-spasti-portal-2026', 'bitriks24-posle-uhoda-integratora-chto-proverit-za-10-dney-2026', 'dogovor-na-razrabotku-chek-list-punktov-2026', 'kak-ne-stat-zalozhnikom-podryadchika-dostupy-repozitoriy-dokumentaciya-2026'] }),

  K('ii-buhgalter-rasshirenie-1s-fresh-keys-2026'),

];
