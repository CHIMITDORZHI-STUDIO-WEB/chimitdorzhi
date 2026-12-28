// Статьи «программа для учёта …»: самозанятые, платежи, услуги, ремонты, оборудование (партия 28.12.2026, пакет B).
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

  E({ slug: 'programma-dlya-ucheta-samozanyatyh-2027', heroIcon: 'ph-fill ph-identification-card', readingMinutes: 8,
    title: 'Программа для учета самозанятых: договоры, акты, чеки и выплаты',
    metaTitle: 'Программа для учета самозанятых: чеки, акты, выплаты',
    metaDescription: 'Программа для учета самозанятых у компании-заказчика: договоры, акты, чеки «Мой налог», проверка статуса и выплаты. Своя программа от 300 000 ₽.',
    excerpt: 'Что должна хранить программа заказчика, какие нормы 422-ФЗ в ней проверять, что есть из готового и когда нужна своя.',
    tags: ['самозанятые', 'учет самозанятых', 'чеки', 'выплаты', '422-ФЗ'],
    relatedSlugs: ['samozanyatye-ispolniteli-akt-chek-oplata-2026', 'vyplaty-samozanyatym-kuryeram-v-10-gorodah-cheki-akty-2027', 'samozanyatye-limit-60-chasov-zakazchiku-2026', 'programma-dlya-ucheta-platezhey-2027'] }),

  E({ slug: 'programma-dlya-ucheta-platezhey-2027', heroIcon: 'ph-fill ph-money',
    title: 'Программа для учета платежей: кто, кому, сколько и когда',
    metaTitle: 'Программа для учета платежей и платежный календарь',
    metaDescription: 'Программа для учета платежей: долги, сроки, выписка банка и платежный календарь. Готовые сервисы, 1С и своя программа от 300 000 ₽.',
    excerpt: 'Что должна уметь программа учета платежей, какие данные вносить, что есть из готового и как переехать с Excel.',
    tags: ['учет платежей', 'платежный календарь', 'дебиторка', 'оплаты', '1С'],
    relatedSlugs: ['platezhnyy-kalendar-malyy-biznes-2026', 'oplaty-sami-raznosyatsya-v-1c-2026', 'debitorka-iz-1c-napominaniya-dolzhnikam-2026', 'programma-dlya-ucheta-uslug-2027'] }),

  E({ slug: 'programma-dlya-ucheta-uslug-2027', heroIcon: 'ph-fill ph-handshake',
    title: 'Программа для учета услуг: что оказано, кому и оплачено ли',
    metaTitle: 'Программа для учета услуг: акты и оплата',
    metaDescription: 'Программа для учета услуг: записи о работах, акты, оплата и долги. Когда хватит таблицы, CRM или 1С и когда нужна своя, от 300 000 ₽.',
    excerpt: 'Как не терять выполненную работу: справочник услуг, отметки исполнителей, акты и контроль оплаты.',
    tags: ['учет услуг', 'акты оказанных услуг', 'оплата', 'исполнители', '1С'],
    relatedSlugs: ['programma-dlya-ucheta-zayavok-excel-oblako-ili-svoya-2027', 'programma-dlya-ucheta-zakazov-kak-vybrat-2027', 'avtogeneraciya-aktov-zakryvayushchih-2026', 'programma-dlya-ucheta-platezhey-2027'] }),

  E({ slug: 'programma-dlya-ucheta-remontov-2027', heroIcon: 'ph-fill ph-wrench',
    title: 'Программа для учета ремонтов: заявки, мастер, запчасти и история',
    metaTitle: 'Программа для учета ремонтов: заявки и запчасти',
    metaDescription: 'Программа для учета ремонтов техники и помещений: заявки с фото, мастер, запчасти, расходы и история объекта. Своя программа от 300 000 ₽.',
    excerpt: 'Три разных случая учета ремонтов, что должна уметь первая версия, готовые программы и цены своей.',
    tags: ['учет ремонтов', 'заявки на ремонт', 'запчасти', 'сервис', 'ТОиР'],
    relatedSlugs: ['programma-dlya-servisnogo-centra-po-remontu-tehniki-2027', 'grafik-to-i-remontov-oborudovaniya-2026', 'zayavka-na-servis-po-qr-na-oborudovanii-2026', 'programma-dlya-ucheta-oborudovaniya-2027'] }),

  E({ slug: 'programma-dlya-ucheta-oborudovaniya-2027', heroIcon: 'ph-fill ph-desktop-tower',
    title: 'Программа для учета оборудования: место, ответственный, сроки',
    metaTitle: 'Программа для учета оборудования: место и поверки',
    metaDescription: 'Программа для учета оборудования: где стоит, кто отвечает, когда обслуживание и поверка. Готовые системы и своя программа от 300 000 ₽.',
    excerpt: 'Реестр оборудования с ответственными, перемещениями и сроками: что завести в карточке и чем вести.',
    tags: ['учет оборудования', 'поверка', 'инвентаризация', 'QR-наклейки', 'обслуживание'],
    relatedSlugs: ['snipe-it-uchet-orgtehniki-2026', 'uchet-vydachi-instrumenta-sotrudnikam-2026', 'uchet-oborudovaniya-ble-metki-2026', 'programma-dlya-ucheta-remontov-2027'] }),

];
