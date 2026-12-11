// Статьи под заказчиков: склады хранения (пакет storage-a, декабрь 2026).
// Бюджеты складываются из позиций tools/prices-data.js, железо и тарифы третьих сторон считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });

const SVC = { title: 'Что я делаю для складов хранения', services: [
  { icon: 'ph-fill ph-warehouse', label: 'Учёт склада, ТСД и связь с 1С' },
  { icon: 'ph-fill ph-calendar-check', label: 'Бронь, оплата и кабинет клиента' },
  { icon: 'ph-fill ph-lock-key', label: 'Доступ по коду и журнал входов' },
  { icon: 'ph-fill ph-bell-ringing', label: 'Напоминания и боты в мессенджерах' },
]};

const tocFrom = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(m => ({ id: m[1], text: m[2] }));

const E = (o) => {
  const html = C(o.slug);
  return Object.assign(
    { published: true, datePublished: D, dateModified: D, readingMinutes: 9, category: 'industries',
      servicesOffer: SVC, toc: tocFrom(html) },
    o, { contentHtml: html });
};

module.exports = [

  E({ slug: 'sklad-otvetstvennogo-hraneniya-uchet-pallet-oplata-po-dnyam-kabinet-klienta-2026', heroIcon: 'ph-fill ph-warehouse', readingMinutes: 10,
    ctaInternal: P('self-storage-hranenie', 'Получить разбор и смету для склада хранения'),
    title: 'Ответственное хранение: учёт паллет, оплата по дням и кабинет клиента',
    metaTitle: 'Склад ответственного хранения: паллеты, тарифы, кабинет',
    metaDescription: 'Как автоматизировать склад ответственного хранения: приёмка с актом, адреса паллет, оплата за паллето-день, счета и акты, кабинет клиента, ТСД и 1С, бюджет.',
    excerpt: 'Склад, который хранит чужой товар, считает деньги в паллето-днях и операциях. Разбираю путь паллеты, ежедневный снимок остатков, счёт с расшифровкой, кабинет клиента с заявками на отгрузку, варианты с 1С и бюджет по позициям.',
    tags: ['ответственное хранение', 'склад', 'паллеты', 'ТСД', '1С', 'кабинет клиента'],
    relatedSlugs: ['palletnyy-uchet-tsd-1c-keys-2026', 'palletnyy-uchet-1c-ut-11-5-2026', 'b2b-kabinet-zakazov-opt-1c-2026', 'sklad-wms-tsd-3000-pozicij-gotovaya-ili-svoya-sistema-2027'] }),

  E({ slug: 'dostup-v-boks-bez-ohrannika-elektronnye-zamki-pin-kody-zhurnal-2026', heroIcon: 'ph-fill ph-lock-key', readingMinutes: 10,
    ctaInternal: P('self-storage-hranenie', 'Подобрать схему доступа для склада'),
    title: 'Доступ в бокс без охранника: замки, PIN-коды, камеры и журнал входов',
    metaTitle: 'Доступ в бокс без охранника: замки, PIN-коды, журнал',
    metaDescription: 'Как пускать клиентов склада хранения без охранника: варианты замков и контроллеров, выдача и отзыв кода по оплате, журнал, камеры, работа без связи и питания.',
    excerpt: 'Склад без охранника держится на связке программы, замка и журнала. Сравниваю четыре схемы доступа, показываю, как выдавать и отзывать код по оплате, что писать в журнал и что будет при отключении интернета и света.',
    tags: ['self-storage', 'электронные замки', 'СКУД', 'PIN-код', 'журнал входов', 'склад хранения'],
    relatedSlugs: ['self-storage-bron-boksa-i-oplata-2026', 'self-storage-bronirovanie-boksov-keys-2026', 'mini-sklad-hraneniya-s-nulya-boksy-dogovor-ohrana-2026', 'kamery-videonablyudeniya-s-ii-dlya-biznesa-2026'] }),

  E({ slug: 'dolzhniki-na-sklade-hraneniya-avtospisanie-blokirovka-dostupa-2026', heroIcon: 'ph-fill ph-hand-coins', readingMinutes: 10,
    ctaInternal: P('bronirovanie-boksov-sklada-hraneniya', 'Получить смету на оплату и напоминания'),
    title: 'Должники на складе хранения: автосписание, блокировка доступа и договор',
    metaTitle: 'Должники на складе хранения: автосписание и блокировка',
    metaDescription: 'Что делать с должниками склада хранения: график от напоминания до блокировки кода, автосписание, лимиты напоминаний по 230-ФЗ, нормы главы 47 ГК РФ и бюджет.',
    excerpt: 'Должников меньше, когда на каждый день просрочки заранее записано действие. Разбираю график, автосписание, частоту напоминаний по 230-ФЗ, блокировку кода и нормы ГК РФ о хранении, с оговоркой, что выводы по договору делает юрист.',
    tags: ['self-storage', 'должники', 'автосписание', 'напоминания об оплате', 'склад хранения', 'ГК РФ'],
    relatedSlugs: ['self-storage-bron-boksa-i-oplata-2026', 'avtospisanie-abonementov-podpiska-2026', 'napominaniya-klientam-ob-oplate-2026', 'mini-sklad-hraneniya-s-nulya-boksy-dogovor-ohrana-2026'] }),

];
