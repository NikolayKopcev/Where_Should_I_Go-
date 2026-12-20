'use strict';
// An occurrence has one city and one venue. Co-located venues have independent programmes.
const newListings926 = new Map(window.editorial71.filter(e=>(e.introduced===926||e.introduced===928)).map(e=>[e.venue,e.city]));
const venueIndex926=new Map();
function index926(){
 venueIndex926.clear();
 for(const p of places) venueIndex926.set(cityOf(p)+'|'+p.name,p);
}
function exact926(e){return venueIndex926.get(cityOf(e)+'|'+e.venue)}
function showIndex926(){index926()}
window.addEventListener('guide-catalog-loaded',showIndex926);
window.addEventListener('guide-city-changed',showIndex926);
const unique926=e=>[cityOf(e),e.date,e.time,normVenue(e.venue),normVenue(e.name)].join('|');
function merge926(feed,excluded) {
 const begin=today(),rows=new Map();
 const normal=e=>e.range&&e.date<begin&&e.dateEnd>=begin?{...e,date:begin}:e;
 const live=new Set((feed.sources||[]).filter(s=>(s.id?.startsWith('26-')||s.id?.startsWith('928-qt'))&&s.status==='ok').map(s=>s.id));
 const main=feed.events.filter(e=>e.sourceId==='titov');
 const editorial=new Map(window.editorial71.filter(e=>e.autoId).map(e=>[unique926(e),e]));
 const slots=new Map(window.editorial71.filter(e=>e.autoId&&e.time).map(e=>[[e.autoId,e.date,e.time].join('|'),e]));
 for(let e of feed.events) {
   if(e.date<begin||excluded(e))continue;
   if(e.sourceId==='sport-month'&&e.date<='2026-12-27'&&/шахматный клуб|ЛБК АУОР/i.test(e.venue))continue;
   if(/^titov-/.test(e.sourceId)&&main.some(x=>x.date===e.date&&normVenue(e.name).startsWith(normVenue(x.name))))continue;
   const verified=editorial.get(unique926(e)) || (e.sourceId&&e.sourceId.startsWith('26-')&&slots.get([e.sourceId,e.date,e.time].join('|')));
   if(verified&&normVenue(verified.name)===normVenue(e.name)){
    e={...verified,...e,editorial:false,introduced:verified.introduced||926,section:verified.section,ageRating:verified.ageRating||e.ageRating,description:verified.description,price:verified.price||e.price};
   }else if(newListings926.has(e.venue)){
    e={...e,introduced:e.introduced||926};if(/караоке|для взрослых|18\s*\+/i.test(e.name))e.section='night';
   }
   rows.set(unique926(e),e);
 }
 for(let e of window.editorial71){
  e=normal(e);if(e.date<begin||excluded(e))continue;
  const k=unique926(e);
  // A verified ticket feed replaces its own dated snapshot inside the refreshed interval.
  if(e.autoId?.startsWith('928-qt')&&live.has(e.autoId)&&e.date>=feed.from&&e.date<=feed.through)continue;
  // A published cinema programme supersedes the bundled list of screenings on the same day.
  if(e.autoId&&live.has(e.autoId)&&e.section==='cinema'&&feed.events.some(x=>x.sourceId===e.autoId&&x.date===e.date)&&!rows.has(k)&&!started(e))continue;
  if(!rows.has(k))rows.set(k,e);
 }
 return [...rows.values()];
}
function regular926(p) {
 if(!p.programme?.length)return '';
 return '<div class="regular926"><h3>Регулярное расписание</h3>'+p.programme.map(s=>'<p>'+esc(s.text)+'</p>'+link(s.url,'Сверить расписание')).join('')+'</div>';
}
function venueShows926(p){
 const rows=weekShows(e=>venueMatches(p,e));
 if(rows.length)return showDays(rows);
 if(p.programme?.length)return '';
 if(sectionDays50===7&&events.some(e=>venueMatches(p,e)&&e.date>=today()&&e.date<=datePlus(today(),29)&&(adultMode()||!adultEvent(e))))return '<p class="empty">Ближайшее событие позже. <button data-section-days="30">Показать 30 дней</button></p>';
 return showDays([]);
}
function newPlaces926(){
 const list=places.filter(p=>p.introduced===926&&allowedPlace(p));
 if(!list.length)return '';
 const counts=new Map();
 for(const e of events)if(e.date>=today()&&e.date<=datePlus(today(),29)&&cityOf(e)===window.guideCity9&&(adultMode()||!adultEvent(e))){
  const prev=counts.get(e.venue); if(!prev||(e.date+(e.time||'99:99'))<(prev.date+(prev.time||'99:99')))counts.set(e.venue,e);
 }
 const groups=new Map();
 for(const p of list){const key=p.seasonEnd?'Сезонные ярмарки':folders.find(f=>f[0]===p.section)?.[1]||p.category;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(p)}
 return '<details class="new926"><summary>Новые места и расписания <span>'+list.length+'</span></summary>'+[...groups].sort(([a],[b])=>a.localeCompare(b,'ru')).map(([group,items])=>'<h3>'+esc(group)+'</h3><div class="newlist926">'+items.map(p=>{
 const e=counts.get(p.name);let next=e?pretty(e.date)+(e.time?' · '+e.time:''):p.programme?'Регулярные занятия':'Расписание площадки';
 if(e?.range)next='До '+pretty(e.dateEnd);
 return '<a href="#venue-'+encodeURIComponent(p.name)+'"><strong>'+esc(p.name)+'</strong><small>'+esc(next)+'</small></a>';
 }).join('')+'</div>').join('')+'</details>';
}
function more926(e) {
 if((e.introduced===926||e.introduced===928)&&cityOf(e)!==window.guideCity9)
  return '<span class="subtle">Афиша места доступна при выборе города «'+esc(cityOf(e))+'» в настройках.</span>';
 return (e.introduced===926||e.introduced===928)&&!location.hash.startsWith('#venue-')?'<a class="btn" href="#venue-'+encodeURIComponent(e.venue)+'">Афиша места</a>':'';
}
function group926(rows) {
 if(!rows.length)return '';
 if(rows.length<=24)return grid(rows.map(eventCard));
 const byDate=new Map();
 for(const r of rows){if(!byDate.has(r.date))byDate.set(r.date,[]);byDate.get(r.date).push(r)}
 if(byDate.size<2)return grid(rows.map(eventCard));
 return [...byDate.entries()].map(([key,day],i)=>'<details class="daygroup" '+(i===0?'open':'')+'><summary>'+esc(pretty(key))+' · '+day.length+'</summary>'+grid(day.map(eventCard))+'</details>').join('');
}
function agenda926(rows){
 const regular=[],quest=[],ranges=[];
 for(const e of rows)(e.kind==='quest'?quest:e.range?ranges:regular).push(e);
 const extra=(list,title,open)=>list.length?'<details class="daygroup" '+(open?'open':'')+'><summary>'+title+' · '+list.length+'</summary>'+group926(list)+'</details>':'';
 return group926(regular)+extra(ranges,'Выставки и сезонные программы',!regular.length)+extra(quest,'Квесты по записи',!regular.length&&!ranges.length);
}
