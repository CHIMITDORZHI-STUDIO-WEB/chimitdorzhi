// Подробные описания для карточек: id → { ru: [абзацы], en: [абзацы] }.
// Только факты из карточки разработчика или репозитория. Файл с "_" не читается как партия моделей.
module.exports = {
  'espeech-tts': {
    ru: [
      'ESpeech выложил не одну модель, а семейство на одной основе F5-TTS: SFT-95K и SFT-256K (обычное обучение с учителем, разного объёма), RL-V1 и RL-V2 (доведены обучением с подкреплением) и отдельный вариант podcaster для разговорной речи. Рядом лежат шумоподавитель и версия GigaAM с расстановкой ударений.',
      'В карточке RL-V2 есть готовый скрипт: он поднимает веб-интерфейс на Gradio, скачивает веса и расставляет ударения через RUAccent. Ставится одной командой pip вместе с пакетом f5-tts. Если перед вами озвучка на русском, начинайте с RL-V2 и сравнивайте на своих текстах с podcaster: манера речи у них разная.',
    ],
    en: [
      'ESpeech released a family built on F5-TTS, not a single model: SFT-95K and SFT-256K (supervised training at different scale), RL-V1 and RL-V2 (refined with reinforcement learning) and a separate podcaster variant for conversational speech. A denoiser and a GigaAM build with stress marks sit next to them.',
      'The RL-V2 card ships a ready script: it starts a Gradio web interface, downloads the weights and places Russian word stress with RUAccent. It installs with one pip command together with the f5-tts package.',
    ],
  },
  'seed-vc': {
    ru: [
      'Seed-VC меняет тембр уже записанной или звучащей речи, а не читает текст. Образец нужного голоса длиной от 1 до 30 секунд задаёт, как будет звучать результат. В репозитории четыре модели: маленькая для офлайн-конверсии, побольше на энкодере Whisper, отдельная для пения в 44,1 кГц и V2, которая переносит и акцент.',
      'Режим реального времени подходит для созвонов, игр и стримов: по данным автора, алгоритм добавляет около 300 мс задержки и ещё около 100 мс даёт звуковое устройство. Если нужен один конкретный голос, модель можно дообучить: достаточно одной фразы от диктора и от 100 шагов, это около 2 минут на видеокарте T4. Работает на Windows, Linux и Mac на чипах Apple.',
    ],
    en: [
      'Seed-VC changes the timbre of speech that already exists instead of reading text aloud. A reference clip of 1 to 30 seconds defines the target voice. The repository holds four models: a small one for offline conversion, a larger one on a Whisper encoder, a separate 44.1 kHz singing model and V2, which also transfers accent.',
      'The real-time mode suits calls, games and streaming: by the figures of the author the algorithm adds about 300 ms and the audio device about 100 ms. For one specific voice the model can be fine-tuned with a single utterance and 100 steps or more, around 2 minutes on a T4. It runs on Windows, Linux and Apple Silicon Macs.',
    ],
  },
  'qwen-omni': {
    ru: [
      'Qwen3-Omni принимает в одном запросе текст, картинки, звук и видео, а отвечает текстом или голосом по мере генерации. Внутри две части: Thinker разбирает вход и формулирует ответ, Talker превращает его в речь. Отдельно выложены варианты Instruct, Thinking для рассуждений и Captioner, который подробно описывает звук.',
      'Текст модель знает на 119 языках, речь понимает на 19, а говорит на 10. Русский есть и на входе, и на выходе. Разработчик пишет, что в распознавании и понимании речи она сопоставима с Gemini 2.5 Pro; на своих записях это стоит проверить до запуска.',
    ],
    en: [
      'Qwen3-Omni takes text, images, audio and video in one request and answers with text or speech as it generates. It has two parts: the Thinker reads the input and forms the answer, the Talker turns it into speech. Instruct, Thinking and Captioner variants are released separately.',
      'It handles 119 text languages, understands 19 spoken languages and speaks 10. Russian is supported for both input and output. The developer reports speech recognition and understanding comparable to Gemini 2.5 Pro; test that on your own recordings first.',
    ],
  },
  'qwen-embedding': {
    ru: [
      'Это две парные линейки в трёх размерах, 0,6B, 4B и 8B: эмбеддинги превращают тексты в векторы для поиска, реранкер переставляет найденное по смыслу. Обычная связка для базы знаний: эмбеддинги отбирают сотню кандидатов, реранкер оставляет пять лучших.',
      'Старшая модель читает до 32 тысяч токенов и выдаёт вектор до 4096 чисел. Длину вектора можно уменьшить вплоть до 32, тогда индекс занимает меньше места. Есть инструкции к запросу, то есть модели можно объяснить, что именно считать похожим. На 5 июня 2025 года 8B была первой в многоязычном рейтинге MTEB с результатом 70,58.',
    ],
    en: [
      'These are two paired lines in three sizes, 0.6B, 4B and 8B: embeddings turn text into vectors for search, the reranker reorders what was found by meaning. A common setup for a knowledge base: embeddings pick a hundred candidates and the reranker keeps the best five.',
      'The largest model reads up to 32 thousand tokens and outputs vectors of up to 4096 dimensions, which can be cut down to 32 to shrink the index. It accepts task instructions. As of June 5, 2025 the 8B model ranked first on the multilingual MTEB leaderboard with a score of 70.58.',
    ],
  },
  'qwen-image': {
    ru: [
      'Главное отличие Qwen-Image от многих генераторов: модель умеет писать на картинке связный текст, включая длинные надписи на вывесках и плакатах, особенно на китайском и английском. Второе направление: правка готового изображения по описанию, когда нужно поменять деталь и не трогать остальное.',
      'Первая версия вышла в августе 2025 года под Apache 2.0 и запускается через библиотеку diffusers в нескольких пропорциях кадра, от квадрата 1328 на 1328 до 16:9. Следите за номером версии: у свежей 2.1 лицензия уже исследовательская, и для коммерческой работы берут 2512 и более ранние.',
    ],
    en: [
      'What sets Qwen-Image apart from many generators is that it writes coherent text inside the picture, including long signs and posters, especially in Chinese and English. The second strength is editing an existing image from a description while leaving the rest untouched.',
      'The first version came out in August 2025 under Apache 2.0 and runs through the diffusers library at several aspect ratios. Watch the version number: the newer 2.1 has a research license, so commercial work uses 2512 and earlier.',
    ],
  },
  'stable-diffusion': {
    ru: [
      'Под одним именем живут несколько поколений с разными правилами. SD 1.5 самая лёгкая, с ней работает большинство старых дообучений и плагинов. SDXL даёт заметно более детальную картинку и остаётся самой распространённой базой для стилей. SD 3 и 3.5 новее по устройству, но бесплатны для бизнеса только при выручке до 1 миллиона долларов в год.',
      'Дообучения и LoRA одного поколения не подходят к другому, поэтому поколение выбирают раньше стиля: сначала смотрят, под какое есть нужные дообучения и хватает ли видеопамяти, и только потом настраивают.',
    ],
    en: [
      'Several generations with different rules share one name. SD 1.5 is the lightest and works with most older fine-tunes and plugins. SDXL gives clearly more detail and remains the most common base for styles. SD 3 and 3.5 are newer in design but free for business only below 1 million dollars of annual revenue.',
      'Fine-tunes and LoRA of one generation do not fit another, so choose the generation before the style: check which one has the fine-tunes you need and whether your video memory is enough.',
    ],
  },
  omnivoice: {
    ru: [
      'OmniVoice озвучивает текст на более чем 600 языках и умеет два способа задать голос: по короткому образцу или словами, указав пол, возраст, высоту, акцент или шёпот. В текст можно вставлять метки вроде [laughter] для смеха и поправлять произношение фонемами.',
      'По замерам авторов, секунда речи готовится до 40 раз быстрее реального времени. Ставится командой pip install omnivoice, работает на видеокартах NVIDIA и на Mac с чипами Apple. Перед проектом учтите ограничение: код свободный, а веса только для некоммерческого использования.',
    ],
    en: [
      'OmniVoice speaks more than 600 languages and offers two ways to set the voice: from a short reference clip or in words, by gender, age, pitch, accent or whisper. Tags such as [laughter] can be placed in the text, and pronunciation can be corrected with phonemes.',
      'By the measurements of the authors it runs up to 40 times faster than real time. It installs with pip install omnivoice and runs on NVIDIA GPUs and Apple Silicon. The code is open, but the weights are for non-commercial use only.',
    ],
  },
  xtts: {
    ru: [
      'XTTS v2 копирует голос по записи около 6 секунд и может заговорить им на другом языке: из 17 поддерживаемых. Вместе с тембром переносятся манера и эмоция образца, звук выходит в 24 кГц. Запускается через пакет TTS, код поддерживает и дообучение.',
      'Модель до сих пор часто берут для проб и личных проектов, потому что всё нужное есть из коробки. Для коммерческой озвучки она не подходит: лицензия Coqui это запрещает, а купить другую уже не у кого, компания закрылась.',
    ],
    en: [
      'XTTS v2 copies a voice from a clip of about 6 seconds and can make it speak any of 17 supported languages. The manner and emotion of the clip come across with the timbre, at 24 kHz. It runs through the TTS package, and the code supports fine-tuning.',
      'It is still popular for experiments and personal projects because everything works out of the box. It does not fit commercial voiceover: the Coqui license forbids it, and there is no company left to sell another one.',
    ],
  },
  bonsai: {
    ru: [
      'У Bonsai 2 27B три упаковки под llama.cpp. PTQ1_0 самая плотная, 5,95 ГБ, и PQ2_0 на 7,21 ГБ требуют форк авторов. Q2_0 на 7,63 ГБ запускается и в обычном llama.cpp начиная со сборки b11556. Для Mac есть отдельная версия под MLX, около 47 токенов в секунду на ноутбуке с M5 Max.',
      'По замерам авторов на 14 тестах сохраняется 98,2% качества полной модели: математика почти без потерь, код на уровне оригинала. Это позволяет держать модель класса 27B на обычном ноутбуке, но на своих задачах сравните с обычным 4-битным квантом: он весит в несколько раз больше и ведёт себя привычнее.',
    ],
    en: [
      'Bonsai 2 27B comes in three packings for llama.cpp. PTQ1_0, the densest at 5.95 GB, and PQ2_0 at 7.21 GB need the fork of the authors. Q2_0 at 7.63 GB also runs on stock llama.cpp from build b11556. There is a separate MLX version, about 47 tokens per second on an M5 Max laptop.',
      'By the measurements of the authors across 14 benchmarks it keeps 98.2% of full-precision quality. That puts a 27B-class model on an ordinary laptop, but compare it on your own tasks with a regular 4-bit quant.',
    ],
  },
  'flux-upscaler': {
    ru: [
      'Это не отдельная модель, а надстройка ControlNet к FLUX.1 dev от исследователей Jasper: она получает маленькую картинку и дорисовывает увеличенную версию, не уходя далеко от оригинала. В примере авторов увеличение в 4 раза за 28 шагов, сила привязки к исходнику 0,6.',
      'Обучали её на картинках, которые специально портили шумом, размытием и сжатием JPEG, поэтому она рассчитана на реальные плохие снимки. Помните, что это дорисовка: мелкие надписи, лица и номера могут получиться правдоподобными, но другими.',
    ],
    en: [
      'This is a ControlNet add-on for FLUX.1 dev from Jasper research, not a standalone model: it takes a small image and paints an enlarged version that stays close to the original. The example of the authors upscales 4 times in 28 steps with conditioning strength 0.6.',
      'It was trained on images degraded on purpose with noise, blur and JPEG compression, so it targets real poor photos. Remember that it invents detail: small text, faces and numbers can come out plausible but different.',
    ],
  },
  modernbert: {
    ru: [
      'ModernBERT не ведёт диалог. Это энкодер, на основе которого дообучают свои инструменты: классификатор обращений, поиск по документам, извлечение данных. Обучен на 2 триллионах токенов английского текста и кода.',
      'Два размера: base на 149 миллионов параметров и large на 395 миллионов. Обе читают до 8192 токенов, тогда как классический BERT обрывался на 512, поэтому договор или длинное письмо помещаются целиком. Быстрее всего работает с Flash Attention, нужна библиотека transformers версии 4.48 или новее.',
    ],
    en: [
      'ModernBERT does not chat. It is an encoder you fine-tune into your own tools: a ticket classifier, document search, data extraction. It was pre-trained on 2 trillion tokens of English text and code.',
      'Two sizes: base with 149 million parameters and large with 395 million. Both read up to 8192 tokens where classic BERT stopped at 512, so a contract or a long letter fits whole. It is fastest with Flash Attention and needs transformers 4.48 or newer.',
    ],
  },
  moonshine: {
    ru: [
      'Потоковые версии Moonshine устроены так, чтобы выдавать текст по ходу речи на слабом железе: лёгкая обработка звука и энкодер, который смотрит только на ближайший отрезок записи. Поэтому задержка не растёт вместе с длиной разговора.',
      'Запускаются через собственный фреймворк Moonshine Voice для устройств или через transformers. Практическая деталь из карточки: задавайте предел длины ответа пропорционально длине аудио, иначе модель может зациклиться и повторять слова.',
    ],
    en: [
      'The streaming versions of Moonshine are built to print text while a person is still speaking on weak hardware: a light audio front end and an encoder that looks only at a nearby stretch of the recording. Latency therefore does not grow with the length of the talk.',
      'They run through the Moonshine Voice framework for devices or through transformers. A practical detail from the card: limit output length in proportion to audio length, otherwise the model can loop and repeat words.',
    ],
  },
  'got-ocr': {
    ru: [
      'GOT-OCR 2.0 от StepFun читает не только обычный текст. У неё несколько режимов: простое распознавание, распознавание с сохранением разметки, чтение только выделенной рамки или области заданного цвета и разрезание крупной страницы на части. Результат с разметкой можно сразу отрисовать в HTML.',
      'Всего 580 миллионов параметров, поэтому хватает скромной видеокарты NVIDIA. Выложен и код обучения, так что модель можно доучить на своих бланках. Для сложных документов сегодня есть решения сильнее, и перед выбором сравните на своих сканах.',
    ],
    en: [
      'GOT-OCR 2.0 from StepFun reads more than plain text. It has several modes: plain recognition, recognition that keeps formatting, reading only a marked box or an area of a given color, and cropping a large page into parts. Formatted output can be rendered straight to HTML.',
      'At 580 million parameters a modest NVIDIA GPU is enough. The training code is published, so it can be tuned on your own forms. Stronger options exist today for complex documents, so compare on your scans.',
    ],
  },
  tabpfn: {
    ru: [
      'TabPFN не обучают под задачу в привычном смысле: ей показывают таблицу с известными ответами и новые строки, и она сразу выдаёт прогноз. Лучше всего это работает на небольших наборах данных, где обычные модели переобучаются. Статья о второй версии опубликована в журнале Nature в январе 2025 года.',
      'Для запуска нужны Python 3.9 или новее и пакет tabpfn, в требованиях 16 ГБ оперативной памяти и процессор, видеокарта по желанию. Удобно как быстрая проверка: есть ли в таблице сигнал, до того как строить сложную модель.',
    ],
    en: [
      'TabPFN is not trained on your task in the usual sense: you show it a table with known answers plus new rows, and it predicts right away. It works best on small datasets where ordinary models overfit. The paper on version 2 was published in Nature in January 2025.',
      'It needs Python 3.9 or newer and the tabpfn package, with 16 GB of RAM and a CPU listed as requirements and a GPU optional. It is handy as a quick check for signal in a table before building anything complex.',
    ],
  },
  'smart-turn': {
    ru: [
      'Обычный детектор речи считает, что человек закончил, как только стало тихо. Smart Turn слушает сам звук, а не расшифровку, и по интонации отличает паузу посреди фразы от конца реплики. Внутри энкодер Whisper Tiny и небольшой классификатор, всего 8 миллионов параметров.',
      'Версия для процессора весит 8 МБ, для видеокарты 32 МБ. По данным авторов, на некоторых процессорах ответ занимает около 10 мс, на большинстве облачных меньше 100 мс. Встраивается в голосового бота рядом с обычным детектором речи: тот находит отрезок, Smart Turn решает, пора ли отвечать.',
    ],
    en: [
      'An ordinary voice detector decides a person has finished as soon as it gets quiet. Smart Turn listens to the audio itself, not a transcript, and uses intonation to tell a mid-sentence pause from the end of a turn. Inside are a Whisper Tiny encoder and a small classifier, 8 million parameters in total.',
      'The CPU version weighs 8 MB, the GPU version 32 MB. By the figures of the authors some CPUs answer in about 10 ms and most cloud instances in under 100 ms. It sits next to a regular voice detector in a voice bot.',
    ],
  },
  nllb: {
    ru: [
      'NLLB-200 переводит между 200 языками, и многие из них почти никто больше не поддерживает. Размеры 600M, 1.3B и 3.3B подходят для обычной видеокарты, младший можно пробовать и на скромной.',
      'Meta прямо пишет в карточке, для чего модель не предназначена: это исследовательский переводчик по одному предложению, а не для целых документов, медицинских и юридических текстов или заверенных переводов. Вход длиннее 512 токенов переводится хуже, поэтому длинный текст сначала режут на предложения.',
    ],
    en: [
      'NLLB-200 translates between 200 languages, many of which hardly anyone else supports. The 600M, 1.3B and 3.3B sizes fit an ordinary GPU.',
      'Meta states what it is not for: it is a research model that translates one sentence at a time, not whole documents, medical or legal texts or certified translation. Input longer than 512 tokens degrades quality, so split long text into sentences first.',
    ],
  },
  'aigizk-asr': {
    ru: [
      'На странице AigizK лежит не одна модель, а набор: для башкирского Whisper small и medium, wav2vec2 на 300M, mHuBERT, GigaAM со сборкой ONNX и w2v-BERT для смеси башкирской и русской речи; для татарского MMS на 1B; для марийского wav2vec2 и w2v-BERT.',
      'Выбирать стоит по формату и по своим записям. Для запуска на обычном компьютере удобны сборки ONNX, для дообучения Whisper и wav2vec2. Скачиваний у каждой модели немного, поэтому перед рабочим применением прогоните несколько десятков своих фраз и посчитайте ошибки.',
    ],
    en: [
      'The AigizK page holds a set, not a single model: for Bashkir there are Whisper small and medium, a 300M wav2vec2, mHuBERT, GigaAM with an ONNX build and w2v-BERT for mixed Bashkir and Russian speech; for Tatar a 1B MMS model; for Mari wav2vec2 and w2v-BERT.',
      'Choose by format and by your own recordings. ONNX builds are convenient on an ordinary computer, Whisper and wav2vec2 for further tuning. Downloads per model are low, so test a few dozen of your phrases first.',
    ],
  },
  'silent-face-antispoofing': {
    ru: [
      'Проект компании Minivision отличает живое лицо от распечатки, экрана, маски или объёмной копии по обычной RGB-камере, без просьбы моргнуть или повернуть голову. Две сети MiniFASNet крошечные, около 0,4 миллиона параметров каждая, и на телефоне отвечают за 19–25 мс. Есть готовое приложение под Android.',
      'По замерам авторов открытая модель пропускает одну подделку на 100 тысяч и узнаёт 97,8% живых лиц, более точная версия не опубликована. Лицо должно быть в кадре целиком, поворот меньше 30 градусов, снимок именно с камеры. На другой камере и освещении цифры могут отличаться.',
    ],
    en: [
      'This Minivision project tells a live face from a printout, a screen, a mask or a 3D copy using an ordinary RGB camera, without asking the person to blink or turn. The two MiniFASNet networks are tiny, about 0.4 million parameters each, and answer in 19 to 25 ms on a phone. An Android app is included.',
      'By the figures of the authors the open model has a false positive rate of 1e-5 at 97.8% true positives; a more accurate version is not published. The whole face must be in frame, turned less than 30 degrees, and captured by a camera.',
    ],
  },
  flint: {
    ru: [
      'Устроена Flint так: 49 слоёв, из них 47 с 256 экспертами, на каждый токен включаются 6 из них и ещё один общий. Большинство слоёв внимания смотрят только на последние 512 токенов, и лишь 14 видят весь контекст, за счёт этого модель считает быстрее, чем полностью плотная того же размера.',
      'Знания заканчиваются на июне 2026 года, поэтому про более новые версии библиотек ей нужно давать документацию в запросе. Для видеокарт NVIDIA и чипов Apple авторы отдельно готовят сжатые варианты.',
    ],
    en: [
      'Flint has 49 layers, 47 of them with 256 experts, of which 6 plus one shared expert run for each token. Most attention layers look only at the last 512 tokens and just 14 see the whole context, which makes it faster than a dense model of the same size.',
      'Its knowledge ends in June 2026, so give it documentation for newer library versions in the prompt. The authors prepare quantized variants for NVIDIA and Apple Silicon separately.',
    ],
  },
  gigaedge: {
    ru: [
      'Внутри 129,3 миллиона параметров и 18 слоёв: 15 смотрят только на последние 128 токенов, 3 видят весь запрос. Четыре дополнительные головы угадывают следующие токены заранее, с ними всего 160,1 миллиона. Контекст 4096 токенов, в демо от разработчика используется 3072.',
      'Словарь урезали со 128 тысяч до 8448 токенов под задачи умного дома, поэтому для разговоров на свободные темы модель не годится. Её место на хабе умного дома, где нужно понять фразу вроде «выключи свет на кухне и поставь чайник» без отправки в облако.',
    ],
    en: [
      'It has 129.3 million parameters and 18 layers: 15 look only at the last 128 tokens and 3 see the whole request. Four extra heads predict the next tokens ahead, 160.1 million with them. The context is 4096 tokens, and the demo of the developer uses 3072.',
      'The vocabulary was pruned from 128 thousand to 8448 tokens for smart home tasks, so it is not for open conversation. Its place is a smart home hub that has to understand a spoken command without sending it to the cloud.',
    ],
  },
  neutrino: {
    ru: [
      'Модель рассуждает, повторно прогоняя данные через одни и те же слои, поэтому параметров у неё на 26 миллиардов, а весит она как маленькая. Есть отдельные файлы для Mac на чипах Apple и для видеокарт NVIDIA от поколения Turing. На карте с 8 ГБ помещается около 12 тысяч токенов контекста, на 16 ГБ и больше все 131 тысяча.',
      'Ставится командой pip install fermion-research, запускается командой fermion chat neutrino-2. В llama.cpp и Ollama эти веса не открыть, это нужно учесть, если у вас уже настроен свой сервер. Проценты сохранённой точности посчитаны самими авторами; на своих задачах, особенно на следовании инструкциям, проверьте отдельно: там отставание самое заметное.',
    ],
    en: [
      'The model reasons by running data through the same layers again, so it counts 26 billion parameters while weighing like a small one. There are separate files for Apple Silicon Macs and for NVIDIA GPUs from the Turing generation up. An 8 GB card holds about 12 thousand tokens of context, 16 GB or more holds the full 131 thousand.',
      'It installs with pip install fermion-research and runs with fermion chat neutrino-2. These weights do not open in llama.cpp or Ollama, which matters if you already run your own server. The retained-accuracy figures come from the authors; check instruction following on your own tasks, where the gap is widest.',
    ],
  },
  'sage-ncp': {
    ru: [
      'Выложено несколько чекпоинтов на одной архитектуре: Base для продолжения текста, Instruct для чата, математики и кода, Agent для многошаговых задач с инструментами и Blender для генерации 3D-скриптов. Instruct и Agent держат до 262 тысяч токенов контекста, Base только 8 тысяч.',
      'По замерам авторов основа декодирует в 2,6 раза быстрее Qwen3.5-9B на длинных запросах. При этом по математике Instruct уступает Qwen3.5-9B: 76,9 против 87,0 на AIME 2026. Брать стоит, если важны скорость на длинном контексте и свободная лицензия, и проверить качество на своих примерах.',
    ],
    en: [
      'Several checkpoints share one architecture: Base for text completion, Instruct for chat, math and code, Agent for multi-step tasks with tools and Blender for 3D scripts. Instruct and Agent take up to 262 thousand tokens of context, Base only 8 thousand.',
      'By the measurements of the authors the base model decodes 2.6 times faster than Qwen3.5-9B on long requests. In math Instruct trails Qwen3.5-9B: 76.9 against 87.0 on AIME 2026. Choose it when speed on long context and a permissive license matter, and check quality on your own examples.',
    ],
  },
  'omni-duplex': {
    ru: [
      'Обычные голосовые боты работают по очереди: дослушали, распознали, ответили. Здесь модель слушает и говорит одновременно, поэтому её можно перебить на полуслове. Устроена из двух частей: одна отвечает за речь, другая за смысл, и языковую модель во второй части разработчики обещают менять без переобучения речевой.',
      'Заявлены копирование голоса по образцу, настройка манеры разговора подсказкой и подключение инструментов, в том числе по MCP. В репозитории пока стоит пометка, что полный выпуск впереди. Для рабочего проекта компании модель не подойдёт из-за некоммерческой лицензии, присмотреться стоит как к образцу того, что уже умеет открытая русская речь.',
    ],
    en: [
      'Usual voice bots take turns: listen, recognise, answer. This model listens and speaks at once, so you can cut it off mid-sentence. It has two parts, one for speech and one for meaning, and the developers promise that the language model in the second part can be swapped without retraining the speech one.',
      'Stated features include voice cloning from a sample, a speaking style set by a system prompt and tool connections, MCP included. The repository still says the full release is ahead. The non-commercial license rules it out for a company product, but it shows what open Russian speech can already do.',
    ],
  },
  'longtail-tts': {
    ru: [
      'Японские синтезаторы речи часто спотыкаются на редких сочетаниях иероглифов и словах, которые читаются по-разному в зависимости от смысла. Эту модель дообучили именно на такие случаи: ей достаточно обычного текста, без подписей с произношением.',
      'Работает на Linux с видеокартой NVIDIA. Код запуска открыт под MIT, но на веса, встроенный голос и на полученные записи коммерческих прав он не даёт.',
    ],
    en: [
      'Japanese speech synthesis often stumbles on rare kanji compounds and on words read differently depending on meaning. This model was tuned for exactly those cases: plain text is enough, with no pronunciation marks.',
      'It runs on Linux with an NVIDIA GPU. The inference code is open under MIT, but that grants no commercial rights to the weights, the built-in voice or the audio you generate.',
    ],
  },
  alderson: {
    ru: [
      'Модель ведёт по каждому пользователю, адресу или машине короткую память в 2 КБ и оценивает новое событие с учётом того, что было раньше. Есть готовый сервис на Rust, который ставится рядом с вашим приложением, и вариант на Python.',
      'По замерам авторов ложных срабатываний на обычной активности нет, но часть атак она пропускает: на потоке событий облака поймано 65%. Поэтому это дополнительный фильтр рядом с имеющейся защитой, а не замена ей.',
    ],
    en: [
      'The model keeps a short 2 KB memory for each user, address or machine and judges a new event in light of what came before. There is a ready Rust service that sits next to your application and a Python option.',
      'By the measurements of the authors it raises no false alarms on normal activity, yet it misses some attacks: on the cloud event stream it caught 65%. Treat it as an extra filter next to your existing defences, not a replacement.',
    ],
  },
};
