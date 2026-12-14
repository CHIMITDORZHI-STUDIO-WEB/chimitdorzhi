// Статьи под заказчика: уход от абонплаты за GPS-мониторинг, приёмка поставок на телефоне,
// расширения в 1С:Фреш и сверка актов с ИИ в 1С.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-07';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });
const TG = 'https://t.me/chimitdorzhi';

const SVC_GPS = {
  title: 'Переход на свой сервер мониторинга',
  services: [
    { icon: 'ph-fill ph-clipboard-text', label: 'Разбор договора, трекеров, SIM и отчётов, которыми вы пользуетесь' },
    { icon: 'ph-fill ph-arrows-left-right', label: 'Перенастройка трекеров и пилот параллельно со старой системой' },
    { icon: 'ph-fill ph-file-text', label: 'Путевые листы с автозаполнением из трекера' },
    { icon: 'ph-fill ph-hard-drives', label: 'Сервер на вашей инфраструктуре с резервными копиями' },
  ],
  ctaLabel: 'Проверить мой парк и договор', ctaUrl: TG,
};

const SVC_PRIEMKA = {
  title: 'Приёмка поставок на телефоне',
  services: [
    { icon: 'ph-fill ph-barcode', label: 'Приёмка по заказу со сканированием камерой или сканером' },
    { icon: 'ph-fill ph-package', label: 'Правила для товара без кода, кратность коробок, этикетки' },
    { icon: 'ph-fill ph-list-checks', label: 'Сверка с заказом, слепой пересчёт для дорогих позиций' },
    { icon: 'ph-fill ph-database', label: 'Выгрузка для бухгалтера и остатки в реальном времени' },
  ],
  ctaLabel: 'Разобрать мою приёмку', ctaUrl: TG,
};

const SVC_FRESH = {
  title: 'Расширения для 1С под требования Фреш',
  services: [
    { icon: 'ph-fill ph-puzzle-piece', label: 'Расширение под вашу задачу в безопасном режиме' },
    { icon: 'ph-fill ph-shield-check', label: 'Подготовка под требования аудита: открытый код, разрешения' },
    { icon: 'ph-fill ph-file-text', label: 'Описание, скриншоты и инструкция для пользователей' },
    { icon: 'ph-fill ph-gear', label: 'Сопровождение и новые версии расширения' },
  ],
  ctaLabel: 'Обсудить расширение для Фреш', ctaUrl: TG,
};

