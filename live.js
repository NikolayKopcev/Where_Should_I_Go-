'use strict';
(() => {
  const endpoint=window.KudaAndroid?'./events.json':'https://kuda-altai-agenda.adoredpath16.chatgpt.site/events.json';
  const storageKey='barnaul-week-events-v1';
  let fetching=false;
  let lastTry=0;
  const AUTO_REFRESH_MS=30*60*1000;
  const norm22=s=>String(s||"").toLowerCase().replace(/ё/g,"е").replace(/[^а-яa-z0-9]/g,"");
  const superseded22=(e)=>((e)=>(e.city||'Барнаул')==='Барнаул'&&e.date==='2026-12-18'&&/экспедици[яи]\s*33/i.test(String(e.name))&&/cagmo|кагмо/i.test(String(e.name)))(e)||((e.city||"Барнаул")==="Белокуриха"&&e.date==="2026-12-31"&&[{"name": "Дереза Пати", "venue": "Санаторий «Белокуриха»"}, {"name": "Тысяча масок и одна ночь", "venue": "Санаторий «Сибирь»"}, {"name": "Золотое руно", "venue": "Санаторий «Сибирь»"}, {"name": "Новогодняя ночь — время быть вместе", "venue": "Санаторий «Катунь»"}].some(x=>norm22(x.name)===norm22(e.name)&&norm22(x.venue)===norm22(e.venue)));
  let latest=null;
  let directory50=[];
  window.sectionSources929=(section,name='')=>{
    const related={kids:['family','parks','museums'],guides:['walks','houses','region'],walks:['guides','parks'],fitness:['sport'],sport:['fitness'],region:['guides'],houses:['guides'],monuments:['guides'],food:['malls'],farms:['family','kids'],resorts:['region','fitness']}[section]||[];
    const norm=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]/g,'');
    const pool=directory50.filter(x=>(adultMode()||x.section!=='night')&&/^https:\/\//.test(x.url)&&(x.city||'Барнаул')===(window.guideCity9||'Барнаул')&&(x.section===section||related.includes(x.section)));
    const exact=name?directory50.filter(x=>(adultMode()||x.section!=='night')&&/^https:\/\//.test(x.url)&&(x.city||'Барнаул')===(window.guideCity9||'Барнаул')).filter(x=>norm(x.name)&&norm(name)&&(norm(x.name).includes(norm(name))||norm(name).includes(norm(x.name)))):[];
    return [...new Map((name?exact:pool).map(r=>[r.url+'|'+r.name,r])).values()];
  };
  function showSectionSources50(){
    const host=panel.querySelector('#section-sources50');if(!host||!directory50.length)return;
    const section=host.dataset.section, name=host.dataset.place||'';
    const stamp=String(latest?.checkedAt||latest?.updatedAt||'')+'|'+(window.guideCity9||'Барнаул')+'|'+section+'|'+name;
    if(host.dataset.loaded===stamp)return;host.dataset.loaded=stamp;
    const rows=window.sectionSources929(section,name);
    if(!rows.length){host.replaceChildren();return}
    const details=document.createElement('details');details.className='source-health source50';
    const summary=document.createElement('summary');summary.textContent='Источники '+(name?'этого места':'раздела')+' · '+rows.length;details.append(summary);
    const hint=document.createElement('p');hint.textContent='Ссылка на источник не означает автоматическое получение расписания. Если события отсутствуют, проверьте сайт организатора.';details.append(hint);
    const ul=document.createElement('ul');for(const src of rows){let url;try{url=new URL(src.url);if(url.protocol!=='https:')continue;}catch{continue;}
      if(!adultMode()&&src.section==='night')continue;
      const li=document.createElement('li'),a=document.createElement('a');a.href=url.href;a.rel='noopener noreferrer';a.target='_blank';a.textContent=src.name;
      const health=latest?.sources?.find(x=>x.id===src.id);
      const label=src.mode==='link'?'ссылка, без автоматического сбора':src.mode==='editorial'?'редакционная проверка':health?health.status==='ok'?'ответ получен, событий: '+health.count:health.status==='partial'?'частичные данные':'данные не получены':'автосбор, статус пока неизвестен';
      li.append(a,document.createTextNode(' — '+label));ul.append(li);
    }details.append(ul);host.replaceChildren(details);
  }
  fetch('./sources-public.json',{cache:'no-cache',credentials:'omit'}).then(r=>{if(!r.ok)throw Error('HTTP');return r.json()}).then(rows=>{if(Array.isArray(rows)){directory50=rows;if(/^#(?:section|venue)-/.test(location.hash))render();showSectionSources50()}}).catch(()=>{});
  new MutationObserver(showSectionSources50).observe(panel,{childList:true,subtree:true});
  const timestamp=value=>new Intl.DateTimeFormat('ru-RU',{timeZone:'Asia/Barnaul',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(value));
  function calendarDate(d){
    if(typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d))return false;
    const value=new Date(d+'T00:00:00Z');
    return Number.isFinite(+value)&&value.toISOString().slice(0,10)===d;
  }
  function valid(feed){
    const safeUrl=v=>{try{return typeof v==='string'&&new URL(v).protocol==='https:'}catch{return false}};
    return feed && ['ok','partial'].includes(feed.status) && Number.isFinite(Date.parse(feed.updatedAt)) &&
      calendarDate(feed.from)&&calendarDate(feed.through)&&feed.through>=feed.from&&
      (!feed.sources||Array.isArray(feed.sources)&&feed.sources.every(s=>s&&typeof s.id==='string'&&typeof s.name==='string'&&safeUrl(s.url)))&&
      Array.isArray(feed.events) && feed.events.every(e=>e&&typeof e.name==='string'&&safeUrl(e.url)&&calendarDate(e.date)&&
      (!e.range||(calendarDate(e.dateEnd)&&e.dateEnd>=e.date))&&typeof e.time==='string'&&typeof e.venue==='string'&&(!e.sourceId||typeof e.sourceId==='string'));
  }
  function showSources(){const host=panel.querySelector("#source-health");if(!host||!latest||host.dataset.loaded===latest.checkedAt)return;host.dataset.loaded=latest.checkedAt||latest.updatedAt;const details=document.createElement("details");details.className="source-health";const summary=document.createElement("summary");const sources=latest.sources||[];summary.textContent="Источники афиши: "+sources.filter(s=>['ok','partial'].includes(s.status)).length+" из "+sources.filter(s=>!['link','editorial'].includes(s.status)).length+" ответили";details.append(summary);const ul=document.createElement("ul");for(const s of sources){if(!/^https:\/\//.test(s.url)||(!adultMode()&&/караоке|ночной клуб/i.test(s.name)))continue;const li=document.createElement("li"),a=document.createElement("a");a.href=s.url;a.textContent=s.name+" · "+new URL(s.url).hostname;a.rel="noopener noreferrer";a.target="_blank";li.append(a,document.createTextNode(s.status==="ok"?" — событий в доступном периоде: "+s.count:s.status==="editorial"?" — проверено редакцией, событий: "+s.count:s.status==="partial"?" — часть данных получена, событий: "+s.count:s.status==="link"?" — ссылка, без автоматического сбора":" — данные не получены"));ul.append(li);}details.append(ul);host.append(details);}
  new MutationObserver(showSources).observe(panel,{childList:true});
  function display(feed,stale=false){
    latest=feed;
    showSectionSources50();
    const combined=merge926(feed,superseded22);
    events.splice(0,events.length,...combined);indexEvents();
    stale=stale||feed.usingBackup||!navigator.onLine||!feed.through||feed.through<today()||Date.now()-Date.parse(feed.updatedAt)>12*60*60*1000;
    const note=stale?'Сохранённая афиша (может быть устаревшей)':feed.status==='partial'?'Часть площадок ответила':'Расписание обновлено';
    feedNote=note+' · '+timestamp(feed.updatedAt)+'. Данные до '+(feed.through||'неизвестной даты')+'.';
    if((window.areas928?.[window.guideCity9]&&(regionHash928()||['','#sections','#home'].includes(location.hash))||location.hash.startsWith('#event-')||location.hash.startsWith('#section-')||location.hash.startsWith('#venue-')||location.hash==='#agenda')){const query=panel.querySelector('#district-search928')?.value,only=panel.querySelector('#has-dates928')?.getAttribute('aria-pressed');const open=[...panel.querySelectorAll('details[open]')].map(d=>d.querySelector('summary').firstChild.textContent);render();const field=panel.querySelector('#district-search928');if(field&&query!==undefined){field.value=query;if(only)panel.querySelector('#has-dates928')?.setAttribute('aria-pressed',only);filterDistricts928()}if(open.length)panel.querySelectorAll('details').forEach(d=>{d.open=open.includes(d.querySelector('summary').firstChild.textContent)})};
  }
  async function refresh(force=false){
    if(fetching||document.hidden||navigator.onLine===false||(!force&&Date.now()-lastTry<AUTO_REFRESH_MS))return false;
    fetching=true;
    lastTry=Date.now();
    try{
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),30000);
      let feed;
      try{
       const response=await fetch(endpoint,{cache:'no-store',credentials:'omit',signal:controller.signal});
       if(!response.ok)throw Error('HTTP '+response.status);
       feed=await response.json();
      }finally{clearTimeout(timer)}

      if(!valid(feed)||feed.through<today()||latest&&feed.updatedAt<latest.updatedAt)throw Error();
      if(feed.status==='partial' && latest){
        const missing=(feed.sources||[]).filter(s=>['unavailable','partial'].includes(s.status));
        const saved=latest.events.filter(e=>missing.some(s=>e.sourceId?s.id===e.sourceId:s.name===e.venue)&&e.date>=feed.from&&e.date<=feed.through&&!feed.events.some(n=>cityOf(n)===cityOf(e)&&n.date===e.date&&n.time===e.time&&n.venue===e.venue&&n.name===e.name));
        feed.events.push(...saved.map(e=>({...e,savedAt:e.savedAt||latest.updatedAt})));
      }
      display(feed);
      try{localStorage.setItem(storageKey,JSON.stringify(feed))}catch{}
      return true;
    }catch{
      if(latest)display(latest,true);
      else{events.splice(0,events.length,...events.filter(e=>e.date>=today()&&!superseded22(e)));indexEvents();feedNote=events.length?'Сохранённые редакционные анонсы; онлайн-афиша недоступна. Уточняйте расписание у организатора.':'Свежую афишу получить не удалось. Проверьте сайт организатора.';if((window.areas928?.[window.guideCity9]&&(regionHash928()||['','#sections','#home'].includes(location.hash))||location.hash.startsWith('#event-')||location.hash.startsWith('#section-')||location.hash.startsWith('#venue-')||location.hash==='#agenda')){const query=panel.querySelector('#district-search928')?.value,only=panel.querySelector('#has-dates928')?.getAttribute('aria-pressed');const open=[...panel.querySelectorAll('details[open]')].map(d=>d.querySelector('summary').firstChild.textContent);render();const field=panel.querySelector('#district-search928');if(field&&query!==undefined){field.value=query;if(only)panel.querySelector('#has-dates928')?.setAttribute('aria-pressed',only);filterDistricts928()}if(open.length)panel.querySelectorAll('details').forEach(d=>{d.open=open.includes(d.querySelector('summary').firstChild.textContent)})}}
    return false;
    }finally{fetching=false}
  }
  events.splice(0,events.length,...merge926({events:[...events]},superseded22));indexEvents();
  window.addEventListener('guide-week-ready',()=>{
    const bundled=window.bundledWeek;
    if(valid(bundled)&&bundled.through>=today()&&(!latest||bundled.updatedAt>latest.updatedAt))display(bundled,true);
    else if(latest)display(latest,true);
    else {events.splice(0,events.length,...merge926({events:[...events]},superseded22));indexEvents();render()}
  },{once:true});
  if(valid(window.bundledWeek)&&window.bundledWeek.through>=today()) display(window.bundledWeek,true);
  try{const saved=JSON.parse(localStorage.getItem(storageKey));if(valid(saved)&&saved.through>=today()&&(!latest||saved.updatedAt>=latest.updatedAt))display(saved,true)}catch{}
  const button=document.createElement('button');
  button.type='button';button.textContent='Проверить афишу ↻';
  const status=document.createElement('span');status.setAttribute('role','status');
  status.style.fontSize='0.8rem';
  document.querySelector('nav').append(button,status);
  button.addEventListener('click',async()=>{
    button.disabled=true;status.textContent='Проверяем афишу…';
    try{const ok=await refresh(true);status.textContent=ok?'Последняя публикация · '+timestamp(latest.updatedAt):'Нет свежих данных или обновление уже выполняется.';}
    finally{button.disabled=false;}
  });
  refresh();
  setInterval(()=>refresh(false),AUTO_REFRESH_MS);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
  window.addEventListener('online',()=>refresh(true));
})();
