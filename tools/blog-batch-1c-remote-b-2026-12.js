// 1С удалённо, пакет B (партия 11.12.2026): ДиректБанк, ЭДО в 1С, ошибки расчёта в ЗУП.
// Бюджеты складываются из позиций tools/prices-data.js, лицензии, тарифы банков и операторов ЭДО оплачиваются поставщикам отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка 1С с банком, ЭДО, сайтом и CRM' },
  { icon: 'ph-fill ph-file-text', label: 'ЭДО, электронная подпись и МЧД в 1С' },
  { icon: 'ph-fill ph-code', label: 'Доработки 1С расширениями без снятия с поддержки' },
  { icon: 'ph-fill ph-shield-check', label: 'Технический аудит учёта и доступов' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 5, category: 'development',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: '1s-direktbank-vypiski-i-platezhki-bez-vygruzki-faylov-2026', heroIcon: 'ph-fill ph-bank', readingMinutes: 10,
    ctaInternal: P('integraciya-sistem', 'Связка 1С с банком: разбор задачи и смета'),
    title: '1С:ДиректБанк (DirectBank): выписки и платёжки без выгрузки файлов',
    metaTitle: '1С:ДиректБанк (DirectBank): обмен с банком без файлов',
    metaDescription: 'Как работает 1С:ДиректБанк: какие банки есть в списке 1С, подключение и подпись платёжек, типичные ошибки и когда обмен файлом разумнее. Сроки и цена настройки.',
    excerpt: 'Прямой обмен 1С с банком убирает ручную загрузку выписок и выгрузку платёжек. Разбираю, как он устроен, какие банки поддерживают ДиректБанк по списку 1С, как подключить, кто подписывает, где ломается и когда честнее остаться на файле.',
    tags: ['1С', 'ДиректБанк', 'банковская выписка', 'платёжные поручения', 'Бухгалтерия'],
    relatedSlugs: ['vypiska-sberbanka-v-1s-ne-gruzitsya-sber-api-2026', 'oplaty-sami-raznosyatsya-v-1c-2026', 'bankovskaya-vypiska-v-tablicu-po-statyam-2026', 'sverka-reestrov-ekvayringa-sberbank-alfa-v-1s-bp-2026'] }),

  E({ slug: 'edo-v-1s-diadok-sbis-1s-edo-rouming-2026', heroIcon: 'ph-fill ph-signature', readingMinutes: 11,
    ctaInternal: P('edo-elektronnaya-podpis', 'ЭДО и подпись в 1С: разбор и смета'),
    title: 'ЭДО в 1С: Диадок, СБИС (Saby), 1С-ЭДО и роуминг между операторами',
    metaTitle: 'ЭДО в 1С: Диадок, СБИС (Saby), 1С-ЭДО и роуминг',
    metaDescription: 'Как подключить ЭДО в 1С: встроенный 1С-ЭДО или модуль Диадока и Saby, КЭП и МЧД сотрудников, роуминг по правилам ФНС, входящие и сопоставление номенклатуры.',
    excerpt: 'Три способа подключить ЭДО к 1С и как выбрать, кто и чем подписывает, что оператор обязан сделать по роумингу по приказу ФНС, как настроить входящие с сопоставлением номенклатуры и какие ошибки встречаются после запуска.',
    tags: ['ЭДО', '1С', 'Диадок', 'СБИС', 'Saby', 'МЧД', 'роуминг'],
    relatedSlugs: ['elektronnye-nakladnye-upd-edo-2026', 'epd-i-mchd-kto-chto-podpisyvaet-etrn-zavis-2026', 'kedo-kadrovyy-edo-perehod-2026', 'nakladnye-postavshchikov-v-1c-raspoznavanie-2026'] }),

  E({ slug: '1s-zup-bolnichnye-otpuska-oshibki-rascheta-udalenno-2026', heroIcon: 'ph-fill ph-identification-card', readingMinutes: 11,
    ctaInternal: SV('it-audit', 'Заказать разбор ЗУП и технический аудит'),
    title: '1С:ЗУП: больничные, отпуска и ошибки расчёта, что настроить удалённо',
    metaTitle: '1С:ЗУП: ошибки в больничных и отпускных, настройка удалённо',
    metaDescription: 'Почему 1С:ЗУП неверно считает больничные и отпускные: средний заработок, виды расчёта, СЭДО с СФР после перехода на ЕЦП, кадровые документы и обмен с БП.',
    excerpt: 'Где 1С:ЗУП ошибается в больничных и отпускных: средний заработок, настройка начислений, кадровые документы задним числом. Что изменилось в СЭДО с СФР осенью 2026 года, как связан обмен с Бухгалтерией и что из этого чинится удалённо.',
    tags: ['1С:ЗУП', 'больничные', 'отпускные', 'СЭДО', 'СФР', 'расчёт зарплаты'],
    relatedSlugs: ['obmen-zup-i-buhgalteriya-posle-obnovleniya-kd2-rib-2026', 'sfr-otklonil-otchet-atribut-soglasovanie-klyuchey-sertifikat-2026', 'kedo-kadrovyy-edo-perehod-2026', 'raschet-zarplaty-masterov-po-uslugam-2026'] }),

];
