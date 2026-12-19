module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-airplane-tilt',
    title: 'CRM для турфирмы с несколькими офисами: заявки, роли и сроки',
    metaTitle: 'Кейс: CRM заявок для турфирмы с офисами и ролями',
    metaDescription: 'CRM (ЦРМ) для турфирмы: офисы, роли, карточка туриста, доска этапов и сроки в рабочих минутах. Первые этапы на сервере с демо-данными, проект в работе.',
    excerpt: 'Строю CRM для турфирмы с несколькими офисами: заявки, карточка туриста, роли, доска, распределение и сроки. Первые четыре этапа стоят на сервере с вымышленными данными, мессенджеры пока заменяет имитатор. Проект в работе.',
    tags: ['кейс', 'CRM', 'турфирма', 'заявки', 'роли и права'],
    cta: { path: '/predlozheniya/crm-turagentstvo/', label: 'Обсудить CRM для турагентства' },
    relatedSlugs: ['it-dlya-turagentstva-2026', 'kto-chto-vidit-v-prilozhenii-roli-i-prava-dlya-biznesa-2026', 'crm-logistiki-istochniki-zayavok-keys-2026', 'perenos-klientskoy-bazy-iz-excel-v-crm-bez-dublirovaniya-2026'],
  },
  flagship: {
    name: 'CRM заявок для турфирмы с несколькими офисами',
    slug: 'crm-turfirmy-ofisy-roli-sroki-keys-2026',
    type: 'crm', done: false, delivered: false,
    task: 'Турфирме с несколькими офисами нужна одна система на все обращения: у каждой заявки есть ответственный, этап и срок, у каждого офиса свой график и правила, а доступ зависит от роли.',
    solution: 'По подробному техническому заданию строю CRM на Python и PostgreSQL: роли с проверкой прав на сервере, офисы с часовыми поясами и воронками, карточка туриста, таблица и доска заявок, распределение по нагрузке, сроки принятия и ответа в рабочих минутах, история изменений без удаления.',
    result: 'Готовы первые четыре этапа, прошли 93 автотеста, сборка стоит на сервере с вымышленными туристами. Настоящие мессенджеры, почта и телефония не подключены, сообщения подаёт имитатор. Отчёты, договоры и ИИ впереди, настоящих данных в системе нет.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Jinja'],
    en: {
      task: 'A travel company with several offices needs one system for all enquiries: every request has an owner, a stage and a deadline, every office has its own schedule and rules, and access depends on the role.',
      solution: 'Following a detailed specification I am building a CRM on Python and PostgreSQL: roles with server-side permission checks, offices with their own time zones and pipelines, a traveller card, a request table and board, distribution by workload, acceptance and reply deadlines counted in working minutes, change history with nothing deleted.',
      result: 'The first four stages are ready, 93 automated tests passed, and the build is installed on a server with fictional travellers. Real messengers, email and telephony are not connected, messages come from a simulator. Reports, contracts and AI are still ahead, and there is no real data in the system.',
    },
    es: {
      task: 'Una agencia de viajes con varias oficinas necesita un solo sistema para todas las consultas: cada solicitud tiene responsable, etapa y plazo, cada oficina tiene su horario y sus reglas, y el acceso depende del rol.',
      solution: 'Según un pliego detallado estoy construyendo un CRM en Python y PostgreSQL: roles con comprobación de permisos en el servidor, oficinas con su zona horaria y su embudo, ficha del viajero, tabla y tablero de solicitudes, reparto según la carga, plazos de aceptación y respuesta en minutos laborables e historial de cambios sin borrados.',
      result: 'Están listas las primeras cuatro etapas, pasaron 93 pruebas automáticas y la compilación está instalada en un servidor con viajeros ficticios. Los mensajeros reales, el correo y la telefonía no están conectados, los mensajes los genera un simulador. Los informes, contratos y la IA están por delante, y no hay datos reales en el sistema.',
    },
  },
};
