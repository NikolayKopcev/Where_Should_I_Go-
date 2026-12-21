(() => {
  'use strict';
  const languages = {ru:'Русский',en:'English',zh:'中文',hi:'हिन्दी',kk:'Қазақша',de:'Deutsch'};
  const locales = Object.keys(languages);
  const dictionary = new Map();
  function add(rows) {
    rows.trim().split('\n').forEach(row => {
      const entries = row.split('|');
      if(entries.length===6) dictionary.set(entries[0],entries);
    });
  }
  add(`
Настройки|Settings|设置|सेटिंग्स|Баптаулар|Einstellungen
Язык|Language|语言|भाषा|Тіл|Sprache
Оформление|Appearance|外观|थीम|Безендіру|Darstellung
Тайга|Taiga|泰加林|ताइगा|Тайга|Taiga
Ретро|Retro|复古|रेट्रो|Ретро|Retro
Китайская тушь|Chinese ink|水墨|चीनी स्याही|Қытай туші|Chinesische Tusche
Розовый сад|Rose garden|玫瑰园|गुलाब बाग|Раушан бағы|Rosengarten
Река|River|河流|नदी|Өзен|Fluss
Ночь|Night|夜色|रात|Түн|Nacht
Куда сегодня?|Where to today?|今天去哪儿？|आज कहाँ जाएँ?|Бүгін қайда?|Wohin heute?
Барнаул|Barnaul|巴尔瑙尔|बारनाउल|Барнаул|Barnaul
ГОРОДСКОЙ ГИД / АЛТАЙСКИЙ КРАЙ|CITY GUIDE / ALTAI KRAI|城市指南 / 阿尔泰边疆区|शहर की गाइड / अल्ताई क्राय|ҚАЛА ГИДІ / АЛТАЙ ӨЛКЕСІ|STADTFÜHRER / REGION ALTAI
Выходной|A day out|周末游|एक दिन|Демалыс күні|Ein freier Tag
в Барнауле|in Barnaul|巴尔瑙尔|बारनाउल में|Барнаулда|in Barnaul
Афиша, любимые места и прогулки вдоль Оби. Собери свой план на день.|Find events, explore local favourites and walk along the Ob. Plan your day.|发现本地活动、好去处和鄂毕河畔的步行路线，安排一日行程。|स्थानीय कार्यक्रम, पसंदीदा जगहें और ओब नदी के किनारे की सैर चुनकर अपना दिन तय करें।|Қаладағы шаралар, сүйікті орындар мен Обь жағасындағы серуендерден күн жоспарын құрыңыз.|Entdecke Veranstaltungen, Lieblingsorte und Spaziergänge am Ob. Plane deinen Tag.
Выбрать раздел ↗|Explore sections ↗|浏览分类 ↗|श्रेणी चुनें ↗|Бөлімді таңдау ↗|Rubriken entdecken ↗
Разделы|Explore|分类|श्रेणियाँ|Бөлімдер|Entdecken
Маршруты|Routes|路线|मार्ग|Бағыттар|Routen
Мой день|My day|我的行程|मेरा दिन|Менің күнім|Mein Tag
Барнаул · городской гид|Barnaul · city guide|巴尔瑙尔 · 城市指南|बारनाउल · शहर की गाइड|Барнаул · қала гиді|Barnaul · Stadtführer
Скачать для Android ↓|Download for Android ↓|下载安卓版 ↓|Android के लिए डाउनलोड ↓|Android үшін жүктеу ↓|Für Android herunterladen ↓
Выбери вид отдыха|What would you like to do?|想做什么？|आप क्या करना चाहेंगे?|Қалай демалғыңыз келеді?|Worauf hast du Lust?
Парки отдыха|Parks|公园|पार्क|Саябақтар|Parks
Кинотеатры|Cinemas|电影院|सिनेमाघर|Кинотеатрлар|Kinos
Театры|Theatres|剧院|रंगमंच|Театрлар|Theater
Концерты|Concerts|音乐会|संगीत कार्यक्रम|Концерттер|Konzerte
Музеи и выставки|Museums & exhibitions|博物馆与展览|संग्रहालय और प्रदर्शनियाँ|Музейлер мен көрмелер|Museen und Ausstellungen
Городские прогулки|City walks|城市漫步|शहर में सैर|Қалада серуендеу|Stadtspaziergänge
Зоопарк|Zoo|动物园|चिड़ियाघर|Хайуанаттар бағы|Zoo
Бассейны и фитнес|Swimming & fitness|游泳与健身|तैराकी और फ़िटनेस|Бассейн және фитнес|Schwimmen und Fitness
Спортивные мероприятия|Sports events|体育赛事|खेल आयोजन|Спорттық іс-шаралар|Sportveranstaltungen
Клубы и караоке|Clubs & karaoke|夜店与卡拉OK|क्लब और कराओके|Клубтар мен караоке|Clubs und Karaoke
← Все разделы|← All sections|← 所有分类|← सभी श्रेणियाँ|← Барлық бөлімдер|← Alle Rubriken
На ближайшие семь дней|In the next seven days|未来七天|आने वाले सात दिन|Алдағы жеті күн|In den nächsten sieben Tagen
Прогулки|Walks|散步|सैर|Серуен|Spaziergänge
Кино|Cinema|电影|फ़िल्में|Кино|Kino
Ночная жизнь|Nightlife|夜生活|नाइटलाइफ़|Түнгі демалыс|Nachtleben
Спорт|Sport|运动|खेल|Спорт|Sport
Аттракционы|Attractions|游乐设施|आकर्षण|Аттракциондар|Attraktionen
Культура|Culture|文化|संस्कृति|Мәдениет|Kultur
Тематическая иллюстрация редакции гида|Editorial illustration|主题插画|विषयगत चित्रण|Тақырыптық иллюстрация|Redaktionelle Illustration
＋ В мой день|＋ Add to my day|＋ 加入行程|＋ मेरे दिन में जोड़ें|＋ Жоспарыма қосу|＋ Zum Tagesplan
✓ В плане|✓ In my plan|✓ 已加入|✓ योजना में|✓ Жоспарда|✓ Im Tagesplan
Фильмы и сеансы ↗|Films & times ↗|影片与场次 ↗|फ़िल्में व समय ↗|Фильмдер мен сеанстар ↗|Filme und Spielzeiten ↗
Подробнее ↗|Venue details ↗|场馆详情 ↗|विवरण ↗|Толығырақ ↗|Details ↗
На карте ↗|Map ↗|地图 ↗|नक्शा ↗|Картада ↗|Karte ↗
Афиша площадки ↗|Venue listings ↗|场馆日程 ↗|कार्यक्रम सूची ↗|Алаңның афишасы ↗|Veranstaltungsprogramm ↗
Копировать ссылку|Copy link|复制链接|लिंक कॉपी करें|Сілтемені көшіру|Link kopieren
Ссылка скопирована|Link copied|已复制链接|लिंक कॉपी हुआ|Сілтеме көшірілді|Link kopiert
ПЕШКОМ ПО ГОРОДУ|CITY WALKS|城市步行|शहर में पैदल|ҚАЛАДА ЖАЯУ|ZU FUSS DURCH DIE STADT
Готовые маршруты|Walking itineraries|推荐步行路线|तैयार पैदल मार्ग|Дайын бағыттар|Fertige Spaziergänge
Пешком · 3 остановки|On foot · 3 stops|步行 · 3 站|पैदल · 3 पड़ाव|Жаяу · 3 аялдама|Zu Fuß · 3 Stationen
Старый город пешком|Old Town on foot|老城区漫步|पुराने शहर की पैदल सैर|Ескі қалада жаяу|Altstadtrundgang
Барнаул с высоты|Barnaul from above|俯瞰巴尔瑙尔|ऊँचाई से बारनाउल|Барнаул биіктен|Barnaul von oben
Прогулка перед спектаклем|A walk before the show|开演前的漫步|नाटक से पहले सैर|Қойылым алдындағы серуен|Spaziergang vor dem Theater
История города и прогулка по барнаульскому Арбату. Ориентир — 1–2 часа с остановками.|Explore the historic centre and Barnaul’s pedestrian street. Allow 1–2 hours with stops.|沿步行街探索历史中心。含停留约1至2小时。|ऐतिहासिक केंद्र और पैदल सड़क देखें। ठहराव सहित 1–2 घंटे रखें।|Тарихи орталық пен жаяу жүргіншілер көшесін аралаңыз. Аялдамалармен 1–2 сағат керек.|Durch das historische Zentrum und die Fußgängerzone. Mit Stopps etwa 1–2 Stunden.
Набережная, подъём по лестнице и вид на Обь. Ориентир — 1–1,5 часа. На пути есть ступени.|Follow the riverfront and climb the steps for a view of the Ob. Allow 1–1½ hours.|沿河岸登阶眺望鄂毕河。约1至1.5小时，途中有台阶。|नदी किनारे चलें और ओब का नज़ारा देखने सीढ़ियाँ चढ़ें। करीब 1–1.5 घंटे।|Жағалаудан баспалдақпен көтеріліп Обь өзенін тамашалаңыз. Шамамен 1–1,5 сағат.|Am Fluss entlang und über Treppen zum Ausblick auf den Ob. Etwa 1–1½ Stunden.
Начни в центре и закончи у театра кукол. Сверь время спектакля с афишей театра.|Start in the centre and finish at the puppet theatre. Check the theatre’s showtimes.|从中心步行至木偶剧院，请先查询演出时间。|केंद्र से शुरू कर कठपुतली थिएटर पहुँचें। पहले शो का समय जाँचें।|Орталықтан қуыршақ театрына дейін серуендеңіз. Қойылым уақытын тексеріңіз.|Vom Zentrum zum Puppentheater. Prüfe vorab die Spielzeiten.
Добавить остановки|Add stops|加入途经点|पड़ाव जोड़ें|Аялдамаларды қосу|Stationen hinzufügen
Маршрут ↗|Directions ↗|导航 ↗|रास्ता देखें ↗|Бағыт ↗|Wegbeschreibung ↗
ЛИЧНЫЙ ПЛАН|PERSONAL ITINERARY|个人行程|व्यक्तिगत योजना|ЖЕКЕ ЖОСПАР|PERSÖNLICHER TAGESPLAN
Моё время|Visit time|到访时间|जाने का समय|Бару уақыты|Besuchszeit
Убрать|Remove|移除|हटाएँ|Алып тастау|Entfernen
Остановка|Stop|站点|पड़ाव|Аялдама|Station
Открыть весь маршрут в картах ↗|Open full route in Maps ↗|在地图上查看完整路线 ↗|पूरा मार्ग नक्शे में खोलें ↗|Толық бағытты картадан ашу ↗|Gesamte Route auf der Karte ↗
Выбрать места →|Explore places →|浏览地点 →|जगहें चुनें →|Орын таңдау →|Orte entdecken →
Расставь остановки и выбери время посещения. План сохраняется на этом устройстве.|Order your stops and set visit times. Your plan is saved on this device.|调整站点顺序和到访时间。行程保存在此设备上。|पड़ावों का क्रम और समय चुनें। योजना इस डिवाइस पर सहेजी जाती है।|Аялдамалар реті мен уақытын таңдаңыз. Жоспар осы құрылғыда сақталады.|Ordne die Stationen und lege Besuchszeiten fest. Der Plan wird auf diesem Gerät gespeichert.
Выбери место или событие и нажми «В мой день». Здесь появится твой маршрут.|Choose a place or event and tap “Add to my day” to build your itinerary.|选择地点或活动并点击“加入行程”，即可在此规划路线。|जगह या कार्यक्रम चुनकर “मेरे दिन में जोड़ें” दबाएँ। आपका मार्ग यहाँ दिखेगा।|Орын не шараны таңдап, «Жоспарыма қосу» түймесін басыңыз. Бағыт осында көрсетіледі.|Wähle einen Ort oder ein Event und tippe auf „Zum Tagesplan“.
Фотография|Photograph|照片|फ़ोटोग्राफ़|Фотосурет|Foto
Рисунок по фото|Painting based on photograph|照片改绘|फ़ोटो पर आधारित चित्र|Фотосурет бойынша сурет|Gemälde nach Foto
Рассмотреть иллюстрацию|View illustration|查看插画|चित्र देखें|Иллюстрацияны көру|Illustration ansehen
Фотография и авторство|Photograph and attribution|照片与作者|फ़ोटो और श्रेय|Фотосурет пен авторлық|Foto und Urheberschaft
Показать фотографию|Show photograph|显示照片|फ़ोटो दिखाएँ|Фотосуретті көрсету|Foto anzeigen
Лицензия фото и рисунка ↗|Photo and painting license ↗|照片和插画许可 ↗|फ़ोटो और चित्र का लाइसेंस ↗|Фотосурет пен сурет лицензиясы ↗|Lizenz für Foto und Gemälde ↗
Художественная иллюстрация с помощью ИИ. Детали могут отличаться.|AI-assisted artistic illustration. Details may differ.|AI 辅助艺术插画，细节可能有所不同。|एआई की सहायता से बनाई गई कलात्मक चित्रकारी। विवरण अलग हो सकते हैं।|ЖИ көмегімен жасалған көркем иллюстрация. Бөлшектері өзгеше болуы мүмкін.|KI-gestützte künstlerische Illustration. Details können abweichen.
Источники и авторство|Sources and attribution|来源和作者|स्रोत और श्रेय|Дереккөздер мен авторлық|Quellen und Urheberschaft
Фоторепортаж о реставрации ↗|Restoration photo report ↗|修复工程摄影报道 ↗|जीर्णोद्धार की फ़ोटो रिपोर्ट ↗|Қалпына келтіру туралы фоторепортаж ↗|Fotobericht zur Restaurierung ↗
Исторический источник ↗|Historical source ↗|历史资料来源 ↗|ऐतिहासिक स्रोत ↗|Тарихи дереккөз ↗|Historische Quelle ↗
Фотографии на городском сайте ↗|Photos on city website ↗|市政网站照片 ↗|नगर वेबसाइट पर तस्वीरें ↗|Қала сайтындағы фотосуреттер ↗|Fotos auf der Stadtwebsite ↗
Фотографии|Photos|照片|तस्वीरें|Фотосуреттер|Fotos
Найти фотографии места ↗|Find venue photos ↗|查找场所照片 ↗|जगह की तस्वीरें खोजें ↗|Орынның фотоларын іздеу ↗|Fotos des Ortes suchen ↗
Источник фотографии ↗|Photo source ↗|照片来源 ↗|तस्वीर का स्रोत ↗|Фотосурет дереккөзі ↗|Bildquelle ↗
Сохранённая афиша|Saved listings|已保存的日程|सहेजी गई सूची|Сақталған афиша|Gespeichertes Programm
Часть площадок ответила|Some venues have updated|部分场馆已更新|कुछ जगहों की सूची अपडेट हुई|Кей алаңдар жаңартылды|Einige Veranstalter haben aktualisiert
Расписание обновлено|Schedule updated|日程已更新|सूची अपडेट हुई|Кесте жаңартылды|Programm aktualisiert
Сохранено|Saved|已保存|सहेजा गया|Сақталды|Gespeichert
Цену уточняйте у организатора|Check the price with the organiser|价格请咨询主办方|कीमत आयोजक से पूछें|Бағасын ұйымдастырушыдан біліңіз|Preis beim Veranstalter erfragen
Цена в кассе|Price at box office|票价请咨询售票处|काउंटर पर कीमत|Бағасы кассада|Preis an der Kasse
В подключённых афишах пока нет спортивных мероприятий на эту неделю.|No sports events listed for this week yet.|本周暂无已公布的体育赛事。|इस सप्ताह कोई खेल आयोजन सूचीबद्ध नहीं है।|Осы аптаға спорттық шаралар әзірге жарияланбаған.|Für diese Woche sind noch keine Sportveranstaltungen gelistet.
Переместить выше|Move up|上移|ऊपर ले जाएँ|Жоғары жылжыту|Nach oben
Переместить ниже|Move down|下移|नीचे ले जाएँ|Төмен жылжыту|Nach unten
Скопировать ссылку на площадку|Copy venue link|复制场馆链接|जगह का लिंक कॉपी करें|Алаң сілтемесін көшіру|Link zum Veranstalter kopieren
Закрыть|Close|关闭|बंद करें|Жабу|Schließen
`);
  add(`Вариант оформления|Design variant|设计变体|डिज़ाइन विकल्प|Безендіру нұсқасы|Gestaltungsvariante\nГоры и вулканы|Mountains and volcanoes|山脉与火山|पर्वत और ज्वालामुखी|Таулар мен жанартаулар|Berge und Vulkane`);
  // Alpha 14: six-language interface and selected catalogue translations.
  add(`
Гид по Барнаулу|Barnaul city guide|巴尔瑙尔城市指南|बारनाउल शहर की गाइड|Барнаул қаласының гиді|Stadtführer Barnaul
Время уточняйте|Check the time|时间请确认|समय की पुष्टि करें|Уақытын нақтылаңыз|Uhrzeit erfragen
Возраст уточняйте у организатора|Check age restrictions with the organiser|年龄限制请咨询主办方|आयु सीमा आयोजक से पूछें|Жас шектеуін ұйымдастырушыдан сұраңыз|Altersgrenze beim Veranstalter erfragen
Условия посещения уточняйте|Check admission conditions|入场条件请确认|प्रवेश की शर्तें पूछें|Кіру шарттарын нақтылаңыз|Besuchsbedingungen erfragen
Календарь соревнований. Допуск зрителей уточняйте.|Competition calendar. Check spectator admission.|赛事日历。观众入场请确认。|प्रतियोगिता कैलेंडर। दर्शकों के प्रवेश की पुष्टि करें।|Жарыс күнтізбесі. Көрермендердің кіру шарттарын нақтылаңыз.|Wettkampfkalender. Zuschauerzulassung erfragen.
Индивидуальная карикатура готовится|Individual illustration in preparation|专属插画制作中|विशेष चित्र तैयार हो रहा है|Жеке иллюстрация дайындалуда|Individuelle Illustration in Arbeit
Индивидуальная карикатура|Individual illustration|专属插画|विशेष चित्र|Жеке иллюстрация|Individuelle Illustration
Изображение недоступно|Image unavailable|图片不可用|चित्र उपलब्ध नहीं है|Сурет қолжетімсіз|Bild nicht verfügbar
Фото объекта · карикатура готовится|Venue photo · illustration in preparation|地点照片 · 插画制作中|स्थान की तस्वीर · चित्र तैयार हो रहा है|Нысан фотосы · иллюстрация дайындалуда|Foto des Ortes · Illustration in Arbeit
Лицензированный источник · карикатура готовится|Licensed source · illustration in preparation|授权来源 · 插画制作中|लाइसेंस प्राप्त स्रोत · चित्र तैयार हो रहा है|Лицензияланған дереккөз · иллюстрация дайындалуда|Lizenzierte Quelle · Illustration in Arbeit
Площадка события|Event venue|活动场地|कार्यक्रम स्थल|Іс-шара орны|Veranstaltungsort
Карточка события|Event details|活动详情|कार्यक्रम का विवरण|Іс-шара мәліметтері|Veranstaltungsdetails
Поделиться событием|Share event|分享活动|कार्यक्रम साझा करें|Іс-шарамен бөлісу|Veranstaltung teilen
Места и их расписание|Places and opening schedules|地点及开放时间|स्थल और समय-सारणी|Орындар және кестесі|Orte und Öffnungszeiten
Афиша места|Venue events|场地活动|स्थल के कार्यक्रम|Орын афишасы|Veranstaltungen am Ort
История и подробности|History and details|历史与详情|इतिहास और विवरण|Тарихы мен мәліметтері|Geschichte und Details
Период афиши|Event period|活动日期范围|कार्यक्रम अवधि|Афиша кезеңі|Veranstaltungszeitraum
7 дней|7 days|7天|7 दिन|7 күн|7 Tage
30 дней|30 days|30天|30 दिन|30 күн|30 Tage
Оригинал и художественная версия|Original and artistic version|原图与艺术版本|मूल और कलात्मक संस्करण|Түпнұсқа және көркем нұсқа|Original und künstlerische Fassung
Оригинал в полном размере|Full-size original|完整尺寸原图|पूर्ण आकार में मूल चित्र|Толық өлшемдегі түпнұсқа|Original in voller Größe
Локальная копия|Local copy|本地副本|स्थानीय प्रति|Жергілікті көшірме|Lokale Kopie
Художественная версия ещё не утверждена.|The artistic version has not yet been approved.|艺术版本尚未获批。|कलात्मक संस्करण अभी स्वीकृत नहीं है।|Көркем нұсқа әлі бекітілмеген.|Die künstlerische Fassung ist noch nicht freigegeben.
Источник|Source|来源|स्रोत|Дереккөз|Quelle
Лицензия|Licence|许可证|लाइसेंस|Лицензия|Lizenz
Лицензия карикатуры|Illustration licence|插画许可证|चित्र का लाइसेंस|Иллюстрация лицензиясы|Illustrationslizenz
Карикатура|Illustration|插画|चित्र|Иллюстрация|Illustration
Увеличить изображение|Enlarge image|放大图片|चित्र बड़ा करें|Суретті үлкейту|Bild vergrößern
Фотографии|Photos|照片|तस्वीरें|Фотосуреттер|Fotos
Адрес уточняйте у организатора|Check the address with the organiser|地址请咨询主办方|पता आयोजक से पूछें|Мекенжайды ұйымдастырушыдан нақтылаңыз|Adresse beim Veranstalter erfragen
Адрес страницы — выдели и скопируй|Select and copy the page address|选择并复制网页地址|पृष्ठ का पता चुनें और कॉपी करें|Бет мекенжайын белгілеп көшіріңіз|Seitenadresse markieren und kopieren
Редакционный анонс|Editorial announcement|编辑推荐活动|संपादकीय घोषणा|Редакциялық хабарландыру|Redaktioneller Veranstaltungshinweis
Место проведения|Location|举办地点|आयोजन स्थल|Өтетін орны|Veranstaltungsort
Время начала уже прошло. Статус уточняйте у организатора.|The scheduled start time has passed. Check the status with the organiser.|计划开始时间已过。状态请咨询主办方。|निर्धारित समय बीत चुका है। स्थिति आयोजक से पूछें।|Басталу уақыты өтіп кетті. Мәртебесін ұйымдастырушыдан нақтылаңыз.|Die geplante Startzeit ist vorbei. Status beim Veranstalter erfragen.
СОБЫТИЯ ГОРОДА|CITY EVENTS|城市活动|शहर के कार्यक्रम|ҚАЛА ІС-ШАРАЛАРЫ|STADTVERANSTALTUNGEN
Город|City|城市|शहर|Қала|Stadt
Стоимость|Price|价格|कीमत|Бағасы|Preis
Все|All|全部|सभी|Барлығы|Alle
Бесплатно|Free|免费|मुफ़्त|Тегін|Kostenlos
Платно|Paid|收费|सशुल्क|Ақылы|Kostenpflichtig
Уточнить|Check details|请确认|पुष्टि करें|Нақтылау|Nachfragen
Дата (до 30 дней)|Date (up to 30 days)|日期（30天内）|तारीख (30 दिनों तक)|Күні (30 күнге дейін)|Datum (bis 30 Tage)
Поиск событий|Search events|搜索活动|कार्यक्रम खोजें|Іс-шараларды іздеу|Veranstaltungen suchen
Название или площадка|Name or venue|名称或场地|नाम या स्थल|Атауы немесе орны|Name oder Veranstaltungsort
Скрыть события, время начала которых прошло|Hide events whose start time has passed|隐藏已过开始时间的活动|बीते प्रारंभ समय वाले कार्यक्रम छिपाएँ|Басталу уақыты өткен шараларды жасыру|Veranstaltungen mit vergangener Startzeit ausblenden
Применить фильтры|Apply filters|应用筛选|फ़िल्टर लागू करें|Сүзгілерді қолдану|Filter anwenden
Сбросить|Reset|重置|रीसेट करें|Қалпына келтіру|Zurücksetzen
Вид мероприятия|Event category|活动类别|कार्यक्रम श्रेणी|Іс-шара түрі|Veranstaltungsart
Сегодня|Today|今天|आज|Бүгін|Heute
Завтра|Tomorrow|明天|कल|Ертең|Morgen
Неделя|Week|一周|सप्ताह|Апта|Woche
Выходные|Weekend|周末|सप्ताहांत|Демалыс күндері|Wochenende
Месяц|Month|一个月|महीना|Ай|Monat
Найдено|Found|找到|मिले|Табылды|Gefunden
вне кино|other events|其他活动|अन्य कार्यक्रम|басқа шаралар|andere Veranstaltungen
кино|cinema|电影|फ़िल्में|кино|Kino
Киносеансы|Film screenings|电影场次|फ़िल्म शो|Киносеанстар|Filmvorführungen
Афиша по выбранным фильтрам|Events matching your filters|筛选后的活动|फ़िल्टर के अनुसार कार्यक्रम|Сүзгіге сай афиша|Veranstaltungen nach Filtern
Концерты, спорт, выставки и другие события|Concerts, sports, exhibitions and other events|音乐会、体育、展览及其他活动|संगीत, खेल, प्रदर्शनियाँ और अन्य कार्यक्रम|Концерттер, спорт, көрмелер және басқа шаралар|Konzerte, Sport, Ausstellungen und weitere Veranstaltungen
Подтверждённых событий пока нет. Проверьте расписание у организатора.|No confirmed events yet. Check the organiser’s schedule.|暂无已确认活动。请查询主办方日程。|अभी कोई पुष्ट कार्यक्रम नहीं है। आयोजक की समय-सारणी देखें।|Расталған шаралар әзірге жоқ. Кестені ұйымдастырушыдан тексеріңіз.|Noch keine bestätigten Veranstaltungen. Programm beim Veranstalter prüfen.
Подтверждённых событий в подключённых источниках пока нет. Это не означает, что площадка не проводит мероприятия. Проверьте расписание у организатора.|No confirmed events in the connected sources yet. The venue may still hold events. Check its schedule.|已接入来源暂无已确认活动，但场地仍可能举办活动。请查询主办方日程。|जुड़े स्रोतों में अभी पुष्ट कार्यक्रम नहीं हैं। स्थल पर कार्यक्रम हो सकते हैं। आयोजक की समय-सारणी देखें।|Қосылған дереккөздерде расталған шаралар жоқ. Орын шара өткізуі мүмкін. Кестесін ұйымдастырушыдан тексеріңіз.|Noch keine bestätigten Veranstaltungen in den angebundenen Quellen. Der Ort kann dennoch Veranstaltungen anbieten. Programm beim Veranstalter prüfen.
Сайты мест из каталога|Venue websites|地点网站|स्थलों की वेबसाइटें|Каталогтағы орындардың сайттары|Websites der Orte
Сайт организатора или источник сведений|Organiser website or information source|主办方网站或信息来源|आयोजक की वेबसाइट या सूचना स्रोत|Ұйымдастырушы сайты немесе дереккөз|Veranstalterwebsite oder Informationsquelle
Ссылки для самостоятельной проверки. Не все сайты предоставляют автоматическую афишу.|Links for independent checking. Not all sites provide an automated event feed.|供自行查询的链接。并非所有网站都提供自动活动列表。|स्वयं जाँचने के लिंक। सभी साइटें स्वचालित कार्यक्रम सूची नहीं देतीं।|Өз бетіңізше тексеруге арналған сілтемелер. Барлық сайтта автоматты афиша жоқ.|Links zur eigenen Prüfung. Nicht alle Websites bieten einen automatischen Veranstaltungskalender.
← Назад в раздел|← Back to section|← 返回分类|← श्रेणी पर वापस|← Бөлімге қайту|← Zurück zur Rubrik
← Афиша|← Events|← 返回活动|← कार्यक्रमों पर वापस|← Афишаға қайту|← Zum Programm
Запрашиваем расписание на семь дней…|Loading the seven-day schedule…|正在获取七天日程…|सात दिनों की समय-सारणी लोड हो रही है…|Жеті күндік кесте жүктелуде…|Sieben-Tage-Programm wird geladen…
Время барнаульское.|Times are local to Barnaul.|时间为巴尔瑙尔当地时间。|समय बारनाउल का स्थानीय है।|Барнаул уақытымен.|Alle Zeiten gelten für Barnaul.
Поиск по городу|Search the city|搜索城市地点|शहर में खोजें|Қала бойынша іздеу|Stadt durchsuchen
Название, адрес или категория|Name, address or category|名称、地址或类别|नाम, पता या श्रेणी|Атауы, мекенжайы немесе санаты|Name, Adresse oder Kategorie
Версия|Version|版本|संस्करण|Нұсқа|Version
Объектов|Places|地点数|स्थल|Нысандар|Orte
От|From|起|से|Бастап|Ab
от|from|起|से|бастап|ab
Свободный вход|Free admission|免费入场|निःशुल्क प्रवेश|Кіру тегін|Freier Eintritt
свободный вход|free admission|免费入场|निःशुल्क प्रवेश|кіру тегін|freier Eintritt
Раздел 18+ скрыт семейным режимом.|The 18+ section is hidden by family mode.|18+分类已被家庭模式隐藏。|18+ श्रेणी पारिवारिक मोड में छिपी है।|18+ бөлімі отбасылық режимде жасырылған.|Der Bereich 18+ ist im Familienmodus ausgeblendet.
Раздел скрыт семейным режимом.|This section is hidden by family mode.|此分类已被家庭模式隐藏。|यह श्रेणी पारिवारिक मोड में छिपी है।|Бөлім отбасылық режимде жасырылған.|Diese Rubrik ist im Familienmodus ausgeblendet.
О проекте|About the project|关于项目|परियोजना के बारे में|Жоба туралы|Über das Projekt
Конфиденциальность|Privacy|隐私|गोपनीयता|Құпиялылық|Datenschutz
Обратная связь|Feedback|反馈|प्रतिक्रिया|Кері байланыс|Feedback
Подобрать отдых|Find things to do|寻找休闲活动|गतिविधियाँ खोजें|Демалыс таңдау|Freizeitideen finden
Погулять|Go for a walk|散步|सैर करें|Серуендеу|Spazieren gehen
С детьми|With children|亲子活动|बच्चों के साथ|Балалармен|Mit Kindern
В кино|Go to the cinema|看电影|सिनेमा जाएँ|Киноға бару|Ins Kino
За культурой|Explore culture|体验文化|संस्कृति देखें|Мәдени демалыс|Kultur erleben
Заняться спортом|Do sports|运动|खेलकूद करें|Спортпен айналысу|Sport treiben
Вечером в клуб|Night out|夜间俱乐部|शाम को क्लब|Кешкі клуб|Abends in den Club
Интерес|Interest|兴趣|रुचि|Қызығушылық|Interesse
Предложить три места|Suggest three places|推荐三个地点|तीन स्थल सुझाएँ|Үш орын ұсыну|Drei Orte vorschlagen
Нет мест по выбранным условиям.|No places match these criteria.|没有符合条件的地点。|इन शर्तों से मेल खाने वाले स्थल नहीं हैं।|Шарттарға сай орындар жоқ.|Keine passenden Orte gefunden.
Данные и конфиденциальность|Data and privacy|数据与隐私|डेटा और गोपनीयता|Деректер және құпиялылық|Daten und Datenschutz
Интеграции|Integrations|集成|एकीकरण|Интеграциялар|Integrationen
Редакционная политика|Editorial policy|编辑政策|संपादकीय नीति|Редакциялық саясат|Redaktionsrichtlinien
Права на материалы|Content rights|内容权利|सामग्री के अधिकार|Материал құқықтары|Rechte an Inhalten
Контакты и исправления|Contact and corrections|联系与更正|संपर्क और सुधार|Байланыс және түзетулер|Kontakt und Korrekturen
Бийск|Biysk|比斯克|बिय्स्क|Бийск|Bijsk
Рубцовск|Rubtsovsk|鲁布佐夫斯克|रुब्त्सोव्स्क|Рубцовск|Rubzowsk
Белокуриха|Belokurikha|别洛库里哈|बेलोकुरिखा|Белокуриха|Belokuricha
Республика Алтай|Altai Republic|阿尔泰共和国|अल्ताई गणराज्य|Алтай Республикасы|Republik Altai
Алтайский край|Altai Krai|阿尔泰边疆区|अल्ताई क्राय|Алтай өлкесі|Region Altai
Межрегиональные соревнования по плаванию «Кубок Сибири»|Siberia Cup interregional swimming competition|“西伯利亚杯”跨地区游泳比赛|साइबेरिया कप अंतर-क्षेत्रीय तैराकी प्रतियोगिता|«Сібір кубогы» өңіраралық жүзу жарысы|Überregionaler Schwimmwettkampf „Sibirien-Pokal“
Межрегиональные соревнования по плаванию «Кубок Сибири», 4 этап|Siberia Cup interregional swimming competition, stage 4|“西伯利亚杯”跨地区游泳比赛，第4阶段|साइबेरिया कप अंतर-क्षेत्रीय तैराकी प्रतियोगिता, चरण 4|«Сібір кубогы» өңіраралық жүзу жарысы, 4-кезең|Überregionaler Schwimmwettkampf „Sibirien-Pokal“, 4. Etappe
Фитнес-клуб «Аврора»|Aurora fitness club|“极光”健身俱乐部|अव्रोरा फ़िटनेस क्लब|«Аврора» фитнес клубы|Fitnessclub „Aurora“
Магис Спорт на Взлётной|Magis Sport on Vzlyotnaya Street|Vzlyotnaya街Magis Sport|व्ज़ल्योत्नाया सड़क पर मैजिस स्पोर्ट|Взлётная көшесіндегі Магис Спорт|Magis Sport in der Wsljotnaja-Straße
Магис Спорт на Красноармейском|Magis Sport on Krasnoarmeysky Avenue|Krasnoarmeysky大街Magis Sport|क्रास्नोआर्मेय्स्की एवेन्यू पर मैजिस स्पोर्ट|Красноармейский даңғылындағы Магис Спорт|Magis Sport am Krasnoarmeiski-Prospekt
Летний бассейн санатория «Обь»|Summer pool at Ob health resort|“鄂毕”疗养院夏季泳池|ओब स्वास्थ्य रिसॉर्ट का ग्रीष्मकालीन स्विमिंग पूल|«Обь» шипажайының жазғы бассейні|Sommerbad des Sanatoriums „Ob“
Бассейн, тренажёрный зал и групповые занятия. Уточните возможность разового визита.|Swimming pool, gym and group classes. Check whether a single visit is possible.|泳池、健身房和团体课程。请确认是否可单次入场。|स्विमिंग पूल, जिम और समूह कक्षाएँ। एक बार आने की सुविधा पूछें।|Бассейн, жаттығу залы және топтық сабақтар. Бір реттік кіруді нақтылаңыз.|Schwimmbad, Fitnessraum und Gruppenkurse. Einzelbesuch erfragen.
Клуб с тренажёрным залом и бассейном. На крыше есть открытая зона для плавания.|Club with gym and swimming pool. There is an outdoor swimming area on the roof.|配有健身房和泳池的俱乐部，屋顶设有露天游泳区。|जिम और स्विमिंग पूल वाला क्लब। छत पर खुला तैराकी क्षेत्र है।|Жаттығу залы мен бассейні бар клуб. Шатырда ашық жүзу аймағы бар.|Club mit Fitnessraum und Schwimmbad. Auf dem Dach gibt es einen offenen Schwimmbereich.
Бассейн, тренажёрный зал и занятия в группах. Условия гостевого визита уточняйте.|Swimming pool, gym and group classes. Check guest admission terms.|泳池、健身房和团体课程。访客入场条件请确认。|स्विमिंग पूल, जिम और समूह कक्षाएँ। अतिथि प्रवेश की शर्तें पूछें।|Бассейн, жаттығу залы және топтық сабақтар. Қонақ ретінде кіру шарттарын нақтылаңыз.|Schwimmbad, Fitnessraum und Gruppenkurse. Bedingungen für Gastbesuche erfragen.
Открытый сезонный бассейн с шезлонгами. Подходит для летнего дня.|Seasonal outdoor pool with loungers. Suitable for a summer day.|配有躺椅的季节性露天泳池，适合夏日休闲。|सन लाउंजर वाला मौसमी खुला स्विमिंग पूल। गर्मियों के लिए उपयुक्त।|Жатақ орындықтары бар маусымдық ашық бассейн. Жазғы демалысқа қолайлы.|Saisonales Freibad mit Liegen. Für einen Sommertag geeignet.
Часть описаний и названий показана на языке источника. Адреса сохранены для карт и поиска.|Some descriptions and names are shown in the source language. Addresses are retained for maps and search.|部分描述和名称以来源语言显示。地址保留原文，以便地图和搜索。|कुछ विवरण और नाम स्रोत की भाषा में हैं। पते नक्शे और खोज के लिए मूल रूप में हैं।|Кейбір сипаттамалар мен атаулар дереккөз тілінде көрсетілген. Мекенжайлар карта мен іздеу үшін сақталған.|Einige Beschreibungen und Namen stehen in der Originalsprache. Adressen bleiben für Karten und Suche erhalten.
`);
  add(`
Афиша|Events|活动|कार्यक्रम|Афиша|Veranstaltungen
Проверить афишу ↻|Refresh events ↻|刷新活动 ↻|कार्यक्रम अपडेट करें ↻|Афишаны жаңарту ↻|Veranstaltungen aktualisieren ↻
Проверяем афишу…|Checking events…|正在检查活动…|कार्यक्रम जाँचे जा रहे हैं…|Афиша тексерілуде…|Veranstaltungen werden geprüft…
Источники раздела|Section sources|分类来源|श्रेणी के स्रोत|Бөлім дереккөздері|Quellen der Rubrik
Источники этого места|Venue sources|地点来源|स्थल के स्रोत|Орын дереккөздері|Quellen des Ortes
Источники афиши|Event sources|活动来源|कार्यक्रम के स्रोत|Афиша дереккөздері|Veranstaltungsquellen
Ссылка на источник не означает автоматическое получение расписания. Если события отсутствуют, проверьте сайт организатора.|A source link does not imply an automatic feed. If no events are listed, check the organiser’s website.|来源链接不代表自动获取日程。如无活动，请查看主办方网站。|स्रोत लिंक स्वचालित समय-सारणी की गारंटी नहीं देता। कार्यक्रम न हों तो आयोजक की वेबसाइट देखें।|Дереккөз сілтемесі автоматты кестені білдірмейді. Шаралар болмаса, ұйымдастырушы сайтына қараңыз.|Ein Quellenlink bedeutet keinen automatischen Abruf. Wenn keine Veranstaltungen angezeigt werden, prüfen Sie die Website des Veranstalters.
Свежую афишу получить не удалось. Подтверждённое расписание недоступно; проверьте сайт организатора.|Could not obtain fresh event listings. Confirmed schedules are unavailable; check the organiser’s website.|未能获取最新活动。已确认日程不可用，请查看主办方网站。|नए कार्यक्रम प्राप्त नहीं हुए। पुष्ट समय-सारणी उपलब्ध नहीं है; आयोजक की वेबसाइट देखें।|Жаңа афишаны алу мүмкін болмады. Расталған кесте жоқ; ұйымдастырушы сайтына қараңыз.|Aktuelles Programm konnte nicht abgerufen werden. Bestätigte Termine fehlen; prüfen Sie die Website des Veranstalters.
Сохранённая афиша (может быть устаревшей)|Saved event listings (may be outdated)|已保存的活动（可能过时）|सहेजे गए कार्यक्रम (पुराने हो सकते हैं)|Сақталған афиша (ескірген болуы мүмкін)|Gespeichertes Programm (möglicherweise veraltet)
Последняя публикация|Last publication|最近发布|पिछला प्रकाशन|Соңғы жарияланым|Letzte Veröffentlichung
Нет свежих данных или обновление уже выполняется.|No fresh data, or an update is already running.|暂无新数据，或正在更新。|नया डेटा नहीं है या अपडेट जारी है।|Жаңа дерек жоқ немесе жаңарту жүріп жатыр.|Keine aktuellen Daten oder Aktualisierung läuft bereits.
ссылка, без автоматического сбора|link, no automatic feed|链接，无自动采集|लिंक, स्वचालित संग्रह नहीं|сілтеме, автоматты жинау жоқ|Link, kein automatischer Abruf
редакционная проверка|editorial verification|编辑核实|संपादकीय सत्यापन|редакциялық тексеру|redaktionelle Prüfung
данные не получены|data unavailable|未获取数据|डेटा नहीं मिला|деректер алынбады|keine Daten erhalten
частичные данные|partial data|部分数据|आंशिक डेटा|ішінара деректер|Teildaten
ответ получен, событий|response received, events|已响应，活动数|उत्तर मिला, कार्यक्रम|жауап алынды, шаралар|Antwort erhalten, Veranstaltungen
автосбор, статус пока неизвестен|automatic feed, status unknown|自动采集，状态未知|स्वचालित संग्रह, स्थिति अज्ञात|автоматты жинау, күйі белгісіз|automatischer Abruf, Status unbekannt
Приложение|App|应用|ऐप|Қолданба|App
Установить приложение|Install app|安装应用|ऐप इंस्टॉल करें|Қолданбаны орнату|App installieren
Обновить приложение ↻|Update app ↻|更新应用 ↻|ऐप अपडेट करें ↻|Қолданбаны жаңарту ↻|App aktualisieren ↻
Локальная демонстрация · обновления отключены.|Local preview · updates disabled.|本地预览 · 更新已禁用。|स्थानीय पूर्वावलोकन · अपडेट बंद हैं।|Жергілікті көрсетілім · жаңарту өшірулі.|Lokale Vorschau · Updates deaktiviert.
Локальная демонстрация: установка и сетевые обновления отключены.|Local preview: installation and online updates are disabled.|本地预览：安装和在线更新已禁用。|स्थानीय पूर्वावलोकन: इंस्टॉलेशन और ऑनलाइन अपडेट बंद हैं।|Жергілікті көрсетілім: орнату мен онлайн жаңарту өшірулі.|Lokale Vorschau: Installation und Online-Updates deaktiviert.
Не удалось проверить обновление. Текущая версия сохранена.|Could not check for updates. The current version is retained.|无法检查更新。已保留当前版本。|अपडेट की जाँच नहीं हो सकी। मौजूदा संस्करण सुरक्षित है।|Жаңартуды тексеру мүмкін болмады. Ағымдағы нұсқа сақталды.|Updateprüfung fehlgeschlagen. Aktuelle Version bleibt erhalten.
Проверяем обновления…|Checking for updates…|正在检查更新…|अपडेट की जाँच…|Жаңарту тексерілуде…|Updates werden geprüft…
Новой версии не обнаружено. Афиша проверяется отдельно.|No new version found. Event listings are checked separately.|未发现新版本。活动列表单独检查。|नया संस्करण नहीं मिला। कार्यक्रम अलग से जाँचे जाते हैं।|Жаңа нұсқа табылмады. Афиша бөлек тексеріледі.|Keine neue Version gefunden. Veranstaltungen werden separat geprüft.
Приложение Android / iPhone|Android / iPhone app|Android / iPhone 应用|Android / iPhone ऐप|Android / iPhone қолданбасы|Android-/iPhone-App
Прежний Android APK · Яндекс Диск ↗|Previous Android APK · Yandex Disk ↗|旧版 Android APK · Yandex Disk ↗|पुराना Android APK · Yandex Disk ↗|Бұрынғы Android APK · Яндекс Диск ↗|Frühere Android-APK · Yandex Disk ↗
Прежний Android APK (отдельная версия) ↗|Previous Android APK (separate version) ↗|旧版 Android APK（独立版本）↗|पुराना Android APK (अलग संस्करण) ↗|Бұрынғы Android APK (бөлек нұсқа) ↗|Frühere Android-APK (separate Version) ↗
Куда сегодня? — приложение|Where to today? — app|今天去哪儿？— 应用|आज कहाँ जाएँ? — ऐप|Бүгін қайда? — қолданба|Wohin heute? — App
Установить на устройство|Install on device|安装到设备|डिवाइस पर इंस्टॉल करें|Құрылғыға орнату|Auf Gerät installieren
Проверить и применить обновление|Check and apply update|检查并应用更新|अपडेट जाँचें और लागू करें|Жаңартуды тексеру және қолдану|Update prüfen und anwenden
Автоматически проверять и применять обновления|Automatically check and apply updates|自动检查并应用更新|स्वचालित रूप से अपडेट जाँचें और लागू करें|Жаңартуды автоматты тексеру және қолдану|Updates automatisch prüfen und anwenden
Поделиться приложением|Share app|分享应用|ऐप साझा करें|Қолданбамен бөлісу|App teilen
Перенос данных на другой телефон|Transfer data to another phone|将数据转移到另一部手机|दूसरे फ़ोन पर डेटा स्थानांतरित करें|Деректерді басқа телефонға көшіру|Daten auf anderes Telefon übertragen
Скачать резервную копию|Download backup|下载备份|बैकअप डाउनलोड करें|Сақтық көшірмені жүктеу|Sicherung herunterladen
Восстановить из файла|Restore from file|从文件恢复|फ़ाइल से पुनर्स्थापित करें|Файлдан қалпына келтіру|Aus Datei wiederherstellen
Выберите резервную копию|Select backup|选择备份|बैकअप चुनें|Сақтық көшірмені таңдаңыз|Sicherung auswählen
Ссылка скопирована.|Link copied.|链接已复制。|लिंक कॉपी हुआ।|Сілтеме көшірілді.|Link kopiert.
Сборка|Build|构建版本|बिल्ड|Жинақ|Build
Без интернета · сохранённые данные могут быть устаревшими.|Offline · saved data may be outdated.|离线 · 保存的数据可能过时。|ऑफ़लाइन · सहेजा डेटा पुराना हो सकता है।|Интернет жоқ · сақталған дерек ескі болуы мүмкін.|Offline · gespeicherte Daten möglicherweise veraltet.
Интернет подключён.|Connected to the internet.|网络已连接。|इंटरनेट जुड़ा है।|Интернет қосылды.|Internet verbunden.
Публичный сайт|Public website|公开网站|सार्वजनिक वेबसाइट|Ашық сайт|Öffentliche Website
локальная проверка оформления|local design preview|本地设计预览|स्थानीय डिज़ाइन पूर्वावलोकन|Жергілікті безендіруді тексеру|Lokale Designvorschau
афиша из сохранённого снимка, онлайн-обновления отключены|saved event snapshot, online updates disabled|已保存活动快照，在线更新已禁用|सहेजे गए कार्यक्रम, ऑनलाइन अपडेट बंद हैं|Сақталған афиша, онлайн жаңарту өшірулі|Gespeichertes Programm, Online-Updates deaktiviert
`);
  // Alpha 16: all section titles and web/native update messages.
  add(`
Все разделы отдыха и событий|All leisure and event categories|所有休闲与活动分类|मनोरंजन और कार्यक्रमों की सभी श्रेणियाँ|Демалыс пен іс-шаралардың барлық бөлімдері|Alle Freizeit- und Veranstaltungskategorien
Исторические дома|Historic buildings|历史建筑|ऐतिहासिक इमारतें|Тарихи ғимараттар|Historische Gebäude
Памятники|Monuments|纪念碑|स्मारक|Ескерткіштер|Denkmäler
Храмы|Places of worship|宗教建筑|धार्मिक स्थल|Ғибадат орындары|Sakralbauten
Рестораны и кафе|Restaurants & cafés|餐厅与咖啡馆|रेस्तराँ और कैफ़े|Мейрамханалар мен дәмханалар|Restaurants und Cafés
Животные и семейный отдых|Animals & family outings|动物与家庭休闲|पशु और पारिवारिक मनोरंजन|Жануарлар және отбасылық демалыс|Tiere und Familienfreizeit
Детям и родителям|For children & parents|亲子活动|बच्चों और माता-पिता के लिए|Балалар мен ата-аналарға|Für Kinder und Eltern
Экскурсии и гиды|Tours & guides|观光与导游|भ्रमण और गाइड|Экскурсиялар мен гидтер|Führungen und Guides
Торговые центры и события|Shopping centres & events|购物中心与活动|शॉपिंग सेंटर और कार्यक्रम|Сауда орталықтары мен іс-шаралар|Einkaufszentren und Veranstaltungen
Алтай и поездки|Altai & trips|阿尔泰与旅行|अल्ताई और यात्राएँ|Алтай және саяхаттар|Altai und Ausflüge
Зоопарк и фермы|Zoo & farms|动物园与农场|चिड़ियाघर और फ़ार्म|Хайуанаттар бағы мен фермалар|Zoo und Bauernhöfe
Курорты и санатории|Resorts & health retreats|度假村与疗养院|रिसॉर्ट और स्वास्थ्य केंद्र|Курорттар мен шипажайлар|Kurorte und Sanatorien
Офлайн-режим пока недоступен. Сайт работает через интернет.|Offline mode is unavailable. The website works online.|离线模式暂不可用，网站需要联网。|ऑफ़लाइन मोड उपलब्ध नहीं है। वेबसाइट इंटरनेट से चलती है।|Офлайн режим әзірге қолжетімсіз. Сайт интернет арқылы жұмыс істейді.|Offline-Modus nicht verfügbar. Die Website funktioniert online.
Художественное оформление|Artistic theme|艺术主题|कलात्मक थीम|Көркем безендіру|Künstlerische Gestaltung
Все разделы →|All categories →|所有分类 →|सभी श्रेणियाँ →|Барлық бөлімдер →|Alle Kategorien →
Обновление через RuStore|Update via RuStore|通过 RuStore 更新|RuStore से अपडेट|RuStore арқылы жаңарту|Update über RuStore
Android · автономный каталог.|Android · offline catalogue.|Android · 离线目录。|Android · ऑफ़लाइन कैटलॉग।|Android · автономды каталог.|Android · Offline-Katalog.
Android-приложение. Каталог и городские дополнения доступны без сети. Обновления APK устанавливаются через RuStore после публикации.|Android app. The catalogue and city packs work offline. APK updates are installed through RuStore after publication.|Android 应用。目录和城市扩展包可离线使用。发布后通过 RuStore 安装 APK 更新。|Android ऐप। कैटलॉग और शहर पैक ऑफ़लाइन चलते हैं। प्रकाशन के बाद APK अपडेट RuStore से मिलेंगे।|Android қолданбасы. Каталог пен қала пакеттері офлайн қолжетімді. Жарияланғаннан кейін APK RuStore арқылы жаңартылады.|Android-App. Katalog und Stadtpakete funktionieren offline. APK-Updates werden nach Veröffentlichung über RuStore installiert.
Обновление APK: откройте RuStore и проверьте доступные обновления.|APK update: open RuStore and check for updates.|APK 更新：打开 RuStore 检查更新。|APK अपडेट: RuStore खोलें और अपडेट देखें।|APK жаңарту: RuStore ашып, жаңартуларды тексеріңіз.|APK-Update: RuStore öffnen und nach Updates suchen.
Установка и офлайн-режим зависят от браузера.|Installation and offline mode depend on your browser.|安装和离线模式取决于浏览器。|इंस्टॉलेशन और ऑफ़लाइन मोड ब्राउज़र पर निर्भर हैं।|Орнату мен офлайн режим браузерге байланысты.|Installation und Offline-Modus hängen vom Browser ab.
Этот браузер не поддерживает автоматическое обновление приложения.|This browser does not support automatic app updates.|此浏览器不支持应用自动更新。|यह ब्राउज़र ऐप के स्वतः अपडेट का समर्थन नहीं करता।|Бұл браузер қолданбаны автоматты жаңартуды қолдамайды.|Dieser Browser unterstützt keine automatischen App-Updates.
Не удалось проверить обновление. Текущая версия сохранена.|Could not check for updates. The current version is retained.|无法检查更新，已保留当前版本。|अपडेट की जाँच नहीं हो सकी। मौजूदा संस्करण सुरक्षित है।|Жаңартуды тексеру мүмкін болмады. Ағымдағы нұсқа сақталды.|Updates konnten nicht geprüft werden. Die aktuelle Version bleibt erhalten.
Проверяем обновления…|Checking for updates…|正在检查更新…|अपडेट की जाँच हो रही है…|Жаңартулар тексерілуде…|Suche nach Updates…
Применяем обновление…|Applying update…|正在应用更新…|अपडेट लागू हो रहा है…|Жаңарту қолданылуда…|Update wird angewendet…
Офлайн-копия подготовлена.|Offline copy is ready.|离线副本已准备好。|ऑफ़लाइन कॉपी तैयार है।|Офлайн көшірме дайын.|Offline-Kopie ist bereit.
Обновление не установлено. Попробуйте позже.|Update not installed. Try again later.|更新未安装，请稍后重试。|अपडेट इंस्टॉल नहीं हुआ। बाद में फिर प्रयास करें।|Жаңарту орнатылмады. Кейін қайталап көріңіз.|Update nicht installiert. Später erneut versuchen.
Новой версии не обнаружено. Афиша проверяется отдельно.|No new version found. Events are checked separately.|未发现新版本。活动日程单独检查。|नया संस्करण नहीं मिला। कार्यक्रम अलग से जाँचे जाते हैं।|Жаңа нұсқа табылмады. Афиша бөлек тексеріледі.|Keine neue Version gefunden. Veranstaltungen werden separat geprüft.
Подготавливаем приложение.|Preparing the app.|正在准备应用。|ऐप तैयार किया जा रहा है।|Қолданба дайындалуда.|App wird vorbereitet.
Приложение готово к автономному запуску.|The app is ready for offline use.|应用已准备好离线运行。|ऐप ऑफ़लाइन उपयोग के लिए तैयार है।|Қолданба офлайн іске қосуға дайын.|Die App ist für die Offline-Nutzung bereit.
Приложение открыто в отдельном окне. Можно проверять обновления.|The app is open in a separate window. You can check for updates.|应用已在独立窗口打开，可以检查更新。|ऐप अलग विंडो में खुला है। अपडेट देख सकते हैं।|Қолданба бөлек терезеде ашылды. Жаңартуларды тексеруге болады.|Die App ist in einem eigenen Fenster geöffnet. Updates können geprüft werden.
`);
  // Alpha 25: offline editorial translations, kept separate from source data.
  add("Лыжная база РЖД «Локомотив»|RZD Lokomotiv ski centre|俄罗斯铁路“火车头”滑雪基地|रूसी रेलवे का लोकोमोटिव स्की केंद्र|РТЖ «Локомотив» шаңғы базасы|RZD-Skizentrum Lokomotiv\nЗимний спортивный отдых и массовые соревнования. Условия проката и доступа уточняйте.|Winter sports and community competitions. Check rental and admission conditions.|冬季运动及大众赛事。请确认租赁和入场条件。|शीतकालीन खेल और सामुदायिक प्रतियोगिताएँ। किराये और प्रवेश की शर्तें पूछें।|Қысқы спорттық демалыс және бұқаралық жарыстар. Жалға алу мен кіру шарттарын нақтылаңыз.|Wintersport und Breitensportwettkämpfe. Verleih- und Zutrittsbedingungen erfragen.\nСтадион «Клевченя»|Klevchenya Stadium|克列夫切尼亚体育场|क्लेवचेन्या स्टेडियम|«Клевченя» стадионы|Stadion Klevchenya\nСтадион для спортивных соревнований, в том числе конькобежных. Доступ зрителей уточняйте.|Stadium hosting sporting competitions, including speed skating. Check spectator admission.|举办体育赛事的体育场，包括速度滑冰。请确认观众入场条件。|स्पीड स्केटिंग सहित खेल प्रतियोगिताओं का स्टेडियम। दर्शकों के प्रवेश की जानकारी लें।|Конькимен жүгіруді қоса алғанда, спорт жарыстары өтетін стадион. Көрермендердің кіруін нақтылаңыз.|Stadion für Sportwettkämpfe, darunter Eisschnelllauf. Zuschauerzutritt erfragen.\nСпортивная школа № 9 — Барнаул|Sports School No. 9 — Barnaul|巴尔瑙尔第9体育学校|खेल विद्यालय संख्या 9 — बरनौल|№ 9 спорт мектебі — Барнауыл|Sportschule Nr. 9 – Barnaul\nПлощадка соревнований по тяжёлой атлетике. Возможность занятий и посещения соревнований уточняйте.|Weightlifting competition venue. Check training and spectator access.|举重比赛场地。请确认训练及观赛条件。|भारोत्तोलन प्रतियोगिता स्थल। प्रशिक्षण और दर्शक प्रवेश की जानकारी लें।|Ауыр атлетика жарыстары өтетін орын. Жаттығу және жарысты тамашалау мүмкіндігін нақтылаңыз.|Austragungsort für Gewichtheben. Trainingsmöglichkeiten und Zuschauerzutritt erfragen.\nСШОР по гимнастике им. С. Г. Хорохордина|S. G. Khorokhordin Olympic reserve gymnastics school|以霍罗霍尔金命名的奥林匹克后备体操学校|एस. जी. खोरोखोर्दिन ओलंपिक रिज़र्व जिम्नास्टिक विद्यालय|С. Г. Хорохордин атындағы олимпиадалық резерв гимнастика мектебі|Olympia-Nachwuchsschule für Gerätturnen S. G. Chorochordin\nСпортивная гимнастика, тренировочные занятия и соревнования. Доступ зрителей уточняйте.|Artistic gymnastics, training and competitions. Check spectator admission.|竞技体操、训练和比赛。请确认观众入场条件。|कलात्मक जिम्नास्टिक, प्रशिक्षण और प्रतियोगिताएँ। दर्शक प्रवेश की जानकारी लें।|Спорттық гимнастика, жаттығулар мен жарыстар. Көрермендердің кіруін нақтылаңыз.|Gerätturnen, Training und Wettkämpfe. Zuschauerzutritt erfragen.\nКамерный театр кукол «У Лукоморья»|U Lukomorya chamber puppet theatre|“卢科莫里耶”小剧场木偶剧院|उ लुकोमोर्ये लघु कठपुतली थिएटर|«У Лукоморья» камералық қуыршақ театры|Kammerpuppentheater U Lukomorya\nКамерные кукольные спектакли для детей и праздничные утренники. Бронь и возраст уточняйте напрямую у театра.|Intimate puppet shows and festive children's performances. Check reservations and age limits with the theatre.|儿童小型木偶剧及节庆演出。请直接向剧院确认预约和年龄限制。|बच्चों के लिए छोटे कठपुतली नाटक और उत्सवी कार्यक्रम। आरक्षण और आयु सीमा थिएटर से पूछें।|Балаларға арналған шағын қуыршақ қойылымдары мен мерекелік ертеңгіліктер. Бронь мен жас шектеуін театрдан нақтылаңыз.|Kleine Puppentheateraufführungen für Kinder und Festprogramme. Reservierung und Altersgrenzen beim Theater erfragen.\nКонтактный зоопарк «Мечтатель»|Mechtatel petting zoo|“梦想家”互动动物园|मेच्तातेल पशु-संपर्क उद्यान|«Мечтатель» жануарлармен байланыс бағы|Streichelzoo Mechtatel\nЗагородная площадка с животными и конными прогулками. Сезонный режим и возможность визита уточняйте у комплекса; конкретных дат пока нет.|Countryside venue with animals and horse rides. Check seasonal opening and visits with the venue; no specific dates are confirmed.|郊外动物互动和骑马场地。请向园区确认季节开放及参观条件；暂无确认日期。|शहर के बाहर जानवरों और घुड़सवारी का स्थल। मौसमी समय और प्रवेश पूछें; निश्चित तिथियाँ अभी पुष्ट नहीं हैं।|Қала сыртындағы жануарлармен танысу және атпен серуендеу орны. Маусымдық кесте мен кіруді нақтылаңыз; нақты күндер әзірге жоқ.|Ländliches Ausflugsziel mit Tieren und Reitangeboten. Saisonzeiten und Besuchsmöglichkeiten erfragen; konkrete Termine fehlen noch.\nСпортивная школа «Дельфин» — Бийск|Delfin sports school — Biysk|比斯克“海豚”体育学校|डेल्फ़िन खेल विद्यालय — बिय्स्क|«Дельфин» спорт мектебі — Бийск|Sportschule Delfin – Bijsk\nСпортивное плавание. Доступ к бассейну и время занятий уточняйте в школе; датированные сеансы не подтверждены.|Competitive swimming. Check pool access and lesson times with the school; dated sessions are not confirmed.|竞技游泳。请向学校确认泳池使用和课程时间；尚无确认场次。|प्रतियोगी तैराकी। पूल में प्रवेश और कक्षा समय स्कूल से पूछें; निश्चित सत्र पुष्ट नहीं हैं।|Спорттық жүзу. Бассейнге кіру мен сабақ уақытын мектептен нақтылаңыз; нақты сеанстар расталмаған.|Sportschwimmen. Zugang zum Becken und Trainingszeiten bei der Schule erfragen; feste Termine sind nicht bestätigt.\nАрт-студия «За рамки»|Za Ramki art studio|“突破框架”艺术工作室|ज़ा राम्की कला स्टूडियो|«За рамки» арт-студиясы|Kunstatelier Za Ramki\nТворческие занятия для детей и взрослых. Декабрьская программа объявлена, но даты на изображениях не проверены; необходима предварительная запись.|Creative classes for children and adults. A December programme was announced, but dates in the images have not been verified; advance booking is required.|面向儿童和成人的创意课程。十二月活动已公布，但图片中的日期尚未核实；需提前预约。|बच्चों और वयस्कों के लिए रचनात्मक कक्षाएँ। दिसंबर कार्यक्रम घोषित है, पर चित्रों की तिथियाँ सत्यापित नहीं हैं; अग्रिम पंजीकरण ज़रूरी है।|Балалар мен ересектерге арналған шығармашылық сабақтар. Желтоқсан бағдарламасы жарияланған, бірақ суреттердегі күндер тексерілмеген; алдын ала жазылу қажет.|Kreativkurse für Kinder und Erwachsene. Das Dezemberprogramm ist angekündigt, die Termine auf den Bildern sind nicht geprüft; Anmeldung erforderlich.\nДетский спортивный центр «Атлет»|Atlet children's sports centre|“运动员”儿童体育中心|अतलेत बाल खेल केंद्र|«Атлет» балалар спорт орталығы|Kindersportzentrum Atlet\nНовый центр греко-римской борьбы. Открыт в октябре 2026 года; расписание занятий и доступ зрителей уточняйте.|New Greco-Roman wrestling centre, opened in October 2026. Check training times and spectator access.|2026年10月开业的古典式摔跤中心。请确认训练时间及观众入场条件。|अक्टूबर 2026 में खुला नया ग्रीको-रोमन कुश्ती केंद्र। प्रशिक्षण समय और दर्शक प्रवेश पूछें।|2026 жылғы қазанда ашылған грек-рим күресі орталығы. Жаттығу кестесі мен көрермендердің кіруін нақтылаңыз.|Neues Zentrum für griechisch-römisches Ringen, eröffnet im Oktober 2026. Trainingszeiten und Zuschauerzutritt erfragen.\nСтанция туризма и экскурсий|Tourism and excursions centre|旅游与研学活动中心|पर्यटन और भ्रमण केंद्र|Туризм және экскурсиялар станциясы|Zentrum für Tourismus und Ausflüge\nДетские туристические объединения, походы и занятия по предварительному согласованию. Публичные даты не подтверждены.|Children's hiking clubs, trips and classes by prior arrangement. Public dates are not confirmed.|儿童旅游社团、徒步及课程需提前联系安排。暂无确认的公开日期。|बच्चों के पर्यटन क्लब, पदयात्राएँ और पूर्व सहमति से कक्षाएँ। सार्वजनिक तिथियाँ पुष्ट नहीं हैं।|Балалар туристік үйірмелері, жорықтар мен сабақтар алдын ала келісім бойынша. Ашық күндер расталмаған.|Kinderwandergruppen, Ausflüge und Kurse nach Vereinbarung. Öffentliche Termine sind nicht bestätigt.\nОтель «Беловодье»|Belovodye Hotel|“别洛沃季耶”酒店|बेलोवोदिये होटल|«Беловодье» қонақүйі|Hotel Belovodye\nКурортный отель с рестораном и оздоровительной инфраструктурой. Новогодние заезды объявлены на 31 декабря — 10 января; точные мероприятия и доступ без проживания уточняйте.|Resort hotel with a restaurant and wellness facilities. New Year stays are announced for 31 December–10 January; check individual events and non-guest access.|设有餐厅及康养设施的度假酒店。跨年入住活动为12月31日至1月10日；请确认具体活动及非住客入场条件。|रेस्तराँ और स्वास्थ्य सुविधाओं वाला रिसॉर्ट होटल। 31 दिसंबर से 10 जनवरी तक नववर्ष प्रवास घोषित हैं; कार्यक्रम और बाहरी आगंतुक प्रवेश पूछें।|Мейрамханасы мен сауықтыру инфрақұрылымы бар курорттық қонақүй. 31 желтоқсан – 10 қаңтарға жаңа жылдық демалыс жарияланған; нақты іс-шаралар мен тұрмай кіру мүмкіндігін нақтылаңыз.|Kurhotel mit Restaurant und Wellnessangeboten. Silvesteraufenthalte sind für den 31. Dezember bis 10. Januar angekündigt; einzelne Veranstaltungen und Zutritt für externe Gäste erfragen.\nТуристическая база «Белокуриха»|Belokurikha recreation base|别洛库里哈旅游休闲基地|बेलोकुरिखा पर्यटन केंद्र|«Белокуриха» туристік базасы|Ferienanlage Belokurikha\nЗагородный отдых, игровые и спортивные площадки. Сезонность, наличие услуг и доступ уточняйте; будущие даты отдельных событий не подтверждены.|Countryside recreation, play and sports areas. Check seasonal opening, available services and access; future event dates are not confirmed.|郊外休闲、游乐及运动场地。请确认季节营业、服务和入场条件；未来活动日期尚未核实。|शहर से बाहर मनोरंजन, खेल और क्रीड़ा स्थल। मौसम, सेवाओं और प्रवेश की जानकारी लें; भावी कार्यक्रमों की तिथियाँ पुष्ट नहीं हैं।|Қала сыртындағы демалыс, ойын және спорт алаңдары. Маусым, қызметтер мен кіру мүмкіндігін нақтылаңыз; алдағы жеке шаралардың күндері расталмаған.|Erholung auf dem Land, Spiel- und Sportplätze. Saison, Angebote und Zugang erfragen; künftige Einzeltermine sind nicht bestätigt.\nМуниципальная библиотека с культурными и творческими программами. Участие и изменения расписания уточняйте в библиотеке.|Municipal library offering cultural and creative programmes. Check participation and schedule changes with the library.|提供文化及创意活动的市立图书馆。请向图书馆确认参与方式及日程变化。|सांस्कृतिक और रचनात्मक कार्यक्रमों वाला नगर पुस्तकालय। भागीदारी और समय में बदलाव पुस्तकालय से पूछें।|Мәдени және шығармашылық бағдарламалары бар қалалық кітапхана. Қатысу мен кесте өзгерістерін кітапханадан нақтылаңыз.|Stadtbibliothek mit Kultur- und Kreativprogrammen. Teilnahme und Terminänderungen bei der Bibliothek erfragen.\nСпортивная арена «Бия»|Biya sports arena|“比亚”体育场|बिया खेल एरीना|«Бия» спорт аренасы|Sportarena Biya\nКаток с прокатом коньков. График массового катания меняется; уточняйте перед поездкой.|Ice rink with skate rental. Public skating times vary; check before travelling.|提供冰鞋租赁的滑冰场。公众滑冰时间可能变动，请出发前确认。|स्केट किराये वाला आइस रिंक। सार्वजनिक स्केटिंग का समय बदलता है; जाने से पहले पूछें।|Коньки жалға берілетін мұз айдыны. Жаппай сырғанау кестесі өзгеруі мүмкін; барар алдында нақтылаңыз.|Eisbahn mit Schlittschuhverleih. Publikumslaufzeiten ändern sich; vor der Anfahrt erfragen.\nКаток спортивной школы № 1|Sports School No. 1 ice rink|第1体育学校滑冰场|खेल विद्यालय संख्या 1 का आइस रिंक|№ 1 спорт мектебінің мұз айдыны|Eisbahn der Sportschule Nr. 1\nОткрытая ледовая площадка со своими коньками. Время работы и состояние льда уточняйте.|Outdoor ice rink; bring your own skates. Check opening times and ice conditions.|室外滑冰场，需自带冰鞋。请确认开放时间和冰面状况。|खुला आइस रिंक; अपने स्केट लाएँ। खुलने का समय और बर्फ़ की स्थिति पूछें।|Өз конькиіңізбен сырғанауға арналған ашық мұз айдыны. Жұмыс уақыты мен мұз жағдайын нақтылаңыз.|Freiluft-Eisbahn; eigene Schlittschuhe mitbringen. Öffnungszeiten und Eiszustand erfragen.\nСпортивно-досуговый центр «Алтай»|Altai sports and leisure centre|阿尔泰体育休闲中心|अल्ताई खेल और मनोरंजन केंद्र|«Алтай» спорт және демалыс орталығы|Sport- und Freizeitzentrum Altai\nЗимняя ледовая площадка без подтверждённого проката. График и состояние льда уточняйте.|Winter ice rink; rental is not confirmed. Check opening times and ice conditions.|冬季滑冰场，租赁服务未确认。请确认开放时间和冰面状况。|शीतकालीन आइस रिंक; किराये की पुष्टि नहीं है। समय और बर्फ़ की स्थिति पूछें।|Қысқы мұз айдыны; жалға беру расталмаған. Кесте мен мұз жағдайын нақтылаңыз.|Winter-Eisbahn ohne bestätigten Verleih. Öffnungszeiten und Eiszustand erfragen.\nЛедовый дворец «Гимаев Арена»|Gimayev Arena ice palace|吉马耶夫冰上体育馆|गिमायेव एरीना आइस पैलेस|«Гимаев Арена» мұз сарайы|Eissporthalle Gimayev Arena\nКрытая ледовая арена для хоккея и массового катания. Актуальные сеансы, стоимость и прокат уточняйте.|Indoor arena for ice hockey and public skating. Check current sessions, prices and rental.|室内冰球和公众滑冰场。请确认当前场次、价格及租赁服务。|आइस हॉकी और सार्वजनिक स्केटिंग का इनडोर एरीना। मौजूदा सत्र, मूल्य और किराये की जानकारी लें।|Хоккей мен жаппай сырғанауға арналған жабық мұз аренасы. Ағымдағы сеанстарды, бағаны және жалға алуды нақтылаңыз.|Hallen-Eisbahn für Eishockey und Publikumslauf. Aktuelle Laufzeiten, Preise und Verleih erfragen.\nДетский центр досуга санатория «Белокуриха»|Children's leisure centre at Belokurikha sanatorium|别洛库里哈疗养院儿童休闲中心|बेलोकुरिखा स्वास्थ्य केंद्र का बाल मनोरंजन केंद्र|«Белокуриха» шипажайының балалар демалыс орталығы|Kinderfreizeitzentrum des Sanatoriums Belokurikha\nИгры и творческие занятия для детей. Возраст, сопровождение и возможность посещения без проживания уточняйте.|Games and creative activities for children. Check age, supervision and admission for non-guests.|儿童游戏和创意活动。请确认年龄、陪同要求及非住客入场条件。|बच्चों के खेल और रचनात्मक गतिविधियाँ। आयु, साथ आने की शर्तें और बिना ठहरे प्रवेश पूछें।|Балаларға арналған ойындар мен шығармашылық сабақтар. Жас, еріп жүру және тұрмай кіру шарттарын нақтылаңыз.|Spiele und Kreativangebote für Kinder. Alter, Begleitung und Zutritt für externe Gäste erfragen.\nСобытие по опубликованному плану библиотеки. Участие и изменения расписания уточняйте.|Event listed in the library programme. Check participation and schedule changes.|图书馆公布的活动。请确认参与方式及日程变动。|पुस्तकालय के प्रकाशित कार्यक्रम का आयोजन। भागीदारी और समय में बदलाव पूछें।|Кітапхананың жарияланған жоспарына сай іс-шара. Қатысу мен кесте өзгерістерін нақтылаңыз.|Veranstaltung laut Bibliotheksprogramm. Teilnahme und Terminänderungen erfragen.\nКонцертная программа. Наличие билетов и изменения расписания уточняйте.|Concert programme. Check ticket availability and schedule changes.|演出活动。请确认余票和日程变动。|संगीत कार्यक्रम। टिकट उपलब्धता और समय में बदलाव पूछें।|Концерттік бағдарлама. Билет бар-жоғын және кесте өзгерістерін нақтылаңыз.|Konzertprogramm. Ticketverfügbarkeit und Terminänderungen erfragen.\nДетская программа санатория. Возраст, сопровождение и возможность посещения без проживания уточняйте.|Children's programme at the sanatorium. Check age, supervision and admission for non-guests.|疗养院儿童活动。请确认年龄、陪同要求及非住客入场条件。|स्वास्थ्य केंद्र का बाल कार्यक्रम। आयु, साथ आने की शर्तें और बिना ठहरे प्रवेश पूछें।|Шипажайдың балалар бағдарламасы. Жас, еріп жүру және тұрмай кіру шарттарын нақтылаңыз.|Kinderprogramm des Sanatoriums. Alter, Begleitung und Zutritt für externe Gäste erfragen.\nКто делает снег?|Who makes snow?|谁制造雪？|बर्फ़ कौन बनाता है?|Қарды кім жасайды?|Wer macht den Schnee?\nВолшебный дедушка не обманул|The magical grandfather kept his promise|魔法爷爷没有失约|जादुई दादाजी ने वादा निभाया|Сиқырлы ата уәдесінде тұрды|Der Zaubergroßvater hielt sein Versprechen\nНовогодние узоры|New Year patterns|新年图案|नववर्ष की आकृतियाँ|Жаңа жылдық өрнектер|Neujahrsmuster\nСнежные сказки|Snowy fairy tales|雪中童话|बर्फ़ीली परीकथाएँ|Қарлы ертегілер|Schneemärchen\nНовогодние сказки матушки Зимы|Mother Winter's New Year tales|冬妈妈的新年童话|शीत माँ की नववर्ष कथाएँ|Қыс ананың жаңа жылдық ертегілері|Neujahrsmärchen von Mutter Winter\nНовогодняя круговерть|New Year whirlwind|新年狂欢|नववर्ष की धूम|Жаңа жылдық қарбалас|Neujahrswirbel\nЁлка, подарки, чудеса|Festive tree, gifts and wonders|新年树、礼物与奇迹|उत्सवी पेड़, उपहार और चमत्कार|Шырша, сыйлықтар, ғажайыптар|Festbaum, Geschenke und Wunder\nПодарок для ёлочки|A gift for the festive tree|送给新年树的礼物|उत्सवी पेड़ के लिए उपहार|Шыршаға сыйлық|Ein Geschenk für den Festbaum\nНовогодний переполох|New Year commotion|新年大骚动|नववर्ष की हलचल|Жаңа жылдық әбігер|Neujahrstrubel\nЧудные штуки. Мастерим подарки|Wonderful things: making gifts|奇妙小物：制作礼物|अद्भुत चीज़ें: उपहार बनाना|Ғажайып заттар: сыйлық жасаймыз|Wunderdinge: Geschenke basteln\nВиртуозы Сибири|Virtuosos of Siberia|西伯利亚演奏名家|साइबेरिया के संगीत उस्ताद|Сібірдің виртуоздары|Virtuosen Sibiriens\nТайна волшебного шара|The secret of the magic orb|魔法球的秘密|जादुई गोले का रहस्य|Сиқырлы шардың құпиясы|Das Geheimnis der Zauberkugel\nЧиполлино|Cipollino|洋葱头历险记|चिपोलिनो|Чиполлино|Cipollino\nКонцертный зал Сибирь|Sibir concert hall|西伯利亚音乐厅|सिबिर कॉन्सर्ट हॉल|«Сібір» концерт залы|Konzertsaal Sibir\nМастерская речи «Говорилка»|Govorilka speech workshop|“说说乐”语言工作坊|गोवोरिल्का वाणी कार्यशाला|«Говорилка» сөйлеу шеберханасы|Sprachwerkstatt Govorilka\nТворческая мастерская «Ёжик»|Hedgehog craft workshop|小刺猬手工坊|हेजहॉग शिल्प कार्यशाला|«Кірпі» шығармашылық шеберханасы|Kreativwerkstatt Igel\nТворческая мастерская «Снеговик»|Snowman craft workshop|雪人手工坊|स्नोमैन शिल्प कार्यशाला|«Аққала» шығармашылық шеберханасы|Kreativwerkstatt Schneemann\nЛепка|Modelling|泥塑|मिट्टी से आकृतियाँ बनाना|Мүсіндеу|Modellieren\nТворческая мастерская «Белочка с письмом»|Squirrel with a letter craft workshop|带信的小松鼠手工坊|पत्र वाली गिलहरी शिल्प कार्यशाला|«Хат ұстаған тиін» шығармашылық шеберханасы|Kreativwerkstatt Eichhörnchen mit Brief\nТворческая мастерская «Снегирь»|Bullfinch craft workshop|灰雀手工坊|बुलफिंच पक्षी शिल्प कार्यशाला|«Суықторғай» шығармашылық шеберханасы|Kreativwerkstatt Gimpel\nСобираем пазлы|Puzzle time|拼图时间|पहेलीनुमा चित्र जोड़ना|Пазл құрастыру|Puzzles legen\nСюжетно-ролевые игры|Pretend play|角色扮演游戏|भूमिका निभाने वाले खेल|Сюжеттік-рөлдік ойындар|Rollenspiele\nПодвижные игры|Active games|运动游戏|गतिशील खेल|Қимылды ойындар|Bewegungsspiele\nУточняйте у организатора|Check with the organiser|请向主办方确认|आयोजक से पूछें|Ұйымдастырушыдан нақтылаңыз|Beim Veranstalter erfragen\nАфиша организатора|Organiser's event listings|主办方活动日程|आयोजक की कार्यक्रम सूची|Ұйымдастырушы афишасы|Veranstaltungskalender des Veranstalters\nСохранённые редакционные анонсы; онлайн-афиша недоступна. Уточняйте расписание у организатора.|Saved editorial listings; the online feed is unavailable. Check the organiser's schedule.|已保存的活动公告；在线日程不可用。请向主办方确认。|सहेजी गई संपादकीय घोषणाएँ; ऑनलाइन सूची उपलब्ध नहीं है। आयोजक से समय पूछें।|Сақталған редакциялық хабарландырулар; онлайн афиша қолжетімсіз. Кестені ұйымдастырушыдан нақтылаңыз.|Gespeicherte redaktionelle Ankündigungen; Online-Kalender nicht verfügbar. Termine beim Veranstalter erfragen.\nРедакционный анонс|Editorial listing|编辑整理的公告|संपादकीय घोषणा|Редакциялық хабарландыру|Redaktionelle Ankündigung\nМесто проведения|Venue|举办地点|आयोजन स्थल|Өтетін орын|Veranstaltungsort\nВремя начала уже прошло. Статус уточняйте у организатора.|The scheduled start time has passed. Check the status with the organiser.|预定开始时间已过。请向主办方确认状态。|निर्धारित आरंभ समय बीत चुका है। आयोजक से स्थिति पूछें।|Басталу уақыты өтіп кетті. Мәртебесін ұйымдастырушыдан нақтылаңыз.|Die geplante Startzeit ist vorbei. Status beim Veranstalter erfragen.\nБиблиотека-филиал № 36 — Барнаул|Library branch No. 36 — Barnaul|巴尔瑙尔第36图书馆分馆|बरनौल पुस्तकालय शाखा संख्या 36|№ 36 кітапхана филиалы — Барнауыл|Bibliotheksfiliale Nr. 36 – Barnaul\nБиблиотека-филиал № 3 — Барнаул|Library branch No. 3 — Barnaul|巴尔瑙尔第3图书馆分馆|बरनौल पुस्तकालय शाखा संख्या 3|№ 3 кітапхана филиалы — Барнауыл|Bibliotheksfiliale Nr. 3 – Barnaul\nБиблиотека-филиал № 18 — Барнаул|Library branch No. 18 — Barnaul|巴尔瑙尔第18图书馆分馆|बरनौल पुस्तकालय शाखा संख्या 18|№ 18 кітапхана филиалы — Барнауыл|Bibliotheksfiliale Nr. 18 – Barnaul\nБиблиотека-филиал № 15 — Барнаул|Library branch No. 15 — Barnaul|巴尔瑙尔第15图书馆分馆|बरनौल पुस्तकालय शाखा संख्या 15|№ 15 кітапхана филиалы — Барнауыл|Bibliotheksfiliale Nr. 15 – Barnaul\nБиблиотека-филиал № 17 — Барнаул|Library branch No. 17 — Barnaul|巴尔瑙尔第17图书馆分馆|बरनौल पुस्तकालय शाखा संख्या 17|№ 17 кітапхана филиалы — Барнауыл|Bibliotheksfiliale Nr. 17 – Barnaul\nБиблиотека-филиал № 30 — Барнаул|Library branch No. 30 — Barnaul|巴尔瑙尔第30图书馆分馆|बरनौल पुस्तकालय शाखा संख्या 30|№ 30 кітапхана филиалы — Барнауыл|Bibliotheksfiliale Nr. 30 – Barnaul\nV Марафон дворового хоккея|5th neighbourhood hockey marathon|第五届社区冰球马拉松|पाँचवीं सामुदायिक हॉकी मैराथन|V аула хоккейі марафоны|5. Nachbarschafts-Eishockeymarathon\nКубок Алтайского края по тяжёлой атлетике|Altai Krai weightlifting cup|阿尔泰边疆区举重杯|अल्ताई क्राय भारोत्तोलन कप|Алтай өлкесінің ауыр атлетика кубогы|Gewichtheberpokal der Region Altai\nПервенство Алтайского края по конькобежному спорту|Altai Krai speed skating championship|阿尔泰边疆区速度滑冰锦标赛|अल्ताई क्राय स्पीड स्केटिंग चैंपियनशिप|Алтай өлкесінің конькимен жүгіру біріншілігі|Eisschnelllaufmeisterschaft der Region Altai\nКраевые соревнования по спортивной гимнастике|Regional artistic gymnastics competition|地区竞技体操比赛|क्षेत्रीय कलात्मक जिम्नास्टिक प्रतियोगिता|Спорттық гимнастикадан өлкелік жарыс|Regionaler Gerätturnwettkampf\nУгадай киновселенная Марвел|Guess the Marvel cinematic universe|猜猜漫威电影宇宙|मार्वल सिनेमाई जगत पहचानें|Marvel киноәлемін тап|Errate das Marvel-Filmuniversum\nУгадай мелодию — русские хиты|Guess the tune — Russian hits|猜歌名——俄语热门歌曲|धुन पहचानें — रूसी हिट गीत|Әуенді тап — орысша хиттер|Errate die Melodie – russische Hits\nУгадай мелодию — русские припевы|Guess the tune — Russian choruses|猜歌名——俄语歌曲副歌|धुन पहचानें — रूसी गीतों के मुखड़े|Әуенді тап — орысша қайырмалар|Errate die Melodie – russische Refrains\nКвиз: кино и музыка — новогодний изи|Quiz: film and music — easy New Year edition|电影与音乐问答——新年简单版|फ़िल्म और संगीत क्विज़ — आसान नववर्ष संस्करण|Кино және музыка квизі — жаңа жылдық жеңіл нұсқа|Film- und Musikquiz – leichte Neujahrsausgabe\nMusic party — изи только русское|Music party — easy Russian music|音乐派对——简单俄语歌曲版|म्यूज़िक पार्टी — आसान रूसी संगीत|Music party — жеңіл орысша музыка|Musikparty – einfache russische Musikrunde\nУгадай мелодию — 100 русских хитов 90-х и 00-х|Guess the tune — 100 Russian hits from the 1990s and 2000s|猜歌名——90年代和2000年代的100首俄语金曲|धुन पहचानें — 90 और 2000 के दशकों के 100 रूसी हिट गीत|Әуенді тап — 90 және 2000 жылдардағы 100 орысша хит|Errate die Melodie – 100 russische Hits der 90er und 2000er\nКвиз, плиз! Новогодний изи|Quiz, please! Easy New Year edition|Quiz, please! 新年简单版|Quiz, please! आसान नववर्ष संस्करण|Quiz, please! Жаңа жылдық жеңіл нұсқа|Quiz, please! Leichte Neujahrsausgabe\nУгадай мелодию — новогоднее караоке|Guess the tune — New Year karaoke|猜歌名——新年卡拉OK|धुन पहचानें — नववर्ष कराओके|Әуенді тап — жаңа жылдық караоке|Errate die Melodie – Neujahrskaraoke\nУгадай мелодию — русские хиты, новогодняя игра|Guess the tune — Russian hits, New Year game|猜歌名——俄语金曲新年游戏|धुन पहचानें — रूसी हिट गीत, नववर्ष खेल|Әуенді тап — орысша хиттер, жаңа жылдық ойын|Errate die Melodie – russische Hits, Neujahrsspiel\nУгадай мелодию — 100 русских хитов, новогодняя игра|Guess the tune — 100 Russian hits, New Year game|猜歌名——100首俄语金曲新年游戏|धुन पहचानें — 100 रूसी हिट गीत, नववर्ष खेल|Әуенді тап — 100 орысша хит, жаңа жылдық ойын|Errate die Melodie – 100 russische Hits, Neujahrsspiel\nКвиз, плиз!|Quiz, please!|Quiz, please!|Quiz, please!|Quiz, please!|Quiz, please!\nУгадай мелодию — новогодняя дискотека|Guess the tune — New Year disco|猜歌名——新年迪斯科|धुन पहचानें — नववर्ष डिस्को|Әуенді тап — жаңа жылдық дискотека|Errate die Melodie – Neujahrsdisco\nНовогодняя ёлка Квиз, плиз!|Quiz, please! New Year party|Quiz, please! 新年庆典|Quiz, please! नववर्ष उत्सव|Quiz, please! Жаңа жылдық мереке|Quiz, please! Neujahrsfeier\nКурочка Ряба|Ryaba the hen|母鸡丽娅芭|रियाबा मुर्गी|Ряба тауық|Das Huhn Rjaba\nНовогодний Теремок|New Year fairy-tale cottage|新年童话小屋|नववर्ष की परीकथा वाली कुटिया|Жаңа жылдық ертегі үйшігі|Das Neujahrs-Märchenhäuschen\nСнеговик-Почтовик|The snowman postman|雪人邮递员|हिममानव डाकिया|Аққала пошташы|Der Schneemann als Briefträger\nМишка и Новогодние Шишки|Little bear and the New Year pinecones|小熊与新年松果|नन्हा भालू और नववर्ष के शंकु|Қонжық пен жаңа жылдық бүрлер|Der kleine Bär und die Neujahrszapfen\nКрасная Шапочка|Little Red Riding Hood|小红帽|लिटिल रेड राइडिंग हुड|Қызыл телпек|Rotkäppchen\nБард-кафе «Миминор»|Mi Minor singer-songwriter café|“Mi Minor”民谣音乐咖啡馆|मी माइनर गीतकार कैफ़े|«Миминор» бард-кафесі|Liedermacher-Café Mi Minor\nМелодии зимы — концерт муниципального академического хора|Winter melodies — municipal academic choir concert|冬日旋律——市立学院合唱团音乐会|सर्दियों की धुनें — नगर अकादमिक गायक दल का संगीत कार्यक्रम|Қыс әуендері — қалалық академиялық хор концерті|Wintermelodien – Konzert des städtischen akademischen Chors\nЩелкунчик — балет|The Nutcracker — ballet|胡桃夹子——芭蕾舞剧|द नटक्रैकर — बैले|Шерткіш — балет|Der Nussknacker – Ballett\nЛебединый заказник — выезд из Белокурихи|Swan nature reserve — departure from Belokurikha|天鹅自然保护区——从别洛库里哈出发|हंस प्रकृति अभयारण्य — बेलोकुरिखा से प्रस्थान|Аққулар қорығы — Белокурихадан шығу|Schwanenschutzgebiet – Abfahrt aus Belokuricha\nВечерняя Белокуриха|Belokurikha by night|别洛库里哈夜游|संध्या की बेलोकुरिखा|Кешкі Белокуриха|Belokuricha am Abend\nБелокуриха горная — экскурсия|Mountain Belokurikha — guided tour|山地别洛库里哈——导览|पर्वतीय बेलोकुरिखा — भ्रमण|Таулы Белокуриха — экскурсия|Belokuricha in den Bergen – Führung\nМистическая Церковка|Mystical Tserkovka mountain|神秘的采尔科夫卡山|रहस्यमय त्सेर्कोव्का पर्वत|Тылсым Церковка тауы|Mystischer Berg Zerkowka\nГора Круглая|Kruglaya mountain|克鲁格拉亚山|क्रुगलाया पर्वत|Круглая тауы|Berg Kruglaja\nЛегенды Чуйского тракта и Гейзерное озеро|Legends of the Chuya Highway and Geyser Lake|楚亚公路传说与间歇泉湖|चुया राजमार्ग की कथाएँ और गीज़र झील|Шу тасжолының аңыздары және Гейзер көлі|Legenden des Tschuja-Trakts und Geysirsee\nМанжерок и Чемал|Manzherok and Chemal|曼热罗克与切马尔|मानझेरोक और चेमाल|Манжерок пен Чемал|Manscherok und Tschemal\nБийск — купеческий и православный|Biysk — merchant and Orthodox heritage|比斯克——商贸与东正教遗产|बिय्स्क — व्यापारी और रूढ़िवादी ईसाई विरासत|Бийск — көпестер мен православие мұрасы|Bijsk – Kaufmannstradition und orthodoxes Erbe\nОбзорная экскурсия по Горному Алтаю|Guided overview tour of the Altai Mountains|阿尔泰山区观光导览|अल्ताई पर्वतीय क्षेत्र का परिचयात्मक भ्रमण|Таулы Алтайға шолу экскурсиясы|Übersichtsführung durch den Bergaltai\nМалое Золотое кольцо Алтая|Small Golden Ring of Altai|阿尔泰小金环路线|अल्ताई का छोटा स्वर्णिम चक्र|Алтайдың кіші Алтын шеңбері|Kleiner Goldener Ring des Altai\nПравославные святыни Белокурихи|Orthodox sacred sites of Belokurikha|别洛库里哈东正教圣地|बेलोकुरिखा के रूढ़िवादी ईसाई तीर्थस्थल|Белокуриханың православие киелі орындары|Orthodoxe Heiligtümer Belokurichas\nДо 16:00. Турнир на открытом воздухе; участие по заявке, доступ зрителей уточняйте.|Until 16:00. Outdoor tournament; application required to compete. Check spectator admission.|至16:00。户外比赛；参赛须报名，请确认观众入场条件。|16:00 तक। खुले में टूर्नामेंट; भाग लेने के लिए आवेदन आवश्यक है। दर्शकों के प्रवेश की जानकारी लें।|16:00-ге дейін. Ашық аспан астындағы турнир; қатысуға өтінім қажет, көрермендердің кіруін нақтылаңыз.|Bis 16:00 Uhr. Freiluftturnier; Teilnahme nach Anmeldung. Zuschauerzutritt erfragen.\nОбъявленный период соревнований, время начала и вход зрителей уточняйте.|Published competition dates. Check start time and spectator admission.|已公布比赛日期，请确认开始时间和观众入场条件。|प्रतियोगिता की घोषित तारीखें। आरंभ समय और दर्शकों के प्रवेश की जानकारी लें।|Жарыстың жарияланған мерзімі. Басталу уақыты мен көрермендердің кіруін нақтылаңыз.|Angekündigter Wettkampfzeitraum. Beginn und Zuschauerzutritt erfragen.\nКомандная игра по предварительной регистрации. Цена, наличие мест и возрастной допуск уточняйте.|Team game with advance registration. Check price, availability and age restrictions.|团队游戏，需提前报名。请确认价格、名额及年龄限制。|पूर्व पंजीकरण वाली टीम प्रतियोगिता। मूल्य, उपलब्धता और आयु सीमा की जानकारी लें।|Алдын ала тіркелетін командалық ойын. Бағаны, бос орындарды және жас шектеуін нақтылаңыз.|Teamspiel mit Voranmeldung. Preis, freie Plätze und Altersgrenze erfragen.\nКукольный спектакль; праздничные показы за 500 ₽ включают утренник. Бронь и возраст уточняйте у театра.|Puppet show; festive performances at 500 RUB include a children's celebration. Check booking and age requirements with the theatre.|木偶剧；500卢布的节日场次含儿童庆祝活动。请向剧院确认预订和年龄要求。|कठपुतली नाटक; 500 रूबल के उत्सवी शो में बच्चों का उत्सव शामिल है। बुकिंग और आयु सीमा थिएटर से पूछें।|Қуыршақ қойылымы; 500 рубльдік мерекелік көрсетілімге балалар ертеңгілігі кіреді. Брондау мен жас талабын театрдан нақтылаңыз.|Puppentheater; Festvorstellungen für 500 RUB mit Kinderfeier. Reservierung und Altersgrenze beim Theater erfragen.\nМалый зал ГДК, авторская песня. Условия входа уточняйте.|Small hall of the city cultural centre, singer-songwriter music. Check admission conditions.|市文化宫小厅，原创民谣。请确认入场条件。|नगर सांस्कृतिक केंद्र का छोटा सभागार, गीतकार संगीत। प्रवेश की शर्तें पूछें।|Қалалық мәдениет үйінің кіші залы, авторлық ән. Кіру шарттарын нақтылаңыз.|Kleiner Saal des städtischen Kulturhauses, Liedermachermusik. Zutrittsbedingungen erfragen.\nРасписание объявлено; условия посещения уточняйте у организатора.|Schedule announced; check admission conditions with the organiser.|日程已公布；请向主办方确认参观条件。|कार्यक्रम घोषित है; प्रवेश की शर्तें आयोजक से पूछें।|Кесте жарияланған; қатысу шарттарын ұйымдастырушыдан нақтылаңыз.|Termin angekündigt; Besuchsbedingungen beim Veranstalter erfragen.\nЗаблаговременный анонс. В основной афише появится при попадании в 30-дневный горизонт; сверяйте расписание.|Advance listing. It will appear in the main calendar within the 30-day window; check the schedule.|提前公告。进入30天范围后将显示在主日程中；请核对时间。|अग्रिम घोषणा। 30 दिनों की अवधि में आने पर मुख्य सूची में दिखेगी; समय की पुष्टि करें।|Алдын ала хабарландыру. 30 күндік кезеңге кіргенде негізгі афишада көрінеді; кестені тексеріңіз.|Vorankündigung. Erscheint innerhalb des 30-Tage-Zeitraums im Hauptkalender; Termin abgleichen.\nВыездная программа по опубликованному календарю. Место сбора, погоду, наличие мест и цену уточняйте у организатора.|Trip listed in the published calendar. Check meeting point, weather, availability and price with the organiser.|按已公布日程出行。请向主办方确认集合点、天气、名额和价格。|प्रकाशित कैलेंडर के अनुसार यात्रा। मिलन स्थान, मौसम, उपलब्धता और मूल्य आयोजक से पूछें।|Жарияланған күнтізбе бойынша сапар. Жиналу орнын, ауа райын, бос орындар мен бағаны ұйымдастырушыдан нақтылаңыз.|Ausflug laut veröffentlichtem Kalender. Treffpunkt, Wetter, freie Plätze und Preis beim Veranstalter erfragen.\n← Назад в раздел|← Back to section|← 返回栏目|← अनुभाग में वापस|← Бөлімге қайту|← Zurück zum Bereich\nИсточники|Sources|来源|स्रोत|Дереккөздер|Quellen");
  const themes=["night","taiga","sunset","river","shanghai","india","japan","egypt","folk","mountain"];
  const themeCatalog12={"night":{"name":"Золотой Барнаул","variants":["Эталонный стиль","Императорская роскошь","Вечерний золотой город"]},"taiga":{"name":"Тайга","variants":["Таёжная классика","Таёжный костёр","Северная таёжная сказка"]},"sunset":{"name":"Ретро","variants":["Купеческий Барнаул","Советский культурный плакат","Ретро-открытка"]},"river":{"name":"Река","variants":["Обь и набережная","Речной закат","Старая пристань"]},"shanghai":{"name":"Китайская тушь","variants":["Дракон и пагоды","Китайская тушевая живопись","Праздничный китайский квартал"]},"india":{"name":"Индийский сад","variants":["Цветы, сады и дворцы","Праздник красок","Могольский сад"]},"japan":{"name":"Японский","variants":["Сакура и храмы","Японская гравюра","Дзен-сад"]},"egypt":{"name":"Египетский","variants":["Храмы и песчаник","Нил и оазисы","Сокровища фараонов"]},"folk":{"name":"Русский народный","variants":["Хохлома","Гжель","Сказочная ярмарка"]},"mountain":{"name":"Горы и вулканы","variants":["Горная классика","Вулканический закат","Альпийское озеро"]}};
  const themeCards12={"night:3:theatre":"venues/variant-night-3-theatre.webp","night:3:houses":"venues/variant-night-3-houses.webp","night:3:walks":"venues/variant-night-3-walks.webp","night:3:parks":"venues/variant-night-3-parks.webp","night:3:museums":"venues/variant-night-3-museums.webp","night:3:food":"venues/variant-night-3-food.webp","taiga:1:houses":"venues/variant-taiga-1-houses.webp","taiga:1:churches":"venues/variant-taiga-1-churches.webp","taiga:1:parks":"venues/variant-taiga-1-parks.webp","taiga:1:theatre":"venues/variant-taiga-1-theatre.webp","taiga:1:museums":"venues/variant-taiga-1-museums.webp","taiga:1:region":"venues/variant-taiga-1-region.webp","taiga:2:houses":"venues/variant-taiga-2-houses.webp","taiga:2:churches":"venues/variant-taiga-2-churches.webp","taiga:2:parks":"venues/variant-taiga-2-parks.webp","taiga:2:theatre":"venues/variant-taiga-2-theatre.webp","taiga:2:concerts":"venues/variant-taiga-2-concerts.webp","taiga:2:region":"venues/variant-taiga-2-region.webp","taiga:3:houses":"venues/variant-taiga-3-houses.webp","taiga:3:churches":"venues/variant-taiga-3-churches.webp","taiga:3:parks":"venues/variant-taiga-3-parks.webp","taiga:3:theatre":"venues/variant-taiga-3-theatre.webp","taiga:3:museums":"venues/variant-taiga-3-museums.webp","taiga:3:region":"venues/variant-taiga-3-region.webp","sunset:1:theatre":"venues/variant-sunset-1-theatre.webp","sunset:1:museums":"venues/variant-sunset-1-museums.webp","sunset:1:food":"venues/variant-sunset-1-food.webp","sunset:1:parks":"venues/variant-sunset-1-parks.webp","sunset:1:walks":"venues/variant-sunset-1-walks.webp","sunset:1:cinema":"venues/variant-sunset-1-cinema.webp","sunset:2:theatre":"venues/variant-sunset-2-theatre.webp","sunset:2:museums":"venues/variant-sunset-2-museums.webp","sunset:2:food":"venues/variant-sunset-2-food.webp","sunset:2:parks":"venues/variant-sunset-2-parks.webp","sunset:2:walks":"venues/variant-sunset-2-walks.webp","sunset:2:cinema":"venues/variant-sunset-2-cinema.webp","sunset:3:theatre":"venues/variant-sunset-3-theatre.webp","sunset:3:museums":"venues/variant-sunset-3-museums.webp","sunset:3:food":"venues/variant-sunset-3-food.webp","sunset:3:parks":"venues/variant-sunset-3-parks.webp","sunset:3:walks":"venues/variant-sunset-3-walks.webp","sunset:3:cinema":"venues/variant-sunset-3-cinema.webp","shanghai:1:houses":"venues/variant-shanghai-1-houses.webp","shanghai:1:churches":"venues/variant-shanghai-1-churches.webp","shanghai:1:parks":"venues/variant-shanghai-1-parks.webp","shanghai:1:theatre":"venues/variant-shanghai-1-theatre.webp","shanghai:1:walks":"venues/variant-shanghai-1-walks.webp","shanghai:1:monuments":"venues/variant-shanghai-1-monuments.webp","shanghai:2:houses":"venues/variant-shanghai-2-houses.webp","shanghai:2:churches":"venues/variant-shanghai-2-churches.webp","shanghai:2:parks":"venues/variant-shanghai-2-parks.webp","shanghai:2:theatre":"venues/variant-shanghai-2-theatre.webp","shanghai:2:walks":"venues/variant-shanghai-2-walks.webp","shanghai:2:monuments":"venues/variant-shanghai-2-monuments.webp","shanghai:3:houses":"venues/variant-shanghai-3-houses.webp","shanghai:3:churches":"venues/variant-shanghai-3-churches.webp","shanghai:3:parks":"venues/variant-shanghai-3-parks.webp","shanghai:3:theatre":"venues/variant-shanghai-3-theatre.webp","shanghai:3:walks":"venues/variant-shanghai-3-walks.webp","shanghai:3:monuments":"venues/variant-shanghai-3-monuments.webp","india:1:houses":"venues/variant-india-1-houses.webp","india:1:monuments":"venues/variant-india-1-monuments.webp","india:1:churches":"venues/variant-india-1-churches.webp","india:1:food":"venues/variant-india-1-food.webp","india:1:parks":"venues/variant-india-1-parks.webp","india:1:theatre":"venues/variant-india-1-theatre.webp","india:1:museums":"venues/variant-india-1-museums.webp","india:1:walks":"venues/variant-india-1-walks.webp","india:1:family":"venues/variant-india-1-family.webp","india:2:houses":"venues/variant-india-2-houses.webp","india:2:monuments":"venues/variant-india-2-monuments.webp","india:2:churches":"venues/variant-india-2-churches.webp","india:2:food":"venues/variant-india-2-food.webp","india:2:parks":"venues/variant-india-2-parks.webp","india:2:theatre":"venues/variant-india-2-theatre.webp","india:2:museums":"venues/variant-india-2-museums.webp","india:2:walks":"venues/variant-india-2-walks.webp","india:2:family":"venues/variant-india-2-family.webp","india:3:houses":"venues/variant-india-3-houses.webp","india:3:monuments":"venues/variant-india-3-monuments.webp","india:3:churches":"venues/variant-india-3-churches.webp","india:3:food":"venues/variant-india-3-food.webp","india:3:parks":"venues/variant-india-3-parks.webp","india:3:theatre":"venues/variant-india-3-theatre.webp","india:3:museums":"venues/variant-india-3-museums.webp","india:3:walks":"venues/variant-india-3-walks.webp","india:3:family":"venues/variant-india-3-family.webp","mountain:1:houses":"venues/variant-mountain-1-houses.webp","mountain:1:monuments":"venues/variant-mountain-1-monuments.webp","mountain:1:churches":"venues/variant-mountain-1-churches.webp","mountain:1:food":"venues/variant-mountain-1-food.webp","mountain:1:parks":"venues/variant-mountain-1-parks.webp","mountain:1:region":"venues/variant-mountain-1-region.webp","mountain:1:museums":"venues/variant-mountain-1-museums.webp","mountain:1:walks":"venues/variant-mountain-1-walks.webp","mountain:2:houses":"venues/variant-mountain-2-houses.webp","mountain:2:monuments":"venues/variant-mountain-2-monuments.webp","mountain:2:churches":"venues/variant-mountain-2-churches.webp","mountain:2:food":"venues/variant-mountain-2-food.webp","mountain:2:parks":"venues/variant-mountain-2-parks.webp","mountain:2:region":"venues/variant-mountain-2-region.webp","mountain:2:museums":"venues/variant-mountain-2-museums.webp","mountain:2:walks":"venues/variant-mountain-2-walks.webp","mountain:3:houses":"venues/variant-mountain-3-houses.webp","mountain:3:monuments":"venues/variant-mountain-3-monuments.webp","mountain:3:churches":"venues/variant-mountain-3-churches.webp","mountain:3:food":"venues/variant-mountain-3-food.webp","mountain:3:parks":"venues/variant-mountain-3-parks.webp","mountain:3:region":"venues/variant-mountain-3-region.webp","mountain:3:museums":"venues/variant-mountain-3-museums.webp","mountain:3:walks":"venues/variant-mountain-3-walks.webp","night:2:houses":"venues/variant-night-2-houses.webp","night:2:churches":"venues/variant-night-2-churches.webp","night:2:walks":"venues/variant-night-2-walks.webp","night:2:museums":"venues/variant-night-2-museums.webp","night:2:theatre":"venues/variant-night-2-theatre.webp","night:2:food":"venues/variant-night-2-food.webp","river:1:houses":"venues/variant-river-1-houses.webp","river:1:monuments":"venues/variant-river-1-monuments.webp","river:1:walks":"venues/variant-river-1-walks.webp","river:1:food":"venues/variant-river-1-food.webp","river:1:theatre":"venues/variant-river-1-theatre.webp","river:1:museums":"venues/variant-river-1-museums.webp","river:1:parks":"venues/variant-river-1-parks.webp","river:2:houses":"venues/variant-river-2-houses.webp","river:2:monuments":"venues/variant-river-2-monuments.webp","river:2:walks":"venues/variant-river-2-walks.webp","river:2:food":"venues/variant-river-2-food.webp","river:2:theatre":"venues/variant-river-2-theatre.webp","river:2:museums":"venues/variant-river-2-museums.webp","river:2:parks":"venues/variant-river-2-parks.webp","river:3:houses":"venues/variant-river-3-houses.webp","river:3:monuments":"venues/variant-river-3-monuments.webp","river:3:walks":"venues/variant-river-3-walks.webp","river:3:food":"venues/variant-river-3-food.webp","river:3:theatre":"venues/variant-river-3-theatre.webp","river:3:museums":"venues/variant-river-3-museums.webp","river:3:parks":"venues/variant-river-3-parks.webp"};
  window.guideThemeCards12=themeCards12;
  let prefs={lang:'ru',theme:'night',variant:1};
  try{const stored=JSON.parse(localStorage.getItem('barnaul-preferences-v1')||'{}');if(locales.includes(stored.lang))prefs.lang=stored.lang;if(stored.theme==='rose')stored.theme='india';if(themes.includes(stored.theme))prefs.theme=stored.theme;if([1,2,3].includes(stored.variant))prefs.variant=stored.variant;if(!localStorage.getItem('barnaul-gold60-migrated')){prefs.theme='night';prefs.variant=1;localStorage.setItem('barnaul-preferences-v1',JSON.stringify(prefs));localStorage.setItem('barnaul-gold60-migrated','1');}}catch{}
  const copy=(s)=>dictionary.get(s)?.[locales.indexOf(prefs.lang)]||s;
  const originals=new WeakMap();
  // Translate only whole dictionary phrases and explicitly supported compositions.
  // Source text and all IDs, links, option values and user data remain unchanged.
  const missing14=new Set();
  const months14=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
  const date14=new Map();
  add(`Новые места и расписания|New places and schedules|新地点和日程|नए स्थान और कार्यक्रम|Жаңа орындар мен кестелер|Neue Orte und Termine
Регулярное расписание|Regular schedule|常规时间表|नियमित कार्यक्रम|Тұрақты кесте|Regelmäßige Termine
Сверить расписание|Check schedule|核对时间表|समय देखें|Кестені тексеру|Termine prüfen
Квесты по записи|Escape rooms by reservation|须预约的密室逃脱|बुकिंग वाले एस्केप रूम|Алдын ала жазылатын квесттер|Escape Rooms mit Reservierung
Выставки и сезонные программы|Exhibitions and seasonal programmes|展览和季节活动|प्रदर्शनियाँ और मौसमी कार्यक्रम|Көрмелер мен маусымдық бағдарламалар|Ausstellungen und Saisonprogramme
Сезонные ярмарки|Seasonal markets|季节集市|मौसमी बाज़ार|Маусымдық жәрмеңкелер|Saisonmärkte
Регулярные занятия|Regular classes|定期课程|नियमित कक्षाएँ|Тұрақты сабақтар|Regelmäßige Kurse
Показать 30 дней|Show 30 days|显示30天|30 दिन दिखाएँ|30 күнді көрсету|30 Tage anzeigen
Выбрать сеанс|Select a session|选择场次|सत्र चुनें|Сеансты таңдау|Termin wählen`);
  function localize(source) {
    if(prefs.lang==='ru'||typeof source!=='string') return source;
    const term=source.trim().replace(/\s+/g,' ');
    if(!term)return source;
    function translateTerm(t){
      if(dictionary.has(t))return copy(t);
      // Dates rendered by the existing Russian data formatter.
      const d=t.match(/^(?:[а-яё]{2},?\s*)?(\d{1,2}) ([а-яё]+) (\d{4})(?: г\.)?$/i);
      if(d&&months14.includes(d[2])){
        const k=prefs.lang+':'+t;
        if(prefs.lang==='kk'){const days=['жс','дс','сс','ср','бс','жм','сб'],months=['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'];const dt=new Date(Date.UTC(+d[3],months14.indexOf(d[2]),+d[1]));return days[dt.getUTCDay()]+', '+d[1]+' '+months[dt.getUTCMonth()]+' '+d[3]+' ж.';}
        if(!date14.has(k))date14.set(k,new Intl.DateTimeFormat(prefs.lang,{weekday:'short',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(+d[3],months14.indexOf(d[2]),+d[1]))));
        return date14.get(k);
      }
      if(t.startsWith('— '))return '— '+translateTerm(t.slice(2));
      if(t.includes(' · '))return t.split(' · ').map(translateTerm).join(' · ');
      const colon=t.match(/^([^:]+):\s*(.+)$/);
      if(colon&&dictionary.has(colon[1]))return copy(colon[1])+': '+translateTerm(colon[2]);
      if(t.endsWith(' ↗')&&dictionary.has(t.slice(0,-2)))return copy(t.slice(0,-2))+' ↗';
      for(const key of ['Остановка','Сохранённая афиша','Часть площадок ответила','Расписание обновлено','Сохранено','Версия','от','От']){
        if(t.startsWith(key+' ')&&dictionary.has(key))return copy(key)+t.slice(key.length);
      }
      if(t.endsWith(' Время барнаульское.'))return translateTerm(t.slice(0,-' Время барнаульское.'.length))+' '+copy('Время барнаульское.');
      return t;
    }
    const value=translateTerm(term);
    return value===term?source:source.match(/^\s*/)[0]+value+source.match(/\s*$/)[0];
  }
  function translateNode(node){
    const previous=originals.get(node);
    const source=previous&&previous.output===node.nodeValue?previous.source:node.nodeValue;
    const output=localize(source);
    if(source!==output||previous)originals.set(node,{source,output});
    if(node.nodeValue!==output)node.nodeValue=output;
    if(prefs.lang!=='ru'&&output===source&&/[а-яё]/i.test(source)&&source.trim().length>2&&missing14.size<3000)missing14.add(source.trim());
  }
  const skip14='script,style,[data-no-i18n],textarea,[contenteditable=true],#guide-language option,#guide-theme option,#guide-variant option,#theme-gallery-filter option';
  const attributeOriginal14=new WeakMap();
  function translateAttrs14(el){
    if(el.closest(skip14))return;
    let memo=attributeOriginal14.get(el);if(!memo){memo={};attributeOriginal14.set(el,memo);}
    for(const attr of ['placeholder','title','alt','aria-label']){
      if(!el.hasAttribute(attr))continue;
      const current=el.getAttribute(attr),prior=memo[attr];
      const source=prior&&prior.output===current?prior.source:current,output=localize(source);
      memo[attr]={source,output};if(current!==output)el.setAttribute(attr,output);
    }
  }
  function translate(root){
    if(root.nodeType===3){if(root.parentElement&&!root.parentElement.closest(skip14))translateNode(root);return;}
    if(root.nodeType!==1||root.closest(skip14))return;
    // Option labels may be translated, but never their values used by filters.
    for(const option of [ ...(root.matches('option')?[root]:[]),...root.querySelectorAll('option')]){
      if(!option.closest(skip14)&&!option.hasAttribute('value'))option.value=option.value;
    }
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode()))if(!node.parentElement.closest(skip14))translateNode(node);
    for(const el of [root,...root.querySelectorAll('[aria-label],[placeholder],[title],[alt]')])translateAttrs14(el);
  }
  // A clear fallback notice rather than pretending source-language data are translated.
  const notice14=document.createElement('p');notice14.className='subtle locale-notice14';notice14.hidden=true;notice14.textContent='Часть описаний и названий показана на языке источника. Адреса сохранены для карт и поиска.';
  document.querySelector('main nav').after(notice14);
  const archived={
    'Нагорный парк':['7/76','Nagorny_Park_in_Barnaul.JPG','2007'],
    'Демидовская площадь':['e/ef','Barnaul_-_Demidov_Square.jpg','2006'],
  };
  function gallery(root){
    const cards=root.matches?.('.card')?[root]:Array.from(root.querySelectorAll?.('.card')||[]);
    cards.forEach(card=>{
      const image=card.querySelector('.venue-image'),name=card.querySelector('h3')?.textContent;
      if(!card.dataset.venue||!name||(image?.classList.contains("venue-art-approved")||image?.classList.contains("house-photo")||image?.classList.contains("house-illustration"))||card.querySelector('.venue-gallery,.monument-art-pending'))return;
      const venue=window.places?.find(p=>p.name===card.dataset.venue);
      if(!venue)return;
      const more=document.createElement('details');more.className='venue-gallery';
      const title=document.createElement('summary');title.textContent=card.classList.contains('house-card')?'Найти фотографии места ↗':'Фотографии';more.append(title);
      const galleryLink=(href,label)=>{const a=document.createElement('a');a.href=href;a.rel='external noreferrer';a.textContent=label;return a;};
      if(archived[name]&&!window.venueArtRegistry?.[card.dataset.venue]){
        const [dir,file,year]=archived[name],photo=document.createElement('img');
        const source='https://commons.wikimedia.org/wiki/File:'+file;
        photo.alt=name+' · '+year;
        more.addEventListener('toggle',()=>{if(more.open&&!photo.src)photo.src='https://upload.wikimedia.org/wikipedia/commons/'+dir+'/'+file;});
        photo.addEventListener('error',()=>{photo.hidden=true;});
        const byline=document.createElement('small');byline.append("Muad’Dib · "+year+" · ",galleryLink('https://creativecommons.org/licenses/by-sa/3.0/','CC BY-SA 3.0'));
        more.append(photo,byline,galleryLink(source,'Источник фотографии ↗'));
      }
      if(venue.name==='Универмаг торгового дома Суховых')more.append(galleryLink('https://guestcard.barnaul.org/objects/where_visit/Monuments/univermag-torgovogo-doma-d-n-sukhova-synovya/','Фотографии на городском сайте ↗'));
      more.append(galleryLink('https://yandex.ru/images/search?text='+encodeURIComponent((window.guideCity9||'Барнаул')+' '+venue.name+' '+venue.address),'Найти фотографии места ↗'));
      (image||card.querySelector('h3')).after(more);
    });
  }
  const control=document.createElement('details');
  control.className='guide-settings';
  control.innerHTML='<summary><span aria-hidden="true">⚙</span> <span>Настройки</span></summary><dialog class="settings-body" aria-labelledby="settings-title929"><div class="bar929"><h2 id="settings-title929">Настройки</h2><button type="button">Закрыть</button></div><label><span>Язык</span><select id="guide-language"></select></label><label><span>Оформление</span><select id="guide-theme"></select></label><label><span>Вариант оформления</span><select id="guide-variant"></select></label><img id="guide-variant-preview" alt="Художественная концепция оформления" width="320" height="100"></dialog>';
  document.querySelector('header').append(control);
  const language=control.querySelector('#guide-language'),theme=control.querySelector('#guide-theme');
  locales.forEach(code=>language.add(new Option(languages[code],code)));
  const variant=control.querySelector('#guide-variant'), preview=control.querySelector('#guide-variant-preview');
  // Visual theme catalogue. Only an explicit selection changes the saved theme.
  add(`Другие памятники|Other monuments|其他纪念碑|अन्य स्मारक|Басқа ескерткіштер|Weitere Denkmäler
Иллюстрации для этих памятников ещё готовятся.|Illustrations for these monuments are still being prepared.|这些纪念碑的插图仍在制作中。|इन स्मारकों के चित्र अभी तैयार किए जा रहे हैं।|Бұл ескерткіштердің суреттері әлі дайындалуда.|Illustrationen für diese Denkmäler werden noch vorbereitet.
Рисунок по проверенной фотографии пока не готов.|Artwork based on a verified photograph is not ready yet.|基于已核实照片的绘画尚未完成。|सत्यापित तस्वीर पर आधारित चित्र अभी तैयार नहीं है।|Тикшерелгән фотога нигезләнгән рәсем әлегә әзер түгел.|Eine Illustration nach einem geprüften Foto ist noch nicht verfügbar.
Галерея оформлений|Theme gallery|主题画廊|थीम गैलरी|Безендіру галереясы|Designgalerie
Все стили|All styles|所有主题|सभी शैलियाँ|Барлық стильдер|Alle Stile
Выбрано|Selected|已选择|चयनित|Таңдалды|Ausgewählt
Выбрать оформление|Choose a theme|选择主题|थीम चुनें|Безендіруді таңдау|Design auswählen
Оформление меняет только внешний вид. Ваши места, избранное и план сохраняются.|Appearance changes only the look. Your places, favourites and plan are kept.|主题仅改变外观。地点、收藏和计划均保留。|थीम केवल रूप बदलती है। स्थान, पसंदीदा और योजना सुरक्षित रहते हैं।|Безендіру тек сыртқы көріністі өзгертеді. Орындар, таңдаулылар және жоспар сақталады.|Das Design ändert nur das Aussehen. Orte, Favoriten und Planung bleiben erhalten.
Эталонный стиль|Original style|经典风格|मूल शैली|Үлгі стиль|Originalstil
Императорская роскошь|Imperial splendour|帝王华彩|शाही वैभव|Императорлық сән|Imperiale Pracht
Вечерний золотой город|Golden evening city|金色夜城|सुनहरा शाम का शहर|Алтын кешкі қала|Goldene Abendstadt
Таёжная классика|Classic taiga|经典泰加林|क्लासिक ताइगा|Тайга классикасы|Klassische Taiga
Таёжный костёр|Taiga campfire|泰加林篝火|ताइगा अलाव|Тайга алауы|Lagerfeuer in der Taiga
Северная таёжная сказка|Northern fairy tale|北方童话|उत्तरी परीकथा|Солтүстік ертегі|Nordisches Märchen
Купеческий Барнаул|Merchant-era Barnaul|商贸时代巴尔瑙尔|व्यापारी युग का बारनाउल|Көпестер Барнаулы|Barnaul der Kaufleute
Советский культурный плакат|Soviet cultural poster|苏联文化海报|सोवियत सांस्कृतिक पोस्टर|Кеңестік мәдени плакат|Sowjetisches Kulturplakat
Ретро-открытка|Vintage postcard|复古明信片|विंटेज पोस्टकार्ड|Ретро ашықхат|Vintage-Postkarte
Обь и набережная|Ob riverfront|鄂毕河滨|ओब नदी तट|Обь жағалауы|Ob und Uferpromenade
Речной закат|River sunset|河畔日落|नदी का सूर्यास्त|Өзендегі күн батуы|Sonnenuntergang am Fluss
Старая пристань|Old pier|老码头|पुराना घाट|Ескі айлақ|Alter Anleger
Дракон и пагоды|Dragon and pagodas|龙与宝塔|ड्रैगन और पैगोडा|Айдаһар мен пагодалар|Drache und Pagoden
Китайская тушевая живопись|Chinese ink painting|中国水墨画|चीनी स्याही चित्रकला|Қытай тушь кескіндемесі|Chinesische Tuschemalerei
Праздничный китайский квартал|Festive Chinatown|节日唐人街|उत्सवी चीनी इलाका|Мерекелік қытай кварталы|Festliches Chinatown
Цветы, сады и дворцы|Flowers, gardens and palaces|鲜花、花园与宫殿|फूल, बाग और महल|Гүлдер, бақтар және сарайлар|Blumen, Gärten und Paläste
Праздник красок|Festival of colours|色彩节|रंगों का त्योहार|Түстер мерекесі|Fest der Farben
Могольский сад|Mughal garden|莫卧儿花园|मुगल उद्यान|Моғол бағы|Mogulgarten
Сакура и храмы|Cherry blossoms and temples|樱花与寺庙|चेरी फूल और मंदिर|Сакура мен ғибадатханалар|Kirschblüten und Tempel
Японская гравюра|Japanese woodblock print|日本版画|जापानी छपाई कला|Жапон гравюрасы|Japanischer Holzschnitt
Дзен-сад|Zen garden|禅意花园|ज़ेन उद्यान|Дзен бағы|Zengarten
Храмы и песчаник|Temples and sandstone|神庙与砂岩|मंदिर और बलुआ पत्थर|Ғибадатханалар мен құмтас|Tempel und Sandstein
Нил и оазисы|Nile and oases|尼罗河与绿洲|नील और नखलिस्तान|Ніл мен шұраттар|Nil und Oasen
Сокровища фараонов|Treasures of the pharaohs|法老宝藏|फिरौन के खजाने|Перғауын қазыналары|Schätze der Pharaonen
Хохлома|Khokhloma|霍赫洛马|खोखलोमा|Хохлома|Chochloma
Гжель|Gzhel|格热利|गझेल|Гжель|Gschel
Сказочная ярмарка|Fairy-tale fair|童话集市|परीकथा मेला|Ертегі жәрмеңкесі|Märchenjahrmarkt
Горная классика|Classic mountains|经典山景|क्लासिक पर्वत|Тау классикасы|Klassische Bergwelt
Вулканический закат|Volcanic sunset|火山日落|ज्वालामुखी सूर्यास्त|Жанартаудағы күн батуы|Vulkanischer Sonnenuntergang
Альпийское озеро|Alpine lake|高山湖泊|अल्पाइन झील|Альпі көлі|Alpensee`);
  const galleryButton=document.createElement('button');galleryButton.type='button';galleryButton.id='guide-theme-gallery-open';galleryButton.textContent='Галерея оформлений';control.querySelector('.settings-body').append(galleryButton);
  const themeDialog=document.createElement('dialog');themeDialog.className='theme-gallery13';themeDialog.dataset.noI18n='';themeDialog.setAttribute('aria-labelledby','theme-gallery-title');
  themeDialog.innerHTML='<div class="theme-gallery-head13"><div><h2 id="theme-gallery-title"></h2><p></p></div><button type="button" class="theme-gallery-close13"></button></div><label class="theme-gallery-filter13"><span></span><select id="theme-gallery-filter"></select></label><div class="theme-gallery-grid13"></div>';
  document.body.append(themeDialog);
  const galleryFilter=themeDialog.querySelector('select'),galleryGrid=themeDialog.querySelector('.theme-gallery-grid13'),galleryClose=themeDialog.querySelector('.theme-gallery-close13');
  function drawThemeGallery(){
    const filter=galleryFilter.value||'all';
    themeDialog.querySelector('h2').textContent=copy('Галерея оформлений');themeDialog.querySelector('p').textContent=copy('Оформление меняет только внешний вид. Ваши места, избранное и план сохраняются.');galleryClose.textContent=copy('Закрыть');themeDialog.querySelector('label span').textContent=copy('Оформление');
    galleryFilter.replaceChildren(new Option(copy('Все стили'),'all'),...themes.map(t=>new Option(copy(themeCatalog12[t].name),t)));galleryFilter.value=filter;
    galleryGrid.replaceChildren();
    for(const t of themes.filter(t=>filter==='all'||filter===t)){
      const section=document.createElement('section');section.className='theme-gallery-group13';const heading=document.createElement('h3');heading.textContent=copy(themeCatalog12[t].name);section.append(heading);const row=document.createElement('div');row.className='theme-gallery-row13';
      for(let v=1;v<=3;v++){
        const b=document.createElement('button');b.type='button';b.dataset.themeChoice=t;b.dataset.variantChoice=String(v);b.className='theme-gallery-choice13';const active=t===prefs.theme&&v===prefs.variant;b.setAttribute('aria-pressed',String(active));
        const name=copy(themeCatalog12[t].variants[v-1]);b.setAttribute('aria-label',copy(themeCatalog12[t].name)+' · '+v+' · '+name+(active?' · '+copy('Выбрано'):''));
        const img=document.createElement('img');img.alt='';img.loading='lazy';img.decoding='async';img.width=360;img.height=150;const path='venues/variant-'+t+'-'+v+'.webp';img.src=window.offlineFiles?.[path]||path;
        const text=document.createElement('strong');text.textContent=v+' · '+name;const status=document.createElement('small');status.textContent=copy(active?'Выбрано':'Выбрать оформление');b.append(img,text,status);b.addEventListener('click',()=>{set({theme:t,variant:v});themeDialog.close();control.open=true;galleryButton.focus();});row.append(b);
      }section.append(row);galleryGrid.append(section);
    }
  }
  galleryButton.addEventListener('click',()=>{drawThemeGallery();themeDialog.showModal();themeDialog.scrollTop=0;galleryClose.focus();});galleryClose.addEventListener('click',()=>themeDialog.close());galleryFilter.addEventListener('change',drawThemeGallery);themeDialog.addEventListener('close',()=>{control.open=true;galleryButton.focus();});
  const banner=document.createElement('section');banner.className='theme-banner12';banner.dataset.noI18n='';banner.innerHTML='<div><small>Куда сегодня? · Художественное оформление</small><strong></strong><a href="#sections">Все разделы →</a></div>';document.querySelector('main nav').after(banner);
  function updateBanner(){banner.hidden=(prefs.theme==='night'&&prefs.variant===1)||!['','#home','#sections'].includes(location.hash);banner.querySelector('small').textContent=copy('Куда сегодня?')+' · '+copy('Художественное оформление');banner.querySelector('a').textContent=copy('Все разделы →');banner.querySelector('strong').textContent=copy(themeCatalog12[prefs.theme].variants[prefs.variant-1]);}
  window.addEventListener('hashchange',updateBanner);
  const themeNames=themes.map(t=>themeCatalog12[t].name);
  function refreshSettings(){
    document.documentElement.lang=prefs.lang;
    document.documentElement.dataset.theme=prefs.theme;document.documentElement.dataset.variant=String(prefs.variant);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content',getComputedStyle(document.documentElement).getPropertyValue('--paper').trim());
    language.value=prefs.lang;
    theme.replaceChildren(...themes.map((code,i)=>new Option(copy(themeNames[i]),code)));
    theme.value=prefs.theme;
    variant.replaceChildren(...themeCatalog12[prefs.theme].variants.map((name,i)=>new Option((i+1)+' · '+copy(name),String(i+1))));variant.value=String(prefs.variant);
    const path='venues/variant-'+prefs.theme+'-'+prefs.variant+'.webp';preview.src=window.offlineFiles?.[path]||path;
    updateBanner();
    notice14.hidden=prefs.lang==='ru';
    translate(document.body);
    document.title=copy('Куда сегодня?')+' — '+copy(window.guideCity9||'Барнаул');
  }
  function set(values){
    if(!values||typeof values!=='object')return;
    const target=values.theme==='rose'?'india':values.theme;const nextTheme=themes.includes(target)?target:prefs.theme;const next={lang:locales.includes(values.lang)?values.lang:prefs.lang,theme:nextTheme,variant:[1,2,3].includes(Number(values.variant))?Number(values.variant):nextTheme===prefs.theme?prefs.variant:1};
    if(next.lang===prefs.lang&&next.theme===prefs.theme&&next.variant===prefs.variant)return;
    prefs=next;
    try{localStorage.setItem('barnaul-preferences-v1',JSON.stringify(prefs));}catch{}
    refreshSettings();window.dispatchEvent(new CustomEvent('guide-preferences',{detail:{...prefs}}));
  }
  language.addEventListener('change',()=>set({lang:language.value}));
  theme.addEventListener('change',()=>set({theme:theme.value}));
  variant.addEventListener('change',()=>set({variant:Number(variant.value)}));
  const settings=control.querySelector('.settings-body');
  const openSettings=control.querySelector('summary');
  const closeSettings=settings.querySelector('.bar929 button');
  control.addEventListener('toggle',()=>{
    if(control.open&&!settings.open){
      settings.showModal();settings.scrollTop=0;closeSettings.focus({preventScroll:true});
    }else if(!control.open&&settings.open)settings.close();
  });
  settings.addEventListener('close',()=>{control.open=false;openSettings.focus({preventScroll:true});});
  closeSettings.onclick=()=>settings.close();
  settings.addEventListener('click',event=>{
    if(event.target!==settings)return;
    const r=settings.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)settings.close();
  });
  window.guidePreferences={get:()=>({...prefs}),set,translateText:localize,missingTranslations:()=>[...missing14],addTranslations:(rows)=>{add(rows);translate(document.body);}};
  gallery(document.body);refreshSettings();try{localStorage.setItem('barnaul-preferences-v1',JSON.stringify(prefs));}catch{}
  new MutationObserver(records=>{
    for(const record of records){
      if(record.type==='characterData'){translate(record.target);continue;}
      if(record.type==='attributes'){translateAttrs14(record.target);continue;}
      record.addedNodes.forEach(node=>{if(node.nodeType===1)gallery(node);translate(node);});
    }
  }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','alt','aria-label']});
})();

