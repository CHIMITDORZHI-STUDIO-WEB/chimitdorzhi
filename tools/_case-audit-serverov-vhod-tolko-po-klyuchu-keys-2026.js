module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-lock-key',
    title: 'Аудит своих серверов: вход по паролю закрыт, откат подготовлен',
    metaTitle: 'Кейс: аудит серверов и вход только по ключу',
    metaDescription: 'Аудит пяти своих серверов: где закрыл вход по паролю, как сохранил прежние настройки и подготовил откат, что проверил после и что ещё не сделано.',
    excerpt: 'Я проверил пять своих серверов открытым скриптом аудита и закрыл вход по паролю там, где он оставался. Прежние настройки сохранены, путь отката подготовлен. Часть замечаний ещё впереди.',
    tags: ['кейс', 'аудит серверов', 'безопасность', 'вход по ключу', 'откат'],
    cta: { path: '/predlozheniya/zashchita-ot-shifrovalshchikov/', label: 'Обсудить защиту серверов' },
    relatedSlugs: ['chek-list-bezopasnosti-sayta-47-punktov', 'fail2ban-ui-odna-panel-dlya-banov-na-neskolkih-linux-serverah-2026', 'dostupy-zapisany-na-byvshego-sotrudnika-2026', 'hosting-poteryal-server-kak-biznesu-ne-ostatsya-bez-sajta-i-bota-2026'],
  },
  flagship: {
    name: 'Аудит серверов и вход только по ключу',
    slug: 'audit-serverov-vhod-tolko-po-klyuchu-keys-2026',
    type: 'platform', done: true, delivered: true,
    task: 'Свои серверы настраивались в разное время и защищены были по-разному. Нужно было увидеть общую картину, убрать вход по паролю и при этом не потерять доступ самому.',
    solution: 'Прочитал и прогнал по пяти серверам открытый скрипт аудита, который только читает настройки. На двух серверах, где пароль ещё принимался, выключил его отдельным файлом настроек, прежние настройки сохранил. Убрал разрешение для адреса, который мне больше не принадлежит.',
    result: 'Вход по паролю выключен на всех пяти серверах, по ключу работает. Откат подготовлен, но на деле не прогонялся. Часть замечаний аудита отложена.',
    stack: ['Linux', 'OpenSSH', 'bash'],
    en: {
      task: 'My own servers had been set up at different times and were protected unevenly. I needed the overall picture, to remove password login and not to lose access myself.',
      solution: 'I read an open audit script that only reads settings and ran it on five servers. On the two where passwords were still accepted I switched them off with a separate settings file and kept the previous settings. I removed a permission for an address that no longer belongs to me.',
      result: 'Password login is off on all five servers and key login works. The rollback is prepared but has not been rehearsed. Some of the audit findings are postponed.',
    },
    es: {
      task: 'Mis servidores se habían configurado en momentos distintos y estaban protegidos de forma desigual. Necesitaba ver el panorama, quitar el acceso con contraseña y no perder yo mismo el acceso.',
      solution: 'Leí un script de auditoría abierto, que solo lee la configuración, y lo ejecuté en cinco servidores. En los dos que todavía aceptaban contraseña la desactivé con un archivo de configuración aparte y guardé la anterior. Quité un permiso para una dirección que ya no es mía.',
      result: 'El acceso con contraseña está desactivado en los cinco servidores y el acceso con clave funciona. La vuelta atrás está preparada, pero no se ha ensayado. Parte de las observaciones de la auditoría queda pendiente.',
    },
  },
};
