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
function mapUrl(address){return 'https://yandex.ru/maps/?text='+encodeURIComponent('Барнаул, '+address)}
function routeUrl(points){return 'https://yandex.ru/maps/?rtt=pd&rtext='+points.map(p=>encodeURIComponent('Барнаул, '+p)).join('~')}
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
function save(){try{localStorage.setItem('barnaul-plan-v1',JSON.stringify(plan))}catch{}document.querySelector('#count').textContent=plan.length||''}
const dateFmt=new Intl.DateTimeFormat('ru-RU',{weekday:'short',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const pretty=d=>dateFmt.format(new Date(d+'T12:00:00Z'));
function today(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Barnaul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const val=t=>parts.find(x=>x.type===t).value;return val('year')+'-'+val('month')+'-'+val('day')}
function addBtn(key){let saved=plan.some(p=>p.key===key);return '<button data-add="'+esc(key)+'">'+(saved?'✓ В плане':'＋ В мой день')+'</button>'}
function venueImage(name){
  const image=window.venueImages?.[name];
  if(!image)return '';
  return '<figure class="venue-image"><img loading="lazy" src="'+esc(image.src)+'" alt="'+esc(image.alt)+'"><figcaption>'+esc(image.credit)+'</figcaption></figure>';
}
function eventKey(e){return 'event:'+JSON.stringify([e.url,e.date,e.time,e.name])}
function placeCard(p){let i=places.indexOf(p);return '<article class="card" data-venue="'+esc(p.name)+'">'+venueImage(p.name)+'<span class="tag">'+esc(p.category)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.detail)+'</p>'+(p.history?'<details><summary>История и подробности</summary><p>'+esc(p.history)+'</p></details>':'')+(p.hours?'<p>'+esc(p.hours)+'</p>':'')+'<div class="subtle">'+esc(p.address)+'</div><div class="actions">'+addBtn('place:'+p.name)+sourceLink(p.url,p.category==='Кино'?'Фильмы и сеансы':'Подробнее')+link(mapUrl(p.address||p.name),'На карте')+'</div></article>'}
function adultMode(){try{return localStorage.getItem('barnaul-adult-v1')==='yes'}catch{return false}}
function adultEvent(e){return Number(e.ageRating||e.age||0)>=18||/18\s*\+|ночн(?:ой|ые) клуб|караоке|фараон|клуб nyx/i.test([e.name,e.venue,e.category,e.ageRating,e.age].join(' '))||places.some(p=>p.name===e.venue&&p.category==='Ночная жизнь')}
function upcoming(e){return /^\d{2}:\d{2}$/.test(e.time)?Date.parse(e.date+'T'+e.time+':00+07:00')>=Date.now():e.date>=today()}
function eventCard(e){return '<article class="card"><span class="tag date">'+esc(pretty(e.date))+' · '+esc(e.time)+'</span><h3>'+esc(e.name)+'</h3><p>'+esc(e.venue)+'</p>'+(e.description?'<p>'+esc(e.description)+'</p>':'')+'<p>'+esc(e.address||places.find(p=>p.name===e.venue)?.address||'Адрес уточняйте у организатора')+'</p><small>'+esc(e.ageRating||e.age||'Возраст уточняйте у организатора')+'</small>'+(e.savedAt?'<small>Сохранено '+esc(new Date(e.savedAt).toLocaleString('ru-RU',{timeZone:'Asia/Barnaul'}))+'</small>':'')+'<div class="subtle">'+esc(e.price||'Цену уточняйте у организатора')+'</div><div class="actions">'+addBtn(eventKey(e))+sourceLink(e.url,'Афиша площадки')+link(mapUrl(e.address||e.venue),'На карте')+'</div></article>'}
const grid=cards=>'<div class="grid">'+cards.join('')+'</div>';
const empty=s=>'<p class="empty">'+s+'</p>';
function chips(items,active,action){return '<div class="controls">'+items.map(t=>'<button data-'+action+'="'+esc(t)+'" aria-pressed="'+(active===t)+'">'+esc(t)+'</button>').join('')+'</div>'}
function dates(){const start=today(),day=new Date(start+'T12:00:00Z'),dow=day.getUTCDay();day.setUTCDate(day.getUTCDate()+(dow===0?0:7-dow));const sun=day.toISOString().slice(0,10);day.setUTCDate(day.getUTCDate()-1);return [start,day.toISOString().slice(0,10),sun]}
function weekEnd(start){const end=new Date(start+'T12:00:00Z');end.setUTCDate(end.getUTCDate()+6);return end.toISOString().slice(0,10)}
let feedNote='Запрашиваем расписание на семь дней…';
function agenda(){const [start,sat,sun]=dates();const filtered=events.filter(e=>upcoming(e)&&(adultMode()||!adultEvent(e))&&e.date>=start&&(period==='Неделя'?e.date<=weekEnd(start):period==='Сегодня'?e.date===start:period==='Завтра'?e.date===new Date(Date.parse(start+'T12:00:00Z')+86400000).toISOString().slice(0,10):e.date>=sat&&e.date<=sun)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));return '<p class="over">СОБЫТИЯ ГОРОДА</p><h2>Афиша Барнаула</h2><p class="subtle">'+esc(feedNote)+' Время барнаульское.</p>'+chips(['Сегодня','Завтра','Неделя','Выходные'],period,'period')+(filtered.length?grid(filtered.map(eventCard)):empty('На выбранные даты в подборке пока нет событий. Расписание можно посмотреть у площадок ниже.'))+'<h3 style="margin-top:30px">Кино и репертуар площадок</h3>'+grid(places.filter(p=>p.category==='Кино'||/театр|филармони/i.test(p.name)).map(p=>'<article class="card"><span class="tag">'+esc(p.category)+'</span><h3>'+esc(p.name)+'</h3><div class="actions">'+sourceLink(p.url,p.category==='Кино'?'Что посмотреть':'Расписание')+'</div></article>'))}
function catalogue(){return '<p class="over">ГОРОД В ДЕТАЛЯХ</p><h2>Куда сходить</h2><label for="search">Найти место</label><div><input id="search" type="search" placeholder="Название или адрес" value="'+esc(query)+'"></div>'+chips(['Все',...new Set(places.map(p=>p.category))],category,'category')+'<div id="results">'+placeResults()+'</div>'}
function placeResults(){const list=places.filter(p=>(category==='Все'||p.category===category)&&txt(p.name+' '+p.address+' '+p.detail).includes(txt(query)));return list.length?grid(list.map(placeCard)):empty('Мест по этому запросу пока нет. Попробуй другую категорию или адрес.')}
function routeCards(){return '<p class="over">ПЕШКОМ ПО ГОРОДУ</p><h2>Готовые маршруты</h2>'+grid(routes.map((r,i)=>'<article class="card routes"><span class="tag">Пешком · '+r.points.length+' остановки</span><h3>'+esc(r.name)+'</h3><p>'+esc(r.info)+'</p><ol>'+r.points.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ol><div class="actions"><button data-route="'+i+'">Добавить остановки</button>'+link(routeUrl(r.points),'Маршрут')+'</div></article>'))}
function myDay(){return '<p class="over">ЛИЧНЫЙ ПЛАН</p><h2>Мой день</h2>'+(plan.length?'<p>Расставь остановки и выбери время посещения. План сохраняется на этом устройстве.</p>'+plan.map((p,i)=>'<article class="card planitem"><span class="tag">Остановка '+(i+1)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.detail||p.address)+'</p><label>Моё время <input type="time" data-time="'+i+'" value="'+esc(p.time||'')+'"></label><div class="actions"><button data-up="'+i+'" '+(!i?'disabled':'')+' aria-label="Переместить выше">↑</button><button data-down="'+i+'" '+(i===plan.length-1?'disabled':'')+' aria-label="Переместить ниже">↓</button><button data-remove="'+i+'">Убрать</button>'+link(mapUrl(p.address),'На карте')+'</div></article>').join('')+(plan.length>1?link(routeUrl(plan.map(p=>p.address)),'Открыть весь маршрут в картах'):''):empty('Выбери место или событие и нажми «В мой день». Здесь появится твой маршрут.')+'<div class="actions"><a href="#home">Выбрать места →</a></div>')}
const moods={'Погулять':'Прогулки','С детьми':'Аттракционы','В кино':'Кино','За культурой':'Культура','Заняться спортом':'Спорт','Вечером в клуб':'Ночная жизнь'};
function picker(){return '<p class="over">ПО ИНТЕРЕСАМ</p><h2>Как хочется провести день?</h2>'+chips(Object.keys(moods),pick,'pick')+(pick?grid(places.filter(p=>p.category===moods[pick]).map(placeCard)):'<p>Выбери, что тебе по настроению.</p>')}
function render(){const page=location.hash.slice(1)||'home';const folder=folders.find(f=>page==='section-'+f[0]);document.querySelector('.hero').hidden=!!folder||page==='plan'||page==='routes'||page==='agenda';panel.innerHTML=page==='agenda'?agenda():folder?folderPage(folder):page==='routes'?routeCards():page==='plan'?myDay():folderHome();document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});save()}
panel.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;document.querySelector('#results').innerHTML=placeResults()}if(e.target.dataset.time!==undefined){plan[+e.target.dataset.time].time=e.target.value;save()}});
panel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.copy){copySource(d.copy,b);return}if(d.category)category=d.category;if(d.period)period=d.period;if(d.pick)pick=d.pick;
if(d.add){if(plan.some(p=>p.key===d.add)){location.hash='plan';return}const ev=d.add.startsWith('event:'),v=ev?events.find(e=>eventKey(e)===d.add):places.find(p=>'place:'+p.name===d.add);if(!v)return;plan.push({key:d.add,name:v.name,address:ev?v.venue:v.address,detail:ev?pretty(v.date)+' · '+v.time+' · '+v.venue:v.address,time:ev&&/^\d\d:\d\d$/.test(v.time)?v.time:''})}
if(d.route!==undefined){for(const name of routes[+d.route].points){if(!plan.some(p=>p.name===name))plan.push({name,key:'walk-'+name,address:name})}save();location.hash='plan';return}
if(d.remove!==undefined)plan.splice(+d.remove,1);if(d.up!==undefined||d.down!==undefined){const i=Number(d.up??d.down),j=i+(d.up!==undefined?-1:1);if(j>=0&&j<plan.length)[plan[i],plan[j]]=[plan[j],plan[i]]}render()});
window.addEventListener('hashchange',()=>{render();panel.focus({preventScroll:true});panel.scrollIntoView()});if(window.BARNAUL_ANDROID||location.protocol==='file:'||navigator.userAgent.includes('BarnaulGuide'))document.querySelector('#download').hidden=true;render();
