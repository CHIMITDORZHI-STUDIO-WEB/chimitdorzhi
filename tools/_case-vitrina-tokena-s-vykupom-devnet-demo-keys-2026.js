module.exports = {
  meta: {
    heroIcon: 'ph-fill ph-coins',
    title: 'Витрина токена с выкупом: демо в тестовой сети Solana (Солана)',
    metaTitle: 'Кейс: витрина токена с выкупом, демо в Solana devnet',
    metaDescription: 'Демо витрины токена с квартальным выкупом в тестовой сети Solana devnet: кошелёк, казна с двумя подписями из трёх, панель. Настоящих денег нет.',
    excerpt: 'Покупка и выкуп токена со своего кошелька, квартальные раунды и казна с двумя подписями из трёх. Это демо в тестовой сети devnet без настоящих денег. Юридические условия выпуска решает юрист.',
    tags: ['кейс', 'Solana', 'devnet', 'токен', 'демо'],
    cta: { path: '/predlozheniya/veb-servis-platforma/', label: 'Обсудить прототип веб-сервиса' },
    relatedSlugs: ['tulkit-zapuska-spl-tokena-keys-2026', 'ot-demo-k-rabochey-sisteme-chto-menyaetsya-pri-zapuske-2026', 'kp-token-s-vyplatami-derzhatelyam-keys-2026', 'cryptoclipguard-zashchita-ot-podmeny-kriptoadresa-v-bufere-obmena-2026'],
  },
  flagship: {
    name: 'Витрина токена с выкупом: демо в devnet',
    slug: 'vitrina-tokena-s-vykupom-devnet-demo-keys-2026',
    type: 'platform', done: false, delivered: false,
    task: 'Нужно было показать в работе сайт, где токен покупают со своего кошелька за USDT или USDC, проект раз в квартал объявляет цену и сумму выкупа, а деньгами казны не распоряжается один человек.',
    solution: 'Собрал демо в сети Solana devnet: страницы покупки, продажи и истории выкупов, покупка и выкуп одной транзакцией, казна с двумя подписями из трёх и панель владельцев. Отдельно подготовил рабочий режим с подписями владельцев своими кошельками.',
    result: 'Демо открывается и работает в тестовой сети, настоящих денег в нём нет. В основной сети не запускалось, независимого аудита не было. Юридические условия выпуска токенов решает юрист.',
    stack: ['Solana devnet', 'SPL Token', 'Node.js', 'веб-кошелёк'],
    en: {
      task: 'It was necessary to show a working site where a token is bought from your own wallet for USDT or USDC, the project announces a buyback price and amount once a quarter, and no single person controls the treasury.',
      solution: 'I built a demo on Solana devnet: buy, sell and buyback history pages, purchase and buyback in a single transaction, a treasury with two signatures out of three and an owner panel. I also prepared a working mode where owners sign with their own wallets.',
      result: 'The demo opens and works on the test network and there is no real money in it. It has not been launched on the main network and has had no independent audit. The legal terms of issuing tokens are for a lawyer to decide.',
    },
    es: {
      task: 'Había que mostrar en funcionamiento un sitio donde un token se compra desde la propia cartera con USDT o USDC, el proyecto anuncia una vez al trimestre el precio y el importe de la recompra y una sola persona no controla la tesorería.',
      solution: 'Hice una demo en Solana devnet: páginas de compra, venta e historial de recompras, compra y recompra en una sola transacción, tesorería con dos firmas de tres y un panel de propietarios. Además preparé un modo de trabajo en el que los propietarios firman con sus propias carteras.',
      result: 'La demo se abre y funciona en la red de pruebas y no hay dinero real en ella. No se ha lanzado en la red principal y no ha tenido auditoría independiente. Las condiciones legales de la emisión de tokens las decide un abogado.',
    },
  },
};
