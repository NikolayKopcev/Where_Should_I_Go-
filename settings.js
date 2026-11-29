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
  const themes=['taiga','sunset','river','night','shanghai','rose'];
  let prefs={lang:'ru',theme:'taiga'};
  try{const stored=JSON.parse(localStorage.getItem('barnaul-preferences-v1')||'{}');if(locales.includes(stored.lang))prefs.lang=stored.lang;if(themes.includes(stored.theme))prefs.theme=stored.theme;}catch{}
  const copy=(s)=>dictionary.get(s)?.[locales.indexOf(prefs.lang)]||s;
  const originals=new WeakMap();
  function localize(source) {
    if(prefs.lang==='ru') return source;
    const term=source.trim().replace(/\s+/g,' ');
    let value=copy(term);
    if(value===term){
      for(const key of ['Остановка','Сохранённая афиша','Часть площадок ответила','Расписание обновлено','Сохранено']){
        if(term.startsWith(key+' ')){value=copy(key)+term.slice(key.length);break;}
      }
      const ruMonths=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
      const date=term.match(/^(?:[а-яё]{2},?\s*)?(\d{1,2}) ([а-яё]+) (\d{4})(?: г\.)?(.*)$/i);
      if(date&&ruMonths.includes(date[2]))value=new Intl.DateTimeFormat(prefs.lang,{weekday:'short',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(+date[3],ruMonths.indexOf(date[2]),+date[1])))+date[4];
    }
    return value===term?source:source.match(/^\s*/)[0]+value+source.match(/\s*$/)[0];
  }
  function translateNode(node){
    const previous=originals.get(node);
    const source=previous&&previous.output===node.nodeValue?previous.source:node.nodeValue;
    const output=localize(source);
    if(source!==output||previous)originals.set(node,{source,output});
    if(node.nodeValue!==output)node.nodeValue=output;
  }
  function translate(root){
    if(root.nodeType===3){if(root.parentElement&&!root.parentElement.closest('script,style,option,[data-no-i18n]'))translateNode(root);return;}
    if(root.nodeType!==1||root.closest('script,style,option,[data-no-i18n]'))return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode()))if(!node.parentElement.closest('script,style,option,[data-no-i18n]'))translateNode(node);
    [root,...root.querySelectorAll('[aria-label]')].forEach(el=>{
      if(!el.hasAttribute('aria-label'))return;
      const original=el.dataset.labelOriginal||el.getAttribute('aria-label');
      if(dictionary.has(original)){el.dataset.labelOriginal=original;el.setAttribute('aria-label',copy(original));}
    });
  }
  const archived={
    'Нагорный парк':['7/76','Nagorny_Park_in_Barnaul.JPG','2007'],
    'Демидовская площадь':['e/ef','Barnaul_-_Demidov_Square.jpg','2006'],
  };
  function gallery(root){
    const cards=root.matches?.('.card')?[root]:Array.from(root.querySelectorAll?.('.card')||[]);
    cards.forEach(card=>{
      const image=card.querySelector('.venue-image'),name=card.querySelector('h3')?.textContent;
      if(!card.dataset.venue||!name||card.querySelector('.venue-gallery'))return;
      const venue=window.places?.find(p=>p.name===name);
      if(!venue)return;
      const more=document.createElement('details');more.className='venue-gallery';
      const title=document.createElement('summary');title.textContent='Фотографии';more.append(title);
      const galleryLink=(href,label)=>{const a=document.createElement('a');a.href=href;a.rel='external noreferrer';a.textContent=label;return a;};
      if(archived[name]){
        const [dir,file,year]=archived[name],photo=document.createElement('img');
        const source='https://commons.wikimedia.org/wiki/File:'+file;
        photo.alt=name+' · '+year;
        more.addEventListener('toggle',()=>{if(more.open&&!photo.src)photo.src='https://upload.wikimedia.org/wikipedia/commons/'+dir+'/'+file;});
        photo.addEventListener('error',()=>{photo.hidden=true;});
        const byline=document.createElement('small');byline.append("Muad’Dib · "+year+" · ",galleryLink('https://creativecommons.org/licenses/by-sa/3.0/','CC BY-SA 3.0'));
        more.append(photo,byline,galleryLink(source,'Источник фотографии ↗'));
      }
      more.append(galleryLink('https://yandex.ru/images/search?text='+encodeURIComponent('Барнаул '+name+' '+venue.address),'Найти фотографии места ↗'));
      (image||card.querySelector('h3')).after(more);
    });
  }
  const control=document.createElement('details');
  control.className='guide-settings';
  control.innerHTML='<summary><span aria-hidden="true">⚙</span> <span>Настройки</span></summary><div class="settings-body"><label><span>Язык</span><select id="guide-language"></select></label><label><span>Оформление</span><select id="guide-theme"></select></label></div>';
  document.querySelector('header').append(control);
  const language=control.querySelector('#guide-language'),theme=control.querySelector('#guide-theme');
  locales.forEach(code=>language.add(new Option(languages[code],code)));
  const themeNames=['Тайга','Ретро','Река','Ночь','Китайская тушь','Розовый сад'];
  function refreshSettings(){
    document.documentElement.lang=prefs.lang;
    document.documentElement.dataset.theme=prefs.theme;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content',{taiga:'#163d35',sunset:'#76402d',river:'#224e76',night:'#172621',shanghai:'#79382f',rose:'#802e56'}[prefs.theme]);
    language.value=prefs.lang;
    theme.replaceChildren(...themes.map((code,i)=>new Option(copy(themeNames[i]),code)));
    theme.value=prefs.theme;
    translate(document.body);
    document.title=copy('Куда сегодня?')+' — '+copy('Барнаул');
  }
  function set(values){
    if(!values||typeof values!=='object')return;
    const next={lang:locales.includes(values.lang)?values.lang:prefs.lang,theme:themes.includes(values.theme)?values.theme:prefs.theme};
    if(next.lang===prefs.lang&&next.theme===prefs.theme)return;
    prefs=next;
    try{localStorage.setItem('barnaul-preferences-v1',JSON.stringify(prefs));}catch{}
    refreshSettings();window.dispatchEvent(new CustomEvent('guide-preferences',{detail:{...prefs}}));
  }
  language.addEventListener('change',()=>set({lang:language.value}));
  theme.addEventListener('change',()=>set({theme:theme.value}));
  document.addEventListener('click',event=>{if(control.open&&!control.contains(event.target))control.open=false;});
  document.addEventListener('keydown',event=>{if(control.open&&event.key==='Escape'){control.open=false;control.querySelector('summary').focus();}});
  window.guidePreferences={get:()=>({...prefs}),set,addTranslations:(rows)=>{add(rows);translate(document.body);}};
  gallery(document.body);refreshSettings();
  new MutationObserver(records=>{
    for(const record of records){
      if(record.type==='characterData'){translate(record.target);continue;}
      record.addedNodes.forEach(node=>{if(node.nodeType===1)gallery(node);translate(node);});
    }
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
