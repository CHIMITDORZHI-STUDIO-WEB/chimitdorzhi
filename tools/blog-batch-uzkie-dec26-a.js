// Узкие статьи по 1С: регламентные задания, ошибка формата потока, печатные формы, перенос данных, ЭТрН (партия 26.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю по 1С', services: [
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Перенос данных и обмены с 1С' },
  { icon: 'ph-fill ph-signature', label: 'ЭДО и электронная подпись в 1С' },
  { icon: 'ph-fill ph-lifebuoy', label: 'Сопровождение 1С помесячно' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 6, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'reglamentnye-zadaniya-1s-ne-zapuskayutsya-ili-tormozyat-2027', heroIcon: 'ph-fill ph-clock-countdown',
    ctaInternal: CENA('soprovozhdenie-1s', 'Сопровождение 1С: цены и заявка'),
    title: 'Регламентные задания 1С не запускаются или тормозят базу',
    metaTitle: 'Регламентные задания 1С не запускаются: что делать',
    metaDescription: 'Регламентные задания 1С не запускаются или тормозят базу: блокировка, файловый вариант, расписание, журнал регистрации и безопасный порядок проверки.',
    excerpt: 'Почему задания по расписанию не выполняются, как найти то, что тормозит базу, и что нельзя включать на копии.',
    tags: ['регламентные задания 1С', '1С тормозит', 'фоновые задания', 'администрирование 1С', 'обмен 1С'],
    relatedSlugs: ['1s-tormozit-chto-uskorit-udalenno-poryadok-i-cena-2026', 'oshibki-obmena-1s-chto-delat-kogda-dannye-ne-doshli-2026', 'rezervnoe-kopirovanie-1c-2026', 'oshibka-formata-potoka-1s-kak-ispravit-2027'] }),

  E({ slug: 'oshibka-formata-potoka-1s-kak-ispravit-2027', heroIcon: 'ph-fill ph-warning-circle',
    ctaInternal: CENA('dorabotka-1s', 'Исправить ошибку 1С: цены и заявка'),
    title: 'Ошибка формата потока 1С: как исправить и не потерять базу',
    metaTitle: 'Ошибка формата потока 1С: как исправить',
    metaDescription: 'Ошибка формата потока 1С: копия базы, очистка кэша, проверка файла утилитой chdbfl, восстановление. Что проверить самому и чего не трогать.',
    excerpt: 'Безопасный порядок при ошибке формата потока: копия, кэш, проверка на другом компьютере и только потом исправление базы.',
    tags: ['ошибка формата потока', 'ошибки 1С', 'кэш 1С', 'chdbfl', 'восстановление базы 1С'],
    relatedSlugs: ['kak-vosstanovit-bazu-1s-povrezhdena-ili-udalena-2026', '1s-ne-zapuskaetsya-chto-proverit-i-kogda-zvat-specialista-2026', 'rezervnoe-kopirovanie-1c-2026', 'reglamentnye-zadaniya-1s-ne-zapuskayutsya-ili-tormozyat-2027'] }),

  E({ slug: 'vneshnie-pechatnye-formy-1s-schet-upd-dogovor-2027', heroIcon: 'ph-fill ph-printer',
    ctaInternal: CENA('dorabotka-1s', 'Заказать печатную форму 1С'),
    title: 'Внешние печатные формы 1С: свой счет, УПД и договор',
    metaTitle: 'Внешние печатные формы 1С: счет, УПД, договор',
    metaDescription: 'Внешние печатные формы 1С: когда хватит правки макета, как подключить файл epf, что учесть в счете, УПД и договоре и почему форма не видна.',
    excerpt: 'Как сделать свой счет, УПД или договор без переделки конфигурации, подключить файл и проверить его после обновления.',
    tags: ['внешние печатные формы 1С', 'печатная форма', 'УПД', 'счет на оплату', 'доработка 1С'],
    relatedSlugs: ['pdfme-avtomaticheskaya-generaciya-pdf-kp-scheta-akty-po-shablonam-2026', 'elektronnye-nakladnye-upd-edo-2026', 'uslugi-programmista-1s-chto-zakazat-razovo-2027', 'obnovlenie-dorabotannoy-1s-bez-prostoya-2026'] }),

  E({ slug: 'perenos-dannyh-v-1s-iz-drugoy-bazy-ili-programmy-2027', heroIcon: 'ph-fill ph-database',
    ctaInternal: CENA('dorabotka-1s', 'Перенос данных в 1С: цены и заявка'),
    title: 'Перенос данных в 1С из другой базы или программы',
    metaTitle: 'Перенос данных в 1С из другой программы или базы',
    metaDescription: 'Перенос данных в 1С: что переносить, загрузка из Excel, переход с другой 1С, пробный прогон, сверка остатков и долгов, из чего складывается цена.',
    excerpt: 'Что брать в новую базу, какой способ выбрать под источник и как проверить, что остатки и долги сошлись.',
    tags: ['перенос данных в 1С', 'загрузка из Excel', 'переход на 1С', 'начальные остатки', 'конвертация данных'],
    relatedSlugs: ['perenos-dannyh-iz-staroy-programmy-2026', 'nastroit-sinhronizaciyu-baz-1s-torgovlya-i-buhgalteriya-2026', 'staraya-1s-77-upp-i-markirovka-most-ili-pereezd-2026', 'perenesti-1s-na-drugoj-kompyuter-bazy-i-licenzii-bez-poter-2026'] }),

  E({ slug: 'etrn-v-1s-kak-nastroit-i-podpisat-2027', heroIcon: 'ph-fill ph-truck',
    ctaInternal: P('edo-elektronnaya-podpis', 'Настроить ЭТрН и подпись в 1С'),
    title: 'Электронная транспортная накладная в 1С: настройка и подпись',
    metaTitle: 'ЭТрН в 1С: как настроить и подписать',
    metaDescription: 'Электронная транспортная накладная в 1С: подключение 1С-ЭПД, настройка обмена с контрагентом, создание из реализации, подписи и зависшие титулы.',
    excerpt: 'Что подготовить, где включить ЭТрН в настройках ЭДО, как создать накладную из реализации и кто ее подписывает.',
    tags: ['ЭТрН в 1С', '1С-ЭПД', 'электронная транспортная накладная', 'МЧД', 'ЭДО'],
    relatedSlugs: ['elektronnaya-transportnaya-nakladnaya-etrn-2026', 'epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026', 'edo-v-1s-diadok-sbis-1s-edo-rouming-2026', 'nastroyka-kriptopro-i-elektronnoy-podpisi-na-rabochem-meste-2027'] }),

];
