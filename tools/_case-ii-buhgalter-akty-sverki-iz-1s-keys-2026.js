module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-receipt',
    title: 'ИИ-бухгалтер: акты сверки из 1С и протокол разногласий',
    metaTitle: 'Кейс: ИИ-бухгалтер готовит акты сверки в 1С и сверяет их с актом контрагента',
    metaDescription: 'ИИ-бухгалтер встроен в 1С:Бухгалтерию расширением: акты сверки, сверка с файлом контрагента, протокол разногласий. Работает на обезличенной копии базы.',
    excerpt: 'Клиенту партнёра показали ИИ-бухгалтера на копии его базы: он собирает акты сверки по контрагентам, сверяет с актом от контрагента построчно и выдаёт протокол разногласий, а заодно ищет ошибки учёта. Всё открывается одной ссылкой в браузере. Идём вдвоём по схеме 50/50, цена продажи ещё не назначена.',
    tags: ['кейс', '1С', 'ИИ-бухгалтер', 'акты сверки', 'расширение 1С', 'партнёрство'],
    cta: 'acc',
    relatedSlugs: ['ii-buhgalter-1s-stend-foruma-keys-2026', 'akt-sverki-avtomaticheski-2026', 'odata-1s-podklyuchit-prilozhenie-bez-rasshireniya-2026', 'ai-pomoshchnik-buhgaltera-2026'],
  },
  flagship: {
    name: 'ИИ-бухгалтер: акты сверки из 1С',
    slug: 'ii-buhgalter-akty-sverki-iz-1s-keys-2026',
    type: 'ai', done: false, delivered: true,
    task: 'Клиенту партнёра нужно было увидеть на своей базе, как ИИ-бухгалтер готовит акты сверки с контрагентами и сверяет их с актами, которые присылают контрагенты. Доступа к серверу клиенту не дают, ему нужна одна ссылка.',
    solution: 'На обезличенной копии базы Бухгалтерии предприятия работает агент: собирает акты по счетам 60 и 62, принимает файл акта контрагента (Excel или PDF), находит контрагента по ИНН и сопоставляет документы построчно, выдаёт протокол разногласий. К этому подключены семь проверок учёта и исправление по кнопке. В базу агент встроен расширением 1С, веб-клиент 1С отдаётся через агента.',
    result: 'Всё проверено руками на копии базы: акты, сверка, протокол, поиск ошибок, исправление и откат. Ссылка и инструкция со снимками экрана переданы партнёру для клиента. Нейросеть к этой базе не подключена, цена продажи не назначена, отзыва клиента у меня пока нет. Работаем с партнёром по схеме 50/50.',
    stack: ['Node.js', '1С:Бухгалтерия', '1С OData', 'расширение 1С'],
    en: {
      task: 'A partner\'s client wanted to see on its own database how an AI accountant prepares reconciliation statements with counterparties and compares them with the statements the counterparties send. The client is not given access to the server and needs a single link.',
      solution: 'On an anonymised copy of a 1C Accounting database an agent builds statements from accounts 60 and 62, accepts a counterparty statement file (Excel or PDF), finds the counterparty by tax ID and matches documents line by line, and produces a discrepancy report. Seven accounting checks and one-button fixes are connected to it. The agent is built into the database as a 1C extension, and the 1C web client is served through the agent.',
      result: 'Everything was checked by hand on the database copy: statements, reconciliation, the report, error search, fixing and rollback. The link and an instruction with screenshots have been passed to the partner for the client. No neural network is connected to this database, the selling price is not set, and I have no feedback from the client yet. We work with the partner on a 50/50 basis.',
    },
    es: {
      task: 'El cliente de un socio quería ver en su propia base de datos cómo un contable con IA prepara actas de conciliación con los contrapartes y las compara con las actas que estos envían. Al cliente no se le da acceso al servidor y necesita un único enlace.',
      solution: 'Sobre una copia anonimizada de una base de 1C Contabilidad, un agente prepara las actas a partir de las cuentas 60 y 62, acepta el archivo del acta de la contraparte (Excel o PDF), encuentra a la contraparte por su NIF y compara los documentos línea por línea, y genera un protocolo de discrepancias. Se le suman siete comprobaciones contables y correcciones con un botón. El agente está integrado en la base como una extensión de 1C, y el cliente web de 1C se sirve a través del agente.',
      result: 'Todo se comprobó a mano en la copia de la base: actas, conciliación, protocolo, búsqueda de errores, corrección y reversión. El enlace y una instrucción con capturas se han pasado al socio para el cliente. A esta base no hay ninguna red neuronal conectada, el precio de venta no está fijado y todavía no tengo la opinión del cliente. Trabajamos con el socio al 50/50.',
    },
  },
};
