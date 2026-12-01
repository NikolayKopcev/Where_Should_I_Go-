'use strict';
(() => {
  const endpoint='./events.json';
  const storageKey='barnaul-week-events-v1';
  let fetching=false;
  let lastTry=0;
  let latest=null;
  const timestamp=value=>new Intl.DateTimeFormat('ru-RU',{timeZone:'Asia/Barnaul',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(value));
  function valid(feed){
    return feed && ['ok','partial'].includes(feed.status) && Number.isFinite(Date.parse(feed.updatedAt)) && Array.isArray(feed.events) && feed.events.every(e=>e&&typeof e.name==='string'&&typeof e.url==='string'&&/^https:\/\//.test(e.url)&&/^\d{4}-\d{2}-\d{2}$/.test(e.date)&&typeof e.time==='string'&&typeof e.venue==='string');
  }
  function display(feed,stale=false){
    latest=feed;
    events.splice(0,events.length,...feed.events);
    const note=stale?'Сохранённая афиша':feed.status==='partial'?'Часть площадок ответила':'Расписание обновлено';
    feedNote=note+' · '+timestamp(feed.updatedAt)+'.';
    if((location.hash.startsWith('#section-')||location.hash==='#agenda')){const open=[...panel.querySelectorAll('details[open]')].map(d=>d.querySelector('summary').firstChild.textContent);render();panel.querySelectorAll('details').forEach(d=>{d.open=open.includes(d.querySelector('summary').firstChild.textContent)})};
  }
  async function refresh(force=false){
    if(fetching||document.hidden||(!force&&Date.now()-lastTry<60000))return false;
    fetching=true;
    lastTry=Date.now();
    try{
      const response=await fetch(endpoint,{cache:'no-store',credentials:'omit'});
      if(!response.ok)throw Error();
      const feed=await response.json();
      if(!valid(feed))throw Error();
      if(feed.status==='partial' && latest){
        const missing=new Set((feed.sources||[]).filter(s=>s.status==='unavailable').map(s=>s.name));
        const saved=latest.events.filter(e=>missing.has(e.venue)&&e.date>=feed.from&&e.date<=feed.through);
        feed.events.push(...saved.map(e=>({...e,savedAt:e.savedAt||latest.updatedAt})));
      }
      display(feed);
      try{localStorage.setItem(storageKey,JSON.stringify(feed))}catch{}
      return true;
    }catch{
      if(latest)display(latest,true);
      else{feedNote='Свежую афишу получить не удалось. Показана подборка от 28 ноября 2026 г.';if((location.hash.startsWith('#section-')||location.hash==='#agenda')){const open=[...panel.querySelectorAll('details[open]')].map(d=>d.querySelector('summary').firstChild.textContent);render();panel.querySelectorAll('details').forEach(d=>{d.open=open.includes(d.querySelector('summary').firstChild.textContent)})}}
    return false;
    }finally{fetching=false}
  }
  if(valid(window.bundledWeek)&&window.bundledWeek.through>=today()) display(window.bundledWeek,true);
  try{const saved=JSON.parse(localStorage.getItem(storageKey));if(valid(saved)&&saved.through>=today()&&(!latest||saved.updatedAt>=latest.updatedAt))display(saved,true)}catch{}
  const button=document.createElement('button');
  button.type='button';button.textContent='Обновить информацию ↻';
  const status=document.createElement('span');status.setAttribute('role','status');
  status.style.fontSize='0.8rem';
  document.querySelector('nav').append(button,status);
  button.addEventListener('click',async()=>{
    button.disabled=true;status.textContent='Проверяем афишу…';
    try{const ok=await refresh(true);status.textContent=ok?'Афиша обновлена · '+timestamp(latest.updatedAt):'Нет свежих данных или обновление уже выполняется.';}
    finally{button.disabled=false;}
  });
  refresh(true);
  setInterval(refresh,5*60*1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
  window.addEventListener('online',()=>refresh(true));
})();