;(()=>{
'use strict';
const panel=document.querySelector('#panel');if(!panel||document.getElementById('outpost33-style'))return;
const style=document.createElement('style');style.id='outpost33-style';style.textContent=`
main nav{display:flex;flex-wrap:wrap;overflow:visible;gap:6px;position:sticky;top:0;z-index:5;background:var(--paper);padding:5px 0;margin:14px 0;align-items:center}
main nav>*{max-width:100%;white-space:normal}main nav a[href="#sections"]{background:var(--action);color:var(--on-action);border-radius:10px}
#panel{scroll-margin-top:150px}.outpost-back{display:inline-block;margin-bottom:12px}.outpost-search{display:grid;gap:8px;margin:0 0 18px}.outpost-search input{width:100%;min-width:0}.outpost-count{display:block;font-size:12px;font-weight:500;color:var(--muted);margin:0 12px 10px}.outpost-art{display:grid;place-items:center;aspect-ratio:2/1;width:100%;background:var(--aqua);color:var(--ink)}.outpost-art svg{width:60%;height:75%;max-height:120px}.outpost-credits{flex-basis:100%;font-size:13px}.outpost-results:empty{display:none}.source-health li{margin:8px 0;overflow-wrap:anywhere}.source-health{margin:18px 0}.source-health summary{cursor:pointer;font-weight:650}
@media(max-width:650px){main nav{gap:4px}main nav a{padding:7px 9px;font-size:14px}main nav button{padding:6px 9px;font-size:13px}main nav [role=status]{flex-basis:100%;font-size:12px}#panel{scroll-margin-top:150px}.hero h1{font-size:clamp(36px,9vw,56px)}}`;
document.head.append(style);
const labels={ru:['Поиск по городу','Название, адрес или категория','Объектов','Найдено','Ничего не найдено','Очистить поиск','© 2026 Цифровой Форпост. Независимый городской гид.'],en:['Search the city','Name, address or category','Places','Found','No matches','Clear search','© 2026 Digital Outpost. Independent city guide.'],de:['Stadt durchsuchen','Name, Adresse oder Kategorie','Orte','Gefunden','Keine Treffer','Suche löschen','© 2026 Digital Outpost. Unabhängiger Stadtführer.'],zh:['城市搜索','名称、地址或类别','地点','找到','没有结果','清除搜索','© 2026 Digital Outpost。独立城市指南。'],kk:['Қаланы іздеу','Атауы, мекенжайы немесе санаты','Нысандар','Табылды','Ештеңе табылмады','Іздеуді тазалау','© 2026 Digital Outpost. Тәуелсіз қала гиді.'],hi:['शहर में खोजें','नाम, पता या श्रेणी','स्थान','मिले','कोई परिणाम नहीं','खोज साफ़ करें','© 2026 Digital Outpost. स्वतंत्र शहर गाइड।']};
const words=()=>labels[document.documentElement.lang]||labels.ru;
const make=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e;};
const setText=(e,v)=>{if(e.textContent!==v)e.textContent=v;};
const norm=v=>String(v??'').toLowerCase().replace(/ё/g,'е').trim();
const data=()=>places.filter(p=>p&&allowedPlace(p));
const art={churches:'M8 43h48M15 43V24h34v19M21 24V16l11-8 11 8v8M32 8V2M27 5h10M27 43V33h10v10',food:'M12 4v16c0 6 12 6 12 0V4M18 4v39M43 4c-8 0-11 11-11 20h11v19M43 4v20',sport:'M20 5h24v12c0 10-5 16-12 16s-12-6-12-16V5M20 9H9v7c0 8 6 12 13 12M44 9h11v7c0 8-6 12-13 12M32 33v9M22 43h20'};
function fixArt(card,id){const image=card.querySelector('img');if(!art[id]||!image)return;const box=make('div','outpost-art');box.setAttribute('aria-hidden','true');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');for(const [k,v] of Object.entries({viewBox:'0 0 64 48',fill:'none',stroke:'currentColor','stroke-width':'2.6','stroke-linejoin':'round','stroke-linecap':'round'}))svg.setAttribute(k,v);path.setAttribute('d',art[id]);svg.append(path);box.append(svg);image.replaceWith(box);}
let searchValue='';
function search(){const result=panel.querySelector('.outpost-results'),status=panel.querySelector('.outpost-search small');if(!result||!status)return;const q=norm(searchValue),w=words(),rows=data().filter(p=>q&&q.split(/\s+/).every(t=>norm([p.name,p.address,p.category,p.detail,...[p.name,p.category,p.detail].map(x=>window.guidePreferences.translateText(x))].join(' ')).includes(t)));const key=JSON.stringify([q,rows.map(p=>p.name),document.documentElement.lang]);if(result.dataset.key!==key){result.dataset.key=key;result.replaceChildren();if(q&&rows.length){const wrap=make('div','grid');wrap.innerHTML=rows.map(placeCard).join('');result.append(wrap);}else if(q){const message=make('p','empty');message.textContent=w[4];result.append(message);}}setText(status,q?w[3]+': '+rows.length:'');}
function enhance(){const foldersEl=panel.querySelector('.folders');if(!foldersEl)return;const counts={};for(const p of data()){for(const [id] of folders){if(placeInSection(p,id))counts[id]=(counts[id]||0)+1;}}const w=words();for(const card of foldersEl.querySelectorAll('a.folder')){const id=card.hash.replace('#section-','');const image=card.querySelector('img[data-section-art]');if(image){const original=window.guideRetroArt?.[id];const next=sectionArt11(id,original);if(next&&image.getAttribute('src')!==next)image.setAttribute('src',next);image.onerror=()=>{image.onerror=null;if(original)image.setAttribute('src',original);};}const duplicates=card.querySelectorAll('.folder-count,.outpost-count');duplicates.forEach((el,i)=>{if(i)el.remove()});let count=card.querySelector('.folder-count,.outpost-count');if(!count){count=make('small','outpost-count');count.dataset.noI18n='';card.append(count);}count.dataset.noI18n='';setText(count,w[2]+': '+(counts[id]||0));}let form=panel.querySelector('.outpost-search');if(!form){form=make('div','outpost-search');form.dataset.noI18n='';const label=make('label');label.htmlFor='outpost-city-search';const input=make('input');input.type='search';input.id='outpost-city-search';input.maxLength=120;input.value=searchValue;const clear=make('button');clear.type='button';const status=make('small');status.setAttribute('role','status');const result=make('div','outpost-results');form.append(label,input,clear,status);foldersEl.before(form,result);input.addEventListener('input',()=>{searchValue=input.value;search();});clear.addEventListener('click',()=>{searchValue='';input.value='';search();input.focus();});}setText(form.querySelector('label'),w[0]);form.querySelector('input').placeholder=w[1];setText(form.querySelector('button'),w[5]);search();}
const footer=document.querySelector('footer');if(footer){const old=footer.querySelector('[data-outpost]');if(old)old.hidden=true;const credits=make('div','outpost-credits');credits.dataset.noI18n='';footer.append(credits);const update=()=>setText(credits,words()[6]);update();window.addEventListener('guide-preferences',update);}
window.guidePreferences?.addTranslations(`Все разделы|All categories|全部分类|सभी श्रेणियाँ|Барлық бөлімдер|Alle Kategorien\n← Все разделы|← All categories|← 全部分类|← सभी श्रेणियाँ|← Барлық бөлімдер|← Alle Kategorien\nГлавная|Home|首页|मुखपृष्ठ|Басты бет|Startseite\nЖивотные и семейный отдых|Animals & family activities|动物与家庭休闲|पशु और पारिवारिक गतिविधियाँ|Жануарлар және отбасылық демалыс|Tiere und Familienfreizeit\nДетям и родителям|Kids and parents|亲子活动|बच्चे और माता-पिता|Балалар мен ата-аналар|Kinder und Eltern\nЭкскурсии и гиды|Tours and guides|游览与导游|भ्रमण और गाइड|Экскурсиялар мен гидтер|Führungen und Guides\nТорговые центры и события|Shopping centres and events|购物中心及活动|शॉपिंग सेंटर और कार्यक्रम|Сауда орталықтары және іс-шаралар|Einkaufszentren und Veranstaltungen\nАлтай и поездки|Altai and trips|阿尔泰旅行|अल्ताई यात्राएँ|Алтай және саяхат|Altai und Ausflüge\nАфиша места|Venue events|场所活动|स्थल के कार्यक्रम|Нысан афишасы|Veranstaltungen am Ort`);
let pending=false;function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;enhance();});}
new MutationObserver(schedule).observe(panel,{childList:true});window.addEventListener('guide-preferences',schedule);window.addEventListener('guide-catalog-loaded',schedule);
window.addEventListener('hashchange',()=>{searchValue='';schedule();});document.querySelector('nav a[href="#sections"]')?.addEventListener('click',()=>{searchValue='';if(location.hash==='#sections'){render();panel.scrollIntoView({block:'start'});}});document.querySelector('header .brand')?.addEventListener('click',()=>{if(location.hash==='#home')window.scrollTo(0,0);});schedule();
})();

window.guidePreferences?.addTranslations(`Зоопарк и фермы|Zoo and farms|动物园与农场|चिड़ियाघर और फार्म|Хайуанаттар бағы және фермалар|Zoo und Bauernhöfe
Курорты и санатории|Resorts and sanatoriums|度假村和疗养院|रिसॉर्ट और स्वास्थ्य केंद्र|Курорттар мен шипажайлар|Kurorte und Sanatorien
Афиша раздела|Section events|分类活动|श्रेणी कार्यक्रम|Бөлім афишасы|Veranstaltungen der Rubrik
7 дней|7 days|7天|7 दिन|7 күн|7 Tage
30 дней|30 days|30天|30 दिन|30 күн|30 Tage`);
