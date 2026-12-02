# -*- coding: utf-8 -*-
"""Verbatim exchanges from the working chat (claude.ai chat 38db369c...). Texts are copied without edits.
Only formatting differs from the chat: tool-call blocks of long scripts are summarised in [brackets] where marked; emoji status icons are written out as words in the PDF."""
EX = []

EX.append(dict(
 id='EX-1', title='First prompt: build the site (the saved initial prompt)', date_note='first message of the chat; chat turn 0-1',
 purpose='Generate the first version of the whole website from one master prompt.',
 context='Role description, creative concept, visual rules, three languages, accessibility, file structure. The full text is in `00_initial_prompt.txt` (12,244 characters) and is reproduced in the PDF.',
 prompt_file='00_initial_prompt.txt',
 response_file='ex1_response_final.txt',
 response_note='The assistant first wrote a plan, created tasks and then ran about 100 tool calls (installing packages, writing about 60 files, building, testing in a browser). The chat export is 224,704 characters, so those tool calls are NOT reproduced here. Below is the complete final message that the assistant wrote to the user after all work. The full log is in the chat history on claude.ai.',
 evaluation='Useful: a working three-language skeleton with 3D scene and fallback. Weak: no real personal facts (correct, but the site was only a prototype), no requirements document yet, fonts without Cyrillic were found and replaced. I did not trust the claim "all checks passed": later, a second review (EX-3) found gaps, and EX-8 shows three bugs found by re-testing.'))

EX.append(dict(
 id='EX-2', title='Reading the assignment slides', date_note='chat turns 6-7',
 purpose='Extract the assignment requirements from 12 photographs of the teacher slides and decide what they mean for the site.',
 context='The user uploaded photographs of slides (images, no text).',
 prompt='[12 photographs of assignment slides; no typed text]',
 response='''Получил ещё 12 слайдов: описание задания, требования к проекту и начало **T1**. Проект пока не менял.

**Главное из новых слайдов**
- Нужно сделать и опубликовать **оригинальный** личный сайт, задокументировав весь процесс: требования, дизайн, код, тесты, ревью и запуск.
- Обязательны казахский, русский и английский, всё должно работать на компьютере и телефоне.
- Работа индивидуальная. Вы отвечаете за каждое решение, утверждение и строку кода. **За одинаковые или очень похожие сайты не сдают курс оба автора.**
- Хостинг и бесплатный поддомен берутся на InfinityFree, например `ВашStudentID.freedev.app`. Покупать ничего не нужно.
- Можно использовать любой CSS-фреймворк. Анимации приветствуются.
- Вход по паролю необязателен, но декоративный логин без настоящей защиты не засчитывается. Приватные фото можно хранить только в закрытой части.
- **T1:** до генерации кода описать аудиторию, цели пользователей, объём, ограничения, риски и исключения. Нужно минимум **8 функциональных и 6 нефункциональных** требований.

**Что это значит для нашего сайта**
- **Информация о вас.** Нужны КБТУ, специальность, школа, интересы, достижения, пройденные предметы, внеучебная деятельность и планы. Сейчас вместо личных данных заглушки, а под часть этих пунктов, возможно, понадобятся новые блоки.
- **Что не публиковать:** личные идентификаторы, домашний адрес, телефон, оценки и документы.
- **Языки и телефоны.** Три языка уже есть, но переводы вы должны проверить сами. Мобильную версию я проверял только в эмуляции, не на настоящем телефоне.
- **Порядок работы.** Первая версия сайта сделана раньше этого документа с требованиями, поэтому задним числом оформлять его не стоит. Честный вариант: указать, что был прототип по вашему первому промпту, затем составить требования и доработать сайт по ним. Уточните у преподавателя, подходит ли это и засчитывается ли работа в этом чате как vibe coding.
- **Оригинальность.** Не передавайте другим свой промпт и архив сайта.

**Что дослать, если есть**
- продолжения **T1**, **#06** и **#08**;
- остальные слайды **#05**, если они были;
- слайды про файлы сдачи **01** и **02**;
- критерии оценки и дедлайн.

Если это все слайды, напишите «это всё». Тогда составлю чек-лист: что уже есть, что доделать мне и что можете сделать только вы. Можно заодно прислать данные о себе из первого пункта, только то, что готовы опубликовать.''',
 evaluation='Accepted: the list of required content and the advice not to back-date documents. Corrected later: the answer said a deadline was missing; it was found in the official PDF (6 December 2026) in a later session. The advice to ask the teacher whether vibe-coding in this chat counts is still open: the owner should ask.'))

