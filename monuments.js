// Barnaul monuments: source-linked historical entries and local artwork.
(()=>{ const entries=[
  {
    "name": "Памятник Н. М. Ядринцеву",
    "category": "Памятник",
    "address": "Нагорный парк, бывшее Нагорное кладбище",
    "url": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html",
    "detail": "Надгробный памятник исследователю Сибири и публицисту.",
    "history": "Первый памятник установили в 1904 году; позднее скульптуру восстановили.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  {
    "name": "Памятник В. К. Штильке",
    "category": "Памятник",
    "address": "Нагорный парк, бывшее Нагорное кладбище",
    "url": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html",
    "detail": "Памятное место просветителя и общественного деятеля.",
    "history": "Штильке содействовал развитию начального образования в Барнауле.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  {
    "name": "Памятный знак К. Д. Фролову в Нагорном парке",
    "category": "Памятник",
    "address": "Нагорный парк, рядом с храмом Иоанна Предтечи",
    "url": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html",
    "detail": "Знак в память о горном инженере и изобретателе.",
    "history": "Козьма Фролов был выдающимся специалистом по гидротехническим устройствам горных предприятий.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  {
    "name": "Памятник Ф. В. Геблеру",
    "category": "Памятник",
    "address": "Нагорный парк, бывшее Нагорное кладбище",
    "url": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html",
    "detail": "Место памяти врача и исследователя природы Алтая.",
    "history": "Геблер изучал природное богатство края и работал врачом.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  {
    "name": "Памятник В. И. Ленину на площади Советов",
    "category": "Памятник",
    "address": "площадь Советов",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Памятник советской эпохи на центральной площади города.",
    "history": "Установлен в 1967 году; авторы проекта — И. Д. Бродский и В. В. Казаринов.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Памятник В. И. Ленину на улице Анатолия",
    "category": "Памятник",
    "address": "проспект Ленина / ул. Анатолия",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Отдельный памятник советской эпохи в историческом центре.",
    "history": "Поставлен в 1937 году, автор проекта постамента — А. В. Баранский.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Памятник целиннику",
    "category": "Памятник",
    "address": "ул. Антона Петрова, сквер Целинников",
    "url": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-obektov-kulturnogo-naslediya-pamyatnikov-istorii-i-kultury-raspolozhennykh-na-territorii-go.html",
    "detail": "Монумент, посвящённый освоению целинных земель.",
    "history": "Памятник связан с историей сельскохозяйственного освоения Алтая.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-obektov-kulturnogo-naslediya-pamyatnikov-istorii-i-kultury-raspolozhennykh-na-territorii-go.html"
  },
  {
    "name": "Бюст Киры Баева",
    "category": "Памятник",
    "address": "площадь Текстильщиков",
    "url": "https://www.amic.ru/news/pamyatniki-monumentalnogo-iskusstva-barnaula-spisok-84143",
    "detail": "Памятник юному участнику Гражданской войны.",
    "history": "Бюст установлен в 1970 году; авторы — П. Л. Миронов и В. Э. Остен-Сакен.",
    "historySource": "https://www.amic.ru/news/pamyatniki-monumentalnogo-iskusstva-barnaula-spisok-84143"
  },
  {
    "name": "Памятный знак Ф. Э. Дзержинскому",
    "category": "Памятник",
    "address": "проспект Ленина, 30",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Памятный знак историческому деятелю советской эпохи.",
    "history": "В 2000-е годы памятник перенесли к зданию на проспекте Ленина.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Бюст М. А. Лисавенко",
    "category": "Памятник",
    "address": "у главного корпуса Алтайского государственного аграрного университета",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Памятный бюст учёному-садоводу.",
    "history": "Лисавенко связан с развитием сибирского садоводства.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Бюст Е. М. Мамонтова",
    "category": "Памятник",
    "address": "проспект Ленина / ул. Льва Толстого",
    "url": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-obektov-kulturnogo-naslediya-pamyatnikov-istorii-i-kultury-raspolozhennykh-na-territorii-go.html",
    "detail": "Памятный знак участнику Гражданской войны.",
    "history": "В официальном перечне он указан в пределах проспекта Ленина между улицами Льва Толстого и Ползунова.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-obektov-kulturnogo-naslediya-pamyatnikov-istorii-i-kultury-raspolozhennykh-na-territorii-go.html"
  },
  {
    "name": "Бюст П. А. Плотникова",
    "category": "Памятник",
    "address": "площадь Свободы",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Памятник лётчику, дважды Герою Советского Союза.",
    "history": "Установлен в 1953 году, авторы проекта — В. М. Терзибашьян и Н. Г. Минаев.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Бюст И. В. Присягина",
    "category": "Памятник",
    "address": "проспект Ленина, 66",
    "url": "https://altapress.ru/amp/story/211327",
    "detail": "Памятник одному из руководителей советских органов края.",
    "history": "Бюст открыли в 1983 году.",
    "historySource": "https://altapress.ru/amp/story/211327"
  },
  {
    "name": "Бюст В. Е. Смирнова",
    "category": "Памятник",
    "address": "ул. Кулагина, 28",
    "url": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html",
    "detail": "Памятный бюст Герою Советского Союза.",
    "history": "Включён в городской перечень памятников Великой Отечественной войны.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html"
  },
  {
    "name": "Бюст К. Д. Фролова у техникума",
    "category": "Памятник",
    "address": "проспект Ленина, 145",
    "url": "https://staslandia.ru/pamyatniki/article_post/pamyatniki?scrollto=1",
    "detail": "Бюст инженеру и механику, связанный с историей технического образования.",
    "history": "Открыт в 1987 году. Это отдельный объект, не знак в Нагорном парке.",
    "historySource": "https://staslandia.ru/pamyatniki/article_post/pamyatniki?scrollto=1"
  },
  {
    "name": "Бюст М. К. Цаплина",
    "category": "Памятник",
    "address": "проспект Ленина, у городской администрации",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Памятник участнику революционных событий в Барнауле.",
    "history": "Открыт в ноябре 1977 года.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Сквер павших борцов за социализм",
    "category": "Памятник",
    "address": "проспект Ленина, сквер между планетарием и стадионом «Динамо»",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Мемориальный сквер, связанный с событиями Гражданской войны.",
    "history": "Мемориальный комплекс формировался в течение нескольких десятилетий.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Памятный обелиск в Нагорном парке",
    "category": "Памятник",
    "address": "Нагорный парк",
    "url": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html",
    "detail": "Мемориальный знак, связанный с событиями Гражданской войны.",
    "history": "Обелиск открыт в 1957 году.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  {
    "name": "Самолёт Л-39 на Взлётной",
    "category": "Памятник",
    "address": "ул. Взлётная / ул. Шумакова",
    "url": "https://altai.aif.ru/society/pamyatnik-samolet_v_barnaule_snimut_i_otremontiruyut",
    "detail": "Памятник авиационной истории Барнаула.",
    "history": "Установлен в районе бывшего аэродрома.",
    "historySource": "https://altai.aif.ru/society/pamyatnik-samolet_v_barnaule_snimut_i_otremontiruyut"
  },
  {
    "name": "Самолёт Як-52",
    "category": "Памятник",
    "address": "проспект Ленина, 148",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Выставленный учебный самолёт.",
    "history": "Связан с авиационной подготовкой и историей аэроклуба.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Самолёт Як-28",
    "category": "Памятник",
    "address": "Комсомольский проспект, у бывшего авиационного училища",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Авиационный памятник у территории бывшего училища.",
    "history": "Напоминает о существовавшем в городе авиационном училище.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Самолёт Л-39 в Новосиликатном",
    "category": "Памятник",
    "address": "микрорайон Новосиликатный, сквер на ул. Новосибирской",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Авиационный памятник в Новосиликатном микрорайоне.",
    "history": "Установлен в честь юбилея микрорайона.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Памятник Виктору Цою",
    "category": "Памятник",
    "address": "Социалистический проспект, 126",
    "url": "https://barnaul.press/news/sreda-barnaula-pamyatnik-viktoru-tsoyu.html",
    "detail": "Место памяти музыканта и автора песен.",
    "history": "Открыт в 2010 году.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatnik-viktoru-tsoyu.html"
  },
  {
    "name": "Памятник жертвам политических репрессий",
    "category": "Памятник",
    "address": "площадь Свободы",
    "url": "https://visitaltai.info/where_visit/objects/monuments/pamyatnik-proshchanie-zhertvam-politicheskikh-repressiy-posvyashchaetsya/",
    "detail": "Мемориал в память о жертвах политических репрессий.",
    "history": "Открыт в 2010 году.",
    "historySource": "https://visitaltai.info/where_visit/objects/monuments/pamyatnik-proshchanie-zhertvam-politicheskikh-repressiy-posvyashchaetsya/"
  },
  {
    "name": "Нулевой километр",
    "category": "Памятник",
    "address": "проспект Ленина, площадь Советов",
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Символическая точка отсчёта расстояний.",
    "history": "Городской памятный знак, посвящённый географии края.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  {
    "name": "Паровоз-памятник Л-0186",
    "category": "Памятник",
    "address": "ул. Привокзальная, 14А, территория локомотивного депо",
    "url": "https://goru.travel/place/parovoz-l-0186",
    "detail": "Памятник истории железнодорожного транспорта. Доступ на территорию депо необходимо уточнить.",
    "history": "Паровоз серии Л представлен как памятный экспонат.",
    "historySource": "https://goru.travel/place/parovoz-l-0186"
  },
  {
    "name": "Памятный знак «Якорь»",
    "category": "Памятник",
    "address": "ул. Балтийская / ул. Попова",
    "url": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html",
    "detail": "Мемориальный знак участникам морских событий военных лет.",
    "history": "Включён в городской перечень памятных знаков Великой Отечественной войны.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html"
  },
  {
    "name": "Бюст И. В. Панфилова",
    "category": "Памятник",
    "address": "Красноармейский проспект, 110",
    "url": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html",
    "detail": "Памятник генералу, Герою Советского Союза.",
    "history": "Расположен у гимназии № 69; доступ на территорию следует уточнить.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html"
  },
  {
    "name": "Бюст А. М. Матросова",
    "category": "Памятник",
    "address": "Красноармейский проспект, 133",
    "url": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html",
    "detail": "Памятник Герою Советского Союза.",
    "history": "Городской перечень указывает территорию гимназии № 42. Доступ уточняйте.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html"
  },
  {
    "name": "Стела «Город трудовой доблести»",
    "category": "Памятник",
    "address": "Нагорный парк",
    "url": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html",
    "detail": "Памятный знак трудовому вкладу Барнаула.",
    "history": "Посвящён памяти работников тыла и промышленной истории города.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html"
  },
  {
    "name": "Колыванская ваза к 250-летию Барнаула",
    "category": "Памятник",
    "address": "сквер имени А. С. Пушкина, между ул. Гоголя и Пушкина",
    "url": "https://barnaul.press/news/sreda-barnaula-kolyvanskie-vazy.html",
    "detail": "Изделие колыванских камнерезов из яшмы.",
    "history": "Установлена в 1980 году к юбилею города.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-kolyvanskie-vazy.html"
  },
  {
    "name": "Колыванская ваза к 50-летию Алтайского края",
    "category": "Памятник",
    "address": "сквер на пересечении проспекта Ленина и ул. Короленко",
    "url": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-obektov-kulturnogo-naslediya-pamyatnikov-istorii-i-kultury-raspolozhennykh-na-territorii-go.html",
    "detail": "Памятник искусства, посвящённый юбилею края.",
    "history": "Изготовлена из белореченского кварцита и связана с традицией колыванских камнерезов.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-obektov-kulturnogo-naslediya-pamyatnikov-istorii-i-kultury-raspolozhennykh-na-territorii-go.html"
  }
]; const seen=new Set(window.places.map(p=>p.name)); for(const p of entries)if(!seen.has(p.name)){window.places.push(p);seen.add(p.name);} })();
window.venueMonumentArt={
  "Памятник Н. М. Ядринцеву": {
    "status": "approved",
    "art": "venues/monument-54e729248b628d47-painting.webp",
    "artSha256": "8705f7ebafb1165bc45d8a45020a6cb23a93f6fbf341549ef9f2cf809bbe0a19",
    "originalLocal": "venues/monument-54e729248b628d47-original.webp",
    "originalSha256": "66118b66835048efc852e8609a133f3ba9076984d5e85a57bdc255d26bf1c58c",
    "author": "Ludvig14",
    "credit": "Ludvig14 · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Barnaul_NagornyPark_012_8716.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/0/04/Barnaul_NagornyPark_012_8716.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Памятник Н. М. Ядринцеву — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Ludvig14",
    "changes": "Художественная переработка фотографии; сохранены узнаваемые формы памятника и постамента, коммерческие вывески не включены. Детали, окружение и освещение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Памятник В. К. Штильке": {
    "status": "approved",
    "art": "venues/monument-3a5b09e6173ad275-painting.webp",
    "artSha256": "71abbbd34d0669f48e3ac0923d42cf604e6c8f1e50c28c10c4e98084d8d43e2c",
    "originalLocal": "venues/monument-3a5b09e6173ad275-original.webp",
    "originalSha256": "af1f9b24d786efa91ba0afca47767dc1494f878f495a4034dc6cc4e8ad82296c",
    "author": "Vyacheslav Bukharov",
    "credit": "Vyacheslav Bukharov · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mountain_Park_%28Barnaul%29-2021_-_5.jpeg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Mountain_Park_%28Barnaul%29-2021_-_5.jpeg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Памятник В. К. Штильке — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Vyacheslav Bukharov",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы памятника и постамента; рекламные вывески не добавлены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Памятный знак К. Д. Фролову в Нагорном парке": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-da464b71d0c66578-painting.webp",
    "artSha256": "d265840aa2752eb68e5c92bb0e2bce64deff45562009997e1251f1c7e76e9ca2",
    "source": "https://staslandia.ru/nagornyy-park",
    "reference": "",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Памятный знак К. Д. Фролову в Нагорном парке — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Памятник Ф. В. Геблеру": {
    "status": "approved",
    "art": "venues/monument-7b30614b891016ef-painting.webp",
    "artSha256": "eb4c07c66bacc8585510a0fc78c55af3cd64dc18f14fb7b07fa25c54cfa75d66",
    "originalLocal": "venues/monument-7b30614b891016ef-original.webp",
    "originalSha256": "12455df7272902af505d243734273b3a928cea5bfe1bb135799ee2cefc1cff9f",
    "author": "Vyacheslav Bukharov",
    "credit": "Vyacheslav Bukharov · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mountain_Park_%28Barnaul%29-2021_-_4.jpeg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/1/15/Mountain_Park_%28Barnaul%29-2021_-_4.jpeg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Памятник Ф. В. Геблеру — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Vyacheslav Bukharov",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы памятника и постамента; рекламные вывески не добавлены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Памятник В. И. Ленину на площади Советов": {
    "status": "approved",
    "art": "venues/monument-aa44c4b2767396fc-painting.webp",
    "artSha256": "cfcd4bd998428d4782a8da1367ac4cd3c850215c27d55cc469d6c2ffe45b9d88",
    "originalLocal": "venues/monument-aa44c4b2767396fc-original.webp",
    "originalSha256": "e73d3e589e9f45dd5a235318fc8e6f47f0857b631935fb55aa2bcba69b0b4478",
    "author": "Ondřej Žváček",
    "credit": "Ondřej Žváček · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lenin_v_Barnaulu.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/Lenin_v_Barnaulu.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artAlt": "Памятник В. И. Ленину на площади Советов — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Ondřej Žváček",
    "changes": "Художественная переработка фотографии; сохранены узнаваемые формы памятника и постамента, коммерческие вывески не включены. Детали, окружение и освещение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Памятник В. И. Ленину на улице Анатолия": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-f8e6154c0b355c7c-painting.webp",
    "artSha256": "da337a8beff4c5227708f8829c1145604309473694d0129f868e022e62a11956",
    "source": "https://www.amic.ru/news/esche-zhiv-kakie-pamyatniki-vozhdyu-revolyucii-leninu-esche-ostalis-v-barnaule-551854",
    "reference": "",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Памятник В. И. Ленину на улице Анатолия — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Памятник целиннику": {
    "status": "approved",
    "art": "venues/monument-b2e9cfa66f6eb5aa-painting.webp",
    "artSha256": "e043ffc36501a033e4f59a7cd03cea8bea1c04cf9ba65b7f31f14fc30ead1375",
    "originalLocal": "venues/monument-b2e9cfa66f6eb5aa-original.webp",
    "originalSha256": "4146a45aae292b11987b16c13a4333c8091b082061edbd96de702d5e7a7e90b4",
    "author": "BolGruz12",
    "credit": "BolGruz12 · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Zelinnik_mini.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/4/41/Zelinnik_mini.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Памятник целиннику — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии BolGruz12",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы памятника и постамента; рекламные вывески не добавлены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Бюст Киры Баева": {
    "status": "approved",
    "art": "venues/monument-8716412338598dc3-painting.webp",
    "artSha256": "38ebcbf7ee72e782aee07c47b530328a3a4fad7a0208dd9c0d39111f263698a3",
    "originalLocal": "venues/monument-8716412338598dc3-original.webp",
    "originalSha256": "85f960c4c1e7640f3e4e0f4216f96cad99895705ec56fbe77f9d6109b664b525",
    "author": "Albino76",
    "credit": "Albino76 · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B8%D1%80%D0%B0_%D0%91%D0%B0%D0%B5%D0%B2.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2e/%D0%9A%D0%B8%D1%80%D0%B0_%D0%91%D0%B0%D0%B5%D0%B2.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Бюст Киры Баева — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Albino76",
    "changes": "Художественная переработка фотографии; сохранены узнаваемые формы памятника и постамента, коммерческие вывески не включены. Детали, окружение и освещение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Памятный знак Ф. Э. Дзержинскому": {
    "status": "approved",
    "art": "venues/monument-d8f1844630113fe5-painting.webp",
    "artSha256": "4b8cf21a20499e93fa7e8b76a0ef1667ee37bf3d47a1965933c349f4fcf842a2",
    "originalLocal": "venues/monument-d8f1844630113fe5-original.webp",
    "originalSha256": "70f10710500f2382650fef7f0494f71a73ffa881f6d02672169d01929907ab4d",
    "author": "Николай Даренский",
    "credit": "Николай Даренский · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D1%8B%D0%B9_%D0%B7%D0%BD%D0%B0%D0%BA_%D0%B2_%D1%87%D0%B5%D1%81%D1%82%D1%8C_%D0%A4._%D0%AD._%D0%94%D0%B7%D0%B5%D1%80%D0%B6%D0%B8%D0%BD%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_-_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%2C_30%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bb/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D1%8B%D0%B9_%D0%B7%D0%BD%D0%B0%D0%BA_%D0%B2_%D1%87%D0%B5%D1%81%D1%82%D1%8C_%D0%A4._%D0%AD._%D0%94%D0%B7%D0%B5%D1%80%D0%B6%D0%B8%D0%BD%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_-_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%2C_30%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Памятный знак Ф. Э. Дзержинскому — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Николай Даренский",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы памятника и постамента; рекламные вывески не добавлены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Бюст М. А. Лисавенко": {
    "status": "approved",
    "art": "venues/monument-9312f98383aad5d1-painting.webp",
    "artSha256": "abfec905e6490e6be592a7ef97c857cf9389f6db2600f4b27d0a8fba98a7bf32",
    "originalLocal": "venues/monument-9312f98383aad5d1-original.webp",
    "originalSha256": "b955d2ac41cdac4b8edb3b0f7bc66b2eafaa925237c6e02bbbb35f3e94eb353c",
    "author": "SAKRI",
    "credit": "SAKRI · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%91%D1%8E%D1%81%D1%82_%D0%B0%D0%BA%D0%B0%D0%B4%D0%B5%D0%BC%D0%B8%D0%BA%D0%B0_%D0%9C._%D0%90._%D0%9B%D0%B8%D1%81%D0%B0%D0%B2%D0%B5%D0%BD%D0%BA%D0%BE%2C_%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%B0%D1%80%D0%BC%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%2C_98%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2a/%D0%91%D1%8E%D1%81%D1%82_%D0%B0%D0%BA%D0%B0%D0%B4%D0%B5%D0%BC%D0%B8%D0%BA%D0%B0_%D0%9C._%D0%90._%D0%9B%D0%B8%D1%81%D0%B0%D0%B2%D0%B5%D0%BD%D0%BA%D0%BE%2C_%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%B0%D1%80%D0%BC%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%2C_98%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Бюст М. А. Лисавенко — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии SAKRI",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы бюста и постамента; рекламные вывески не включены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Бюст Е. М. Мамонтова": {
    "status": "approved",
    "art": "venues/monument-f2a063b19681a4b8-painting.webp",
    "artSha256": "5089ea9bb8808e9a5c473be2c91e7711cb38bd8e396051ce84455a6a98c1ddf4",
    "originalLocal": "venues/monument-f2a063b19681a4b8-original.webp",
    "originalSha256": "5cf9121f0fd57fdce1c9489b7871948a2193b803387e469c622cfc40347a618d",
    "author": "Wulfson (предполагаемый автор по Wikimedia Commons)",
    "credit": "Wulfson (предполагаемый автор по Wikimedia Commons) · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Barnaul_-_Mamontov.JPG",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/4/48/Barnaul_-_Mamontov.JPG",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artAlt": "Бюст Е. М. Мамонтова — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Wulfson (предполагаемый автор по Wikimedia Commons)",
    "changes": "Художественная переработка фотографии; сохранены узнаваемые формы памятника и постамента, коммерческие вывески не включены. Детали, окружение и освещение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Бюст П. А. Плотникова": {
    "status": "approved",
    "art": "venues/monument-e8a855011d662955-painting.webp",
    "artSha256": "bd37fe60839a37ab1581d6db315f9fad29ebf543bf51446c16276d5e3dd780e7",
    "originalLocal": "venues/monument-e8a855011d662955-original.webp",
    "originalSha256": "785b11fd86a75e1dae7f5681b32e584ac97d33ade215dc65bb6170e37f6534b1",
    "author": "SAKRI",
    "credit": "SAKRI · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%91%D1%8E%D1%81%D1%82_%D0%B4%D0%B2%D0%B0%D0%B6%D0%B4%D1%8B_%D0%93%D0%B5%D1%80%D0%BE%D1%8F_%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%A1%D0%BE%D1%8E%D0%B7%D0%B0_%D0%9F._%D0%90._%D0%9F%D0%BB%D0%BE%D1%82%D0%BD%D0%B8%D0%BA%D0%BE%D0%B2%D0%B0%2C_%D1%81%D0%BA%D0%B2%D0%B5%D1%80_%D0%BD%D0%B0_%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D0%B8_%D0%A1%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D1%8B%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fa/%D0%91%D1%8E%D1%81%D1%82_%D0%B4%D0%B2%D0%B0%D0%B6%D0%B4%D1%8B_%D0%93%D0%B5%D1%80%D0%BE%D1%8F_%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%A1%D0%BE%D1%8E%D0%B7%D0%B0_%D0%9F._%D0%90._%D0%9F%D0%BB%D0%BE%D1%82%D0%BD%D0%B8%D0%BA%D0%BE%D0%B2%D0%B0%2C_%D1%81%D0%BA%D0%B2%D0%B5%D1%80_%D0%BD%D0%B0_%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D0%B8_%D0%A1%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D1%8B%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Бюст П. А. Плотникова — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии SAKRI",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы бюста и постамента; рекламные вывески не включены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Бюст И. В. Присягина": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-00edde565b62b3c9-painting.webp",
    "artSha256": "bf571b43da615bfb8ac89e2b087cd6c93b235daec5edc0ea8a952fffc5ae5256",
    "source": "https://www.tripadvisor.ru/Attraction_Review-g737147-d27539848-Reviews-I_V_Prisyaginu_Monument-Barnaul_Altai_Krai_Siberian_District.html",
    "reference": "https://altapress.ru/amp/story/211327",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Бюст И. В. Присягина — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Бюст В. Е. Смирнова": {
    "status": "approved",
    "art": "venues/monument-25e6748c185bedb4-painting.webp",
    "artSha256": "bca42878c014f600a14ec7f1fca5958e842c0f586d4bb2e6d7807caeeba56c48",
    "originalLocal": "venues/monument-25e6748c185bedb4-original.webp",
    "originalSha256": "eb11e0903daf663b526bd94ab2e92944e2be5155b871b04bad740328af263f33",
    "author": "Albino76",
    "credit": "Albino76 · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%91%D0%B0%D1%80%D0%BD%D1%83%D0%BB%2C_%D0%B1%D1%8E%D1%81%D1%82_%D0%A1%D0%BC%D0%B8%D1%80%D0%BD%D0%BE%D0%B2%D0%B0.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6a/%D0%91%D0%B0%D1%80%D0%BD%D1%83%D0%BB%2C_%D0%B1%D1%8E%D1%81%D1%82_%D0%A1%D0%BC%D0%B8%D1%80%D0%BD%D0%BE%D0%B2%D0%B0.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Бюст В. Е. Смирнова — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Albino76",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы бюста и постамента; рекламные вывески не включены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Бюст К. Д. Фролова у техникума": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-f051d90075cce15d-painting.webp",
    "artSha256": "888e26eff05b5c5285bd593cdf171bdff4a34073406d38ea36c9191cedd53e56",
    "source": "https://staslandia.ru/pamyatniki/article_post/pamyatniki",
    "reference": "https://www.tripadvisor.ru/Attraction_Review-g737147-d27539350-Reviews-P_K_Frolova_Monument_Bust-Barnaul_Altai_Krai_Siberian_District.html",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Бюст К. Д. Фролова у техникума — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Бюст М. К. Цаплина": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-0927e3e5db4e20db-painting.webp",
    "artSha256": "388e2e21565d86d2732523e7c4a6b0e3164d6784223bcdda4af7b8c0626263ad",
    "source": "https://tolknews.ru/obsestvo/196478-krasta-i-obayanie-zelenih-ugolkov-pamyati-chem-zhivut-skveri-tsentra-barnaula-foto",
    "reference": "",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Бюст М. К. Цаплина — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Сквер павших борцов за социализм": {
    "status": "approved",
    "art": "venues/monument-0454cfe076e9abf3-painting.webp",
    "artSha256": "f3fa54462b6f9010ed07bcb4580d25039a9d270f021bf367db67364681ded703",
    "originalLocal": "venues/monument-0454cfe076e9abf3-original.webp",
    "originalSha256": "7bfd1103f5b6304c2e4c1a0f13cad8d48c622074d6edb9055396f2ea31274c68",
    "author": "Николай Даренский",
    "credit": "Николай Даренский · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%D0%BD%D0%B0_%D0%B1%D1%80%D0%B0%D1%82%D1%81%D0%BA%D0%B8%D1%85_%D0%BC%D0%BE%D0%B3%D0%B8%D0%BB%D0%B0%D1%85_%D0%B1%D0%BE%D1%80%D1%86%D0%BE%D0%B2_%D0%B7%D0%B0_%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D1%83%D1%8E_%D0%B2%D0%BB%D0%B0%D1%81%D1%82%D1%8C%2C_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%2C_17-28%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fa/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%D0%BD%D0%B0_%D0%B1%D1%80%D0%B0%D1%82%D1%81%D0%BA%D0%B8%D1%85_%D0%BC%D0%BE%D0%B3%D0%B8%D0%BB%D0%B0%D1%85_%D0%B1%D0%BE%D1%80%D1%86%D0%BE%D0%B2_%D0%B7%D0%B0_%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D1%83%D1%8E_%D0%B2%D0%BB%D0%B0%D1%81%D1%82%D1%8C%2C_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%2C_17-28%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Сквер павших борцов за социализм — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Николай Даренский",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы памятника и постамента; рекламные вывески не добавлены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Памятный обелиск в Нагорном парке": {
    "status": "approved",
    "art": "venues/monument-035a226e135d660a-painting.webp",
    "artSha256": "ee077e368166e279662501a4cfccf047ca36694ddffb21530a0f686e89167555",
    "originalLocal": "venues/monument-035a226e135d660a-original.webp",
    "originalSha256": "b5897d7c36ee1f8a6131110be70d8cb0e227426665bdb2843f0a941fc64c1fa1",
    "author": "Илья",
    "credit": "Илья · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%D0%B2_%D0%BD%D0%B0%D0%B3%D0%BE%D1%80%D0%BD%D0%BE%D0%BC_%D0%BF%D0%B0%D1%80%D0%BA%D0%B5_-_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB.JPG",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d1/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%D0%B2_%D0%BD%D0%B0%D0%B3%D0%BE%D1%80%D0%BD%D0%BE%D0%BC_%D0%BF%D0%B0%D1%80%D0%BA%D0%B5_-_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB.JPG",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artAlt": "Памятный обелиск в Нагорном парке — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Илья",
    "changes": "Художественная переработка фотографии; сохранены узнаваемые формы памятника и постамента, коммерческие вывески не включены. Детали, окружение и освещение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Самолёт Л-39 на Взлётной": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-e28a492a96281ef2-painting.webp",
    "artSha256": "7883cd63e4486b58bc046c9123a009673b4b718aa866e7aa1bd851fafb788dc9",
    "source": "https://www.alt.kp.ru/online/news/5008075/",
    "reference": "",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Самолёт Л-39 на Взлётной — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Самолёт Як-52": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-776f2a5d90f0495b-painting.webp",
    "artSha256": "b7aa3f78876ffc640759b0d70ef85c06058e1a15639747c639e13166349c1174",
    "source": "https://yandex.com/maps/org/samol_t_yak_52/72616020258/",
    "reference": "",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Самолёт Як-52 — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Самолёт Л-39 в Новосиликатном": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-37a2eb51c12c2975-painting.webp",
    "artSha256": "1b46f27cc6099da1700ce2345f29d770b27656b21551eac57f86a1a137bf6736",
    "source": "https://www.akzs.ru/news/96/65952",
    "reference": "https://www.ap22.ru/paper/V-Barnaule-pokrasili-samolet-na-ulitse-Novosibirskoy.html",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Самолёт Л-39 в Новосиликатном — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Памятник Виктору Цою": {
    "status": "approved",
    "art": "venues/monument-085e5583ed2740ba-painting.webp",
    "artSha256": "11097c50c996294c064d64118559af2e5b8290593d493135828d9db919877c87",
    "originalLocal": "venues/monument-085e5583ed2740ba-original.webp",
    "originalSha256": "edc4653577ec69af3bb2bd9d0fd4bc73a6e6765ee44cacd8b1304530bf109758",
    "author": "Oper22",
    "credit": "Oper22 · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%D0%A6%D0%BE%D1%8E_%D0%B2_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%D0%B5.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/4/49/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%D0%A6%D0%BE%D1%8E_%D0%B2_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%D0%B5.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Памятник Виктору Цою — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Oper22",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы памятника и постамента; рекламные вывески не добавлены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Памятник жертвам политических репрессий": {
    "local": "venues/monument-152e76755ce4a66c-painting.webp",
    "localSha256": "09f8b4e86f9d7d1a9723ad1cf6b962936b73a4dfd758eb311b8ecdc1eeff4420",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://visitaltai.info/where_visit/objects/monuments/pamyatnik-proshchanie-zhertvam-politicheskikh-repressiy-posvyashchaetsya/",
    "artAlt": "Тематическая иллюстрация: Памятник жертвам политических репрессий"
  },
  "Нулевой километр": {
    "status": "approved",
    "art": "venues/monument-131a5bb44d9e7ba9-painting.webp",
    "artSha256": "452b7547127dbc1677f324bc3efe1b71cc4c2da3ec1cc281ef2bff374a0e8841",
    "originalLocal": "venues/monument-131a5bb44d9e7ba9-original.webp",
    "originalSha256": "8a9b6e36d5a1861a2b2ed384553faf5bfa972cc9beb984e26f18f2080eea6ec5",
    "author": "Kraulinn",
    "credit": "Kraulinn · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kilometre_Zero_Barnaul.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Kilometre_Zero_Barnaul.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artAlt": "Нулевой километр — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Kraulinn",
    "changes": "Художественная переработка фотографии; сохранены узнаваемые формы памятника и постамента, коммерческие вывески не включены. Детали, окружение и освещение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Бюст И. В. Панфилова": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-369de6d789a3def5-painting.webp",
    "artSha256": "94158fd95ce9759915b012dcf069a67a62796393e6ddbf6ebbab6af1f5beee5e",
    "source": "https://barnaul.press/news/sreda-barnaula-pamyatniki-geroyam-voyny.html",
    "reference": "",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Бюст И. В. Панфилова — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Бюст А. М. Матросова": {
    "status": "approved",
    "art": "venues/monument-f94aafe229de4992-painting.webp",
    "artSha256": "61d86aae24ae30b7be69f607276920b49f7472c5b234fa9836ae260f344e7713",
    "originalLocal": "venues/monument-f94aafe229de4992-original.webp",
    "originalSha256": "feced3e3fa2be5b7d1ac1525a46df7db34cc0e9be04bc224337c7ecff510d59b",
    "author": "SAKRI",
    "credit": "SAKRI · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%91%D1%8E%D1%81%D1%82_%D0%93%D0%B5%D1%80%D0%BE%D1%8F_%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%A1%D0%BE%D1%8E%D0%B7%D0%B0_%D0%90._%D0%9C%2C_%D0%9C%D0%B0%D1%82%D1%80%D0%BE%D1%81%D0%BE%D0%B2%D0%B0%2C_%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%B0%D1%80%D0%BC%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%2C_133%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a2/%D0%91%D1%8E%D1%81%D1%82_%D0%93%D0%B5%D1%80%D0%BE%D1%8F_%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%A1%D0%BE%D1%8E%D0%B7%D0%B0_%D0%90._%D0%9C%2C_%D0%9C%D0%B0%D1%82%D1%80%D0%BE%D1%81%D0%BE%D0%B2%D0%B0%2C_%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%B0%D1%80%D0%BC%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%2C_133%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Бюст А. М. Матросова — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии SAKRI",
    "changes": "Художественная переработка фотографии. Сохранены характерные формы бюста и постамента; рекламные вывески не включены. Окружение, надписи и освещение могут отличаться. Рисунок распространяется на условиях лицензии исходного фото.",
    "note": "Оригинальная фотография доступна для сравнения. Изображение может не отражать текущее состояние объекта."
  },
  "Стела «Город трудовой доблести»": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-e9a96f430eaec8cc-painting.webp",
    "artSha256": "86f03a239903088fd38903ad21fa9ebb1af356b219e4d75a5e67a16c3d80f52c",
    "source": "https://tolknews.ru/obsestvo/151367-chto-proizoshlo-s-plitkoy-na-stele-gorod-trudovoy-doblesti-v-barnaule",
    "reference": "",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Стела «Город трудовой доблести» — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Колыванская ваза к 250-летию Барнаула": {
    "status": "approved",
    "art": "venues/monument-e2a95709e4b54a2d-painting.webp",
    "artSha256": "ab13464557fbeefc8cc23a29da8048d647be8408550aba057457514363a0fc6a",
    "originalLocal": "venues/monument-e2a95709e4b54a2d-original.webp",
    "originalSha256": "167e30480eb79ddbee096f39f87b4d26b5af71615291f8e5b42aa03f4bfb0886",
    "author": "Николай Даренский",
    "credit": "Николай Даренский · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%BE%D0%BB%D1%8B%D0%B2%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%B2%D0%B0%D0%B7%D0%B0_%D0%B2_%D1%87%D0%B5%D1%81%D1%82%D1%8C_250-%D0%BB%D0%B5%D1%82%D0%B8%D1%8F_%D0%B3._%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%D0%B0%2C_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%2C_7-11%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a3/%D0%9A%D0%BE%D0%BB%D1%8B%D0%B2%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%B2%D0%B0%D0%B7%D0%B0_%D0%B2_%D1%87%D0%B5%D1%81%D1%82%D1%8C_250-%D0%BB%D0%B5%D1%82%D0%B8%D1%8F_%D0%B3._%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%D0%B0%2C_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%2C_7-11%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Колыванская ваза к 250-летию Барнаула — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Николай Даренский",
    "changes": "Художественная переработка фотографии; сохранены узнаваемые формы памятника и постамента, коммерческие вывески не включены. Детали, окружение и освещение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Колыванская ваза к 50-летию Алтайского края": {
    "status": "approved",
    "art": "venues/monument-6fe2c9066812c14c-painting.webp",
    "artSha256": "de6af03259eb4f995677bdef8a4a50f6ee99d86da5f26399dad52420c1546dd7",
    "originalLocal": "venues/monument-6fe2c9066812c14c-original.webp",
    "originalSha256": "6492d139426ffb48360eefffd109ebfd716980e54e4fdb751cd853da6bdc8c9b",
    "author": "Николай Даренский",
    "credit": "Николай Даренский · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%BE%D0%BB%D1%8B%D0%B2%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%B2%D0%B0%D0%B7%D0%B0_%D0%B2_%D1%87%D0%B5%D1%81%D1%82%D1%8C_50-%D0%BB%D0%B5%D1%82%D0%B8%D1%8F_%D0%BE%D0%B1%D1%80%D0%B0%D0%B7%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%BA%D1%80%D0%B0%D1%8F_-_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%2C_11-17%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7d/%D0%9A%D0%BE%D0%BB%D1%8B%D0%B2%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%B2%D0%B0%D0%B7%D0%B0_%D0%B2_%D1%87%D0%B5%D1%81%D1%82%D1%8C_50-%D0%BB%D0%B5%D1%82%D0%B8%D1%8F_%D0%BE%D0%B1%D1%80%D0%B0%D0%B7%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%BA%D1%80%D0%B0%D1%8F_-_%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%2C_11-17%2C_%D0%91%D0%B0%D1%80%D0%BD%D0%B0%D1%83%D0%BB%2C_%D0%90%D0%BB%D1%82%D0%B0%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9.jpg",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Колыванская ваза к 50-летию Алтайского края — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Николай Даренский",
    "changes": "Художественная переработка фотографии; сохранены узнаваемые формы памятника и постамента, коммерческие вывески не включены. Детали, окружение и освещение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Памятник В. М. Шукшину": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-6acaa599edc5acab-painting.webp",
    "artSha256": "ef60098629d2ab37471b8f18701f0b7e74f0f2f8597787f76ca180db28e6582b",
    "source": "https://visitaltai.info/where_visit/objects/monuments/pamyatnik-vasiliyu-shukshinu-v-barnaule/",
    "reference": "https://tolknews.ru/telekanal/146366-kak-v-barnaule-mogut-blagoustroit-alleyu-u-pamyatnika-shukshina",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Памятник В. М. Шукшину — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Мемориал Славы": {
    "status": "approved",
    "art": "venues/monument-c9c33293ea2136e0-painting.webp",
    "artSha256": "f33cb56531e93b457056fc9e869280633aacddfd8fdc3ff547532112119dc83e",
    "originalLocal": "venues/monument-c9c33293ea2136e0-original.webp",
    "originalSha256": "f3de6bcf6ba8360f2c3e4d7d5275c72e61cb474b75c97745b4b4e2a002940878",
    "author": "Wulfson (предполагаемый автор по Wikimedia Commons)",
    "credit": "Wulfson (предполагаемый автор по Wikimedia Commons) · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Barnaul_-_Monument.JPG",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/9/99/Barnaul_-_Monument.JPG",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artAlt": "Мемориал Славы — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Wulfson (предполагаемый автор по Wikimedia Commons)",
    "changes": "Художественная переработка фотографии; сохранены узнаваемые формы памятника и постамента, коммерческие вывески не включены. Детали, окружение и освещение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Памятник переселенцам на Алтай": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-ad687d3cf638d857-painting.webp",
    "artSha256": "8e189bf5dd923a4c64fb83ae071a25afaf48183e4dbb42b4644a3cd2ddc0502e",
    "source": "https://visitaltai.info/where_visit/objects/monuments/pamyatnik-pereselentsam-na-altay/",
    "reference": "https://www.kp.ru/russia/barnaul/dostoprimechatelnosti/",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Памятник переселенцам на Алтай — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Памятник А. С. Пушкину": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-c7e08471adf6a744-painting.webp",
    "artSha256": "1980fb93f2d5f8cdf6603abc415d217cf6031f9ee10e0e5d1606bd9fc43e4068",
    "source": "https://visitaltai.info/where_visit/objects/monuments/pamyatnik-a-s-pushkinu/",
    "reference": "https://staslandia.ru/pamyatniki",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Памятник А. С. Пушкину — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Памятник Владимиру Высоцкому": {
    "status": "approved",
    "visualReference": true,
    "art": "venues/monument-b4cf94b732e6f6fd-painting.webp",
    "artSha256": "21946a9bbdbbfc119075366e8305f1200bd7f9b328059700fb8a52356d393de3",
    "source": "https://www.etovidel.net/sights/pamiatnik-v-s-vysockomu-1/",
    "reference": "https://staslandia.ru/pamyatniki",
    "credit": "Художественная иллюстрация · ИИ",
    "artAlt": "Памятник Владимиру Высоцкому — художественная иллюстрация",
    "artCredit": "Гид «Куда сегодня?» · самостоятельная художественная иллюстрация с помощью ИИ",
    "changes": "Воссозданы характерные формы по визуальным источникам. Окружение, освещение, мелкие детали и надписи могут отличаться. Не документальная фотография."
  },
  "Танк Т-34-85": {
    "status": "approved",
    "art": "venues/monument-bffae5154f4c6f17-painting.webp",
    "artSha256": "89014fdf6fd7aef0e83ba62f9ad4249ae8dbd29852ed75b4ca5e57957b110150",
    "originalLocal": "venues/monument-bffae5154f4c6f17-original.webp",
    "originalSha256": "e81f0c21bbf50de1edbf98c55c1ad661270c3e887a1eb5aba25ae80897da5a6b",
    "author": "Wulfson (предполагаемый автор по Wikimedia Commons)",
    "credit": "Wulfson (предполагаемый автор по Wikimedia Commons) · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Barnaul-Mir1.JPG",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/3/30/Barnaul-Mir1.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artAlt": "Танк Т-34-85 — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Wulfson (предполагаемый автор по Wikimedia Commons)",
    "changes": "Художественная переработка фотографии; детали, освещение и окружение могут отличаться. Рисунок распространяется на условиях указанной лицензии. С рисунка удалены коммерческие вывески и рекламные щиты; исходное фото сохранено без ретуширования.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Самолёт Як-28": {
    "status": "approved",
    "art": "venues/monument-c6ecc96521da98c9-painting.webp",
    "artSha256": "fb9d99213d5a869dfb1e95a15647e07823d513868fe23171f65162f83f2a8e57",
    "originalLocal": "venues/monument-c6ecc96521da98c9-original.webp",
    "originalSha256": "6284848d0021466bb041b88e7f59b480a037dd98cb393bfa887434ee590de405",
    "author": "Hugin",
    "credit": "Hugin · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Yak-28-BUI-Barnaul.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Yak-28-BUI-Barnaul.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/3.0/",
    "artAlt": "Самолёт Як-28 — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Hugin",
    "changes": "Художественная переработка фотографии; детали, освещение и окружение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Паровоз-памятник Л-0186": {
    "status": "approved",
    "art": "venues/monument-148935dbb8bab229-painting.webp",
    "artSha256": "740948638a6042b4d246163a36f9db62413a41dfd5cf2bc6cf2f5cd7bf07512b",
    "originalLocal": "venues/monument-148935dbb8bab229-original.webp",
    "originalSha256": "38f9785a755ff7c8b286474579d835fdb4c561535b7c4487ac90f1762e644b90",
    "author": "Yaspam",
    "credit": "Yaspam · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D1%80%D0%BE%D0%B2%D0%BE%D0%B7_%D0%9B-0186.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/4/48/%D0%9F%D0%B0%D1%80%D0%BE%D0%B2%D0%BE%D0%B7_%D0%9B-0186.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Паровоз-памятник Л-0186 — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Yaspam",
    "changes": "Художественная переработка фотографии; детали, освещение и окружение могут отличаться. Рисунок распространяется на условиях указанной лицензии.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  },
  "Памятный знак «Якорь»": {
    "status": "approved",
    "art": "venues/monument-f7ef1e3dbef39234-painting.webp",
    "artSha256": "116d9a6446fb9b414f10f432ba9401e29ac431d6b4a1e545ff1e9e09c2c64495",
    "originalLocal": "venues/monument-f7ef1e3dbef39234-original.webp",
    "originalSha256": "8c13418d213a618d5087058062829933272a86f18a5fa2f92a7fc22fd2ebb052",
    "author": "Николай Даренский",
    "credit": "Николай Даренский · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D1%8B%D0%B9_%D0%B7%D0%BD%D0%B0%D0%BA_%D0%AF%D0%BA%D0%BE%D1%80%D1%8C_%D0%BD%D0%B0_%D0%BF%D0%B5%D1%80%D0%B5%D1%81%D0%B5%D1%87%D0%B5%D0%BD%D0%B8%D0%B8_%D1%83%D0%BB.%D0%9F%D0%BE%D0%BF%D0%BE%D0%B2%D0%B0_%D0%B8_%D1%83%D0%BB.%D0%91%D0%B0%D0%BB%D1%82%D0%B8%D0%B9%D1%81%D0%BA%D0%BE%D0%B9.jpg",
    "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/5/57/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D1%8B%D0%B9_%D0%B7%D0%BD%D0%B0%D0%BA_%D0%AF%D0%BA%D0%BE%D1%80%D1%8C_%D0%BD%D0%B0_%D0%BF%D0%B5%D1%80%D0%B5%D1%81%D0%B5%D1%87%D0%B5%D0%BD%D0%B8%D0%B8_%D1%83%D0%BB.%D0%9F%D0%BE%D0%BF%D0%BE%D0%B2%D0%B0_%D0%B8_%D1%83%D0%BB.%D0%91%D0%B0%D0%BB%D1%82%D0%B8%D0%B9%D1%81%D0%BA%D0%BE%D0%B9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artLicense": "https://creativecommons.org/licenses/by-sa/4.0/",
    "artAlt": "Памятный знак «Якорь» — художественная иллюстрация по фото",
    "artCredit": "Гид «Куда сегодня?» · рисунок с помощью ИИ по фотографии Николай Даренский",
    "changes": "Художественная переработка фотографии; детали, освещение и окружение могут отличаться. Рисунок распространяется на условиях указанной лицензии. С рисунка удалены коммерческие вывески и рекламные щиты; исходное фото сохранено без ретуширования.",
    "note": "Оригинальная фотография доступна для сравнения; изображение может не отражать текущее состояние объекта."
  }
};

// Verified historical notes, 2026-12-21; stable place names and keys preserved.
(()=>{ const records={
  "Демидовский столп": {
    "detail": "Гранитный обелиск в центре ансамбля Демидовской площади.",
    "history": "Возведение столпа началось в 1825 году и завершилось в 1839-м. Он посвящён столетию горного производства на Алтае. Четырнадцатиметровый монумент собран из двенадцати гранитных блоков, доставленных по рекам из района Колывани. Обелиск имеет федеральный охранный статус.",
    "historySource": "https://barnaulheritage.ru/bu/792-demidovskiy-stolp"
  },
  "Памятник В. М. Шукшину": {
    "detail": "Скульптура писателя, актёра и режиссёра Василия Шукшина.",
    "history": "Памятник открыли к 60-летию Василия Макаровича в июле 1989 года. Над его образом работали скульпторы Михаил Кульгачёв и Николай Звонков; детали фигуры отливали в Барнауле. Сквер стал городской площадкой памяти Шукшина: здесь проходят литературные мероприятия, а оформление перекликается с его киноработами.",
    "historySource": "https://barnaul.press/news/kak-v-barnaule-poyavilsya-pamyatnik-shukshinu.html"
  },
  "Мемориал Славы": {
    "detail": "Главный городской мемориальный ансамбль в память о Великой Отечественной войне.",
    "history": "Первую часть ансамбля открыли 9 мая 1971 года, вторую — в День Победы 1975 года. Центральными элементами стали высокая стела и скульптурная композиция «Прощание». Позднее появился пантеон с именами погибших земляков, выполненный в форме укрепления с проходом. Бывшая Привокзальная площадь с 1981 года носит название площади Победы.",
    "historySource": "https://barnaul.press/news/srreda-barnaula-memorial-slavy.html"
  },
  "Танк Т-34-85": {
    "detail": "Танк на каменном постаменте — памятник вкладу фронта и заводов Барнаула в Победу.",
    "history": "Монумент открыли 9 мая 1995 года, к пятидесятилетию Победы. Городская дума отмечает, что в годы войны в Барнауле производили дизельные двигатели для танков. Экспонат напоминает как о военной истории, так и о работе предприятий в тылу. Он расположен на территории бульвара Защитников Сталинграда у площади Победы.",
    "historySource": "https://www.duma-barnaul.ru/news/informatsiya-dlya-smi/predsedatel-gordumy-prinyala-uchastie-v-pamyatnykh-meropriyatiyakh-priurochennykh-k-godovshchine-pob/?print=Y"
  },
  "Памятник переселенцам на Алтай": {
    "detail": "Бронзовый монумент «Его Величеству Крестьянину» на площади Октября.",
    "history": "Композиция Олега Закоморного установлена в 2012 году, когда Алтайский край отмечал 75-летие. Она посвящена семьям переселенцев эпохи столыпинской аграрной реформы и их вкладу в освоение края. Бронзовые фигуры изготовили на предприятии «Лит Арт»; памятник занял место прежнего монумента Ленину.",
    "historySource": "https://litart.ru/pamyatnik-krestyanam-pereselenczam-na-altaj-v-barnaule/"
  },
  "Памятник А. С. Пушкину": {
    "detail": "Бронзовая фигура поэта в сквере исторического центра.",
    "history": "Монумент открыли 6 июня 1999 года, в двухсотую годовщину рождения Пушкина. Скульптуру создал Михаил Кульгачёв, архитектурную часть — Сергей Боженко и Валерий Митрофанов. Работу оплатили при участии горожан; бронзовые детали отливали на заводе «Трансмаш». Сквер стал местом литературных чтений.",
    "historySource": "https://www.akunb.altlib.ru/files/LiteraryMap/MemorablePlaces/016.html"
  },
  "Памятник И. И. Ползунову": {
    "detail": "Памятник инженеру-изобретателю у главного корпуса АлтГТУ.",
    "history": "Торжественное открытие состоялось 12 августа 1980 года. Скульптор И. Д. Бродский вместе с архитекторами создал ансамбль высотой около семи метров. Рядом с бронзовой фигурой Ползунова показаны цилиндры его паровой машины — они связывают образ инженера с историей горнозаводского Барнаула.",
    "historySource": "https://altlib.ru/territorii/barnaul/pamyatnik-i-i-polzunovu/"
  },
  "Памятник Владимиру Высоцкому": {
    "detail": "Скульптурный портрет поэта, актёра и автора песен у педагогического университета.",
    "history": "Бюст открыли 14 сентября 2002 года по проекту барнаульского скульптора Николая Звонкова. Инициативу поддержал предприниматель Юрий Сидоров. Связь Высоцкого с городом не случайна: в 1964 году он приехал сюда на гастроли. Сквер стал местом встреч поклонников его творчества.",
    "historySource": "https://altlib.ru/pamyatnyie-mesta/pamyatnik-v-s-vyisotskomu-g-barnaul-ul-molodezhnaya-55/",
    "address": "ул. Молодёжная, 55, сквер у АлтГПУ"
  },
  "Памятник Н. М. Ядринцеву": {
    "detail": "Надгробный памятник исследователю Сибири и публицисту.",
    "history": "Ядринцев умер в Барнауле в 1894 году. Первое надгробие с бюстом было создано в 1904 году по инициативе почитателей его работ. После закрытия кладбища первоначальную скульптуру утратили; позднее памятник восстановили. Его судьба отражает историю бывшего Нагорного кладбища, на территории которого сейчас расположен парк.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  "Памятник В. К. Штильке": {
    "detail": "Надгробие Василия Штильке, организатора народного образования в Барнауле.",
    "history": "Штильке участвовал в создании общества, помогавшего развитию начального образования города. После ликвидации Нагорного кладбища его первоначальный памятник не сохранился. В 1991 году историки совместно с архитектором Сергеем Боженко восстановили могилу и установили новое надгробие. Это место знакомит с историей городского просвещения.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  "Памятный знак К. Д. Фролову в Нагорном парке": {
    "detail": "Памятный знак выдающемуся инженеру-гидротехнику Козьме Фролову.",
    "history": "Фролов вошёл в историю горного дела благодаря применению водяной энергии и инженерным разработкам. Место его первоначального захоронения точно не установлено: старое надгробие было утрачено в 1930-е годы. Нынешний знак появился в середине 1950-х из сохранившихся деталей прежних памятников. Не следует путать его с бюстом у техникума.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  "Памятник Ф. В. Геблеру": {
    "detail": "Памятная плита врачу и исследователю природы Алтая Фридриху Геблеру.",
    "history": "Геблер работал врачом центрального госпиталя Барнаула и изучал природные богатства региона. После закрытия кладбища его первоначальное надгробие не сохранилось. Современная памятная плита установлена на рубеже 1990-х и 2000-х годов. Она находится в исторической части Нагорного парка, рядом с местами памяти других известных барнаульцев.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  "Памятник В. И. Ленину на площади Советов": {
    "detail": "Монументальная бронзовая фигура на главной административной площади.",
    "history": "Памятник появился в 1967 году, к юбилею Октябрьской революции. Автор скульптуры — И. Д. Бродский, архитектор — В. В. Казаринов. Высокий гранитный постамент и фигура обращены к пространству площади Советов. Это один из элементов советского архитектурного ансамбля центральной части города.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Памятник В. И. Ленину на улице Анатолия": {
    "detail": "Отдельный памятник Ленину на пересечении проспекта и улицы Анатолия.",
    "history": "Скульптуру установили в 1937 году к двадцатилетию советской власти. Фигура выполнена из бетона, а постамент спроектировал архитектор А. В. Баранский. В отличие от позднего бронзового монумента на площади Советов, здесь Ленин изображён в характерной позе с драпировкой. Памятник относится к более раннему этапу развития города.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Памятник целиннику": {
    "detail": "Фигура земледельца, известная также как «Хозяин целинных полей».",
    "history": "В 1985 году на пересечении Антона Петрова и Островского открыли монумент по проекту скульптора Михаила Сковородина и двух архитекторов. Он приурочен к тридцатилетию освоения целины. Место выбрано не случайно: ещё в 1970-е здесь находились сельскохозяйственные поля. Узнаваемый силуэт мужчины с курткой на плечах отражает замысел автора.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-monument-tselinnik.html"
  },
  "Бюст Киры Баева": {
    "detail": "Бюст Кирилла Баева, участника партизанского движения в годы Гражданской войны.",
    "history": "Созданный в 1970 году памятник связан с историей молодёжного движения советской эпохи. Авторами стали скульптор П. Л. Миронов и архитектор В. Э. Остен-Сакен. В городском перечне памятников его местоположение традиционно связывают с площадью Текстильщиков и театральным зданием; ориентир стоит сверить перед посещением.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Памятный знак Ф. Э. Дзержинскому": {
    "detail": "Памятный знак советскому государственному деятелю Феликсу Дзержинскому.",
    "history": "Бюст работы А. Бичугова и архитектора Г. С. Крамаренко первоначально установили в 1988 году перед зданием управления МВД. Позднее его перенесли к другому ведомственному зданию на том же проспекте. Сегодня памятник представляет интерес как объект советской монументальной истории города.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Бюст М. А. Лисавенко": {
    "detail": "Бюст академика, посвятившего свою работу развитию садоводства Сибири.",
    "history": "Михаил Лисавенко занимался выведением плодовых культур, пригодных для сибирских условий. Бюст работы П. Л. Миронова открыли в 1985 году перед главным корпусом сельскохозяйственного института (ныне аграрный университет). Это отдельный памятник; скульптурная композиция у института садоводства на Змеиногорском тракте находится в другом месте.",
    "historySource": "https://altlib.ru/wp-content/uploads/2018/03/hudozhniki-2.pdf#page=55"
  },
  "Бюст Е. М. Мамонтова": {
    "detail": "Бюст Ефима Мамонтова, участника Гражданской войны на Алтае.",
    "history": "Монумент открыт в 1982 году. Скульптор К. Г. Чумичёв и архитектор Г. Г. Протопопов создали камерный портрет человека, связанного с партизанским движением в регионе. Памятник расположен на зелёном бульваре проспекта Ленина и входит в историческую среду старого Барнаула.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Бюст П. А. Плотникова": {
    "detail": "Бронзовый бюст лётчика Павла Плотникова на площади Свободы.",
    "history": "Бюст в честь дважды Героя Советского Союза установили в июле 1953 года. Над памятником работали скульптор В. М. Терзибашьян и архитектор Н. Г. Минаев. Высокий каменный постамент украшен рельефом дубовой ветви и мемориальной доской. Монумент относится к послевоенному оформлению площади.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Бюст И. В. Присягина": {
    "detail": "Портрет Ивана Присягина, деятеля первых советских органов управления края.",
    "history": "Бюст появился в 1983 году перед бывшим зданием городского комитета партии. Работу выполнили скульптор К. Г. Чумичёв и архитектор Г. Г. Протопопов. Бронзовый портрет поднят на высокий мраморный постамент с памятной надписью. Сочетание материалов и масштаб характерны для советской городской монументальной скульптуры.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Бюст В. Е. Смирнова": {
    "detail": "Памятный бюст Героя Советского Союза Владимира Ефимовича Смирнова.",
    "history": "Бюст Владимира Ефимовича Смирнова установлен у здания управления Барнаульского станкостроительного завода, где будущий Герой Советского Союза работал до призыва в армию. Его именем названа улица Барнаула. Памятник связывает историю заводского района с памятью о Великой Отечественной войне. На гранитном постаменте размещена памятная надпись.",
    "historySource": "https://www.bszholding.ru/press/smirnov.php"
  },
  "Бюст К. Д. Фролова у техникума": {
    "detail": "Бюст изобретателя Козьмы Фролова перед учебным заведением.",
    "history": "Памятник открыли в 1987 году. Его связь с техническим образованием объясняется вкладом Фролова в развитие инженерного дела на Алтае: он занимался механизмами и гидротехническими устройствами. Композиция посвящена этой профессиональной традиции. Это самостоятельный объект, а не памятный знак на территории Нагорного парка.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Бюст М. К. Цаплина": {
    "detail": "Памятный бюст участнику революционных событий Матвею Цаплину.",
    "history": "Установлен в ноябре 1977 года. Скульптор П. Л. Миронов и архитектор Н. А. Рудзе создали портрет председателя местного революционного комитета и городского совета. Памятная надпись на постаменте отсылает к событиям Гражданской войны. Сквер возле городской администрации связан с историей общественной жизни Барнаула.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Сквер павших борцов за социализм": {
    "detail": "Мемориальный сквер на проспекте Ленина, связанный с событиями Гражданской войны.",
    "history": "Комплекс начал формироваться в 1920-х годах. Первый деревянный памятник позднее сменил кирпичный монумент-трибуна; в послевоенное время мемориал реконструировали. К его элементам относятся обелиск и памятные надписи. Сквер отражает несколько этапов развития городской мемориальной архитектуры.",
    "historySource": "https://barnaul.navse360.ru/kultura/memorial-ot-boryuschihsya-pavshim-borcam-za-socializm-monuments"
  },
  "Памятный обелиск в Нагорном парке": {
    "detail": "Мемориальный обелиск в восточной части Нагорного парка.",
    "history": "Его установили в 1957 году в память о событиях Гражданской войны 1918 года. Проект создавали Д. Б. Баженов, П. Л. Миронов и В. Я. Добровольский. В отличие от надгробных памятников старого кладбища, этот знак посвящён отдельному историческому событию. Он выполнен в виде светлого обелиска с мемориальной плитой.",
    "historySource": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html"
  },
  "Самолёт Л-39 на Взлётной": {
    "detail": "Учебный самолёт на постаменте в районе бывшего городского аэродрома.",
    "history": "Памятник установили в 2000 году. Его местоположение напоминает о старом аэродроме Барнаула, располагавшемся в этой части города. Экспонат связан с историей подготовки лётчиков и развитием городской авиации. Сегодня памятник обозначает связь жилого района с прежним аэродромом.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Самолёт Як-52": {
    "detail": "Учебный самолёт Як-52, выставленный перед зданием авиационно-спортивной организации.",
    "history": "Экспонат связан с историей аэроклубов и обучения пилотов. Як-52 использовался для начальной лётной подготовки и спортивных занятий. Барнаульский экземпляр демонстрируется на проспекте Ленина как наземный памятник авиации. Точная дата установки в использованных источниках не подтверждена.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Самолёт Як-28": {
    "detail": "Самолёт-памятник у территории бывшего авиационного училища.",
    "history": "Як-28 в Барнауле установлен на наклонном постаменте у бывшего военного городка авиационного училища. Композиция напоминает об истории авиационного образования города. Сейчас это самостоятельный городской памятный объект; он отличается от учебных Л-39 и Як-52, расположенных в других районах. Точную дату установки необходимо уточнить.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Самолёт Л-39 в Новосиликатном": {
    "detail": "Самолёт-памятник в сквере Новосиликатного микрорайона.",
    "history": "Л-39 появился здесь в честь пятидесятилетия микрорайона. Он напоминает о роли авиации в истории Барнаула и является локальным ориентиром на улице Новосибирской. Это отдельный наземный экспонат: его не следует смешивать с памятником на Взлётной. Точная дата открытия в использованном источнике не обозначена.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
  },
  "Памятник Виктору Цою": {
    "detail": "Скульптурная композиция с гитарой в память о лидере группы «Кино».",
    "history": "Проект осуществили в 2010 году по инициативе Александра Старыгина, при поддержке поклонников творчества музыканта. Автор — Сергей Кульгачёв. Фигура Цоя соединена с каменной стелой, а над ней поднимается зубчатая дуга, отсылающая к песне о звезде. Памятник открыт у учебного корпуса АлтГПУ.",
    "historySource": "https://visitaltai.info/where_visit/objects/monuments/pamyatnik-viktoru-tsoyu/"
  },
  "Памятник жертвам политических репрессий": {
    "detail": "Монумент «Прощание», посвящённый жертвам политических репрессий.",
    "history": "Открыт 4 ноября 2010 года на площади Свободы, где с 1996 года находился закладной камень. Замысел создал Прокопий Щетинин, а воплотить его помог сын Анатолий. Бронзовая композиция показывает прощание отца и ребёнка; её установили на красном гранитном основании. Памятник посвящён человеческим судьбам, пострадавшим от репрессий.",
    "historySource": "https://visitaltai.info/where_visit/objects/monuments/pamyatnik-proshchanie-zhertvam-politicheskikh-repressiy-posvyashchaetsya/"
  },
  "Нулевой километр": {
    "detail": "Колонна с декоративной вазой — символическая начальная точка дорог края.",
    "history": "В 2003 году на площади Советов появился памятный знак, от которого по замыслу авторов отсчитываются расстояния в регионе. Гранитную колонну высотой около шести с половиной метров завершает каменная ваза. Место выбрано недалеко от Главпочтамта. В композицию вписывается и декоративная площадка вокруг колонны.",
    "historySource": "https://visitaltai.info/where_visit/objects/monuments/nulevoy-kilometr/"
  },
  "Паровоз-памятник Л-0186": {
    "detail": "Сохранившийся паровоз серии Л на территории локомотивного депо.",
    "history": "Л-0186 построили в 1947 году на Коломенском заводе. В 2006 году его поставили на постоянную стоянку как памятный экспонат к юбилею Западно-Сибирской железной дороги. Паровоз знакомит с историей послевоенной железнодорожной техники. Поскольку он находится на территории действующего депо, возможность осмотра необходимо согласовать заранее.",
    "historySource": "https://railgallery.ru/railcar/39039/"
  },
  "Памятный знак «Якорь»": {
    "detail": "Якорь на массивном каменном основании — знак памяти моряков.",
    "history": "Создан в 1997 году В. П. Казаковым и Ю. И. Болотовым. Композиция посвящена участникам морских событий Великой Отечественной войны. Сочетание настоящего якоря с природным камнем делает её узнаваемой среди жилой застройки. Находится на пересечении Балтийской и Попова.",
    "historySource": "https://pomnim.1sept.ru/5914"
  },
  "Бюст И. В. Панфилова": {
    "detail": "Памятный бюст генерала Ивана Панфилова на территории гимназии № 69.",
    "history": "Монумент увековечивает память военачальника, чьё имя связано с обороной Москвы в 1941 году. Городской перечень объектов памяти Великой Отечественной войны относит бюст к гимназии № 69. Дата установки и автор не указаны в использованном перечне; возможность осмотра школьной территории следует уточнять.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html"
  },
  "Бюст А. М. Матросова": {
    "detail": "Бюст Александра Матросова на территории гимназии № 42.",
    "history": "Памятник посвящён Герою Советского Союза и связан с сохранением исторической памяти в школьной среде. Муниципальный перечень памятных знаков указывает гимназию № 42 как место расположения. Достоверных сведений о дате открытия и авторстве в данном источнике нет. Свободный доступ на территорию школы не гарантируется.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html"
  },
  "Стела «Город трудовой доблести»": {
    "detail": "Стела в Нагорном парке, посвящённая труду жителей Барнаула в военные годы.",
    "history": "Открытие состоялось 4 ноября 2022 года. Автор объекта — Денис Стритович; установка выполнена в рамках программы Российского военно-исторического общества. Монумент посвящён трудовому подвигу горожан и промышленным предприятиям, которые работали для страны во время Великой Отечественной войны.",
    "historySource": "https://rvio.ru/activities/monumens/stela-barnaul-gorod-trudovoj-doblesti"
  },
  "Колыванская ваза к 250-летию Барнаула": {
    "detail": "Чаша из ревневской яшмы в сквере Пушкина — произведение колыванских камнерезов.",
    "history": "Юбилейную вазу изготовили в 1979 году по проекту Г. Алексеева и посвятили 250-летию города. Она стала частью оформления сквера на проспекте Ленина. Камень и обработка отражают традиции Колыванского камнерезного завода. Ваза — самостоятельный объект искусства, отличный от юбилейной чаши у улицы Короленко.",
    "historySource": "https://kurya.ru/?id_razd=275"
  },
  "Колыванская ваза к 50-летию Алтайского края": {
    "detail": "Декоративная каменная ваза в честь пятидесятилетия Алтайского края.",
    "history": "Ваза расположена в сквере на пересечении проспекта Ленина и улицы Короленко. Её юбилейное назначение связывает памятник с историей региона, а камнерезное исполнение — с традицией алтайских мастеров. Объект занесён в городской перечень культурного наследия как памятник искусства регионального значения.",
    "historySource": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-obektov-kulturnogo-naslediya-pamyatnikov-istorii-i-kultury-raspolozhennykh-na-territorii-go.html"
  }
}; for(const p of window.places)if(p.category==="Памятник"&&Object.prototype.hasOwnProperty.call(records,p.name))Object.assign(p,records[p.name]); })();
