// Декабрь 2026, партия от 24.12: Neutrino-2 и Sage-NCP.
const card = (id, o) => Object.assign({ id, first: '2026-12', latest: '2026-12', ollama: false, cpu: false, verified: true, github: '', source: o.hf }, o);
module.exports = [
  card('neutrino', {
    name: 'Neutrino-2 (Fermion Research): модель рассуждений на 4,8 ГБ',
    developer: 'Fermion Research', country: 'США',
    modality: ['reasoning', 'text'], sizes: '26,4B (файл 4,8 ГБ)', license: 'Fermion Community License 1.1: бесплатно для личных, учебных и исследовательских задач и для компаний с выручкой и инвестициями меньше $1 млн (нужна бесплатная регистрация), остальным платная лицензия', commercial: 'conditional',
    hardware: ['min', 'gpu'], cpu: true, ru: 'yes', industries: ['dev', 'office'],
    summary: 'Сжатая в 10 раз Inkling-2-Mini: 26,4 миллиарда параметров в файле на 4,8 ГБ. По замерам авторов на девяти тестах сохраняет 98,8% точности официального выпуска, на MacBook Air с 16 ГБ выдаёт больше 100 токенов в секунду. Запускается своим движком fermion-research.',
    tasks: ['локальный помощник на ноутбуке без облака', 'математика и код на скромном железе', 'локальные агенты с инструментами'],
    where: ['личные ноутбуки', 'разработка', 'небольшие компании с закрытыми данными'],
    versions: [['Neutrino-2 (сборки для Mac и NVIDIA)', '2026-12']],
    hf: 'https://huggingface.co/FermionResearch/Neutrino-2',
    github: 'https://github.com/fermionresearch/collider',
    alternatives: ['bonsai', 'inkling', 'loyal'],
    en: {
      summary: 'Inkling-2-Mini compressed about 10 times: 26.4 billion parameters in a 4.8 GB file. By the measurements of the authors across nine benchmarks it keeps 98.8% of the accuracy of the official release and runs at more than 100 tokens per second on a 16 GB MacBook Air. It uses its own fermion-research engine.',
      tasks: ['a local assistant on a laptop without the cloud', 'math and code on modest hardware', 'local tool-using agents'],
      where: ['personal laptops', 'software development', 'small companies with private data'],
      license: 'Fermion Community License 1.1: free for personal, research and education use and for organisations under US$1M revenue and funding (free registration), a paid license otherwise', sizes: '26.4B (4.8 GB file)', developer: 'Fermion Research', country: 'USA',
    },
  }),
  card('sage-ncp', {
    name: 'Sage-NCP Preview 9B (Shanghai AI Lab)',
    developer: 'Shanghai AI Laboratory', country: 'Китай',
    modality: ['reasoning', 'agent', 'code'], sizes: '8,9B', license: 'Apache 2.0', commercial: 'yes',
    hardware: ['gpu'], ru: 'unknown', industries: ['dev', 'science'],
    summary: 'Экспериментальная модель с необычным устройством: кроме следующего слова она предсказывает смысл следующих четырёх, за счёт этого длинный контекст обходится дешевле. Есть версии для чата, для работы с инструментами и для скриптов Blender. Это предварительный выпуск.',
    tasks: ['агенты с вызовом инструментов', 'разбор длинных документов и репозиториев', 'скрипты Python для Blender'],
    where: ['разработка', 'научные группы', '3D-графика'],
    versions: [['Sage-NCP Preview 9B (Base, Instruct, Agent, Blender)', '2026-12']],
    hf: 'https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct',
    alternatives: ['qwen', 'internlm'],
    en: {
      summary: 'An experimental model with an unusual design: besides the next token it predicts the meaning of the next four, which makes long context cheaper. There are versions for chat, for tool use and for Blender scripts. It is a preview release.',
      tasks: ['tool-calling agents', 'working through long documents and repositories', 'Python scripts for Blender'],
      where: ['software development', 'research groups', '3D graphics'],
      license: 'Apache 2.0', sizes: '8.9B', developer: 'Shanghai AI Laboratory', country: 'China',
    },
  }),
];