const SVC_SVERKA = {
  title: 'Сверка актов с ИИ в 1С',
  services: [
    { icon: 'ph-fill ph-chart-bar', label: 'Замер до внедрения на ваших актах в режиме отчёта' },
    { icon: 'ph-fill ph-scales', label: 'Сверка строк кодом, пояснения нейросетью по желанию' },
    { icon: 'ph-fill ph-robot', label: 'Протокол расхождений, рассылка в режиме черновиков' },
    { icon: 'ph-fill ph-shield-check', label: 'Обезличивание данных и журнал отправленного' },
  ],
  ctaLabel: 'Посчитать выгоду на моих актах', ctaUrl: TG,
};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 7, category: 'development',
      toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'chto-sprosit-u-provaydera-gps-monitoringa-pered-uhodom-na-svoy-server-2026', category: 'industries', readingMinutes: 8,
    heroIcon: 'ph-fill ph-arrows-left-right',
    ctaInternal: P('svoy-gps-server-vmesto-abonentki', 'Обсудить уход с абонплаты'),
    servicesOffer: SVC_GPS,
    title: 'Уход от абонплаты за GPS/ГЛОНАСС: что спросить у провайдера',
    metaTitle: 'Уход от абонплаты GPS/ГЛОНАСС: вопросы провайдеру',
    metaDescription: 'Как уйти от абонплаты за GPS/ГЛОНАСС-мониторинг и не потерять историю: вопросы провайдеру, выгрузка данных, путевые листы и порядок отключения.',
    metaKeywords: 'уйти от абонплаты за GPS мониторинг, выгрузка истории из системы мониторинга, перейти на свой сервер Traccar, что спросить у провайдера мониторинга, путевые листы из трекера, ГЛОНАСС абонентская плата',
    excerpt: 'Прежде чем переходить на свой сервер, выясните у провайдера, чьи трекеры и SIM, в каком виде он отдаёт историю и справочники и чем вы реально пользуетесь из отчётов. Разбираю вопросы, проверку выгрузки и порядок отключения на примере парка из полусотни машин.',
    tags: ['GPS-мониторинг', 'ГЛОНАСС', 'Traccar', 'путевые листы', 'автопарк'],
    relatedSlugs: ['kak-uyti-ot-platnogo-gps-monitoringa-i-ostavit-svoi-trekery-2026', 'monitoring-transporta-abonplata-ili-svoy-server-traccar-za-3-5-let-2026', 'svoy-gps-server-avtopark-putevye-listy-predlozhenie-keys-2026', 'pilot-monitoringa-na-dvuh-mashinah-parallelno-s-deystvuyushchey-sistemoy-2026'] }),

  E({ slug: 'priemka-postavki-po-shtrihkodam-na-telefone-bez-1s-2026', category: 'industries',
    heroIcon: 'ph-fill ph-barcode',
    ctaInternal: P('programma-ucheta-na-zakaz', 'Обсудить приёмку на телефоне'),
    servicesOffer: SVC_PRIEMKA,
    title: 'Приёмка по штрихкодам без 1С: телефон вместо ТСД на малом складе',
    metaTitle: 'Приёмка по штрихкодам на телефоне вместо ТСД',
    metaDescription: 'Как принимать поставки на малом складе по штрихкодам с телефона: товар без кода, кратность коробок, слепой пересчёт, камера или сканер, МойСклад.',
    metaKeywords: 'приёмка товара по штрихкодам, приёмка на телефоне, телефон вместо ТСД, приёмка поставки без 1С, сканер штрихкодов на телефоне склад, приёмка МойСклад',
    excerpt: 'Приёмку поставок на небольшом складе можно вести с телефона: камера читает штрихкод, программа сверяет товар с заказом. Разбираю три вида товара на приёмке, слепой пересчёт, выбор между камерой, сканером и ТСД и что подготовить заранее.',
    tags: ['приёмка товара', 'штрихкоды', 'склад', 'ТСД', 'МойСклад'],
    relatedSlugs: ['sklad-bez-1c-uchet-na-telefone-2026', 'priemka-tovara-ot-postavshchika-v-magazine-2026', 'svoe-prilozhenie-tsd-ili-gotovoe-reshenie-2026', 'shtrihkod-gs1-128-na-korobke-2026'] }),

  E({ slug: 'rasshireniya-v-1s-fresh-audit-kak-projti-2026',
    heroIcon: 'ph-fill ph-puzzle-piece',
    ctaInternal: SV('accounting-automation', 'Обсудить расширение для 1С'),
    servicesOffer: SVC_FRESH,
    title: 'Расширения в 1C:Fresh (1С:Фреш): что можно и как пройти аудит',
    metaTitle: 'Расширения 1C:Fresh (1С:Фреш): аудит и требования',
    metaDescription: 'Как работают расширения конфигурации в 1C:Fresh (1С:Фреш): кто загружает, что проверяет аудит, требования безопасного режима и ориентир по срокам.',
    metaKeywords: 'расширения в 1С Фреш, аудит расширения 1С Фреш, 1cfresh расширение cfe, безопасный режим расширения, доработка 1С Фреш, как установить расширение во Фреш',
    excerpt: 'Во Фреш доработки идут через расширения, и сервис пускает их в приложения только после аудита. Разбираю, кто загружает расширение, что проверяет аудит, какие требования нужно закладывать с самого начала и какой срок называет сам сервис.',
    tags: ['1С:Фреш', 'расширения 1С', 'аудит расширения', 'доработка 1С', 'облако 1С'],
    relatedSlugs: ['dorabotki-1c-cherez-rasshireniya-2026', 'tehzadanie-na-dorabotku-1s-kak-opisat-scenarii-priemka-2026', 'odata-1s-podklyuchit-prilozhenie-bez-rasshireniya-2026', 'ii-buhgalter-1s-stend-foruma-keys-2026'] }),

  E({ slug: 'ii-sverka-aktov-v-1s-chasy-ekonomii-i-podvoh-2026', category: 'expert',
    heroIcon: 'ph-fill ph-scales',
    ctaInternal: SV('accounting-automation', 'Посчитать выгоду от автосверки'),
    servicesOffer: SVC_SVERKA,
    title: 'ИИ сверяет акты в 1С: сколько часов экономит бухгалтеру и где подвох',
    metaTitle: 'ИИ-сверка актов в 1С: экономия часов и подвохи',
    metaDescription: 'Сколько времени экономит ИИ при сверке актов в 1С и где подвох: что считает код, а что нейросеть, как замерить эффект до и после на своих актах.',
    metaKeywords: 'ИИ сверка актов 1С, автоматическая сверка актов сверки, сколько экономит автосверка, ИИ бухгалтер 1С, акт сверки с контрагентом автоматически',
    excerpt: 'Универсальной цифры экономии при сверке актов с ИИ нет, и её нужно мерить на своих данных. Показываю, откуда берутся часы, что считает код и что нейросеть, где прячутся подвохи и как сделать замер до и после на реальных актах.',
    tags: ['сверка актов', 'ИИ в бухгалтерии', '1С', 'ИИ-бухгалтер', 'автоматизация'],
    relatedSlugs: ['akt-sverki-avtomaticheski-2026', 'ii-buhgalter-1s-stend-foruma-keys-2026', 'sverka-dvuh-tablic-skriptom-2026', 'ai-pomoshchnik-buhgaltera-2026'] }),
];
