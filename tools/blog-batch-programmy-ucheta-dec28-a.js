// Статьи «программа для учёта …»: себестоимость, материалы, производство, закупки, отпуска (партия 28.12.2026, пакет A).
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

  E({ slug: 'programma-dlya-rascheta-sebestoimosti-2027', heroIcon: 'ph-fill ph-calculator',
    title: 'Программа для расчета себестоимости продукции, изделий и услуг',
    metaTitle: 'Программа для расчета себестоимости продукции и услуг',
    metaDescription: 'Программа для расчета себестоимости изделий и услуг: что она считает, когда хватит таблицы, МойСклад или 1С и сколько стоит своя, от 300 000 ₽.',
    excerpt: 'Из чего складывается расчет, какие данные внести, чем управленческая цифра отличается от бухгалтерской и когда нужна своя программа.',
    tags: ['себестоимость', 'расчет себестоимости', 'производство', 'учет затрат', '1С'],
    relatedSlugs: ['sebestoimost-v-1s-ne-schitaetsya-ili-nevernaya-2027', 'proizvodstvo-na-malom-predpriyatii-v-1c-2026', 'programma-dlya-ucheta-proizvodstva-2027', 'uchet-sebestoimosti-i-marzhi-2026'] }),

  E({ slug: 'programma-dlya-ucheta-materialov-2027', heroIcon: 'ph-fill ph-package',
    title: 'Программа для учета материалов: строительных, расходных и списания',
    metaTitle: 'Программа для учета материалов и их списания',
    metaDescription: 'Программа для учета материалов: приход, остатки, списание на объект или заказ, нормы и лимиты. Готовые варианты и своя программа от 300 000 ₽.',
    excerpt: 'Что должна уметь программа, как оформить списание, чем отличается учет стройматериалов и расходников и когда нужна своя.',
    tags: ['учет материалов', 'списание материалов', 'склад', 'стройка', '1С'],
    relatedSlugs: ['kontrol-materialov-1c-rasshirenie-keys-2026', 'limity-materialov-na-stroyke-plan-protiv-fakta-soglasovanie-2026', 'programma-dlya-ucheta-zakupok-2027', 'zayavki-so-sklada-na-obekty-klining-himiya-inventar-programma-2026'] }),

  E({ slug: 'programma-dlya-ucheta-proizvodstva-2027', heroIcon: 'ph-fill ph-factory',
    title: 'Программа для учета производства на малом предприятии',
    metaTitle: 'Программа для учета производства на малом предприятии',
    metaDescription: 'Программа для учета производства: заказы, этапы, материалы и выпуск. Когда хватит МойСклад или 1С:УНФ и сколько стоит своя, от 300 000 ₽.',
    excerpt: 'Три уровня производственного учета, нужные данные и роли, готовые программы, своя разработка и перенос из Excel.',
    tags: ['учет производства', 'малое производство', 'наряды', 'спецификации', 'цех'],
    relatedSlugs: ['programma-dlya-ceha-naryady-sdelnaya-2026', 'nastroyka-proizvodstva-v-1s-s-chego-nachat-2027', 'mes-sistema-dlya-proizvodstva-2026', 'programma-dlya-rascheta-sebestoimosti-2027'] }),

  E({ slug: 'programma-dlya-ucheta-zakupok-2027', heroIcon: 'ph-fill ph-shopping-cart',
    title: 'Программа для учета закупок у поставщиков',
    metaTitle: 'Программа для учета закупок: заявки и поставщики',
    metaDescription: 'Программа для учета закупок: заявки, поставщики, цены, оплаты и поставки. Когда хватит Excel, МойСклад или 1С и своя схема от 60 000 ₽.',
    excerpt: 'Что вести по каждому заказу поставщику, откуда берется потребность, какие есть готовые варианты и когда нужна своя программа.',
    tags: ['учет закупок', 'поставщики', 'снабжение', 'заявки на закупку', 'согласование'],
    relatedSlugs: ['zayavki-na-zakupku-s-soglasovaniem-2026', 'soglasovanie-schetov-na-oplatu-2026', 'minimalnyy-ostatok-uvedomlenie-zakupshchiku-2026', 'programma-dlya-ucheta-materialov-2027'] }),

  E({ slug: 'programma-dlya-ucheta-otpuskov-2027', heroIcon: 'ph-fill ph-calendar-check',
    title: 'Программа для учета отпусков: график, заявления и напоминания',
    metaTitle: 'Программа для учета отпусков: график и заявления',
    metaDescription: 'Программа для учета отпусков: график, заявления, остатки дней и сроки по ТК. Когда хватит 1С или таблицы и своя надстройка от 60 000 ₽.',
    excerpt: 'Какие сроки Трудового кодекса должна помнить программа, что взять в первую версию и когда кроме 1С нужна своя надстройка.',
    tags: ['учет отпусков', 'график отпусков', 'заявление на отпуск', 'кадры', 'напоминания'],
    relatedSlugs: ['programma-dlya-kadrovogo-ucheta-chto-vybrat-2027', 'uchet-rabochego-vremeni-tabel-2026', 'hr-sistema-na-svoem-servere-frappe-hrms-2026', 'kedo-kadrovyy-edo-perehod-2026'] }),

];
