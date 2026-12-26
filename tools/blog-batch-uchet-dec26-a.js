// Статьи под запросы «расчет себестоимости в 1с / 1с отчет валовая прибыль / 1с дубли номенклатуры» (партия 26.12.2026, пакет A).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-calculator', label: 'Разбор себестоимости и закрытия месяца в 1С' },
  { icon: 'ph-fill ph-chart-line-up', label: 'Отчеты в 1С и сводки для собственника' },
  { icon: 'ph-fill ph-broom', label: 'Чистка справочников и настройка обменов' },
  { icon: 'ph-fill ph-gear', label: 'Сопровождение и доработка 1С' },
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

  E({ slug: 'sebestoimost-v-1s-ne-schitaetsya-ili-nevernaya-2027', heroIcon: 'ph-fill ph-calculator',
    ctaInternal: CENA('dorabotka-1s', 'Разобрать себестоимость в 1С'),
    title: 'Расчет себестоимости в 1С: не считается или считается неверно',
    metaTitle: 'Расчет себестоимости в 1С: ошибки и проверка',
    metaDescription: 'Расчет себестоимости в 1С не выполняется или дает странные суммы: что проверить в Бухгалтерии, УТ и УНФ, таблица причин, порядок разбора и цена.',
    excerpt: 'Почему себестоимость в 1С пустая, нулевая или не та, как разобрать одну позицию и что нельзя исправлять без копии базы.',
    tags: ['себестоимость', '1С', 'расчет себестоимости', 'закрытие месяца', 'складской учет'],
    relatedSlugs: ['ne-zakryvaetsya-mesyac-v-1s-chto-proverit-2027', 'otricatelnye-ostatki-v-1s-kak-nayti-i-ispravit-2027', 'otchet-valovaya-pribyl-v-1s-ne-shoditsya-2027', 'sebestoimost-importa-v-1c-dostavka-poshliny-2026'] }),

  E({ slug: 'otchet-valovaya-pribyl-v-1s-ne-shoditsya-2027', heroIcon: 'ph-fill ph-chart-line-up',
    ctaInternal: CENA('dorabotka-1s', 'Сверить отчет о прибыли в 1С'),
    title: '1С: отчет «Валовая прибыль» не сходится, где искать причину',
    metaTitle: '1С отчет Валовая прибыль не сходится: причины',
    metaDescription: 'Почему в 1С отчет «Валовая прибыль» не сходится: отборы, НДС, себестоимость, возвраты и правки задним числом. Порядок поиска строки с разницей.',
    excerpt: 'С чем сравнивать отчет о валовой прибыли, что в него входит в Бухгалтерии, УТ и УНФ и как дойти до документа с расхождением.',
    tags: ['валовая прибыль', '1С', 'отчеты 1С', 'себестоимость', 'управленческий учет'],
    relatedSlugs: ['sebestoimost-v-1s-ne-schitaetsya-ili-nevernaya-2027', 'otricatelnye-ostatki-v-1s-kak-nayti-i-ispravit-2027', 'otchety-v-1s-na-zakaz-nastroyka-otchetov-2027', 'marzha-i-nacenka-raznica-2026'] }),

  E({ slug: 'dubli-nomenklatury-v-1s-kak-ubrat-2027', heroIcon: 'ph-fill ph-copy',
    ctaInternal: CENA('dorabotka-1s', 'Почистить номенклатуру в 1С'),
    title: 'Дубли номенклатуры в 1С: как найти и объединить без потерь',
    metaTitle: '1С дубли номенклатуры: найти и объединить',
    metaDescription: 'Дубли номенклатуры в 1С: копия базы, обработка поиска, выбор основной карточки, что проверить перед заменой ссылок и как не получить новые дубли.',
    excerpt: 'Где в 1С поиск дублей, как выбрать основную карточку, что сравнить перед объединением и почему замену ссылок нельзя отменить кнопкой.',
    tags: ['дубли номенклатуры', '1С', 'номенклатура', 'справочники', 'НСИ'],
    relatedSlugs: ['zagruzka-iz-excel-v-1s-nomenklatura-ceny-dokumenty-2027', 'otricatelnye-ostatki-v-1s-kak-nayti-i-ispravit-2027', 'perenos-dannyh-v-1s-iz-drugoy-bazy-ili-programmy-2027', 'chistka-bazy-klientov-dubli-telefony-2026'] }),

];
