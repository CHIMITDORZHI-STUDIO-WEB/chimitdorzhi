// Офисная ИТ-база (партия 11.12.2026): переезд почты на Яндекс 360, MikroTik в офисе и филиалах, учётки сотрудников.
// Каждая статья заканчивается разделом «как я работаю и что нужно от вас» и ведёт на страницу с заявкой.
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-11';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const SV = (slug, label) => ({ url: `${S}/services/${slug}/`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-envelope-simple', label: 'Почта на домене и переезд без потерь' },
  { icon: 'ph-fill ph-share-network', label: 'Сеть офиса, резервный интернет и связь точек' },
  { icon: 'ph-fill ph-key', label: 'Единый вход, пароли и двухфакторная защита' },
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

  E({ slug: 'pereezd-pochty-na-yandeks-360-s-hostinga-ili-google-bez-poteri-pisem-2027', heroIcon: 'ph-fill ph-envelope-simple', readingMinutes: 9,
    ctaInternal: P('importozameshchenie-ofisa', 'Перенести почту на Яндекс 360'),
    title: 'Переезд почты на Яндекс 360 с хостинга или Google (Гугл) без потерь',
    metaTitle: 'Переезд почты на Яндекс 360 с Google (Гугл) и хостинга',
    metaDescription: 'Как перенести почту на Яндекс 360 с хостинга или Google без потери писем: подтверждение домена, MX, SPF, DKIM, миграция писем, порядок переключения и бюджет.',
    excerpt: 'Письма теряются при переезде из-за порядка шагов. Разбираю по справке Яндекс 360: домен и DNS-записи, миграция писем с хостинга по IMAP и из Google Workspace, когда менять MX, что сказать сотрудникам и сколько стоит работа.',
    tags: ['Яндекс 360', 'корпоративная почта', 'переезд почты', 'MX', 'SPF', 'DKIM'],
    relatedSlugs: ['pisma-v-spam-spf-dkim-dmarc-2026', 'korporativnaya-pochta-i-obshchiy-disk-2026', 'zamena-zarubezhnogo-po-na-rossiyskoe-ili-svoe-etapy-byudzhet-2027', 'kak-rabotaet-elektronnaya-pochta-2027'] }),

  E({ slug: 'mikrotik-v-ofise-udalennaya-nastroyka-rezervnyy-internet-filialy-2027', heroIcon: 'ph-fill ph-share-network', readingMinutes: 9,
    ctaInternal: SV('remote-objects-support', 'Настроить сеть офиса и связь точек'),
    title: 'MikroTik (Микротик) в офисе: резервный интернет и связь филиалов',
    metaTitle: 'MikroTik (Микротик) в офисе: резерв, гостевая сеть, VPN',
    metaDescription: 'MikroTik в офисе: резервный интернет, отдельная гостевая сеть, VPN между филиалами для 1С и камер, обновления RouterOS и что делает человек на месте.',
    excerpt: 'Пропал интернет, встали касса и 1С, а гостевой Wi-Fi видит весь офис. Разбираю, как настроить MikroTik удалённо: резервный канал и его ловушку, гостевую сеть, туннель между точками, обновления RouterOS и защиту управления.',
    tags: ['MikroTik', 'RouterOS', 'резервный интернет', 'VPN', 'филиалы', 'сеть офиса'],
    relatedSlugs: ['easytier-mesh-set-mezhdu-filialami-bez-centralnogo-servera-1s-kamery-printery-2026', 'gostevoy-wifi-po-zakonu-2026', 'bezopasnost-korporativnogo-wifi-2026', 'nps-dostup-k-ustroystvam-ofisa-bez-belogo-ip-riski-i-alternativy-2026'] }),

  E({ slug: 'uchetki-sotrudnikov-v-odnom-meste-edinyy-vhod-paroli-2fa-2027', heroIcon: 'ph-fill ph-key', readingMinutes: 9,
    ctaInternal: SV('cybersecurity', 'Навести порядок с учётками и доступами'),
    title: 'Учётки сотрудников в одном месте: единый вход, пароли и 2FA',
    metaTitle: 'Учётки сотрудников: единый вход, менеджер паролей и 2FA',
    metaDescription: 'Как держать учётки сотрудников в одном месте: каталог пользователей, единый вход (SSO), менеджер паролей, двухфакторная защита и роли. Этапы, сроки и бюджет.',
    excerpt: 'Двадцать сервисов, пароли в таблице и общий логин на пятерых. Разбираю, как навести порядок в ежедневной работе: каталог пользователей, единый вход, менеджер паролей, вторая ступень входа и роли по должностям.',
    tags: ['единый вход', 'SSO', 'менеджер паролей', '2FA', 'доступы сотрудников', 'кибербезопасность'],
    relatedSlugs: ['keycloak-edinyy-vhod-sso-2026', 'menedzher-paroley-vazhnee-antivirusa-2026', 'dvuhfaktornaya-autentifikaciya-gid-2026', 'kiberbezopasnost-udalennoy-komandy-2026'] }),

];
