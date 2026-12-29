// Статьи про учет и контроль (партия 30.12.2026, пакет A): электроэнергия, входной и внутренний контроль, стройконтроль, несчастные случаи.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-30';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для учета и контроля', services: [
  { icon: 'ph-fill ph-app-window', label: 'Веб-программы учета под ваш процесс' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Связка с 1С и учетными системами' },
  { icon: 'ph-fill ph-chat-circle', label: 'Боты в MAX и Telegram для отметок с фото' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчеты и напоминания о сроках' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      ctaInternal: P('programma-ucheta-na-zakaz', 'Программа учета под ваш процесс'),
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'programma-ucheta-elektroenergii-po-arendatoram-2027', heroIcon: 'ph-fill ph-lightning',
    title: 'Программа для учета электроэнергии по арендаторам: счетчики, доли и счета',
    metaTitle: 'Программа для учета электроэнергии по арендаторам',
    metaDescription: 'Программа для учета электроэнергии: показания с фото, доли арендаторов, потери и общие нужды, счета и выгрузка в 1С. Своя разработка от 300 000 ₽.',
    excerpt: 'Как оформить перевыставление электроэнергии арендатору, какую схему счетчиков вести, как делить разницу с вводным и когда хватит таблицы или 1С.',
    tags: ['учет электроэнергии', 'арендаторы', 'субабоненты', 'показания счетчиков', '1С'],
    relatedSlugs: ['bot-priema-pokazaniy-schetchikov-2026', 'kabinet-arendatora-kommercheskoy-nedvizhimosti-2026', 'programma-dlya-ucheta-arendnyh-platezhey-2027', 'sistema-upravleniya-obshchezhitiem-keys-2026'] }),

  E({ slug: 'programma-vhodnogo-kontrolya-materialov-2027', heroIcon: 'ph-fill ph-seal-check',
    title: 'Программа для входного контроля материалов: партии, замеры, карантин и претензии',
    metaTitle: 'Программа для входного контроля материалов и сырья',
    metaDescription: 'Программа для входного контроля: партии и сертификаты, выборка и замеры, карантин, решение принять или вернуть, журнал и претензия. От 300 000 ₽.',
    excerpt: 'Путь партии от приезда машины до решения, когда журнал входного контроля обязателен, как вернуть товар поставщику и что взять из готового.',
    tags: ['входной контроль', 'материалы', 'карантин', 'журнал контроля', 'поставщики'],
    relatedSlugs: ['programma-dlya-ucheta-materialov-2027', 'uchet-braka-i-reklamaciy-na-proizvodstve-2026', 'programma-dlya-kontrolya-kachestva-2027', 'palletnyy-uchet-tsd-1c-keys-2026'] }),

  E({ slug: 'programma-vnutrennego-kontrolya-proverki-2027', heroIcon: 'ph-fill ph-list-checks',
    title: 'Программа для внутреннего контроля: план проверок, замечания и повторные нарушения',
    metaTitle: 'Программа для внутреннего контроля: проверки и замечания',
    metaDescription: 'Программа для внутреннего контроля: план проверок, выборка, замечания и сроки, повторные нарушения, отчет руководителю. Маршрут замечаний от 60 000 ₽.',
    excerpt: 'Что требует статья 19 закона о бухучете, как вести план проверок и замечания, какие проверки уже есть в 1С и когда нужна своя программа.',
    tags: ['внутренний контроль', 'план проверок', 'замечания', '402-ФЗ', '1С'],
    relatedSlugs: ['programma-dlya-kontrolya-ispolneniya-2027', 'programma-dlya-kontrolya-kachestva-2027', 'prilozhenie-rukovoditelya-komandy-telegram-max-keys-2026'] }),

  E({ slug: 'programma-stroitelnogo-kontrolya-zamechaniya-2027', heroIcon: 'ph-fill ph-hard-hat',
    title: 'Программа для строительного контроля: замечания на плане, предписания и приемка',
    metaTitle: 'Программа для строительного контроля и замечаний на плане',
    metaDescription: 'Программа для строительного контроля: замечания с фото на плане, предписания, сроки, повторная приемка и отчет заказчику. Своя от 300 000 ₽.',
    excerpt: 'Кто проводит строительный контроль по нормам, как устроить замечание и предписание, какие приложения попробовать и когда писать свою программу.',
    tags: ['строительный контроль', 'предписания', 'замечания', 'приемка работ', 'подрядчик'],
    relatedSlugs: ['akty-i-ispolnitelnaya-dokumentaciya-na-obekte-kak-ne-teryat-2026', 'crm-stroitelnoy-kompanii-almaznaya-rezka-keys-2026', 'elektronnoe-pto-ispolnitelnaya-dokumentaciya-predlozhenie-keys-2026', 'programma-vhodnogo-kontrolya-materialov-2027'] }),

  E({ slug: 'programma-ucheta-neschastnyh-sluchaev-mikrotravm-2027', heroIcon: 'ph-fill ph-first-aid',
    title: 'Программа для учета несчастных случаев и микротравм: сроки, комиссия и меры',
    metaTitle: 'Программа для учета несчастных случаев и микротравм',
    metaDescription: 'Программа для учета несчастных случаев: регистрация микротравм, комиссия, сроки расследования по ТК РФ, акты и меры. Маршрут от 60 000 ₽.',
    excerpt: 'Чем учет микротравм отличается от расследования несчастного случая, какие сроки должна считать программа и что уже есть в готовом решении 1С.',
    tags: ['несчастные случаи', 'микротравмы', 'охрана труда', 'расследование', 'акт Н-1'],
    relatedSlugs: ['programma-ucheta-instruktazhey-po-ohrane-truda-2027', 'programma-ucheta-medosmotrov-rabotnikov-2027', 'uchet-specodezhdy-i-siz-2026', 'ohrana-truda-dokumenty-2026'] }),

];
