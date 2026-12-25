// Статьи под узкие запросы по программам учёта (партия 26.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-list-checks', label: 'Программы учёта под ваш порядок' },
  { icon: 'ph-fill ph-bell', label: 'Боты с напоминаниями о сроках' },
  { icon: 'ph-fill ph-qr-code', label: 'Учёт по QR-кодам с телефона' },
  { icon: 'ph-fill ph-table', label: 'Перенос данных из таблиц' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

const CTA = P('programma-ucheta-na-zakaz', 'Программа учета на заказ: описать задачу');

module.exports = [

  E({ slug: 'programma-ucheta-instruktazhey-po-ohrane-truda-2027', heroIcon: 'ph-fill ph-hard-hat',
    ctaInternal: CTA,
    title: 'Программа учета инструктажей по охране труда: что вести и что выбрать',
    metaTitle: 'Программа учета инструктажей по охране труда',
    metaDescription: 'Программа учета инструктажей: что записывать по 2464, какие сроки считать, почему подпись остается на бумаге, купить готовую или заказать свою.',
    excerpt: 'Сведения для регистрации инструктажей, сроки повторного и внепланового, ограничение по электронной подписи, готовые решения и своя программа.',
    tags: ['учет инструктажей', 'охрана труда', 'программа учета', 'инструктаж по охране труда', 'журнал инструктажей'],
    relatedSlugs: ['programma-ucheta-medosmotrov-rabotnikov-2027', 'ohrana-truda-dokumenty-2026', 'programma-ucheta-na-zakaz-2026'] }),

  E({ slug: 'programma-ucheta-medosmotrov-rabotnikov-2027', heroIcon: 'ph-fill ph-stethoscope',
    ctaInternal: CTA,
    title: 'Программа учета медосмотров работников: сроки, направления, списки',
    metaTitle: 'Программа учета медосмотров работников',
    metaDescription: 'Программа учета медосмотров: факторы, сроки, направления и поименные списки по приказу 29н. Когда хватает таблицы и сколько стоит своя программа.',
    excerpt: 'Что записывать по медосмотрам, где таблица подводит, чем отличаются готовые решения и своя программа и с какой цены начинается разработка.',
    tags: ['учет медосмотров', 'медосмотры работников', 'приказ 29н', 'программа учета', 'охрана труда'],
    relatedSlugs: ['programma-ucheta-instruktazhey-po-ohrane-truda-2027', 'napominanie-o-srokah-poverki-godnosti-2026', 'programma-ucheta-na-zakaz-2026'] }),

  E({ slug: 'programma-ucheta-ognetushiteley-sroki-proverki-2027', heroIcon: 'ph-fill ph-fire-extinguisher',
    ctaInternal: CTA,
    title: 'Программа учета огнетушителей: сроки проверки, перезарядка, журнал',
    metaTitle: 'Программа учета огнетушителей и сроков проверки',
    metaDescription: 'Программа учета огнетушителей: что записывать, можно ли вести журнал электронно, обход по QR, готовые решения и своя программа от 30 000 ₽.',
    excerpt: 'Что требуют Правила противопожарного режима от журнала, какие данные хранить по каждому баллону и когда вместо таблицы нужна программа.',
    tags: ['учет огнетушителей', 'пожарная безопасность', 'перезарядка огнетушителей', 'программа учета', 'QR-учет'],
    relatedSlugs: ['programma-ucheta-vydachi-klyuchey-2027', 'napominaniya-o-srokah-dokumentov-i-oborudovaniya-2026', 'uchet-instrumenta-po-qr-brigady-2026'] }),

  E({ slug: 'programma-ucheta-vydachi-klyuchey-2027', heroIcon: 'ph-fill ph-key',
    ctaInternal: CTA,
    title: 'Программа учета ключей: выдача, возврат и права доступа',
    metaTitle: 'Программа учета ключей: выдача и возврат',
    metaDescription: 'Программа учета ключей: кто взял, кто может брать и что не вернули. Выдача по QR, готовые решения, ключницы и своя программа от 30 000 ₽.',
    excerpt: 'Что записывать при выдаче ключей, где тетрадь на вахте подводит, когда нужна ключница, а когда хватит программы с телефоном.',
    tags: ['учет ключей', 'выдача ключей', 'программа учета', 'вахта', 'QR-учет'],
    relatedSlugs: ['programma-ucheta-ognetushiteley-sroki-proverki-2027', 'uchet-vydachi-instrumenta-sotrudnikam-2026', 'dostup-v-boks-bez-ohrannika-elektronnye-zamki-pin-kody-zhurnal-2026'] }),

];
