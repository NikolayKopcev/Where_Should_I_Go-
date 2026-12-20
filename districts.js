'use strict';
// Each regional deep link identifies both the territory and the district.
// Only exact (region, venue) matches may contribute a date to a district.
const territory928={krai:'Алтайский край',republic:'Республика Алтай'};
const regionKey928=c=>c===territory928.krai?'krai':'republic';
const districtLink928=p=>'#'+regionKey928(cityOf(p))+'/'+encodeURIComponent(p.district);
const regionHash928=()=>territory928[location.hash.slice(1).split('/')[0]];
function districtOf928(p){
 if(p.name==='Бирюзовая Катунь'&&!p.district){p.district='Алтайский район';p.town='Бирюзовая Катунь'}
 return p.district;
}
function dates928(c){
 const start=today(),end=datePlus(start,29),adult=adultMode();
 return events.filter(e=>cityOf(e)===c&&e.date<=end&&(e.date>=start||e.range&&e.dateEnd>=start)&&(adult||!adultEvent(e))&&
   (e.untilTime?Date.parse(e.date+'T'+e.untilTime+':00+07:00')>Date.now():e.range||!started(e)))
   .map(e=>e.date<start?{...e,date:start}:e).sort((a,b)=>(a.date+(a.time||'99:99')).localeCompare(b.date+(b.time||'99:99')));
}
function districtGroups928(){
 const city=window.guideCity9,groups=new Map(),owners=new Map();
 for(const p of places){
  if(cityOf(p)!==city||!districtOf928(p)||!allowedPlace(p))continue;
  if(!groups.has(p.district))groups.set(p.district,{name:p.district,venues:[],dates:[]});
  const group=groups.get(p.district);
  group.venues.push(p);owners.set(p.name,group);
 }
 for(const e of dates928(city))owners.get(e.venue)?.dates.push(e);
 return [...groups.values()].sort((a,b)=>a.name.localeCompare(b.name,'ru'));
}
function districtList928(groups){
 const city=window.guideCity9,key=regionKey928(city),n=groups.filter(g=>g.dates.length).length;
 const unit=g=>/район|округ/i.test(g.name);
 const group=(title,rows)=>rows.length?'<section class="region-part928"><h3>'+title+' <span>'+rows.length+'</span></h3><div class="districts928">'+rows.map(g=>{
  const uniqueTowns=new Map();
  for(const p of g.venues){
   const t=p.town?.trim(),key=txt(t);
   if(t&&key!==txt(g.name)&&(!uniqueTowns.has(key)||/ё/i.test(t)))uniqueTowns.set(key,t);
  }
  const towns=[...uniqueTowns.values()];
  const info=g.dates.length?'Афиша · '+g.dates.length:g.venues.some(v=>v.programme?.length)?'Часы работы':'Справочник';
  return '<a class="district928" href="'+districtLink928(g.venues[0])+'" data-search="'+esc(txt([g.name,...towns,...g.venues.map(p=>p.name),...g.dates.map(e=>e.name)].join(' ')))+'" data-shows="'+g.dates.length+'"><strong>'+esc(g.name)+'</strong><span>'+esc(towns.slice(0,3).join(' · '))+(towns.length>3?' и ещё '+(towns.length-3):'')+'</span><span class="tally928"><b>'+info+'</b>Места · '+g.venues.length+'</span></a>';
 }).join('')+'</div></section>':'';
 const on=location.hash==='#agenda'&&n>0;
 return '<div class="district-home928"><h2>'+esc(city)+'</h2><p>'+(n?'Выберите район или город. В афише события на ближайшие 30 дней, до '+esc(pretty(datePlus(today(),29))):'Выберите район или город, чтобы посмотреть места и расписания площадок.')+'</p>'+
 '<div class="find928"><input type="search" aria-label="Поиск по региону" id="district-search928" placeholder="Район, село, место или событие">'+
 (n?'<button id="has-dates928" aria-pressed="'+on+'">Только с афишей · '+n+'</button>':'')+'</div>'+
 '<p hidden id="no-results928">Совпадений нет. Попробуйте другое название или снимите фильтр.</p>'+
 group('Районы и округа',groups.filter(unit))+group('Города и ЗАТО',groups.filter(g=>!unit(g)))+
 '<p class="fine928">'+(key==='krai'?'Барнаул, Бийск, Рубцовск и Белокуриха доступны отдельно в выборе города. ':'')+'Расписание работы и ссылки организаторов указаны отдельно от событий с датой.</p></div>';
}
function filterDistricts928(){
 const q=txt(document.getElementById('district-search928')?.value).trim();
 const only=document.getElementById('has-dates928')?.getAttribute('aria-pressed')==='true';
 let total=0;
 for(const part of document.querySelectorAll('.region-part928')){
  let count=0;
  for(const a of part.querySelectorAll('a.district928')){
   a.hidden=!!((only&&a.dataset.shows==='0')||!a.dataset.search.includes(q));
   if(!a.hidden)count++;
  }
  part.hidden=!count;part.querySelector('h3 span').textContent=count;total+=count;
 }
 const empty=document.getElementById('no-results928');if(empty)empty.hidden=total>0;
}
document.addEventListener('input',e=>{if(e.target.id==='district-search928')filterDistricts928()});
document.addEventListener('click',e=>{
 const b=e.target.closest('#has-dates928');if(!b)return;
 b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));filterDistricts928();
});
function listing928(p){
 const schedule=(p.programme||[]).filter(s=>!s.until||s.until>=today());
 const linkTo=p.afishaUrl&&p.afishaUrl!==p.url?link(p.afishaUrl,'Афиша организатора'):'';
 return schedule.map(s=>'<p class="hours928">'+esc(s.text)+' '+link(s.url,'Сверить график')+'</p>').join('')+linkTo;
}
function district928(page){
 const c=window.guideCity9,key=regionKey928(c),groups=districtGroups928();
 let name='';try{if(page.startsWith(key+'/'))name=decodeURIComponent(page.split('/')[1]);}catch{}
 const group=groups.find(g=>g.name===name);
 if(!group)return districtList928(groups);
 const {dates,venues}=group,atPlaces=location.hash.endsWith('/places');
 const route=districtLink928(venues[0]);
 return '<a href="#'+key+'">'+esc(c)+' · Все районы</a><h2>'+esc(group.name)+'</h2>'+
 (dates.length?'<div class="switch928"><a class="btn" href="'+route+'" '+(!atPlaces?'aria-current="page"':'')+'>Афиша · '+dates.length+'</a><a class="btn" href="'+route+'/places" '+(atPlaces?'aria-current="page"':'')+'>Места · '+venues.length+'</a></div>':
 '<p>На ближайшие 30 дней в гиде нет подтверждённых событий. Графики работы указаны в карточках, где они известны.</p>')+
 (dates.length&&!atPlaces?'<p class="subtle">Ближайшие 30 дней · местное время. Перед поездкой сверьте дату у организатора.</p>'+showDays(dates):
 '<h3>Места и заведения · '+venues.length+'</h3>'+grid(venues.map(placeCard)));
}
function districtVenue928(p){
 const rows=dates928(cityOf(p)).filter(e=>e.venue===p.name);
 return '<a href="'+districtLink928(p)+'/places">'+esc(p.district)+'</a><h2>'+esc(p.name)+'</h2>'+grid([placeCard(p)])+
 (rows.length?'<h3>Афиша на 30 дней</h3>'+showDays(rows):'');
}
