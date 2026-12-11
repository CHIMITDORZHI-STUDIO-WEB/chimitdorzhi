// Статьи про видеонаблюдение для сети точек: архив и доступ, оповещения о камерах, сверка кассы с видео (партия 11.12.2026).
// Бюджеты складываются из позиций tools/prices-data.js, железо, подписки и монтаж считаются отдельно.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-plugs-connected', label: 'Связка учёта, CRM, сайта и мессенджеров' },
  { icon: 'ph-fill ph-robot', label: 'Боты и ИИ-помощники для рутины' },
  { icon: 'ph-fill ph-code', label: 'Сайты, боты и системы под задачу' },
  { icon: 'ph-fill ph-shield-check', label: 'Защита данных и доступов' },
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

  E({ slug: 'oblachnoe-videonablyudenie-ili-registrator-dlya-seti-tochek-2026', heroIcon: 'ph-fill ph-video-camera', category: 'industries', readingMinutes: 10,
    ctaInternal: P('videoanalitika-riteyl', 'Получить разбор видеонаблюдения по точкам'),
    title: 'Облачное видеонаблюдение или регистратор для сети точек: архив и доступ',
    metaTitle: 'Облачное видеонаблюдение или регистратор для сети точек',
    metaDescription: 'Облако, регистратор или свой сервер для сети точек: расчёт архива и трафика, доступ с телефона без проброса портов, роли и права, 152-ФЗ и бюджет по позициям.',
    excerpt: 'Сравниваю облачный сервис, регистратор на каждой точке и общий сервер компании. Считаю архив и исходящий трафик, показываю безопасный доступ с телефона, роли «кто что видит», что проверить по 152-ФЗ и ТК, и бюджет суммой позиций.',
    tags: ['видеонаблюдение', 'регистратор', 'облачное видеонаблюдение', 'сеть точек', '152-ФЗ'],
    relatedSlugs: ['kamery-videonablyudeniya-s-ii-dlya-biznesa-2026', 'nps-dostup-k-ustroystvam-i-servisam-bez-belogo-ip-2026', 'frigate-umnoe-videonablyudenie-2026', 'programma-kontrolya-sotrudnikov-152fz-2026'] }),

  E({ slug: 'kamera-otklyuchilas-arhiv-ne-pishetsya-opoveshchenie-v-messendzher-2026', heroIcon: 'ph-fill ph-bell-ringing', category: 'development', readingMinutes: 9,
    ctaInternal: P('monitoring-bitriks24-i-serverov', 'Настроить оповещения о камерах и регистраторах'),
    title: 'Камера отключилась или архив не пишется: оповещение в мессенджер',
    metaTitle: 'Камера отключилась, архив не пишется: оповещение в чат',
    metaDescription: 'Как узнать, что камера отключилась или регистратор перестал писать архив, раньше, чем запись понадобится: проверки потока и дисков, тревоги в Telegram и MAX.',
    excerpt: 'Пять проверок для камер и регистраторов: точка на связи, поток живой, регистратор отвечает, архив не съёжился, запись идёт. Как слать сигнал в Telegram или MAX, как убрать ложные тревоги, этапы, сроки и бюджет.',
    tags: ['видеонаблюдение', 'мониторинг', 'регистратор', 'оповещения', 'Telegram', 'MAX'],
    relatedSlugs: ['vneshniy-storozh-serverov-opovesheniya-v-telegram-keys-2026', 'uptime-kuma-monitoring-dostupnosti-2026', 'signalizaciya-videonablyudenie-montazh-obsluzhivanie-2026', 'otkazoustoychivost-monitoring-bekapy-2026'] }),

  E({ slug: 'sverka-kassy-s-video-spornye-cheki-vozvraty-otmeny-2026', heroIcon: 'ph-fill ph-receipt', category: 'industries', readingMinutes: 10,
    ctaInternal: P('videoanalitika-riteyl', 'Обсудить сверку кассы с видео'),
    title: 'Сверка кассы с видео: спорные чеки, возвраты и отмены у кассира',
    metaTitle: 'Сверка кассы с видео: возвраты, отмены и спорные чеки',
    metaDescription: 'Как связать чеки, возвраты и отмены с записью камер: синхронизация часов, данные ОФД и кассы, текст чека на видео, отчёт по подозрительным операциям, 152-ФЗ.',
    excerpt: 'Техническая сторона сверки кассы с видео: выравнивание часов кассы и регистратора, что есть в ОФД и чего там нет, наложение текста чека на запись, утренний отчёт со ссылками на фрагменты, разбор претензий покупателей и что согласовать с юристом.',
    tags: ['касса', 'видеонаблюдение', 'возвраты', 'ОФД', 'контроль кассиров'],
    relatedSlugs: ['krazhi-i-nedostachi-na-kasse-2026', 'vyruchka-kazhdoy-tochki-kontrol-seti-2026', 'chek-korrekcii-kogda-i-kak-2026', 'programma-kontrolya-sotrudnikov-152fz-2026'] }),

];