EX.append(dict(
 id='EX-3', title='Compliance review of the site against the assignment', date_note='chat turns 9-10',
 purpose='Agent review: compare the project files with the slides and list what is missing.',
 context='User asked whether what had been built matched the assignment. The assistant checked files, content and build with commands (one shell command shown below as a tool call).',
 prompt='то что мы сделали соответстует ли',
 response='''Сверю проект с требованиями по самим файлам, а не по памяти.

[tool calls: TaskCreate; Bash: list project files, grep for placeholders and topics, check charset/lang, run `npm run build` and `npm audit --omit=dev`; TaskUpdate]

**Пока не полностью.** Сам сайт подходит как основа, но в нём нет ваших данных, он не опубликован, а большей части документов для сдачи ещё нет. Это сверка с теми слайдами, что вы прислали. Сейчас проект собирается, а проверка рабочих зависимостей (`npm audit`) не нашла уязвимостей.

| Требование | Статус | Чего не хватает |
|---|---|---|
| Три языка | [жёлтый: в основном есть] | Вашей проверки русского и казахского, проверки на опубликованном сайте |
| Компьютер и телефон | [жёлтый: частично проверено] | Настоящего телефона. Из браузеров проверен только Chromium |
| Анимации | [зелёный: есть] | |
| Логин (необязателен) | [зелёный: не делали] | Не публиковать приватные фото |
| КБТУ, специальность, интересы | [жёлтый: нет ваших данных] | Образование и интересы пока заполнены заглушками |
| Школа, предметы, достижения, внеучебная деятельность, планы | [красный: не готово] | Данных нет. Отдельных блоков для предметов, внеучебной деятельности и планов не нашёл, для достижений тоже |
| Нет заглушек и выдуманных утверждений (#04) | [красный: не выполнено] | Заглушки есть во всех трёх языках. Черновые тексты от первого лица нужно подтвердить или переписать |
| Требования и Agile-план (T1) | [красный: нет] | Остальную часть T1 я ещё не видел |
| Контент и приватность (#02) | [красный: нет] | Списка материалов с источниками и владельцами, оценки рисков. Способ связи есть, но контакты пустые |
| Дизайн и UML (#03) | [жёлтый: мало] | В README есть заметки о структуре и дизайне. Нет карты сайта, макетов, двух UML-диаграмм, описания решений с компромиссами и списка лицензий |
| Репозиторий (#04) | [жёлтый: частично] | README есть. Нет Git, истории коммитов, `AGENTS.md`, сохранённых первого промпта и первой версии |
| Тесты (#06) | [жёлтый: частично] | Проверки запускались, но их скрипты лежат вне проекта. Нет таблицы «требование → тест → результат» |
| AI-процесс и ревью (#07) | [красный: не оформлено] | 6 обменов, ревью и разбора принятых, исправленных и отклонённых советов |
| InfinityFree (#08) | [красный: не опубликован] | Аккаунта (по нашей работе), загрузки и проверки по HTTPS. Для прямых ссылок, скорее всего, понадобится `.htaccess` |
| Файлы сдачи | [красный: нет] | `03_AI_Evidence.pdf` и `04_Demo.txt`. Требования к 01 и 02 я не видел |

**Что могу сделать я:** добавить недостающие блоки и `.htaccess`, настроить Git, написать `AGENTS.md`, подготовить черновики требований, диаграмм и макетов, оформить тесты и провести ревью кода.

**Что должны сделать вы:**
- дать правдивые данные о себе и проверить переводы;
- создать аккаунт InfinityFree и ввести пароли;
- проверить сайт на своём телефоне;
- самой проверить выводы ревью и решить, какие советы принять, исправить или отклонить;
- разобраться в коде и решениях, потому что отвечать за них будете вы.

**Важно:** первую версию и прошлые коммиты нельзя воссоздавать задним числом и выдавать за настоящие. Git начнём с нынешнего состояния и честно это укажем. Ответы для `03_AI_Evidence.pdf` тоже должны быть настоящими и полными.

**Следующий шаг:** пришлите то из этого, что готовы опубликовать:
1. специальность в КБТУ и годы учёбы;
2. школа;
3. пройденные предметы без оценок;
4. интересы, достижения и внеучебная деятельность;
5. планы на будущее;
6. настоящие проекты, если есть;
7. email для связи и ссылки на GitHub и LinkedIn.

Пока ждём данные, могу начать с блоков, Git и `AGENTS.md`. Если согласны, напишите «начинай».''',
 evaluation='Accepted and used as the work plan: the gap list led to the privacy statement, tests, documents and this evidence. The review is by the same assistant that built the site, so it is not independent; the owner should repeat it with a fresh session or a person.'))

