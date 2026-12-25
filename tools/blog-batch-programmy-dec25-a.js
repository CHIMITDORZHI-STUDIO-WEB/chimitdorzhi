// Статьи под запросы «услуги по настройке / доработке»: 1С, Битрикс24, сайт на 1С-Битрикс (партия 25.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-25';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-chart-bar', label: 'Отчёты, печатные формы и обработки' },
  { icon: 'ph-fill ph-kanban', label: 'Настройка Битрикс24 и связка с 1С' },
  { icon: 'ph-fill ph-globe', label: 'Доработка сайтов на 1С-Битрикс' },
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

  E({ slug: 'uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027', heroIcon: 'ph-fill ph-gear',
    ctaInternal: CENA('dorabotka-1s', 'Цены на настройку 1С и заявка'),
    title: 'Услуги по настройке 1С удалённо: что входит и сколько стоит',
    metaTitle: 'Услуги по настройке 1С: консультация и цены',
    metaDescription: 'Услуги по настройке 1С удалённо: что входит, как проходит консультация по настройке 1С, что проверить до начала и сколько стоит час и сопровождение.',
    excerpt: 'Состав настройки 1С по задачам, порядок первой консультации, что проверить до начала, как идёт удалённая работа и ориентиры по цене.',
    tags: ['1С', 'настройка 1С', 'консультация по 1С', 'удалённая настройка', '1С:ИТС'],
    relatedSlugs: ['uslugi-programmista-1s-chto-zakazat-razovo-2027', 'nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027', 'nastroyka-1s-roznica-dlya-magazina-2027', 'nastroyka-1s-zup-pered-pervym-raschetom-zarplaty-2027'] }),

  E({ slug: 'uslugi-programmista-1s-chto-zakazat-razovo-2027', heroIcon: 'ph-fill ph-code',
    ctaInternal: CENA('dorabotka-1s', 'Оценить разовую задачу по 1С'),
    title: 'Услуги программиста 1С: что заказать разово и как описать задачу',
    metaTitle: 'Услуги программиста 1С: разовые задачи и цена',
    metaDescription: 'Услуги программиста 1С разово: печатные формы, отчеты, обработки и правки. Как описать задачу, что проверить до заказа, как принять работу и цена часа.',
    excerpt: 'Какие задачи по 1С удобно заказывать разово, чем внешний файл отличается от расширения, как описать задачу и принять результат.',
    tags: ['программист 1С', 'доработка 1С', 'печатные формы', 'обработки 1С', 'расширения 1С'],
    relatedSlugs: ['uslugi-po-nastroyke-1s-udalenno-chto-vhodit-i-skolko-stoit-2027', 'otchety-v-1s-na-zakaz-nastroyka-otchetov-2027', 'tehzadanie-na-dorabotku-1s-kak-opisat-scenarii-priemka-2026', 'dorabotki-1c-cherez-rasshireniya-2026'] }),

  E({ slug: 'otchety-v-1s-na-zakaz-nastroyka-otchetov-2027', heroIcon: 'ph-fill ph-chart-bar',
    ctaInternal: CENA('otchety-dlya-sobstvennika', 'Отчёты из 1С: цены и заявка'),
    title: 'Настройка отчетов в 1С: что сделать самому и когда заказывать отчет',
    metaTitle: 'Настройка отчетов в 1С и отчеты на заказ',
    metaDescription: 'Настройка отчетов в 1С: отборы, группировки, свои варианты и рассылка без программиста. Когда нужен отчет на заказ, как его описать и сколько стоит.',
    excerpt: 'Что в отчётах 1С пользователь настраивает сам, как получать их по расписанию, когда нужен отдельный отчёт и как принять его по проверочной цифре.',
    tags: ['отчеты 1С', 'настройка отчетов', 'СКД', 'рассылка отчетов', 'отчет на заказ'],
    relatedSlugs: ['uslugi-programmista-1s-chto-zakazat-razovo-2027', 'otchet-iz-1c-na-pochtu-i-v-messendzher-2026', 'vygruzka-iz-1s-v-sql-i-bi-konsolidaciya-neskolkih-baz-2026', 'nastroyka-1s-upravlenie-torgovley-pod-sklad-i-prodazhi-2027'] }),

  E({ slug: 'uslugi-po-nastroyke-bitriks24-chto-vhodit-2027', heroIcon: 'ph-fill ph-kanban', category: 'sales',
    ctaInternal: CENA('vnedrenie-bitriks24-ili-amocrm', 'Настройка Битрикс24: цены и заявка'),
    title: 'Услуги по настройке Битрикс24: что входит и в каком порядке',
    metaTitle: 'Услуги по настройке Битрикс24: что входит, цена',
    metaDescription: 'Услуги по настройке Битрикс24: воронки, права, перенос базы, каналы заявок и роботы. Порядок работ, что подготовить, где переделывают и цена.',
    excerpt: 'Из чего состоит настройка Битрикс24, что проверить в тарифе, что подготовить до начала, в каком порядке запускать и где чаще переделывают.',
    tags: ['Битрикс24', 'настройка Битрикс24', 'CRM', 'воронка продаж', 'роботы'],
    relatedSlugs: ['skolko-stoit-vnedrenie-bitrix24-2027', 'roboty-bitrix24-10-scenariev-2026', 'bitrix24-prevratilsya-v-haos-audit-i-navedenie-poryadka-v-portale-2026', 'crm-dlya-magazina-chto-dolzhna-umet-2027'] }),

  E({ slug: 'dorabotka-sayta-na-bitriks-chto-menyaem-i-skolko-stoit-2027', heroIcon: 'ph-fill ph-globe',
    ctaInternal: P('audit-i-uskorenie-sayta', 'Разобрать сайт на Битриксе'),
    title: 'Доработка сайта на Битрикс: что меняем и сколько стоит',
    metaTitle: 'Доработка сайта на Битрикс: задачи и цены',
    metaDescription: 'Доработка сайта на Битрикс: формы, каталог, корзина, обмен с 1С. Как не потерять правки при обновлении, лицензия, чужой сайт после подрядчика и цены.',
    excerpt: 'Что меняют на сайте на 1С-Битрикс, где держать свой код, что с лицензией и PHP, как принять сайт после подрядчика и сколько это стоит.',
    tags: ['1С-Битрикс', 'доработка сайта', 'интернет-магазин', 'обмен с 1С', 'лицензия Битрикс'],
    relatedSlugs: ['sayt-na-1s-bitriks-obnovlenie-uskorenie-lechenie-posle-vzloma-2026', 'dorabotka-sayta-2026', 'razrabotchik-propal-zabrat-sayt-2026', 'kak-prinyat-sayt-u-podryadchika-2026'] }),

];
