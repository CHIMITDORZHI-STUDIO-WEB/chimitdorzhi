// Статьи под запросы «сетевой принтер / удалённые файлы / DNS домена / база SQL / RDP» (партия 26.12.2026, пакет D).
const C = (s) => require('./blog-content-' + s + '.js');
const D = '2026-12-26';
const S = 'https://chimitdorzhi.tech';
const P = (slug, label) => ({ url: `${S}/predlozheniya/${slug}/`, label });
const CENA = (anchor, label) => ({ url: `${S}/ceny/#${anchor}`, label });

const SVC = { title: 'Что я делаю для бизнеса', services: [
  { icon: 'ph-fill ph-desktop', label: 'Приходящий администратор' },
  { icon: 'ph-fill ph-hard-drives', label: 'Резервные копии и восстановление' },
  { icon: 'ph-fill ph-globe', label: 'Домены, DNS, серверы и сайты' },
  { icon: 'ph-fill ph-shield-check', label: 'Удалённый доступ и защита сети' },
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

  E({ slug: 'nastroyka-setevogo-printera-v-ofise-2027', heroIcon: 'ph-fill ph-printer',
    ctaInternal: CENA('prihodyaschiy-administrator', 'Настроить принтер: цены и заявка'),
    title: 'Настройка сетевого принтера в офисе: адрес, драйвер, доступ',
    metaTitle: 'Настройка сетевого принтера в офисе по шагам',
    metaDescription: 'Настройка сетевого принтера в офисе: постоянный адрес, проверка порта, драйвер, общий доступ, таблица неисправностей и когда нужен мастер.',
    excerpt: 'Порядок подключения принтера по IP, проверка связи одной командой и разбор причин, почему он «не в сети» или копит задания.',
    tags: ['сетевой принтер', 'настройка сетевого принтера', 'принтер в офисе', 'Windows 11', 'драйвер принтера'],
    relatedSlugs: ['nastrojka-astra-linux-rabochie-mesta-set-printery-i-domen-2026', 'nastroyka-printera-etiketok-shablony-i-pechat-iz-ucheta-2027', 'it-nastroyka-malenkogo-ofisa-razovo-2026', 'prihodyashchiy-sisadmin-vs-shtatnyy-2026'] }),

  E({ slug: 'vosstanovlenie-udalennyh-faylov-chto-delat-srazu-2027', heroIcon: 'ph-fill ph-arrow-counter-clockwise',
    ctaInternal: CENA('prihodyaschiy-administrator', 'Копии и восстановление: цены'),
    title: 'Восстановление удалённых файлов с диска: что делать сразу',
    metaTitle: 'Восстановление удалённых файлов с диска',
    metaDescription: 'Восстановление удалённых файлов с диска: что нельзя делать, корзина и облако, история файлов, особенности SSD и когда нести диск в лабораторию.',
    excerpt: 'Первые действия после удаления: не писать на диск, проверить копии и только потом запускать восстановление на другой накопитель.',
    tags: ['восстановление файлов', 'удалённые файлы', 'восстановление данных', 'SSD', 'резервные копии'],
    relatedSlugs: ['proverka-vosstanovleniya-iz-kopii-2026', 'rezervnye-kopii-vazhnee-chem-kazhetsya-2026', 'zashchita-ot-shifrovalshchikov-2026', 'kak-vosstanovit-bazu-1s-povrezhdena-ili-udalena-2026'] }),

  E({ slug: 'domen-perestal-otkryvatsya-nastroyka-dns-2027', heroIcon: 'ph-fill ph-globe',
    ctaInternal: CENA('razrabotka-po-chasam', 'Разобраться с DNS: цены и заявка'),
    title: 'Домен перестал работать: проверка и настройка DNS домена',
    metaTitle: 'Домен перестал работать: настройка DNS домена',
    metaDescription: 'Домен перестал открываться: проверка срока и делегирования, команды nslookup, настройка DNS домена, записи A и MX, сколько ждать изменений.',
    excerpt: 'Где искать обрыв: регистрация, серверы DNS, записи зоны или сам сервер. Команды для проверки и порядок безопасных правок.',
    tags: ['DNS', 'настройка DNS домена', 'домен перестал работать', 'делегирование домена', 'MX'],
    relatedSlugs: ['kak-vernut-domen-u-razrabotchika-2026', 'identifikaciya-vladeltsa-domena-cherez-gosuslugi-149-fz-kogo-kasaetsya-2026', 'perenesti-sayt-domen-bez-prostoya-2026', 'sayt-ne-rabotaet-diagnostika-2026'] }),

  E({ slug: 'vosstanovlenie-bazy-sql-server-chto-proverit-2027', heroIcon: 'ph-fill ph-database',
    ctaInternal: CENA('razrabotka-po-chasam', 'Восстановить базу: цены и заявка'),
    title: 'Восстановление базы SQL Server: что проверить до команд',
    metaTitle: 'Восстановление базы SQL Server по порядку',
    metaDescription: 'Восстановление базы SQL Server: состояние базы, проверка копии, хвост журнала, восстановление рядом, DBCC CHECKDB и где теряются данные.',
    excerpt: 'Порядок по документации Microsoft: сохранить файлы, проверить копию, восстановить рядом и не запускать ремонт с потерей данных первым.',
    tags: ['SQL Server', 'восстановление базы SQL', 'DBCC CHECKDB', 'резервная копия', 'MS SQL'],
    relatedSlugs: ['kak-vosstanovit-bazu-1s-povrezhdena-ili-udalena-2026', 'nastrojka-postgresql-i-ms-sql-dlya-1s-na-zakaz-kopii-i-obsluzhivanie-2026', 'proverka-vosstanovleniya-iz-kopii-2026', 'oshibka-soedineniya-s-serverom-1s-chto-proverit-2027'] }),

  E({ slug: 'ne-podklyuchaetsya-po-rdp-chto-proverit-2027', heroIcon: 'ph-fill ph-monitor',
    ctaInternal: CENA('it-infrastruktura', 'Настроить удалённый доступ'),
    title: 'Не подключается по RDP: что проверить по порядку',
    metaTitle: 'Не подключается по RDP: порядок проверки',
    metaDescription: 'Не подключается по RDP: редакция Windows, порт 3389, служба и брандмауэр, права учётной записи, ошибка CredSSP и почему не открывать порт наружу.',
    excerpt: 'Как отделить неисправность компьютера от проблем сети и прав, что значат частые сообщения и как подключаться из дома без открытого порта.',
    tags: ['RDP', 'удалённый рабочий стол', 'порт 3389', 'Windows Server', 'VPN'],
    relatedSlugs: ['nastrojka-windows-server-domen-rdp-prava-i-kopii-2026', 'nastrojka-mikrotik-na-zakaz-vpn-dva-provajdera-i-zashchita-ofisa-2026', 'zashchita-ot-shifrovalshchikov-2026', 'netbird-ustanovka-i-nastrojka-zashchishchyonnoj-seti-dlya-ofisa-i-udalyonki-pod-klyuch-2026'] }),

];