EX.append(dict(
 id='EX-4', title='Removing repeated information (design references)', date_note='chat turns 60-64',
 purpose='Use the teacher\'s two example sites to decide what belongs on which page.',
 context='The owner pointed to the example sites on the slides. The assistant looked at the slides again and proposed a content plan; the owner asked for an explanation; then approved. Three prompts, two long answers.',
 prompt='individual study я же те скидывала такие там требования вот так пример сайта же есть там какие инф есть посмотри',
 response='''Посмотрю ваши слайды ещё раз, чтобы найти пример сайта и список информации.

[tool calls: list uploads; build contact sheets from the slide photos; read four sheets; crop two example sites; read both crops]

Нашёл два примера: сайты Mihail Eric и Lex Fridman. Посмотрю их крупнее.

Посмотрел оба примера, они на слайдах про Design references. В них очень мало информации, и **каждый факт написан один раз**.

**Mihail Eric:**
- фото, имя и одна строка о том, кто он: инженер, исследователь, преподаватель;
- меню из трёх пунктов: блог, проекты, преподавание;
- иконки соцсетей;
- 3–4 коротких абзаца о том, где работает, чему учит и как с ним связаться.

**Lex Fridman:**
- фото и короткие списки интересов (научные и интересы подкаста);
- одна строка «Beyond the above, I also enjoy»: гитара, пианино, джиу-джитсу;
- «Contact me» и «Connect» со ссылками;
- список публикаций.

Преподаватель написал на слайде, на что смотреть: простая навигация, группировка тем и прямые ссылки на работу и интересы. Кроме того, должно быть коротко и понятно, кто вы.

**Что это значит для вашего сайта.** Книги, спорт, бокс, прогулки, друзья и языки у нас повторяются в 2–3 местах. В примерах интересы стоят **в одном месте**, а остальные разделы про работу. Поэтому я бы сделал так:
- **«Обо мне»:** кто вы, КБТУ, 3 курс, специальность, ценности, предметы и планы. Увлечения убрать.
- **«Исследование»:** только то, что связано с учёбой и навыками. Книги убрать, а языки оставить в одном месте.
- **«За пределами»:** все интересы. Книги, спорт и бокс, прогулки и друзья, языки здесь и только здесь.
- **Контакты:** LinkedIn и GitHub, как у них «Connect».

Новых фактов о вас придумывать я не буду. Если захотите добавить что-то в «За пределами» (кино, музыка, путешествия, хобби), напишите. Если нет, скажите **«делай»**. Тогда я уберу повторы во всех трёх языках, проверю сайт и пришлю обновлённый архив.''',
 followups=[
  ('как ты собираешься делать не поняла','''Объясню проще, на примере книг.

**Сейчас** про книги написано в трёх местах:
1. «Обо мне»: «Люблю читать книги разных жанров…» и в ценностях «и на страницах книг».
2. «Исследование»: «Книги разных жанров».
3. «За пределами»: тема «Книги».

**Сделаю так.** Про книги останется только в «За пределами», в теме «Книги». Из двух других мест я это уберу.

То же самое со спортом, боксом, прогулками, друзьями и языками. Каждое будет **в одном месте**:

| Что | Где останется |
|---|---|
| Кто вы, КБТУ, 3 курс, специальность | «Обо мне» |
| Ценности, предметы, планы | «Обо мне» |
| Технологии, информационные системы, решение задач | «Исследование» |
| Языки | «За пределами», тема «Языки» |
| Книги | «За пределами», тема «Книги» |
| Спорт и бокс | «За пределами», тема «Спорт и бокс» |
| Прогулки и друзья | «За пределами», тема «Свободное время» |

**В «Обо мне»** вступление станет короче: «Меня зовут Асем. Я студентка третьего курса КБТУ, специальность «Информационные системы»». Предложение про книги, спорт и друзей уйдёт оттуда.

**В «Исследовании»** уберу тему «Учёба и языки» и поле «Книги». Останутся только темы, связанные с профессией.

Всё это я сделаю сразу на трёх языках, проверю и пришлю новую ссылку и архив.

Ничего нового про вас я не добавляю, только убираю повторы. Если согласны, напишите **«делай»**.'''),
  ('делай','[assistant carried out the change: tool calls only, no separate text reply in this export]')],
 evaluation='Accepted (the plan, after the owner asked for a simpler explanation). Corrected by the owner: the first answer was unclear; the second used one example. The idea "each fact once" was mine, justified by the teacher\'s examples; the owner approved it. Risk: the plan removed "Books" from Exploration; the owner confirmed.'))

