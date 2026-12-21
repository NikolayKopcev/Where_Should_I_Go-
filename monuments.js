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
    "url": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "detail": "Мемориал в память о жертвах политических репрессий.",
    "history": "Открыт в 2010 году.",
    "historySource": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула"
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
    "local": "venues/monument-3a5b09e6173ad275-painting.webp",
    "localSha256": "b9e391e28509022b852c719138c18ead3e446ba275d9f8d0c2d5b0b0808271b2",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html",
    "artAlt": "Тематическая иллюстрация: Памятник В. К. Штильке"
  },
  "Памятный знак К. Д. Фролову в Нагорном парке": {
    "local": "venues/monument-da464b71d0c66578-painting.webp",
    "localSha256": "4f497f41c3007e101600d90ad57ec0afd8315c468d4cd7743faaf717ec3a3e2f",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html",
    "artAlt": "Тематическая иллюстрация: Памятный знак К. Д. Фролову в Нагорном парке"
  },
  "Памятник Ф. В. Геблеру": {
    "local": "venues/monument-7b30614b891016ef-painting.webp",
    "localSha256": "7f7ece5ca1d84183340328ace3cda3cb505173f0f87f17446598cfacf86217aa",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://barnaul.press/news/sreda-barnaula-pamyatniki-nagornogo-parka.html",
    "artAlt": "Тематическая иллюстрация: Памятник Ф. В. Геблеру"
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
    "local": "venues/monument-f8e6154c0b355c7c-painting.webp",
    "localSha256": "d5e94cadcf50a6f411b8701f346a57388e49ece2d3297819d76ed7f6019fdb8c",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "artAlt": "Тематическая иллюстрация: Памятник В. И. Ленину на улице Анатолия"
  },
  "Памятник целиннику": {
    "local": "venues/monument-b2e9cfa66f6eb5aa-painting.webp",
    "localSha256": "22293e54b5dc81b613ab13e96a1dcd5e2ba32e24f7abeb8c3b5c3610001f8087",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-obektov-kulturnogo-naslediya-pamyatnikov-istorii-i-kultury-raspolozhennykh-na-territorii-go.html",
    "artAlt": "Тематическая иллюстрация: Памятник целиннику"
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
    "local": "venues/monument-d8f1844630113fe5-painting.webp",
    "localSha256": "2f4943b9e4d390e382a8f285c9945cf9826efb3ede80cf096056a7ac025fc352",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "artAlt": "Тематическая иллюстрация: Памятный знак Ф. Э. Дзержинскому"
  },
  "Бюст М. А. Лисавенко": {
    "local": "venues/monument-9312f98383aad5d1-painting.webp",
    "localSha256": "87aaa7fd42d9be8df9703236ddc351f7151f221ac1741a75210f1b2442418da3",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "artAlt": "Тематическая иллюстрация: Бюст М. А. Лисавенко"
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
    "local": "venues/monument-e8a855011d662955-painting.webp",
    "localSha256": "149f5609e5af1708aded7162e131d61c9a75cdfdbb53607a23db66511ab25f21",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "artAlt": "Тематическая иллюстрация: Бюст П. А. Плотникова"
  },
  "Бюст И. В. Присягина": {
    "local": "venues/monument-00edde565b62b3c9-painting.webp",
    "localSha256": "01cbb44d39cdc5586ac902854c52041c77f48372c82961ddd66b1a1d3a157e3c",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://altapress.ru/amp/story/211327",
    "artAlt": "Тематическая иллюстрация: Бюст И. В. Присягина"
  },
  "Бюст В. Е. Смирнова": {
    "local": "venues/monument-25e6748c185bedb4-painting.webp",
    "localSha256": "03b4fc98a7ee4293b617820633e6f9d4be96a05ecd84f822f8e1bbd2369de81a",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html",
    "artAlt": "Тематическая иллюстрация: Бюст В. Е. Смирнова"
  },
  "Бюст К. Д. Фролова у техникума": {
    "local": "venues/monument-f051d90075cce15d-painting.webp",
    "localSha256": "8fdda56521c033f6539c1f1a8f28d2eaf6a15acde10c2c2b6562dbb06892a95d",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://staslandia.ru/pamyatniki/article_post/pamyatniki?scrollto=1",
    "artAlt": "Тематическая иллюстрация: Бюст К. Д. Фролова у техникума"
  },
  "Бюст М. К. Цаплина": {
    "local": "venues/monument-0927e3e5db4e20db-painting.webp",
    "localSha256": "c76f04ee3b6004fe495e76ada0b52b0010016d2fb377732fde92a95dfe723e5a",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "artAlt": "Тематическая иллюстрация: Бюст М. К. Цаплина"
  },
  "Сквер павших борцов за социализм": {
    "local": "venues/monument-0454cfe076e9abf3-painting.webp",
    "localSha256": "b57997845591d4fecb074f7ffde4ca6770fa9e0cbe67b8a8aa542e19ebf71bcf",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "artAlt": "Тематическая иллюстрация: Сквер павших борцов за социализм"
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
    "local": "venues/monument-e28a492a96281ef2-painting.webp",
    "localSha256": "0f3ce158d438cc9bf06be179005a6665156fa45d799e38cdf248b106f7e303e4",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://altai.aif.ru/society/pamyatnik-samolet_v_barnaule_snimut_i_otremontiruyut",
    "artAlt": "Тематическая иллюстрация: Самолёт Л-39 на Взлётной"
  },
  "Самолёт Як-52": {
    "local": "venues/monument-776f2a5d90f0495b-painting.webp",
    "localSha256": "212e70f746973ade11d08771ff1a1cad56872dacf3426cbcb13539e394fb1d25",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "artAlt": "Тематическая иллюстрация: Самолёт Як-52"
  },
  "Самолёт Л-39 в Новосиликатном": {
    "local": "venues/monument-37a2eb51c12c2975-painting.webp",
    "localSha256": "dbd1809debfaa47552228010063d370df0d3dd1b2e65ff29dd35d596b8f53427",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
    "artAlt": "Тематическая иллюстрация: Самолёт Л-39 в Новосиликатном"
  },
  "Памятник Виктору Цою": {
    "local": "venues/monument-085e5583ed2740ba-painting.webp",
    "localSha256": "1110ff3868c976c2dd30479de006e428059a5cbcc454c67ff98c9f72ebcc4db0",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://barnaul.press/news/sreda-barnaula-pamyatnik-viktoru-tsoyu.html",
    "artAlt": "Тематическая иллюстрация: Памятник Виктору Цою"
  },
  "Памятник жертвам политических репрессий": {
    "local": "venues/monument-152e76755ce4a66c-painting.webp",
    "localSha256": "09f8b4e86f9d7d1a9723ad1cf6b962936b73a4dfd758eb311b8ecdc1eeff4420",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://ru.wikipedia.org/wiki/Список_памятников_Барнаула",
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
    "local": "venues/monument-369de6d789a3def5-painting.webp",
    "localSha256": "66e8dce554a50a06a8b81569076c525ebf24ccf51e8c988f06c255c95ff32a69",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html",
    "artAlt": "Тематическая иллюстрация: Бюст И. В. Панфилова"
  },
  "Бюст А. М. Матросова": {
    "local": "venues/monument-f94aafe229de4992-painting.webp",
    "localSha256": "67343b310a8b441f291396a59c59740d017d8ff2b80a5666d163381aa6fb0ce9",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html",
    "artAlt": "Тематическая иллюстрация: Бюст А. М. Матросова"
  },
  "Стела «Город трудовой доблести»": {
    "local": "venues/monument-e9a96f430eaec8cc-painting.webp",
    "localSha256": "9a1517ba0ff77c3e6936e4edd2f2173f1fc72ccdc1d7aad1f6a62f10eb03958b",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://new.barnaul.org/committee_information/komitet-po-kulture-goroda-barnaula/obekty-kulturnogo-naslediya/perechen-pamyatnikov-i-pamyatnykh-znakov-posvyashchennykh-sobytiyam-velikoy-otechestvennoy-voyny-ras.html",
    "artAlt": "Тематическая иллюстрация: Стела «Город трудовой доблести»"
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
    "local": "venues/monument-6acaa599edc5acab-painting.webp",
    "localSha256": "34d7492d7e289352506f2a308e0552255da2647b90718d8783298b489702921e",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://altlib.ru/pamyatnyie-mesta/pamyatniki-v-m-shukshinu/",
    "artAlt": "Тематическая иллюстрация: Памятник В. М. Шукшину"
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
    "local": "venues/monument-ad687d3cf638d857-painting.webp",
    "localSha256": "eebb49fc4137e6fe195e37ea3fcb8dcb0b6381447db3a53091f115c8c4d2d04b",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://visitaltai.info/where_visit/objects/monuments/pamyatnik-pereselentsam-na-altay/",
    "artAlt": "Тематическая иллюстрация: Памятник переселенцам на Алтай"
  },
  "Памятник А. С. Пушкину": {
    "local": "venues/monument-c7e08471adf6a744-painting.webp",
    "localSha256": "a73babc21b5be8e6cfaab7ab61b69755991e07bc3ddb281a05143398460a4568",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://guestcard.barnaul.org/objects/where_visit/Monuments/skver-imeni-pushkina/",
    "artAlt": "Тематическая иллюстрация: Памятник А. С. Пушкину"
  },
  "Памятник Владимиру Высоцкому": {
    "local": "venues/monument-b4cf94b732e6f6fd-painting.webp",
    "localSha256": "8e90a8d2e953a33a92a0f4d9b226a46df19f23f4eec395f6049dbadfd069579c",
    "thematic": true,
    "credit": "Тематическая иллюстрация с помощью ИИ · не изображение памятника",
    "source": "https://goru.travel/barnaul/places/pamyatniki-skulptury-memorialy",
    "artAlt": "Тематическая иллюстрация: Памятник Владимиру Высоцкому"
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
