// Public section identifiers stay stable when titles change.
const folders=[
 ['houses','Исторические дома','malo-tobolskaya'],['monuments','Памятники','demidov'],['churches','Храмы','regional'],['food','Рестораны и кафе','jackson'],
 ['parks','Парки отдыха','emerald'],['cinema','Кинотеатры','mir'],['theatre','Театры','drama'],
 ['concerts','Концерты','philharmonic'],['museums','Музеи и выставки','art'],['walks','Городские прогулки','demidov'],
 ['family','Зоопарк','zoo'],['fitness','Бассейны и фитнес','aurora'],['sport','Спортивные мероприятия','magis-v'],['night','Клубы и караоке','jackson']
];
function placeFolder(p){
 const extra={Дом:'houses',Памятник:'monuments',Храм:'churches',Еда:'food'}[p.category];if(extra)return extra;
 if(/парк/i.test(p.name)&&!/^Зоопарк/i.test(p.name))return 'parks';
 if(/^Зоопарк/.test(p.name))return 'family';
 if(p.category==='Кино')return 'cinema';
 if(/театр/i.test(p.name))return 'theatre';
 if(/филармони/i.test(p.name))return 'concerts';
 return {'Прогулки':'walks','Культура':'museums','Спорт':'fitness','Ночная жизнь':'night'}[p.category];
}
function eventFolder(e){
 if(/соревнован|турнир|марафон|чемпионат/i.test(e.name))return 'sport';
 const venue=places.find(p=>p.name===e.venue);
 return venue?placeFolder(venue):/театр/i.test(e.venue)?'theatre':/cinema|кино/i.test(e.venue)?'cinema':/концерт|филармони|ДК/i.test(e.venue)?'concerts':'';
}
function folderHome(){
 return '<h2>Выбери вид отдыха</h2><div class="folders">'+folders.filter(f=>f[0]!=='night'||adultMode()).map(([id,name,img])=>'<a class="folder" href="#section-'+id+'"><img src="'+(window.offlineFiles?.['venues/'+img+'.webp']||'venues/'+img+'.webp')+'" alt=""><span>'+name+' <b aria-hidden="true">↗</b></span></a>').join('')+'</div>';
}
function folderPage(folder){
 const [id,title]=folder;
 if(id==='night'&&!adultMode())return '<a href="#home">← Все разделы</a><p>Раздел 18+ скрыт семейным режимом.</p>';
 const venues=places.filter(p=>placeFolder(p)===id);
 const start=today(),end=weekEnd(start);
 const shows=events.filter(e=>eventFolder(e)===id&&upcoming(e)&&(adultMode()||!adultEvent(e))&&e.date>=start&&e.date<=end).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 let html='<a href="#home">← Все разделы</a><h2 class="section-title">'+title+'</h2>';
 if(venues.length)html+=grid(venues.map(placeCard));
 if(shows.length||id==='sport'){
  html+='<h3 class="section-title">На ближайшие семь дней</h3><p class="subtle">'+esc(feedNote)+'</p>';
  for(const date of [...new Set(shows.map(e=>e.date))])html+='<details class="daygroup"><summary>'+esc(pretty(date))+' <small>'+shows.filter(e=>e.date===date).length+'</small></summary>'+grid(shows.filter(e=>e.date===date).map(eventCard))+'</details>';
  if(!shows.length)html+=empty('В подключённых афишах пока нет спортивных мероприятий на эту неделю.');
 }
 return html;
}