EX.append(dict(
 id='EX-5', title='Review of small defects and weak texts', date_note='chat turns 80-81',
 purpose='Ask the assistant to find more small problems on its own and to propose better wording, without changing anything.',
 context='After the owner noticed that the assistant itself saw small details, she asked for a full look. The assistant opened every page on desktop, read the text and screenshots, and listed findings.',
 prompt='оказывается ты и сам видишь какие то такие мелкие моменты которые надо исправить посмотри есть ли еще такие и скажи мне  и есть ли тексты которые лучше изменить на что то более круче тоже скажи',
 response='''Пройду по сайту глазами и прочитаю все тексты. Ничего менять не буду, только соберу список.

[tool calls: Playwright script taking screenshots and printing page text for 9 pages at desktop and phone width; read 4 screenshots; a second script to check the Projects card]

Сначала проверю одну подозрительную вещь на странице «Проекты», чтобы не сказать лишнего.

Я прошёл по компьютерной версии всех страниц, кроме 3D-карты «Исследовать». Телефон в этот раз не смотрел, и на настоящем телефоне сайт пока не проверен. Ничего не менял, это только список.

## Мелкие недочёты

1. **Девиз и ценности повторяют друг друга.** В девизе «Любопытство. Самостоятельность.», а в ценностях сразу ниже «Любознательность» и «Независимость». Это тот же повтор, о котором вы говорили. Предлагаю заменить девиз на то, чего нет в ценностях, либо переименовать ценности.
2. **«Третий курс» написано дважды.** В «Знакомстве» и в «Образовании» («Сейчас я учусь на третьем курсе. Выпуск ожидается в 2028 году»). Годы 2024–2028 уже стоят рядом, так что вторую строку можно убрать.
3. **В «Интересах» формулировка «Инструменты и системы и то, как они меняют возможности людей»** звучит неуклюже из-за двойного «и». Лучше: «Инструменты и системы, которые расширяют возможности людей».
4. **В «Интересах» у тем «Творческое мышление» и «Учёба и языки» осталось мало текста** после того, как мы убрали повторы. Там только одна строка описания, и рядом с «Технологиями» они выглядят пустоватыми.
5. **Надпись «Выберите точку на карте.»** мелкая и висит отдельно, далеко от самой карты. Её можно поставить прямо над картой.
6. **Меню поверх 3D-фигур.** На некоторых страницах пункт «Контакты» пересекается с линиями фигур, и читать его труднее. Можно сделать фон шапки чуть плотнее.
7. **Ценности на странице «Обо мне» набраны очень мелко.** Заголовки крупные, а сам текст в карточках маленький, особенно на широком экране.
8. **Список «Пройденных предметов» длинный.** Это 20 с лишним строк подряд, и «Физическая культура» с «Историей Казахстана» ничего не говорят о вас как о специалисте. Его можно сделать сворачиваемым или оставить только профильные предметы.
9. **Страница «Проекты» при быстрой прокрутке** сначала показывает пустое место, пока карточка плавно появляется. Это не ошибка: карточка FilmSpace появляется нормально. Но пустота заметна, и анимацию можно ускорить.

## Тексты, которые можно сделать сильнее

- **Главная, «Я Асем. Это пространство, где встречаются идеи, опыт, интересы и возможности».** Общие слова, которые подошли бы любому. Лучше: «Я Асем, студентка КБТУ, информационные системы. Здесь мои учёба, проекты и интересы».
- **«Интересы», вступление:** «Это карта любознательности, а не заявление об экспертности». Честно, но начинается с отрицания. Лучше: «Области, в которых я учусь и которые мне интересны».
- **«За пределами»:** три темы начинаются одинаково («Мне нравится…», «С удовольствием…», «Люблю…»). Можно разнообразить, не меняя фактов, например: «Книги разных жанров: люблю открывать новое».
- **«Контакты»:** «Идеи, вопросы и предложения приветствуются» звучит как шаблон. Лучше: «Напишите мне в LinkedIn или загляните в GitHub».
- **Ценности:** «Независимость» и «Развитие» самые общие. Их можно связать с тем, что вы делали, например «Независимость: сама разбираюсь в новом материале и довожу работу до конца».
- **«Путь», подпись «Верхние ступени ещё в чертежах».** Красиво, но непонятно новому человеку. Лучше: «Дальше будет больше».
- **Стажировка в Biometric Vision** выглядит самой тонкой записью: только название. Любая фактическая деталь усилила бы её (срок или чем занимались), но придумывать её я не буду.

## Что я бы сделал в первую очередь
1. Убрать повтор девиза и ценностей (п. 1).
2. Переписать вступление на главной.
3. Исправить «Интересы»: п. 3, 4, 5.

Скажите номера, и я сделаю. Тексты на английском и казахском сделаю по смыслу и дам вам проверить казахский.''',
 evaluation='Accepted and applied afterwards: removing the motto that repeated the values (it was taken off the home page), and the rewritten Contacts line ("Write to me on LinkedIn or look at GitHub"). Corrected: for the home intro the assistant proposed wording starting with "Я Асем"; the owner did not like it and chose to keep the phrase without it. Not applied: item 8 (shorten or fold the subject list): the list stays complete because the brief asks for the completed subjects. Caution: the suggestion to tie "Independence" to what the owner did would add a claim about her, so it was not used without her facts.'))

