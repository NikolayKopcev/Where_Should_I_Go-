// Public section identifiers stay stable when titles change.
const folders=[
 ['houses','Исторические дома','malo-tobolskaya'],['monuments','Памятники','demidov'],['churches','Храмы',''],['food','Рестораны и кафе',''],
 ['parks','Парки отдыха','emerald'],['cinema','Кинотеатры','mir'],['theatre','Театры','drama'],
 ['concerts','Концерты','philharmonic'],['museums','Музеи и выставки','art'],['walks','Городские прогулки',''],
 ['family','Животные и семейный отдых','zoo'],['kids','Детям и родителям',''],['guides','Экскурсии и гиды',''],['malls','Торговые центры и события',''],['region','Алтай и поездки',''],['fitness','Бассейны и фитнес','aurora'],['sport','Спортивные мероприятия',''],['night','Клубы и караоке','jackson'],['farms','Зоопарк и фермы',''],['resorts','Курорты и санатории','']
];
function placeFolder(p){
 if(p.section&&folders.some(f=>f[0]===p.section))return p.section;
 if(/титов.?арена|карандин.?арена|стадион.*динамо/i.test(p.name))return 'sport';
 if(/концертный зал|дворец культуры/i.test(p.name))return 'concerts';
 const extra={Дом:'houses',Памятник:'monuments',Храм:'churches',Еда:'food'}[p.category];if(extra)return extra;
 if(/парк/i.test(p.name)&&!/^Зоопарк/i.test(p.name))return 'parks';
 if(/^Зоопарк/.test(p.name))return 'family';
 if(p.category==='Кино')return 'cinema';
 if(/театр/i.test(p.name))return 'theatre';
 if(/филармони/i.test(p.name))return 'concerts';
 return {'Прогулки':'walks','Культура':'museums','Спорт':'fitness','Ночная жизнь':'night'}[p.category];
}
function normVenue(s){return String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]/g,'');}
function venueMatches(p,e){if(p.district||p.introduced===926||e.introduced===926)return cityOf(p)===cityOf(e)&&p.name===e.venue;if(cityOf(p)!==cityOf(e))return false;return normVenue(p.name)===normVenue(e.venue)||(['титоварена','хкдинамоалтай'].includes(normVenue(p.name))&&['титоварена','хкдинамоалтай'].includes(normVenue(e.venue)))||Boolean(p.address&&e.address&&!/уточн|курортная зона|адрес подразделения/i.test(p.address)&&normVenue(p.address).length>12&&normVenue(p.address)===normVenue(e.address));}
function eventFolder(e){
 if(e.section==='sport'||/хоккей|(?:^|\s)ХК\s|футбол|баскетбол|волейбол|соревнован|турнир|марафон|чемпионат|карате|рукопашн|первенство|бокс/i.test(e.name))return 'sport';
 if(e.section&&folders.some(f=>f[0]===e.section))return e.section;
 const venue=exact926(e)||places.find(p=>venueMatches(p,e));
 return venue?placeFolder(venue):/театр/i.test(e.venue)?'theatre':/cinema|кино/i.test(e.venue)?'cinema':/концерт|филармони|ДК/i.test(e.venue)?'concerts':'';
}
// Additional thematic collections overlap existing sections intentionally.
function placeInSection(p,id){return placeFolder(p)===id||(id==='region'&&cityOf(p)!=='Барнаул')||(id==='farms'&&/зоопарк|страус|альпак|ферм|нерпинар/i.test(p.name))||(id==='resorts'&&/курорт|санатор|белокурих|бирюзовая катунь/i.test(p.name));}
function eventInSection(e,id){if(e.introduced===926&&id==='region')return cityOf(e)!=='Барнаул';if(eventFolder(e)===id||(id==='region'&&cityOf(e)!=='Барнаул'))return true;const t=e.name+' '+e.venue;return (id==='kids'&&/детск|семейн|для детей|для всей семьи|кукол|планетар|юных/i.test(t))||(id==='guides'&&/экскурси|гидом/i.test(t))||(id==='walks'&&/экскурси|прогулк/i.test(t))||(id==='fitness'&&/плавани|водн.*спорт|бассейн|аква/i.test(t))||(id==='farms'&&/зоопарк|страус|альпак|ферм|нерпинар/i.test(t))||(id==='resorts'&&/курорт|санатор|белокурих|бирюзовая катунь/i.test(t))||(e.introduced===926?(exact926(e)&&placeInSection(exact926(e),id)):exact926(e)?placeInSection(exact926(e),id):places.some(p=>venueMatches(p,e)&&placeInSection(p,id)));}
function allowedPlace(p){if(p.seasonEnd&&p.seasonEnd<today())return false;if(cityOf(p)!==(window.guideCity9||'Барнаул'))return false;return adultMode()||!(placeFolder(p)==='night'||/18\s*\+|ночной клуб|караоке/i.test(p.name+' '+p.detail));}
function sectionArt11(id,fallback){const t=document.documentElement.dataset.theme,v=document.documentElement.dataset.variant||'1';const path=window.guideThemeCards12?.[t+':'+v+':'+id]||(t==='night'?fallback: ["night","taiga","sunset","river","shanghai","india","japan","egypt","folk","mountain"].includes(t)?'venues/theme-'+t+'-'+id+'.webp':fallback);return window.offlineFiles?.[path]||path;}
function folderHome(){return '<h2>Все разделы отдыха и событий</h2>'+((window.guideCity9||'Барнаул')==='Барнаул'?'<a href="#illustrations" class="gallery-entry928"><img src="'+(window.offlineFiles?.['venues/art-f8e689af6aa449b5-painting.webp']||'venues/art-f8e689af6aa449b5-painting.webp')+'" alt=""><span><strong>Барнаул в рисунках</strong><small>17 мест · сравнить с фотографиями</small></span></a>':'')+newPlaces926()+'<div class="folders">'+folders.filter(f=>(f[0]!=='night'||adultMode())&&(places.some(p=>allowedPlace(p)&&placeInSection(p,f[0]))||weekShows(e=>eventInSection(e,f[0])).length)).map(([id,name,img])=>'<a class="folder" href="#section-'+id+'"><img data-section-art="'+esc(id)+'" src="'+esc(sectionArt11(id,window.guideRetroArt?.[id] || (img?(window.offlineFiles?.['venues/'+img+'.webp']||'venues/'+img+'.webp'):window.guideArt(id,name))))+'" alt=""><span>'+esc(name)+' <b aria-hidden="true">→</b></span><small class="folder-count">Объектов: '+places.filter(p=>placeInSection(p,id)&&allowedPlace(p)).length+'</small></a>').join('')+'</div>';}
let sectionDays50=7;
function weekShows(test){const start=today(),end=datePlus(start,sectionDays50-1);return events.filter(e=>cityOf(e)===(window.guideCity9||'Барнаул')&&e.date>=start&&e.date<=end&&(adultMode()||!adultEvent(e))&&test(e)).sort((a,b)=>(a.date+(a.time||'99:99')).localeCompare(b.date+(b.time||'99:99')));}
function showDays(shows){return shows.length?[...new Set(shows.map(e=>e.date))].map((date,i)=>'<details class="daygroup" '+(!i?'open':'')+'><summary>'+esc(pretty(date))+' <small>'+shows.filter(e=>e.date===date).length+'</small></summary>'+grid(shows.filter(e=>e.date===date).map(eventCard))+'</details>').join(''):empty('Подтверждённых событий в подключённых источниках пока нет. Это не означает, что площадка не проводит мероприятия. Проверьте расписание у организатора.');}
function sectionControls50(){return '<div class="controls section50-controls" aria-label="Период афиши"><button data-section-days="7" aria-pressed="'+(sectionDays50===7)+'">7 дней</button><button data-section-days="30" aria-pressed="'+(sectionDays50===30)+'">30 дней</button></div>';}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-section-days]');if(!b)return;sectionDays50=[7,30].includes(Number(b.dataset.sectionDays))?Number(b.dataset.sectionDays):7;render();});
function dated929(test){
 const start=today(),end=datePlus(start,29),city=window.guideCity9||'Барнаул',adult=adultMode();
 return events.some(e=>cityOf(e)===city&&e.date>=start&&e.date<=end&&(adult||!adultEvent(e))&&test(e));
}
function hasAgenda929(p){
 return Boolean(p.programme?.length||dated929(e=>venueMatches(p,e))||window.sectionSources929?.(placeFolder(p),p.name).length);
}
// Keep different card heights in separate grids, without removing any place.
function monumentSectionCards(venues){
 const hasArt=p=>{
  const art=window.venueArtRegistry?.[p.name]||window.venueMonumentArt?.[p.name];
  return !!(art?.status==='approved'&&art.art&&(art.originalLocal||art.visualReference)&&!art.thematic);
 };
 const illustrated=venues.filter(hasArt), pending=venues.filter(p=>!hasArt(p));
 if(!illustrated.length||!pending.length)return grid(venues.map(placeCard));
 return '<div class="monument-section-group">'+grid(illustrated.map(placeCard))+'</div>'+
 '<section class="monument-section-group monument-section-pending"><h3 class="section-title">Другие памятники · '+pending.length+'</h3><p class="subtle">Иллюстрации для этих памятников ещё готовятся.</p>'+grid(pending.map(placeCard))+'</section>';
}
function folderPage(folder){
 const [id,title]=folder;
 if(id==='night'&&!adultMode())return '<a href="#sections">← Все разделы</a><p>Раздел 18+ скрыт семейным режимом.</p>';
 const venues=places.filter(p=>placeInSection(p,id)&&allowedPlace(p));
 const test=e=>eventInSection(e,id),dated=dated929(test),sources=window.sectionSources929?.(id).length;
 const links='<div id="section-sources50" data-section="'+esc(id)+'"></div>';
 const rows=dated?weekShows(test):[];
 const listing=dated?'<h3>Афиша раздела</h3>'+sectionControls50()+links+'<p class="subtle">'+esc(feedNote)+'</p>'+
  (rows.length?showDays(rows):'<p>На этой неделе событий нет. <button data-section-days="30">Показать 30 дней</button></p>'):sources?links:'';
 return '<a href="#sections">← Все разделы</a><h2>'+esc(title)+'</h2>'+listing+
 (venues.length?'<h3 class="section-title">'+(dated||venues.some(p=>p.hours||p.programme?.length)?'Места и их расписание':'Места')+' · '+venues.length+'</h3>'+(id==='monuments'?monumentSectionCards(venues):grid(venues.map(placeCard))):'');
}
function venuePage(p){
 if(!allowedPlace(p))return unavailableVenue(p);
 if(districtOf928(p))return districtVenue928(p);
 const id=placeFolder(p)||'museums',dated=dated929(e=>venueMatches(p,e));
 const links='<div id="section-sources50" data-section="'+esc(id)+'" data-place="'+esc(p.name)+'"></div>';
 const more=p.afishaUrl&&/^https:\/\//.test(p.afishaUrl)&&p.afishaUrl!==p.url?'<p>'+link(p.afishaUrl,'Афиша организатора')+'</p>':'';
 return '<a href="#section-'+id+'">← Назад в раздел</a><h2>'+esc(p.name)+'</h2>'+
 (dated?'<h3>Афиша места</h3>'+sectionControls50()+links+'<p class="subtle">'+esc(feedNote)+'</p>'+venueShows926(p):links)+
 regular926(p)+more+grid([placeCard(p)]);
}
;(()=>{async function start(){try{const response=await fetch(new URL('venues/catalog.json',document.baseURI),{cache:'no-cache',credentials:'omit'});if(!response.ok)throw Error('HTTP '+response.status);const rows=await response.json();if(!Array.isArray(rows)||rows.length>5000)throw Error('Invalid catalog');for(const p of rows){if(!p||!['name','category','address','url','detail'].every(k=>typeof p[k]==='string'&&p[k].length<=2000)||!/^https:\/\//i.test(p.url)||(p.section&&!folders.some(f=>f[0]===p.section)))continue;const old=window.places.find(x=>normVenue(x.name)===normVenue(p.name));if(old){if(!old.url)old.url=p.url;old.section=p.section||old.section;if(p.city)old.city=p.city;old.detail=p.detail||old.detail;if(p.address&&!/уточн/i.test(p.address))old.address=p.address;}else window.places.push({...p,history:'',hours:''});}render();window.dispatchEvent(new Event('guide-catalog-loaded'));}catch(e){console.warn('Additional catalog unavailable:',e.message);}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();})();
