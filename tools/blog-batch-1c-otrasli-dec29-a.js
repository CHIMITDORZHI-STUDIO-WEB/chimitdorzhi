// Статьи про 1С: интеграция с Контуром, настройка БГУ, настройка для УСН (партия 29.12.2026, часть a).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-29';
const S = 'https://chimitdorzhi.tech';
const P = (path, label) => ({ url: `${S}${path}`, label });

const SVC = { title: 'Что я делаю с 1С', services: [
  { icon: 'ph-fill ph-code', label: 'Отчеты, печатные формы, обработки и расширения' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Обмен 1С с сервисами, сайтом, CRM и ботами' },
  { icon: 'ph-fill ph-arrows-clockwise', label: 'Проверка доработок после обновлений' },
  { icon: 'ph-fill ph-gear', label: 'Сопровождение базы' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 8, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'integraciya-kontur-s-1s-2027', heroIcon: 'ph-fill ph-arrows-left-right',
    title: 'Контур интеграция с 1С: маркировка, EDI и перевозочные документы',
    metaTitle: 'Контур интеграция с 1С: модули, настройка, доработка',
    metaDescription: 'Интеграция 1С с Контуром: модули Маркировки, EDI и Логистики, что настроить самим и когда нужна доработка. Работа по 1С от 2 700 ₽ за час.',
    excerpt: 'Три разных модуля Контура для 1С: требования, первая настройка, цепочка заказов сети, накладные и места, где без программиста не обойтись.',
    tags: ['интеграция Контур с 1С', 'Контур.Маркировка', 'Контур.EDI', 'Контур.Логистика', '1С'],
    ctaInternal: P('/predlozheniya/integraciya-sistem/', 'Интеграция 1С с сервисами и сайтом'),
    relatedSlugs: ['edo-v-1s-diadok-sbis-1s-edo-rouming-2026', 'nastroyka-edo-dlya-markirovki-chestnyy-znak-2027', 'etrn-v-1s-kak-nastroit-i-podpisat-2027', 'nastroyka-diadoka-podklyuchenie-rouming-i-1s-2027'] }),

  E({ slug: 'nastroyka-1s-bgu-dlya-byudzhetnyh-uchrezhdeniy-2027', heroIcon: 'ph-fill ph-bank',
    title: 'Настройка 1С БГУ для бюджетных учреждений: что задать до первой операции',
    metaTitle: 'Настройка 1С БГУ: услуги для бюджетных учреждений',
    metaDescription: 'Настройка 1С БГУ: планы счетов 2026 года, источники финансирования, санкционирование, казначейство и зарплата. Услуги от 2 700 ₽ за час.',
    excerpt: 'Порядок настройки БГУ: поставка и релиз, новые планы счетов, санкционирование, обмен с казначейством, зарплатой и ГИС ГМП, роли и перенос остатков.',
    tags: ['настройка 1С БГУ', '1С БГУ', 'бюджетные учреждения', 'санкционирование расходов', 'казначейский обмен'],
    ctaInternal: P('/services/accounting-automation/', 'Автоматизация бухгалтерии'),
    relatedSlugs: ['platnye-uslugi-byudzhetnogo-uchrezhdeniya-oplata-onlayn-2026', 'prava-dostupa-v-1c-utechka-bazy-2026', 'obnovlenie-dorabotannoy-1s-bez-prostoya-2026', 'vneshnyaya-obrabotka-1s-na-zakaz-2027'] }),

  E({ slug: 'nastroyka-1s-dlya-usn-2027', heroIcon: 'ph-fill ph-calculator',
    title: 'Настройка 1С для УСН в 2027 году: доходы и доходы минус расходы',
    metaTitle: 'Настройка 1С для УСН: доходы и расходы, НДС 2027',
    metaDescription: 'Настройка 1С для УСН: объект и ставка, НДС, КУДиР и признание расходов по правилам 2027 года. Помощь по 1С от 2 700 ₽ за час.',
    excerpt: 'Порядок настройки УСН в 1С:Бухгалтерии, цифры 2027 года со ссылками, почему расход не попадает в книгу и что проверить перед уплатой.',
    tags: ['настройка 1С для УСН', 'УСН доходы минус расходы', 'КУДиР', 'НДС на УСН', '1С Бухгалтерия'],
    ctaInternal: P('/services/accounting-automation/', 'Автоматизация бухгалтерии'),
    relatedSlugs: ['nds-na-usn-porog-20-mln-marketpleysy-baza-2026', 'patent-ili-usn-dlya-ip-2026', 'nastrojka-1s-buhgalterii-na-zakaz-uchet-prava-obmeny-2026', 'ne-zakryvaetsya-mesyac-v-1s-chto-proverit-2027'] }),

];