EX.append(dict(
 id='EX-6', title='Wording of room captions', date_note='chat turns 100-102',
 purpose='Improve a caption that sounded awkward and make the captions consistent.',
 context='The owner pointed at the caption under the "About" room.',
 prompt='надпись Кто здесь.... как можем изменить',
 response='''Это подпись под названием зала, и она звучит неловко: «этого человека» — взгляд со стороны, как в анкете. На сайте от первого лица лучше писать «я».

**Варианты:**
1. «Кто я, чему учусь и к чему иду.»
2. «Познакомимся: кто я и что для меня важно.»
3. «Немного обо мне: учёба, ценности и планы.»
4. «Обо мне, моей учёбе и планах.»

Мой выбор: **№1**. Она короткая, звучит как вы и перечисляет то, что правда есть в зале: учёба, ценности и планы.

Заодно можно подправить подписи к другим залам, чтобы все звучали в одном стиле. Сейчас они такие:
- **Интересы:** «Интересы и области обучения на орбитах.» (непонятные «орбиты»). Лучше: «Что мне интересно и чему я учусь.»
- **Проекты:** «Работы: от задачи до результата.» Хорошо, можно оставить.
- **Путь:** «Пройденные ступени.» Лучше: «Мой путь: учёба, стажировка, проекты.»
- **За пределами:** «Жизнь за пределами работы.» Лучше: «Языки, книги, спорт и свободное время.»
- **Контакты:** «Начать разговор.» Хорошо, можно оставить.

Скажите номер для «Обо мне» и нужно ли переписать остальные подписи, как предложил. Я поменяю на трёх языках.''',
 followups=[('давай 1 варинат также интересы и путь измени','''[tool call: one Python script replacing the captions in the three language files, then build, content test, accessibility test, preview build, publish, send archive]

Подписи залов заменены на русском, английском и казахском:
- **Обо мне:** «Кто я, чему учусь и к чему иду.»
- **Интересы:** «Что мне интересно и чему я учусь.»
- **Путь:** «Мой путь: учёба, стажировка, проекты.»

Они показаны на главной и в меню. Тесты на 54 страницах прошли, проверка доступности без нарушений. Казахский вариант проверьте сами: «Мен кіммін, нені оқимын және қайда бара жатырмын.»

**Обновите страницу** по [ссылке](https://claude.ai/artifact/9eTSBmd33rim7jXNEy4huK). Архив тоже отправлен.

Подписи «За пределами» и «Контакты» я не трогал. Для «За пределами» предлагал «Языки, книги, спорт и свободное время.», напишите, если нужно.

Всё ещё жду от вас три решения:
1. Вступление на главной (варианты 1–4 выше, мой выбор №2).
2. Логотип и шапка: п. 1 и 2 из моего последнего списка (увеличить значок «А», сделать шапку плотнее).
3. Что вы имели в виду про шапку, если не это.''')],
 evaluation='Accepted: option 1 for About, and the new captions for Exploration and Journey. Not applied (waiting for the owner): captions for Beyond. Note: the assistant wrote the Kazakh wording itself and asked the owner to check it; a native speaker has not reviewed it yet.'))

