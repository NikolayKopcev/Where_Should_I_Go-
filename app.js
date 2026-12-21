'use strict';
const panel=document.querySelector('#panel'), places=window.places||[], events=[...(window.events||[])];
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=value=>String(value||'').toLowerCase().replace(/ё/g,'е');
function link(url,label){return /^https?:\/\//.test(url)?'<a rel="external noreferrer" href="'+esc(url)+'">'+esc(label)+' ↗</a>':''}
function sourceLink(url,label) {
  if (!/^https?:\/\//.test(url)) return '';
  return link(url,label)+'<button class="copy-source" data-copy="'+esc(url)+'" aria-label="Скопировать ссылку на площадку">Копировать ссылку</button>';
}
async function copySource(url,button) {
  try {
    await navigator.clipboard.writeText(url);
    button.textContent='Ссылка скопирована';
  } catch {
    const field=document.createElement('input');
    field.type='url';
    field.readOnly=true;
    field.value=url;
    field.setAttribute('aria-label','Адрес страницы — выдели и скопируй');
    button.replaceWith(field);
    field.focus();
    field.select();
  }
}
function mapUrl(address){return 'https://yandex.ru/maps/?text='+encodeURIComponent(/Барнаул|Алтайский край|Республика Алтай|Белокурих|Катунь|Бийск|Рубцовск|село Власиха/i.test(address)?address:(window.guideCity9||'Барнаул')+', '+address)}
function routeUrl(points){return 'https://yandex.ru/maps/?rtt=pd&rtext='+points.map(p=>encodeURIComponent(/Барнаул|Алтайский край|Республика Алтай|Белокурих|Катунь|Бийск|Рубцовск/i.test(p)?p:(window.guideCity9||'Барнаул')+', '+p)).join('~')}
const routes=[
 {name:'Старый город пешком',info:'История города и прогулка по барнаульскому Арбату. Ориентир — 1–2 часа с остановками.',points:['Демидовская площадь','Улица Мало-Тобольская','Набережная Оби, Речной вокзал']},
 {name:'Барнаул с высоты',info:'Набережная, подъём по лестнице и вид на Обь. Ориентир — 1–1,5 часа. На пути есть ступени.',points:['Набережная Оби, Речной вокзал','Лестница Нагорного парка','Нагорный парк']},
 {name:'Прогулка перед спектаклем',info:'Начни в центре и закончи у театра кукол. Сверь время спектакля с афишей театра.',points:['Демидовская площадь','Улица Мало-Тобольская','Театр кукол «Сказка»']}
];
let plan=[];try{const saved=JSON.parse(localStorage.getItem('barnaul-plan-v1'));if(Array.isArray(saved))plan=saved.filter(x=>x&&typeof x.key==='string'&&typeof x.name==='string')}catch{}
for(const item of plan){
 if(/^p\d+$/.test(item.key))item.key='place:'+item.name;
}
let category='Все',query='',period='Сегодня',pick='';
function save(){try{localStorage.setItem('barnaul-plan-v1',JSON.stringify(plan))}catch{}document.querySelector('#count').textContent=visiblePlan().length||''}
const dateFmt=new Intl.DateTimeFormat('ru-RU',{weekday:'short',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const pretty=d=>dateFmt.format(new Date(d+'T12:00:00Z'));
let todayCache926=-1,todayValue926='';
function today(){const key=Math.floor((Date.now()+25200000)/86400000);if(key!==todayCache926){todayCache926=key;todayValue926=day926()}return todayValue926}
function day926(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Barnaul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const val=t=>parts.find(x=>x.type===t).value;return val('year')+'-'+val('month')+'-'+val('day')}
function addBtn(key){let saved=plan.some(p=>p.key===key);return '<button data-add="'+esc(key)+'">'+(saved?'✓ В плане':'＋ В мой день')+'</button>'}
function venueImage(name,section,venue){
  const key=venue||name;
  const kind=places.find(p=>p.name===key)?.illustration;
  if(kind==='club'||kind==='library'){
    const file='venues/art-suetka-'+kind+'.webp';
    const caption=kind==='club'?'Районный дом культуры в летнем саду':'Читальный зал с книжными полками и столом у окна';
    return '<figure class="venue-image venue-art90"><img class="art929" loading="lazy" src="'+esc(window.offlineFiles?.[file]||file)+'" alt="'+caption+'"><figcaption>Тематическая иллюстрация с помощью ИИ. Детали могут отличаться.</figcaption></figure>';
  }
  const im=window.venueArtRegistry?.[key]||window.venueHousePaintings?.[key]||window.venueMonumentArt?.[key];
  if(im?.status==='approved'&&im.visualReference&&im.art){
    const src=window.offlineFiles?.[im.art]||im.art;
    return '<figure class="venue-image venue-art90 venue-art-approved" data-venue-art="'+esc(key)+'">'+
      '<button type="button" class="venue-art-zoom" data-art928="'+esc(key)+'" aria-label="Рассмотреть иллюстрацию · '+esc(key)+'"><img loading="lazy" decoding="async" src="'+esc(src)+'" alt="'+esc(im.artAlt)+'"></button>'+
      '<figcaption>'+esc(im.credit)+'</figcaption><details class="venue-original90"><summary>Источники и авторство</summary><p>'+esc(im.artCredit)+'. '+esc(im.changes)+'</p>'+link(im.source,'Визуальный источник')+(im.reference?' · '+link(im.reference,'Дополнительный источник'):'')+'</details></figure>';
  }
  if(!im||im.status!=='approved'||!im.art||!im.originalLocal){
    const illustration=window.venueHousePaintings?.[key]||window.venueHouseIllustrations?.[key]||window.venueMonumentArt?.[key];
    if(illustration){
      const src=window.offlineFiles?.[illustration.local]||illustration.local;
      if(illustration.thematic)return '<p class="monument-art-pending subtle">Рисунок по проверенной фотографии пока не готов.</p>';
      return '<figure class="venue-image venue-art90 house-illustration"><button type="button" class="venue-art-zoom" data-art928="'+esc(key)+'" aria-label="Рассмотреть иллюстрацию · '+esc(key)+'"><img loading="lazy" decoding="async" src="'+esc(src)+'" alt="'+esc(key)+'"></button><figcaption>'+esc(illustration.credit)+'</figcaption><details class="venue-original90"><summary>Источники и авторство</summary>'+link(illustration.source,'Фотографии на городском сайте')+' · '+link(illustration.reference,'Фоторепортаж о реставрации')+'</details></figure>';
    }
    const photo=window.venueHousePhotos?.[key];
    if(!photo)return '';
    const src=window.offlineFiles?.[photo.local]||photo.local;
    return '<figure class="venue-image venue-art90 house-photo" data-house-photo="'+esc(key)+'"><img loading="lazy" decoding="async" src="'+esc(src)+'" alt="'+esc(key)+'"><figcaption>Фотография · '+esc(photo.author)+(photo.year?' · '+esc(photo.year):'')+' · '+link(photo.license,photo.licenseName)+'</figcaption><details class="venue-original90"><summary>Фотография и авторство</summary><p>'+esc(photo.changes)+'</p>'+link(photo.source,'Страница фото')+' · '+link(photo.originalUrl,'Оригинал')+'</details></figure>';
  }
  const src=window.offlineFiles?.[im.art]||im.art;
  return '<figure class="venue-image venue-art90 venue-art-approved" data-venue-art="'+esc(key)+'">'+
    '<button type="button" class="venue-art-zoom" data-art928="'+esc(key)+'" aria-label="Рассмотреть иллюстрацию · '+esc(key)+'"><img loading="lazy" decoding="async" src="'+esc(src)+'" alt="'+esc(im.artAlt)+'"></button>'+
    '<figcaption>Рисунок по фото · '+esc(im.credit)+'</figcaption><details class="venue-original90"><summary>Фотография и авторство</summary>'+
    '<button type="button" data-original928="'+esc(key)+'">Показать фотографию</button><p>'+esc(im.note)+'</p>'+
    '<p>'+esc(im.artCredit)+'. '+esc(im.changes)+'</p>'+link(im.source,'Страница фото')+' · '+link(im.originalUrl,'Оригинал')+' · '+link(im.artLicense,'Лицензия фото и рисунка')+'</details></figure>';
}
function gallery928(){
  return '<a href="#home">Главная</a><h2>Барнаул в рисунках</h2><p class="subtle">Выберите рисунок, чтобы рассмотреть детали и сравнить с фотографией. Вид зданий и улиц мог измениться.</p>'+
    grid(Object.entries({...window.venueArtRegistry,...window.venueHousePaintings}).filter(([n,r])=>(r.status==='approved'||r.local)&&!n.includes('— Романово')).sort(([a],[b])=>Number(b==='Дом под шпилем')-Number(a==='Дом под шпилем')).map(([name])=>'<article class="card gallery928">'+venueImage(name)+'<h3>'+esc(name)+'</h3>'+
    ((window.guideCity9||'Барнаул')==='Барнаул'?'<a href="#venue-'+encodeURIComponent(name)+'">Карточка места</a>':'')+'</article>'));
}
// Network errors leave the attribution and source link intact.
document.addEventListener('error',event=>{const img=event.target;if(img?.matches?.('.venue-art-zoom img'))img.closest('.venue-art90')?.classList.add('venue-art-error');},true);
document.addEventListener('load',event=>{const img=event.target;if(img?.matches?.('.venue-art-zoom img'))img.closest('.venue-art90')?.classList.remove('venue-art-error');},true);
// A show at the same time and price in a different venue is a different booking.
const publicHome='https://kuda-segodnya-altai.adoredpath16.chatgpt.site/open';
const eventKeys=new Map(),oldKeys=new Map(),rangeRows=[];
function eventKey(e){return 'event:'+JSON.stringify([e.url,e.date,e.time,e.name,cityOf(e),e.venue])}
function indexEvents(){
 eventKeys.clear();oldKeys.clear();rangeRows.length=0;
 for(const e of events){
  eventKeys.set(eventKey(e),e);
  const old='event:'+JSON.stringify([e.url,e.date,e.time,e.name]);
  if(!oldKeys.has(old))oldKeys.set(old,[]);
  oldKeys.get(old).push(e);
  if(e.range)rangeRows.push(e);
 }
}
function resolveEvent(id,previous){
 if(typeof id!=='string')return null;
 if(eventKeys.has(id)){const e=eventKeys.get(id);return e.date>=today()?e:null}
 if(oldKeys.has(id)){
  const choices=oldKeys.get(id);
  if(choices.length===1)return choices[0].date>=today()?choices[0]:null;
  const hits=choices.filter(e=>previous?.detail?.endsWith?.(e.venue)||previous?.address?.endsWith?.(e.address||e.venue));
  return hits.length===1?hits[0]:null;
 }
 if(!id.startsWith('event:'))return null;
 let parts;try{parts=JSON.parse(id.slice(6))}catch{return null}
 if(!Array.isArray(parts)||parts.length!==6)return null;
 const [url,date,time,name,city,venue]=parts;
 if(typeof date!=='string'||date<today()||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||datePlus(date,0)!==date)return null;
 const row=rangeRows.find(e=>e.url===url&&e.time===time&&e.name===name&&e.venue===venue&&cityOf(e)===city&&date>=e.date&&date<=e.dateEnd);
 return row?{...row,date}:null;
}
function onChosenDay(e,date){
 if(!e.range||!date||date<=e.date||date>e.dateEnd)return e;
 const visit={...e,date};eventKeys.set(eventKey(visit),visit);return visit;
}
function walkAddress(name,city='Барнаул'){
 return /^(Барнаул|Бийск|Рубцовск|Белокуриха|Алтайский край|Республика Алтай),/i.test(name)?name:city+', '+name;
}
function isAdultPlace(p){return !!p&&(placeFolder(p)==='night'||p.category==='Ночная жизнь'||/18\s*\+|ночной клуб|караоке/i.test(p.name+' '+p.detail))}
function visiblePlan(){
 const all=adultMode();
 return plan.filter(item=>{
  if(item.key.startsWith('event:')){
   const e=resolveEvent(item.key,item);
   if(e){item.key=eventKey(e);item.adult=!!(item.adult||adultEvent(e))}
  }else if(item.key.startsWith('walk-')){
   if(item.name===item.address)item.address=walkAddress(item.name);
  }else if(item.key.startsWith('place:')&&isAdultPlace(places.find(p=>p.name===item.name)))item.adult=true;
  return all||!(item.adult||/18\s*\+|ночной клуб|караоке/i.test(item.name+' '+(item.detail||'')));
 });
}
function changeStop(index,delta){
 const rows=visiblePlan(), i=rows.indexOf(plan[index]),other=plan.indexOf(rows[i+delta]);
 if(i>=0&&other>=0)[plan[index],plan[other]]=[plan[other],plan[index]];
}
let catalogueDay='';
function updateDay(){
 const now=today();
 if(now===catalogueDay)return false;
 catalogueDay=now;
 if(agendaDate&&agendaDate<now)agendaDate='';
 for(const row of events)if(row.range&&row.date<now&&row.dateEnd>=now)row.date=now;
 indexEvents();
 return true;
}
function checkDay(){if(!document.hidden&&updateDay())render()}
document.addEventListener('visibilitychange',checkDay);
window.addEventListener('focus',checkDay);
setInterval(checkDay,30000);
function unavailableVenue(p){
 const city=cityOf(p);
 if(city!==window.guideCity9)return '<a href="#sections">← Все разделы</a><p class="empty">Выберите город «'+esc(city)+'» вверху страницы. Дополнительные города доступны в настройках.</p>';
 if(p.seasonEnd&&p.seasonEnd<today())return '<a href="#sections">← Все разделы</a><p class="empty">Сезон завершён.</p>';
 return '<a href="#sections">← Все разделы</a><p>Раздел скрыт семейным режимом.</p>';
}
function eventMissing(){
 return '<p class="empty">Событие отсутствует в текущей афише или скрыто семейным режимом.</p><a href="#agenda">Открыть афишу</a>';
}
function placeCard(p){let i=places.indexOf(p);return '<article class="card'+(p.introduced===926?' added926':'')+(p.category==='Дом'?' house-card':p.category==='Памятник'?' monument-card':'')+'" data-venue="'+esc(p.name)+'">'+(p.introduced===926&&!p.illustration&&!window.venueHousePhotos?.[p.name]?'':venueImage(p.name,placeFolder(p)))+'<span class="tag">'+esc(p.category)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.detail)+'</p>'+(p.history?'<details><summary>История и подробности</summary><p>'+esc(p.history)+'</p>'+(p.historySource?link(p.historySource,'Исторический источник'):'')+'</details>':'')+(p.hours?'<p>'+esc(p.hours)+'</p>':'')+'<div class="subtle">'+esc(p.address)+'</div>'+(p.district?listing928(p):'')+'<div class="actions">'+addBtn('place:'+p.name)+(location.hash.startsWith('#venue-')||(!p.district&&!hasAgenda929(p))?'':'<a class="btn" href="#venue-'+encodeURIComponent(p.name)+'">'+(p.district?'Карточка места':dated929(e=>venueMatches(p,e))?'Афиша места':p.programme?.length?'Расписание':'Источники')+'</a>')+sourceLink(p.url,p.category==='Кино'?'Фильмы и сеансы':'Подробнее')+link(mapUrl(p.address||p.name),'На карте')+'</div></article>'}
function adultMode(){try{return localStorage.getItem('barnaul-adult-v1')==='yes'}catch{return false}}
function adultEvent(e){return e.section==='night'||Number(e.ageRating||e.age||0)>=18||/18\s*\+|ночн(?:ой|ые) клуб|караоке|фараон|клуб nyx/i.test([e.name,e.venue,e.category,e.ageRating,e.age].join(' '))||exact926(e)?.category==='Ночная жизнь'}
function upcoming(e){return e.date>=today()&&cityOf(e)===(window.guideCity9||'Барнаул')}
function started(e){if(e.untilTime)return Date.parse(e.date+'T'+e.untilTime+':00+07:00')<Date.now();return e.date===today()&&/^\d{2}:\d{2}$/.test(e.time)&&Date.parse(e.date+'T'+e.time+':00+07:00')<Date.now()}
function eventTown929(e){
 const p=exact926(e),town=p?.town||e.town,district=p?.district||e.district;
 return [town,district].filter((v,i,a)=>v&&a.findIndex(x=>txt(x)===txt(v))===i).join(' · ')||cityOf(e);
}
function eventCard(e){return (e.introduced===926?'<article class="card added926">':'<article class="card">'+venueImage(e.name,eventFolder(e),e.venue))+'<span class="tag date">'+esc(pretty(e.date))+' · '+esc(e.range?'до '+pretty(e.dateEnd):e.untilTime?e.time+'–'+e.untilTime:e.time||(e.kind==='quest'?'Выбрать время':'Время уточняйте'))+'</span>'+(e.editorial?'<small>Редакционный анонс · '+esc(e.verifiedOn||'05.12.2026')+'</small>':'')+(cityOf(e)!=='Барнаул'?'<small>Место проведения · '+esc(eventTown929(e))+'</small>':'')+(e.calendar?'<small>Календарь соревнований. Допуск зрителей уточняйте.</small>':'')+(started(e)?'<small>Время начала уже прошло. Статус уточняйте у организатора.</small>':'')+'<h3>'+esc(e.name)+'</h3><p>'+esc(e.venue)+'</p>'+(e.description?'<p>'+esc(e.description)+'</p>':'')+'<p>'+esc(e.address||exact926(e)?.address||'Адрес уточняйте у организатора')+'</p><small>'+esc(e.ageRating||e.age||'Возраст уточняйте у организатора')+'</small>'+(e.savedAt?'<small>Сохранено '+esc(new Date(e.savedAt).toLocaleString('ru-RU',{timeZone:'Asia/Barnaul'}))+'</small>':'')+'<div class="subtle">'+esc(e.price||'Цену уточняйте у организатора')+'</div><div class="actions">'+addBtn(eventKey(e))+more926(e)+sourceLink(e.url,e.kind==='quest'?'Выбрать сеанс':'Афиша площадки')+'<a href="'+esc(eventHash(e))+'">Карточка события</a><button data-copy="'+esc(publicHome+eventHash(e))+'">Поделиться событием</button>'+link(mapUrl(walkAddress(e.address||e.venue,cityOf(e))),'На карте')+'</div></article>'}
const grid=cards=>'<div class="grid">'+cards.join('')+'</div>';
const empty=s=>'<p class="empty">'+s+'</p>';
function chips(items,active,action){return '<div class="controls">'+items.map(t=>'<button data-'+action+'="'+esc(t)+'" aria-pressed="'+(active===t)+'">'+esc(t)+'</button>').join('')+'</div>'}
function dates(){const start=today(),day=new Date(start+'T12:00:00Z'),dow=day.getUTCDay();day.setUTCDate(day.getUTCDate()+(dow===0?0:7-dow));const sun=day.toISOString().slice(0,10);day.setUTCDate(day.getUTCDate()-1);return [start,day.toISOString().slice(0,10),sun]}
function weekEnd(start){const end=new Date(start+'T12:00:00Z');end.setUTCDate(end.getUTCDate()+6);return end.toISOString().slice(0,10)}
let feedNote='Запрашиваем расписание на 30 дней…';
function catalogueSources(){const seen=new Set();return '<details class="source-health"><summary>Сайты мест из каталога</summary><p>Ссылки для самостоятельной проверки. Не все сайты предоставляют автоматическую афишу.</p><ul>'+places.filter(p=>(allowedPlace(p))&&/^https:\/\//.test(p.url)&&!seen.has(p.url)&&seen.add(p.url)).map(p=>'<li>'+link(p.url,p.name)+'</li>').join('')+'</ul></details>'}
let agendaSection='Все', agendaCity='Барнаул', agendaDate='', agendaPrice='Все', agendaFuture=false, agendaQuery='';
function cityOf(p){if(p.city)return p.city;const a=String(p.address||'');for(const c of ['Белокуриха','Рубцовск','Бийск'])if(a.toLowerCase().includes(c.toLowerCase().slice(0,c==='Белокуриха'?9:c.length)))return c;if(/Алтайский край|Алтайский район|Катунь/i.test(a)&&!/Барнаул/i.test(a))return 'Алтайский край';return 'Барнаул';}
function priceGroup(e){const p=String(e.price||'').trim();return /^(бесплатно|свободный вход|0\s*₽)$/i.test(p)?'Бесплатно':/\d/.test(p)&&/₽|руб/i.test(p)?'Платно':'Уточнить';}
function datePlus(d,n){const v=new Date(d+'T12:00:00Z');v.setUTCDate(v.getUTCDate()+n);return v.toISOString().slice(0,10)}
function select40(id,label,values,current){return '<label for="'+id+'">'+label+'</label><select id="'+id+'">'+values.map(v=>'<option value="'+esc(v)+'" '+(current===v?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'}
function eventHash(e){return '#event-'+encodeURIComponent(eventKey(e));}
function eventDetail(e){const p=exact926(e);return '<a href="'+(p?.district?districtLink928(p):'#agenda')+'">← Афиша</a><h2>'+esc(e.name)+'</h2>'+grid([eventCard(e)]);}
function info40(){return '<h2>О проекте</h2><p>«Куда сегодня?» — независимый городской и туристический гид студии «Цифровой Форпост». Начат в Барнауле; региональный каталог расширяется.</p><h3>Редакционная политика</h3><p>Публикуем фактические сведения из указанных источников, разделяем автоматические данные, редакционные анонсы и справочные ссылки. Даты, цены, доступность и отмены уточняйте у организатора. Неизвестные сведения не выдумываем. Рисунки по фотографиям созданы с помощью ИИ. Сведения об авторах и лицензиях есть в карточках. <a href="#illustrations">Барнаул в рисунках</a>.</p><h3>Контакты и исправления</h3><p><button type="button" data-report928>Сообщить об ошибке</button>. Укажите название, дату, площадку и ссылку организатора; не отправляйте личные данные посетителей.</p><h3>Права на материалы</h3><p>Оригинальный код, дизайн и иллюстрации проекта охраняются в пределах применимого законодательства. Права на сторонние материалы принадлежат их владельцам. Факты, общие идеи и законное цитирование не ограничиваются этим уведомлением.</p><h3>Интеграции</h3><p>Партнёрство PRO.Культура.РФ и облачные аккаунты пока не подключены. Сайт не является билетным оператором. Версия 9.0.5.</p>';}

function agenda(){const [start,sat,sun]=dates();const filtered=events.filter(e=>upcoming(e)&&(adultMode()||!adultEvent(e))&&e.date>=start&&e.date<=datePlus(start,29)&&(agendaDate?(e.date===agendaDate||e.range&&e.date<=agendaDate&&e.dateEnd>=agendaDate):period==='Месяц'?e.date<=datePlus(start,29):period==='Неделя'?e.date<=weekEnd(start):period==='Сегодня'?e.date===start:period==='Завтра'?(e.date===datePlus(start,1)||e.range&&e.date<=datePlus(start,1)&&e.dateEnd>=datePlus(start,1)):(e.range?e.dateEnd>=sat:e.date>=sat)&&e.date<=sun)).map(e=>onChosenDay(e,agendaDate||(period==='Завтра'?datePlus(start,1):period==='Выходные'?sat:''))).sort((a,b)=>(a.date+(a.time||'99:99')).localeCompare(b.date+(b.time||'99:99')));const cats=folders.filter(f=>f[0]!=='night'||adultMode());const selected=cats.find(f=>f[1]===agendaSection);const rows=filtered.filter(e=>(!selected||eventInSection(e,selected[0]))&&(agendaCity==='Все'||cityOf(e)===agendaCity)&&(agendaPrice==='Все'||priceGroup(e)===agendaPrice)&&(!agendaFuture||!started(e))&&txt([e.name,e.venue,e.address,...[e.name,e.venue].map(v=>window.guidePreferences?.translateText(v)||v)].join(' ')).normalize('NFC').includes(txt(agendaQuery).normalize('NFC')));const others=rows.filter(e=>eventFolder(e)!=='cinema'),cinema=rows.filter(e=>eventFolder(e)==='cinema');return '<p class="over">СОБЫТИЯ ГОРОДА</p><h2>Афиша · '+esc(window.guideCity9||'Барнаул')+'</h2><p class="subtle">'+esc(feedNote)+' Время барнаульское.</p><div id="source-health"></div>'+chips(['Сегодня','Завтра','Неделя','Выходные','Месяц'],period,'period')+'<form id="agenda-filters40" class="filters40">'+select40('agenda-city','Город',[window.guideCity9||'Барнаул'],window.guideCity9||'Барнаул')+select40('agenda-price','Стоимость',['Все','Бесплатно','Платно','Уточнить'],agendaPrice)+'<label for="agenda-date">Дата (до 30 дней)</label><input id="agenda-date" type="date" min="'+today()+'" max="'+datePlus(today(),29)+'" value="'+esc(agendaDate)+'"><label for="agenda-query">Поиск событий</label><input id="agenda-query" type="search" value="'+esc(agendaQuery)+'" placeholder="Название или площадка"><label><input id="agenda-future" type="checkbox" '+(agendaFuture?'checked':'')+'> Скрыть события, время начала которых прошло</label><div class="actions"><button type="submit">Применить фильтры</button><button type="button" id="agenda-reset40">Сбросить</button></div></form>'+'<label for="agenda-section">Вид мероприятия</label><select id="agenda-section">'+['Все',...cats.map(f=>f[1])].map(t=>'<option value="'+esc(t)+'" '+(agendaSection===t?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select><p class="subtle">Найдено: '+rows.length+' · вне кино: '+others.length+' · кино: '+cinema.length+'</p>'+(!rows.length?empty('Подтверждённых событий пока нет. Проверьте расписание у организатора.'):selected?agenda926(rows):(others.length?'<h3>Концерты, спорт, выставки и другие события</h3>'+agenda926(others):'')+(cinema.length?'<details class="daygroup" '+(!others.length?'open':'')+'><summary>Киносеансы · '+cinema.length+'</summary>'+group926(cinema)+'</details>':''))+'<h3>Афиша по выбранным фильтрам</h3><div class="controls">'+cats.map(f=>'<a class="btn" href="#section-'+f[0]+'">'+esc(f[1])+' · '+rows.filter(e=>eventInSection(e,f[0])).length+'</a>').join('')+'</div>'+catalogueSources()}

function catalogue(){return '<p class="over">ГОРОД В ДЕТАЛЯХ</p><h2>Куда сходить</h2><label for="search">Найти место</label><div><input id="search" type="search" placeholder="Название или адрес" value="'+esc(query)+'"></div>'+chips(['Все',...new Set(places.map(p=>p.category))],category,'category')+'<div id="results">'+placeResults()+'</div>'}
function placeResults(){const list=places.filter(p=>allowedPlace(p)&&(category==='Все'||p.category===category)&&txt(p.name+' '+p.address+' '+p.detail).includes(txt(query)));return list.length?grid(list.map(placeCard)):empty('Мест по этому запросу пока нет. Попробуй другую категорию или адрес.')}
function routeCards(){return '<p class="over">ПЕШКОМ ПО ГОРОДУ</p><h2>Готовые маршруты</h2>'+grid(routes.map((r,i)=>'<article class="card routes">'+venueImage(r.name,'walks')+'<span class="tag">Пешком · '+r.points.length+' остановки</span><h3>'+esc(r.name)+'</h3><p>'+esc(r.info)+'</p><ol>'+r.points.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ol><div class="actions"><button data-route="'+i+'">Добавить остановки</button>'+link(routeUrl(r.points),'Маршрут')+'</div></article>'))}
function planImage50(p){const place=places.find(x=>x.name===p.name);const event=resolveEvent(p.key,p);return venueImage(p.name,place?placeFolder(place):event?eventFolder(event):'walks',event?.venue);}
function myDay(){const rows=visiblePlan();return '<p class="over">ЛИЧНЫЙ ПЛАН</p><h2>Мой день</h2>'+(rows.length?'<p>Расставь остановки и выбери время посещения. План сохраняется на этом устройстве.</p>'+rows.map((p,i)=>'<article class="card planitem">'+planImage50(p)+'<span class="tag">Остановка '+(i+1)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.detail||p.address)+'</p><label>Моё время <input type="time" data-time="'+plan.indexOf(p)+'" value="'+esc(p.time||'')+'"></label><div class="actions"><button data-up="'+plan.indexOf(p)+'" '+(!i?'disabled':'')+' aria-label="Переместить выше">↑</button><button data-down="'+plan.indexOf(p)+'" '+(i===rows.length-1?'disabled':'')+' aria-label="Переместить ниже">↓</button><button data-remove="'+plan.indexOf(p)+'">Убрать</button>'+link(mapUrl(p.address),'На карте')+'</div></article>').join('')+'<div class="actions"><button id="copy-plan905" type="button">Скопировать план дня</button></div>'+(rows.length>1?link(routeUrl(rows.map(p=>p.address)),'Открыть весь маршрут в картах'):''):empty('Выбери место или событие и нажми «В мой день». Здесь появится твой маршрут.')+'<div class="actions"><a href="#sections">Выбрать места →</a></div>')}
const moods={'Погулять':'Прогулки','С детьми':'Аттракционы','В кино':'Кино','За культурой':'Культура','Заняться спортом':'Спорт','Вечером в клуб':'Ночная жизнь'};
function picker(){return '<p class="over">ПО ИНТЕРЕСАМ</p><h2>Как хочется провести день?</h2>'+chips(Object.keys(moods),pick,'pick')+(pick?grid(places.filter(p=>p.category===moods[pick]).map(placeCard)):'<p>Выбери, что тебе по настроению.</p>')}
function render(){updateDay();index926();visiblePlan();const page=location.hash.slice(1)||'home';const folder=folders.find(f=>page==='section-'+f[0]);let venue;try{if(page.startsWith('venue-'))venue=places.find(p=>p.name===decodeURIComponent(page.slice(6)));}catch{}document.querySelector('.hero').hidden=page!=='home'||(window.guideCity9||'Барнаул')!=='Барнаул';let detailEvent;try{if(page.startsWith('event-'))detailEvent=resolveEvent(decodeURIComponent(page.slice(6)));}catch{}const byArea=!!window.areas928?.[window.guideCity9]&&(folder||['home','sections','agenda','krai','republic'].includes(page)||/^(krai|republic)\//.test(page));panel.innerHTML=byArea?district928(page):page==='illustrations'?gallery928():page==='privacy'?privacy70():page==='discover'?discover70():page==='about'?info40():page.startsWith('event-')?(detailEvent&&(adultMode()||!adultEvent(detailEvent))?eventDetail(detailEvent):eventMissing()):page==='agenda'?agenda():folder?folderPage(folder):venue?venuePage(venue):page.startsWith('venue-')?empty('Загружаем карточку места или место не найдено.'):page==='routes'?routeCards():page==='plan'?myDay():folderHome();if(byArea)filterDistricts928();document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+page||((folder||venue||byArea&&!['agenda','home'].includes(page))&&a.hash==='#sections'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});save()}
panel.addEventListener('submit',e=>{if(e.target.id!=='agenda-filters40')return;e.preventDefault();agendaCity=panel.querySelector('#agenda-city').value;agendaPrice=panel.querySelector('#agenda-price').value;agendaDate=panel.querySelector('#agenda-date').value;agendaQuery=panel.querySelector('#agenda-query').value.trim();agendaFuture=panel.querySelector('#agenda-future').checked;render();});
panel.addEventListener('click',e=>{if(e.target.id==='agenda-reset40'){agendaCity=window.guideCity9||'Барнаул';agendaPrice='Все';agendaDate='';agendaQuery='';agendaFuture=false;agendaSection='Все';render();}});
panel.addEventListener('change',e=>{if(e.target.id==='agenda-section'){agendaSection=e.target.value;render();}});
panel.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;document.querySelector('#results').innerHTML=placeResults()}if(e.target.dataset.time!==undefined){plan[+e.target.dataset.time].time=e.target.value;save()}});
panel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.copy){copySource(d.copy,b);return}if(!['category','period','pick','add','route','remove','up','down'].some(k=>k in d))return;if(d.category)category=d.category;if(d.period){period=d.period;agendaDate='';}if(d.pick)pick=d.pick;
if(d.add){if(plan.some(p=>p.key===d.add)){location.hash='plan';return}const ev=d.add.startsWith('event:'),v=ev?resolveEvent(d.add):places.find(p=>'place:'+p.name===d.add);if(!v||(!adultMode()&&(ev?adultEvent(v):isAdultPlace(v))))return;plan.push({key:d.add,name:v.name,adult:ev?!!adultEvent(v):isAdultPlace(v),address:((v.address||'').includes(cityOf(v))?'':cityOf(v)+', ')+(ev?(v.address||v.venue):v.address),detail:ev?[pretty(v.date),v.time,v.venue].filter(Boolean).join(' · '):v.address,time:ev&&/^\d\d:\d\d$/.test(v.time)?v.time:''})}
if(d.route!==undefined){for(const name of routes[+d.route].points){if(!plan.some(p=>p.name===name))plan.push({name,key:'walk-'+name,address:walkAddress(name,routes[+d.route].city)})}save();location.hash='plan';return}
if(d.remove!==undefined)plan.splice(+d.remove,1);if(d.up!==undefined||d.down!==undefined){changeStop(Number(d.up??d.down),d.up!==undefined?-1:1)}render()});
window.addEventListener('hashchange',()=>{render();if(location.hash==='#home'||!location.hash){window.scrollTo(0,0);return;}panel.focus({preventScroll:true});panel.scrollIntoView({block:'start'})});if(window.BARNAUL_ANDROID||location.protocol==='file:'||navigator.userAgent.includes('BarnaulGuide'))document.querySelector('#download').hidden=true;

function privacy70(){return `<h2>Данные и конфиденциальность</h2><p>Имя профиля, избранное, история посещений, настройки и личный план сохраняются на этом устройстве. Облачная синхронизация не подключена.</p><p>При открытии сайта хостинг может получать технические данные соединения. При переходе на карты, сайты организаторов и другие внешние ресурсы действуют их собственные правила.</p><p>Резервная копия содержит личные данные: храните её в безопасном месте. Для удаления локальных данных используйте настройки браузера для этого сайта или настройки Android → Приложения → Куда сегодня? → Хранилище → Очистить данные. Это также удалит сохранённый каталог, настройки и офлайн-кэш.</p><p>Форма обратной связи передаёт команде гида только выбранную тему, текст и, по вашему желанию, сведения об экране. Обращение получит случайный номер и время отправки. Профиль и план к нему не прикладываются. Текст не публикуется. Обращения старше 90 суток удаляются при следующей отправке. Не указывайте личные данные. В режиме переписки с отдельного согласия текст передаётся владельцу через Telegram; ответ сохраняется на сервере. Доступ обеспечивается секретным кодом, сохранённым на устройстве. Не передавайте код другим людям. Обращения недоступны по истечении 90 суток с создания; очистка сервера выполняется при новом обращении. Сообщения в Telegram могут храниться дольше по правилам этого сервиса. <button type="button" data-report928>Обратная связь</button></p><p>При обновлении для Windows приложение обращается к сайту гида и сохраняет проверенную копию в браузере. В версии для магазина по запросу обновления работает SDK RuStore. Сервис обрабатывает технические данные по своим правилам.</p>`;}
let discoverSection70='all',discoverCity70=null,discoverPrevious905=[];
function discover70(){return '<h2>Подобрать отдых</h2><p>Выберите интерес и город. Подборка основана на каталоге, а не на прогнозе доступности или стоимости.</p><div class="discover70"><label for="discover-section70">Интерес</label><select id="discover-section70"><option value="all">Все разделы</option>'+folders.filter(f=>f[0]!=='night'||adultMode()).map(f=>'<option value="'+esc(f[0])+'" '+(discoverSection70===f[0]?'selected':'')+'>'+esc(f[1])+'</option>').join('')+'</select><label for="discover-city70">Город</label><select id="discover-city70">'+['Все',...new Set(places.filter(allowedPlace).map(cityOf))].map(c=>'<option '+(c===(discoverCity70??window.guideCity9??'Барнаул')?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select><button id="discover-pick70">Предложить три места</button></div><div id="discover-results70" aria-live="polite"></div>';}
panel.addEventListener('change',e=>{if(e.target.id==='discover-section70')discoverSection70=e.target.value;else if(e.target.id==='discover-city70')discoverCity70=e.target.value;else return;discoverPrevious905=[];panel.querySelector('#discover-results70').replaceChildren();});
panel.addEventListener('click',e=>{if(e.target.id!=='discover-pick70')return;const pool=places.filter(p=>allowedPlace(p)&&(discoverSection70==='all'||placeInSection(p,discoverSection70))&&((discoverCity70??window.guideCity9??'Барнаул')==='Все'||cityOf(p)===(discoverCity70??window.guideCity9??'Барнаул')));const unique=[...new Map(pool.map(p=>[JSON.stringify([cityOf(p),p.name,p.address]),p])).values()];for(let i=unique.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[unique[i],unique[j]]=[unique[j],unique[i]];}const fresh=unique.filter(p=>!discoverPrevious905.includes(p));const chosen=[...fresh,...unique.filter(p=>discoverPrevious905.includes(p))].slice(0,3);discoverPrevious905=chosen;panel.querySelector('#discover-results70').innerHTML=chosen.length?grid(chosen.map(placeCard)):empty('Нет мест по выбранным условиям.');});

panel.addEventListener('click',async e=>{const b=e.target.closest('#copy-plan905');if(!b)return;const rows=visiblePlan();const text=['Куда сегодня? — Мой день',...rows.map((p,i)=>`${i+1}. ${p.time?p.time+' · ':''}${p.name} — ${p.address||''}`)].join('\n');try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);b.textContent='План скопирован';return;}}catch{}const field=document.createElement('textarea');field.value=text;field.readOnly=true;field.setAttribute('aria-label','Текст плана дня');b.after(field);field.focus();field.select();});
render();
