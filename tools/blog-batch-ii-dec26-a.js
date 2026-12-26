// Статьи про внедрение ИИ: этапы и деньги, ИИ в 1С, ИИ на производстве (партия 26.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю с ИИ для бизнеса', services: [
  { icon: 'ph-fill ph-clipboard-text', label: 'Аудит и план внедрения ИИ' },
  { icon: 'ph-fill ph-scan', label: 'Распознавание документов' },
  { icon: 'ph-fill ph-database', label: 'Вопросы к базе данных обычным языком' },
  { icon: 'ph-fill ph-video-camera', label: 'Видеоаналитика и подсчёт по камере' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'ai-dev',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'vnedrenie-ii-v-biznes-etapy-sroki-stoimost-2027', heroIcon: 'ph-fill ph-steps',
    ctaInternal: CENA('audit-i-plan-vnedreniya-ii', 'Аудит и план внедрения ИИ'),
    title: 'Внедрение ИИ в бизнес: этапы, сроки и сколько стоит',
    metaTitle: 'Внедрение ИИ в бизнес: этапы, сроки и цена',
    metaDescription: 'Внедрение ИИ в бизнес по этапам: выбор задачи, замер, пилот, встраивание и сопровождение. Ориентиры по срокам и ценам, данные и 152-ФЗ.',
    excerpt: 'Пять этапов внедрения ИИ, что вы получаете на каждом, где разумно остановиться, ориентиры по срокам и деньгам.',
    tags: ['внедрение ИИ', 'ИИ в бизнесе', 'пилот', 'стоимость внедрения ИИ', '152-ФЗ'],
    relatedSlugs: ['chek-list-gotovnosti-k-ii-2026', 'pochemu-vnedreniya-ii-provalyivayutsya-2026', 'skolko-stoit-vnedrit-ii-2026', 'kogda-biznesu-ne-nuzhen-ii-2026'] }),

  E({ slug: 'ii-v-1s-chto-mozhno-sdelat-i-s-chego-nachat-2027', heroIcon: 'ph-fill ph-brain',
    ctaInternal: CENA('audit-i-plan-vnedreniya-ii', 'Разобрать задачу для ИИ в 1С'),
    title: 'ИИ в 1С: что уже можно сделать и с чего начать',
    metaTitle: 'ИИ в 1С: что уже можно сделать и с чего начать',
    metaDescription: 'ИИ в 1С: штатные сервисы фирмы 1С, распознавание документов, прогноз продаж, Напарник, свои доработки, порядок запуска на копии базы и цена.',
    excerpt: 'Что из ИИ уже есть у самой фирмы «1С», что делают поверх, с чего начать и почему результат проверяет человек.',
    tags: ['ИИ в 1С', '1С:Напарник', 'распознавание документов', 'прогнозирование продаж', '1С'],
    relatedSlugs: ['mcp-dlya-1s-podklyuchit-ii-k-baze-i-sprashivat-slovami-2026', 'nakladnye-postavshchikov-v-1c-raspoznavanie-2026', 'ii-sverka-aktov-v-1s-chasy-ekonomii-i-podvoh-2026', 'ii-assistent-po-dannym-1c-2026'] }),

  E({ slug: 'ii-dlya-proizvodstva-gde-okupaetsya-2027', heroIcon: 'ph-fill ph-factory',
    ctaInternal: CENA('kontrol-kachestva-na-proizvodstve', 'Контроль качества камерой: заявка'),
    title: 'ИИ для производства: где окупается, контроль качества камерой',
    metaTitle: 'ИИ для производства: контроль качества камерой',
    metaDescription: 'ИИ для производства: где он полезен, как устроен контроль качества камерой, что проверить до заказа, почему система ошибается и сколько стоит.',
    excerpt: 'Где ИИ помогает цеху, как проверить задачу на снимках до покупки камер и когда хватит обычной программы.',
    tags: ['ИИ для производства', 'контроль качества', 'компьютерное зрение', 'видеоаналитика', 'подсчёт продукции'],
    relatedSlugs: ['kompyuternoe-zrenie-proizvodstvo-stoimost-2027', 'kamery-videonablyudeniya-s-ii-dlya-biznesa-2026', 'uchet-braka-i-reklamaciy-na-proizvodstve-2026', 'vnedrenie-ii-v-biznes-etapy-sroki-stoimost-2027'] }),

];