EX.append(dict(
 id='EX-7', title='Rewording the education card; internship duties from the owner', date_note='chat turns 104-106',
 purpose='Rephrase a stiff sentence; then replace a thin internship entry with facts supplied by the owner.',
 context='Owner showed the education card and asked to rephrase it.',
 prompt='Это можем чуть по друому перефразировать',
 response='''Это раскрытая карточка «Информационные системы» в «Пути». Фраза «Выпуск ожидается» звучит канцелярски, а «Сейчас я учусь на третьем курсе» повторяет слово «учусь» из заголовка карточки.

**Варианты:**
1. «Я на третьем курсе. Планирую выпуститься в 2028 году.»
2. «Третий курс. Выпуск — в 2028 году.»
3. «Сейчас я на третьем курсе, закончу бакалавриат в 2028 году.»
4. «Учусь на третьем курсе, до выпуска остаётся чуть больше года.»

Мой выбор: **№1**. Он звучит как живая речь, а слово «планирую» честнее, чем «ожидается»: выпуск зависит от вас, а не от обстоятельств. №4 я бы не брал: «чуть больше года» устареет через несколько месяцев, а сайт будет висеть дольше.

Заодно можно заменить эту фразу на что-то содержательнее, чем даты, которые и так видны на карточке («2024–2028»). Но новых фактов я придумывать не буду. Если хотите, пришлите, что бы вы сюда добавили, например про выбранные курсы или направление.

Скажите номер, и я поменяю на трёх языках (EN: «I am in my third year and plan to graduate in 2028.», KZ: «Үшінші курстамын, 2028 жылы бітіруді жоспарлап отырмын.»).''',
 followups=[('Обязанности: (list of six duties of the data-labelling internship, written by the owner in Russian, ending) … вот в стажировке какие обязанности были','[the owner\'s message is a list of her own internship duties; the assistant used it to write the "Biometric Vision" entry in three languages. Not reproduced here: tool calls only.]')],
 evaluation='Accepted idea (avoid officialese, no facts that go stale). Pending: the owner has not chosen a number. The internship duties come from the owner, not from the AI, which satisfies the rule "never invent personal facts".'))

