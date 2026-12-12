module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-puzzle-piece',
    title: 'ИИ-бухгалтер для 1С:Фреш (1C:Fresh): расширение под проверку',
    metaTitle: 'Кейс: ИИ-бухгалтер для 1С:Фреш (1C:Fresh), расширение',
    metaDescription: 'Расширение ИИ-бухгалтера для Бухгалтерии 3.0 в 1С:Фреш собрано и отправлено на проверку: что проверено руками, что нет и каких результатов аудита ещё нет.',
    excerpt: 'Я собрал расширение «ИИ-бухгалтер» для Бухгалтерии предприятия 3.0 в 1С:Фреш: безопасный режим, без объектов данных, конфигуратор ошибок не нашёл. Пакет у партнёра на проверке, итога аудита и боевых баз пока нет.',
    tags: ['кейс', '1С:Фреш', 'ИИ-бухгалтер', 'расширение 1С', 'аудит расширений'],
    cta: 'acc',
    relatedSlugs: ['rasshireniya-v-1s-fresh-audit-kak-projti-2026', 'ii-buhgalter-1s-stend-foruma-keys-2026', 'ii-buhgalter-akty-sverki-iz-1s-keys-2026', 'dorabotki-1c-cherez-rasshireniya-2026'],
  },
  flagship: {
    name: 'ИИ-бухгалтер для 1С:Фреш: расширение',
    slug: 'ii-buhgalter-rasshirenie-1s-fresh-keys-2026',
    type: 'ai', done: false, delivered: false,
    task: 'ИИ-бухгалтера нужно было подготовить для баз в 1С:Фреш, куда доработки попадают только расширением и только после аудита сервиса. Партнёр собирался отдать расширение на аудит, пока клиент готовит обезличенную базу для общего теста.',
    solution: 'Собрал расширение «ИИ-бухгалтер» версии 1.0.0.1 для Бухгалтерии предприятия 3.0, совместимость 8.3.24, безопасный режим, без объектов данных. Логика агента осталась отдельным сервисом, расширение открывает в 1С окно со страницей агента в поле HTML. Проверка конфигурации и модулей прошла без ошибок. Партнёру передан пакет: расширение, инструкция и описание для клиента в PDF.',
    result: 'В тонком клиенте на тестовой базе я проверил руками: расширение загружается, окно открывается, вопрос Да или Нет работает, адрес можно сменить, согласие запоминается. Пакет у партнёра на аудит, ответа нет. На платформе Фреш расширение не загружалось, запись через OData там не проверена, в боевых базах оно не работает.',
    stack: ['1С:Фреш', '1С:Бухгалтерия 3.0', 'расширение 1С', 'Node.js'],
    en: {
      task: 'The AI accountant had to be prepared for 1C:Fresh databases, where customisations get in only as an extension and only after the service audit. The partner planned to submit the extension for audit while the client prepares an anonymised database for a joint test.',
      solution: 'I built an "AI Accountant" extension, version 1.0.0.1, for 1C Accounting 3.0, compatibility 8.3.24, safe mode, no data objects. The agent logic stays a separate service, and the extension opens a window in 1C with the agent page in an HTML field. Configuration and module checks passed without errors. The partner received a package: the extension, an instruction and a client description in PDF.',
      result: 'In the thin client on a test database I checked by hand that the extension loads, the window opens, the Yes or No question works, the address can be changed and the consent is remembered. The package is with the partner for audit, and there is no answer. The extension has not been loaded on the Fresh platform, writing through OData there is not verified, and it does not run in live databases.',
    },
    es: {
      task: 'Había que preparar al contable con IA para bases de datos en 1C:Fresh, donde las personalizaciones entran solo como extensión y solo después de la auditoría del servicio. El socio planeaba enviar la extensión a auditoría mientras el cliente prepara una base anonimizada para una prueba conjunta.',
      solution: 'Preparé la extensión «Contable IA» versión 1.0.0.1 para 1C Contabilidad 3.0, compatibilidad 8.3.24, modo seguro, sin objetos de datos. La lógica del agente sigue siendo un servicio aparte y la extensión abre en 1C una ventana con la página del agente en un campo HTML. Las comprobaciones de configuración y de módulos pasaron sin errores. Al socio se le entregó un paquete: la extensión, una instrucción y una descripción para el cliente en PDF.',
      result: 'En el cliente ligero, en una base de prueba, comprobé a mano que la extensión se carga, la ventana se abre, la pregunta Sí o No funciona, se puede cambiar la dirección y el consentimiento se recuerda. El paquete está con el socio para auditoría y no hay respuesta. La extensión no se ha cargado en la plataforma Fresh, la escritura por OData allí no está verificada y no funciona en bases reales.',
    },
  },
};
