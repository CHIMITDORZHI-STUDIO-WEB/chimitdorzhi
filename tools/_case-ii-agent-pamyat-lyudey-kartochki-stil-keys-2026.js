module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-robot',
    title: 'ИИ-агент, который помнит людей: стиль, карточки и граф фактов',
    metaTitle: 'Кейс: ИИ-агент с памятью о людях и стиле ответов',
    metaDescription: 'Обновил личных ИИ-агентов: кто что писал, накопление стиля, карточки собеседников и граф фактов. Где хранится переписка и как обстоит дело с согласием.',
    excerpt: 'Личные ИИ-агенты теперь отличают слова владельца от своих черновиков, копят стиль, ведут карточки собеседников и связывают факты. Рассказываю и про приватность: согласие собеседников система не спрашивает.',
    tags: ['кейс', 'ИИ-агент', 'память агента', 'Telegram', 'MAX'],
    cta: { path: '/predlozheniya/ii-agent-dlya-biznesa-kabinet/', label: 'Обсудить ИИ-агента' },
    relatedSlugs: ['ii-agent-studii-kabinet-baza-znaniy-podklyucheniya-keys-2026', 'pamyat-ii-agentov-mezhdu-sessiyami-2026', 'hy-memory-2-0-dolgaya-pamyat-ii-agentov-chto-nelzya-zapominat-2026', 'kak-obuchit-ii-agenta-pod-svoyu-kompaniyu-pravila-pravki-vladelca-baza-otvetov-2026'],
  },
  flagship: {
    name: 'ИИ-агент с памятью о людях и стиле',
    slug: 'ii-agent-pamyat-lyudey-kartochki-stil-keys-2026',
    type: 'ai', done: true, delivered: true,
    task: 'Личные ИИ-агенты должны были отличать сообщения владельца от собственных черновиков, накапливать его стиль со временем и помнить, как он общается с каждым человеком и что с тем связано.',
    solution: 'Добавил метку автора у сообщений, накопление портрета стиля с архивом прежних версий, карточки собеседников по сообщениям владельца, граф фактов о людях, проектах и компаниях и два экрана в кабинете с правкой и удалением.',
    result: 'Обновление выложено на пять агентов, службы и фоновый разбор работают, у четырёх уже есть карточки и связи. Еженедельное дополнение стиля по сроку ещё впереди, эффект не измерял. Отдельного согласия собеседников система не запрашивает.',
    stack: ['Python', 'aiohttp', 'SQLite', 'внешняя нейросеть', 'Telegram, MAX, ВКонтакте, почта'],
    en: {
      task: 'Personal AI agents had to tell the owner\'s messages apart from their own drafts, accumulate the owner\'s style over time and remember how the owner talks to each person and what is connected with them.',
      solution: 'I added an author mark on messages, a style portrait that accumulates with an archive of earlier versions, contact cards based on the owner\'s messages, a fact graph of people, projects and companies, and two screens in the web cabinet with editing and deletion.',
      result: 'The update is deployed to five agents, the services and background processing run, and four already have cards and links. The weekly style addition is not due yet and the effect has not been measured. The system does not ask the other people in a chat for separate consent.',
    },
    es: {
      task: 'Los agentes personales con IA debían distinguir los mensajes del propietario de sus propios borradores, acumular su estilo con el tiempo y recordar cómo habla con cada persona y qué está relacionado con ella.',
      solution: 'Añadí una marca de autor en los mensajes, un retrato de estilo que se acumula con archivo de versiones anteriores, fichas de interlocutores basadas en los mensajes del propietario, un grafo de hechos sobre personas, proyectos y empresas y dos pantallas en el panel con edición y borrado.',
      result: 'La actualización está desplegada en cinco agentes, los servicios y el análisis en segundo plano funcionan y cuatro ya tienen fichas y vínculos. La ampliación semanal del estilo aún no toca y el efecto no se ha medido. El sistema no pide un consentimiento aparte a los interlocutores.',
    },
  },
};