EX.append(dict(
 id='EX-8', title='Re-testing every button: three bugs found', date_note='chat turns 2-3',
 purpose='Ask the assistant to re-check all buttons and functions; it wrote a 120-check script and fixed the bugs it found.',
 context='The owner asked for a full re-check. The assistant wrote and ran a Playwright script (about 250 lines, saved in the chat), found three bugs, fixed them, and re-ran all suites.',
 prompt='так что у нач оставлось опять вс перпроверь вес лм кнопки все ли функции работают',
 response_ref='EX-8 response: final message only; the long test script and the code patch are in the chat history.',
 response='''Проверю всё заново. В прошлый раз тесты прошли, но нажимали не каждую кнопку. Теперь пройду по всем кнопкам и ссылкам, с включённым 3D, на компьютере и в режиме телефона. В конце напишу, что ещё осталось сделать.

[tool calls: 3 tasks; rebuild; a copy of the project with TEST-ONLY contacts and links to exercise code paths that are inactive with empty settings; installing Firefox/WebKit (failed in this environment); the script /tmp/full.py with about 120 checks in four groups; a separate Back-button test; three code patches (App.tsx entrance/Back handling, scroll-to-top on every navigation, removing ?lang= from the address on language switch); rebuild; reruns of all suites; zip, clean install from the zip, preview rebuild and publishing]

Все наборы тестов проходят. Теперь обновляю архив, проверяю чистую установку из него и пересобираю превью.

Я всё перепроверил, нашёл три ошибки и исправил их. [Превью](https://claude.ai/artifact/9eTSBmd33rim7jXNEy4huK) и `assem-source.zip` обновлены. Прошлые 48 тестов эти ошибки пропустили, потому что проверяли не все кнопки и сценарии.

## Что было сломано

| Проблема | Сейчас |
|---|---|
| После прокрутки логотип, «Home» в меню и ссылка на текущий раздел не возвращали наверх | исправлено |
| Если повторно открыть вход с главной и нажать «Назад», вход не закрывался | исправлено |
| После перехода по ссылке `?lang=ru` и смены языка обновление страницы возвращало русский | исправлено |

## Что проверено после исправлений
Все проверки в Chromium после исправлений прошли, ошибок в консоли в прогонах кнопок не было:
- **Кнопки и функции:** меню, вход, прокрутка по залам, фильтры и этапы пути, интересы, темы раздела «За пределами», проекты и переходы между страницами.
- **3D:** клик по каждому из шести объектов и их табличкам, поворот, масштаб, сброс, клавиатура, колесо мыши и скрытый сюрприз.
- **Режим телефона (эмуляция):** меню, язык, тема, прогулка по залам, касание 3D-объекта и масштаб двумя пальцами.
- **Контакты и внешние ссылки:** почта, копирование адреса и открытие ссылок в новой вкладке. Я проверял их на отдельной копии с тестовыми адресами, в вашем архиве их нет.
- **Остальное:** повторно прошли прежние 48 тестов и автоматическая проверка доступности (без 3D). Проект из архива устанавливается и собирается.

Это 120 проверок кнопок и функций, прежние 48 тестов и отдельная проверка кнопки «Назад».

## Что осталось сделать

**Ваши данные** (сейчас на сайте заполнители, а пока контактов и ссылок нет, вместо кнопок написано «Not added yet»; это не поломка):
1. Почта, LinkedIn, GitHub и другие соцсети.
2. Рассказ о себе, ценности и образование.
3. Проекты: описания, ваша роль, технологии, обложки и ссылки.
4. Этапы пути с датами.
5. Интересы и раздел «За пределами».

**Перед запуском:**
1. Проверить русский и казахский тексты, особенно казахский, и написание имени: **Асем / Әсем**.
2. Открыть сайт на настоящем телефоне, в Safari и Firefox. Firefox и WebKit (основа Safari) здесь установить не удалось.
3. Проверить плавность 3D на реальных устройствах и работу с программой чтения с экрана.
4. Пощёлкать опубликованное превью: тестировал я локальные сборки, а не саму опубликованную страницу.
5. Разместить сайт на хостинге и подключить домен (инструкция по хостингу есть в README), затем добавить картинку для соцсетей.

Начать проще всего с данных. Пришлите короткий рассказ о себе, контакты и хотя бы один проект, можно в свободной форме на русском. Я оформлю их на трёх языках и добавлю на сайт.''',
 evaluation='Accepted: all three fixes (they are real behaviours that I could reproduce). Useful lesson: the first 48 tests passed while real bugs existed, so "all tests pass" is not proof; this is why the final suite checks more behaviours (T-01..T-21) and still lists what it does NOT cover (real phone, Safari, Firefox, screen reader). Corrected: the assistant wrote that the site "needs your data"; since then the owner has supplied it.'))
