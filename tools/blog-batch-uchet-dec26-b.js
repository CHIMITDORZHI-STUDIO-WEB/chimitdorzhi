// Статьи «поле объекта не обнаружено», «конфликт блокировок», «CRM для производства» (партия 26.12.2026, пакет B).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-gear', label: 'Настройка и доработка 1С по часам' },
  { icon: 'ph-fill ph-wrench', label: 'Разбор ошибок после обновления 1С' },
  { icon: 'ph-fill ph-arrows-left-right', label: 'Обмен 1С с CRM, сайтом и ботом' },
  { icon: 'ph-fill ph-desktop', label: 'Приходящий администратор' },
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

  E({ slug: '1s-pole-obekta-ne-obnaruzheno-chto-delat-2027', heroIcon: 'ph-fill ph-warning',
    ctaInternal: CENA('dorabotka-1s', 'Исправить ошибку 1С: цены и заявка'),
    title: 'Ошибка 1С «Поле объекта не обнаружено»: что делать',
    metaTitle: '1С: поле объекта не обнаружено, что делать',
    metaDescription: 'Ошибка 1С «Поле объекта не обнаружено»: что значит, как сделать копию базы, проверить расширения и внешние формы и что передать программисту.',
    excerpt: 'Что означает сообщение, что проверить самому после обновления и какие сведения нужны программисту.',
    tags: ['1С', 'ошибка 1С', 'поле объекта не обнаружено', 'расширения 1С', 'обновление 1С'],
    relatedSlugs: ['vneshnie-pechatnye-formy-1s-schet-upd-dogovor-2027', 'obnovlenie-dorabotannoy-1s-bez-prostoya-2026', '1s-ne-provodit-dokument-chto-proverit-2027', 'konflikt-blokirovok-v-1s-chto-delat-2027'] }),

  E({ slug: 'konflikt-blokirovok-v-1s-chto-delat-2027', heroIcon: 'ph-fill ph-lock',
    ctaInternal: CENA('dorabotka-1s', 'Разобрать блокировки в 1С'),
    title: '1С: конфликт блокировок при выполнении транзакции, что делать',
    metaTitle: '1С: конфликт блокировок, причины и что делать',
    metaDescription: 'Конфликт блокировок в 1С: что проверить сразу, как найти зависший сеанс, почему ошибка повторяется и стоит ли увеличивать время ожидания.',
    excerpt: 'Что сделать при конфликте блокировок, как найти, кто держит базу, и когда нужен разбор по технологическому журналу.',
    tags: ['1С', 'конфликт блокировок', 'транзакция', 'взаимоблокировка', 'производительность 1С'],
    relatedSlugs: ['1s-tormozit-chto-uskorit-udalenno-poryadok-i-cena-2026', 'reglamentnye-zadaniya-1s-ne-zapuskayutsya-ili-tormozyat-2027', 'kakoj-server-nuzhen-dlya-1s-kak-vybrat-i-nastroit-2026', 'perenos-1s-s-pk-buhgaltera-na-server-2026'] }),

  E({ slug: 'crm-dlya-proizvodstva-chto-vybrat-2027', heroIcon: 'ph-fill ph-factory',
    ctaInternal: CENA('crm-pod-process', 'CRM под путь заказа: цены и заявка'),
    title: 'CRM для производства: что выбрать и как связать с цехом',
    metaTitle: 'CRM для производства: что выбрать и как внедрить',
    metaDescription: 'CRM для производства: путь заказа от заявки до отгрузки, Битрикс24, amoCRM, 1С:УНФ или своя система, связь с 1С и проверка до покупки.',
    excerpt: 'Как выбрать CRM под производство: этапы заказа и цеха, варианты программ, связь с учётом и проверка на трёх заказах.',
    tags: ['CRM', 'CRM для производства', 'производство', '1С:УНФ', 'заказы'],
    relatedSlugs: ['nastroyka-proizvodstva-v-1s-s-chego-nachat-2027', 'razrabotka-crm-sistemy-na-zakaz-kogda-gotovoy-malo-2027', 'amocrm-i-1c-integraciya-2026', 'mes-sistema-dlya-proizvodstva-2026'] }),

];
