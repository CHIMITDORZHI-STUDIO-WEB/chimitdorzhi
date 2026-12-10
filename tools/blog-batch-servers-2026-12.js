// Статьи для владельцев и администраторов небольших серверов (серия «серверы», 08.12.2026).
// Каждая заканчивается разделом «как я работаю и что нужно от вас» и ссылками на существующие материалы.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-08';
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

  E({ slug: 'smena-ip-adresa-servera-chto-lomaetsya-chek-list-2026', heroIcon: 'ph-fill ph-globe', readingMinutes: 9,
    ctaInternal: SV('it-audit', 'Заказать технический аудит серверов'),
    title: 'Смена IP-адреса сервера: что ломается и как проверить',
    metaTitle: 'Смена IP-адреса сервера: что ломается, чек-лист',
    metaDescription: 'Хостер сменил IP сервера: что проверить в DNS и TTL, вебхуках Telegram и MAX, белых списках, SSL и почте. Чек-лист до, во время и после смены.',
    excerpt: 'Хостер сменил адрес сервера, и бот молчит, партнёры не пускают, продление сертификата падает. Разбираю, что ломается при смене IP, как проверить DNS, вебхуки и белые списки и в каком порядке действовать.',
    tags: ['смена IP', 'DNS', 'TTL', 'вебхуки', 'сервер', 'VPS'],
    relatedSlugs: ['bot-perestal-otvechat-diagnostika-15-minut-2026', 'pisma-v-spam-spf-dkim-dmarc-2026', 'certimate-avtomaticheskie-ssl-sertifikaty-dlya-domenov-2026', 'uptime-kuma-monitoring-dostupnosti-2026'] }),

  E({ slug: 'vzlom-servera-pervye-24-chasa-chto-delat-2026', heroIcon: 'ph-fill ph-shield-warning', readingMinutes: 10,
    ctaInternal: SV('cybersecurity', 'Проверить защиту серверов'),
    title: 'Взлом сервера: что делать в первые 24 часа',
    metaTitle: 'Взлом сервера: что делать в первые 24 часа',
    metaDescription: 'Взломали сервер, не сайт: признаки, изоляция, снимок диска, смена ключей, журналы, переустановка и уведомление Роскомнадзора по 152-ФЗ. План на первые сутки.',
    excerpt: 'Когда взломан сервер, а не один сайт, лечить приходится всё: ключи, базы, журналы, копии. Пошаговый план первых суток для владельца бизнеса и администратора, с проверкой сроков уведомления по 152-ФЗ.',
    tags: ['взлом сервера', 'инцидент', 'безопасность', '152-ФЗ', 'VPS'],
    relatedSlugs: ['vzlomali-sayt-chto-delat-2026', 'utechki-pd-24-chasa-2026', 'plan-na-sluchay-utechki-dannyh-2026', 'rezervnye-kopii-vazhnee-chem-kazhetsya-2026'] }),

  E({ slug: 'ssh-tolko-po-klyuchu-kak-zakryt-parol-i-ne-poteryat-dostup-2026', heroIcon: 'ph-fill ph-lock-key', readingMinutes: 10,
    ctaInternal: SV('it-infrastructure', 'Настроить безопасный доступ к серверам'),
    title: 'SSH только по ключу: как закрыть пароль и не потерять доступ',
    metaTitle: 'SSH только по ключу: закрыть пароль без потери доступа',
    metaDescription: 'Как перевести SSH на вход по ключу: создание ключа, проверка во второй сессии, отключение пароля, откат через консоль хостера, fail2ban и Windows.',
    excerpt: 'Закрыть вход по паролю в SSH можно за час и так, чтобы не запереть себя. Порядок действий, безопасные команды, ловушка с файлами хостера и откат через консоль, с опытом закрытия пароля на нескольких серверах.',
    tags: ['SSH', 'ключ', 'безопасность', 'fail2ban', 'VPS', 'OpenSSH'],
    relatedSlugs: ['kak-nastroit-vps-s-nulya-2026', 'svoy-vps-dlya-razrabotchika-2026', 'chek-list-bezopasnosti-sayta-47-punktov', 'fail2ban-ui-odna-panel-dlya-banov-na-neskolkih-linux-serverah-2026'] }),

];
