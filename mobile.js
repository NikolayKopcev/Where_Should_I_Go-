'use strict';
(() => {
  const VERSION='9.0.5';
  const root=new URL('./',document.baseURI);
  const ua=navigator.userAgent;
  const ios=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const localPreview=Boolean(window.GUIDE_LOCAL_PREVIEW);
  const legacy=Boolean(window.BARNAUL_ANDROID)||location.protocol==='file:'||/BarnaulGuide/i.test(ua);
  const nativeAndroid=Boolean(window.KudaAndroid),testBuild=nativeAndroid&&/KudaPreview/.test(ua);
  const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const secure=window.isSecureContext&&'serviceWorker' in navigator&&!legacy;
  const pref='outpost-mobile-auto-v1';
  let auto=true; try{auto=localStorage.getItem(pref)!=='off'}catch{}
  let reg=null, registering=null, prompt=null, lastCheck=0, pendingReload=false, checking=false, reloading=false, initialController=secure?!!navigator.serviceWorker.controller:false;
  const create=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
  const button=(text,handler)=>{const b=create('button',text);b.type='button';b.addEventListener('click',handler);return b};
  const bar=create('section',null,'mobile50');bar.setAttribute('aria-label','Приложение');
  const controls=create('div',null,'mobile50-controls');
  const install=button('Установить приложение',openCenter), update=button('Обновить приложение ↻',()=>check(true));
  const state=create('span',null,'mobile50-status');state.setAttribute('role','status');state.setAttribute('aria-live','polite');
  let statusSource14='';const setStatus=text=>{statusSource14=text;state.textContent=text;if(center.open)centerStatus.textContent=text};
  const versionBadge=button('Версия '+VERSION+(testBuild?' · тест':''),openCenter);
  versionBadge.className='mobile50-version';
  const report=button('Сообщить об ошибке',()=>{});report.dataset.report928='';
  update.id='update928';controls.append(install,update,report,versionBadge);bar.append(controls,state);
  if(localPreview){install.disabled=true;update.disabled=true;}if(window.KUDA_DESKTOP||location.protocol==='file:'){install.hidden=true;}
  document.querySelector('main').insertBefore(bar,document.querySelector('#panel'));
  const footer=document.querySelector('footer');
  // Preserve the actual APK URL but distinguish it from the web app.
  const old=document.querySelector('#download');if(old){old.textContent='Android · тестовая версия';}
  if(!legacy&&!window.KUDA_DESKTOP&&old){old.setAttribute('download','KUDA-Android.apk');const win=create('a','Windows · ZIP');win.href='https://kuda-segodnya-altai.adoredpath16.chatgpt.site/KUDA-Windows.zip';win.setAttribute('download','KUDA-Windows.zip');old.after(win);}
  const oldUpdate=[...footer.querySelectorAll('a')].filter(a=>a!==old&&a.href===old?.href);for(const a of oldUpdate)a.hidden=true;
  const footerButton=button(legacy?'О приложении':'Приложение Android / iPhone',openCenter);footer.append(footerButton);
  const center=create('dialog',null,'mobile50-dialog');center.setAttribute('aria-labelledby','mobile50-title');
  const close=button('Закрыть',()=>center.close());const title=create('h2','Куда сегодня? — приложение');title.id='mobile50-title';
  const aboutBar=create('div',null,'bar929');
  const version=create('p','Версия '+VERSION,'subtle');const instructions=create('p');
  const installNow=button('Установить на устройство',async()=>{
    if(!prompt){instructions.textContent=installHelp();return;}
    const p=prompt;prompt=null;try{await p.prompt();const choice=await p.userChoice;instructions.textContent=choice.outcome==='accepted'?'Запрос установки принят. Проверьте главный экран.':installHelp();}catch{instructions.textContent=installHelp();}
  });
  const updateNow=button('Проверить и применить обновление',()=>{center.close();check(true)});
  const autoLabel=create('label',null,'mobile50-auto');const autoCheck=create('input');autoCheck.type='checkbox';autoCheck.checked=auto;autoCheck.addEventListener('change',()=>{auto=autoCheck.checked;try{localStorage.setItem(pref,auto?'on':'off')}catch{}if(auto)check(false)});autoLabel.append(autoCheck,document.createTextNode(' Автоматически проверять и применять обновления'));
  const share=button('Поделиться приложением',async()=>{const url=(legacy||window.KUDA_DESKTOP)?publicHome:root.href;try{if(nativeAndroid){window.KudaAndroid.shareApp();return;}if(navigator.share){await navigator.share({title:'Куда сегодня?',url});return;}if(navigator.clipboard){await navigator.clipboard.writeText(url);setStatus('Ссылка скопирована.');return;}}catch(e){if(e.name==='AbortError')return;}const f=create('input');f.value=url;f.readOnly=true;f.setAttribute('aria-label','Ссылка на приложение');center.append(f);f.focus();f.select();});
  const centerStatus=create('p');centerStatus.setAttribute('role','status');
  const buildText=create('p','','subtle');
  const backupBox=create('details',null,'mobile50-backup');backupBox.append(create('summary','Перенос данных на другой телефон'));
  const backupStatus=create('p');backupStatus.setAttribute('role','status');
  const backupFile=create('input');backupFile.type='file';backupFile.accept='.json,application/json';backupFile.hidden=true;backupFile.setAttribute('aria-label','Выберите резервную копию');
  const backupOut=button('Скачать резервную копию',exportBackup),backupIn=button('Восстановить из файла',()=>backupFile.click());
  backupFile.addEventListener('change',importBackup);
  backupBox.append(create('p','Переносит имя, избранное, историю посещений, план дня и оформление. Данные не отправляются на сервер. Не передавайте резервную копию посторонним.'),backupOut,backupIn,backupFile,backupStatus);
  const apk=create('a','Скачать тестовую версию Android');apk.href=old?.href||'https://disk.yandex.ru/d/54X8uKlDOrBbAw';apk.rel='noopener noreferrer';
  const whatsNew=create('p','Улучшили подбор отдыха, добавили копирование плана дня и компактное оформление на телефонах. Каталог и сохранённые данные остаются прежними.');
  const see=button('Барнаул в рисунках',()=>{center.close();location.hash='illustrations';});
  aboutBar.append(title,close);center.append(aboutBar,version,whatsNew,see,buildText,instructions,installNow,updateNow,autoLabel,share,centerStatus,backupBox,create('p','После первого успешного открытия каталог и основные страницы доступны без сети. Свежая афиша, внешние сайты и карты требуют интернета. Профиль хранится на этом устройстве.'),apk);document.body.append(center);
  if(window.KUDA_DESKTOP){autoLabel.hidden=true;apk.hidden=true;}if(nativeAndroid){install.hidden=true;autoLabel.hidden=true;apk.hidden=true;if(old)old.hidden=true;for(const a of footer.querySelectorAll('a'))if(a.href.includes('disk.yandex.ru/d/54X8uKlDOrBbAw'))a.hidden=true;update.textContent=testBuild?'Обновить тестовый APK':'Обновить через RuStore';}
  function installHelp(){if(window.KUDA_DESKTOP||location.protocol==='file:')return 'Версия для компьютера. Каталог и сохранённая афиша доступны без сети. Кнопка «Обновить приложение» загружает новую версию гида. Она хранится в этом браузере. Сам файл запуска Windows остаётся прежним.';if(localPreview)return 'Локальная демонстрация: установка и сетевые обновления отключены.';if(testBuild)return 'Устанавливайте новый тестовый APK поверх предыдущей тестовой версии. Не удаляйте приложение, чтобы сохранить данные. В Android подтвердите обновление.';if(nativeAndroid)return 'Android-приложение. Каталог и городские дополнения доступны без сети. Обновления APK устанавливаются через RuStore после публикации.';if(legacy)return 'Это прежний Android APK. Откройте публичный сайт в Chrome или Safari, чтобы установить новую веб-версию. APK обновляется отдельно.';if(standalone())return 'Приложение открыто в отдельном окне. Можно проверять обновления.';if(ios)return 'На iPhone откройте сайт в Safari → Поделиться → На экран «Домой» → включите «Открыть как веб-приложение», если есть такой переключатель → Добавить.';return 'На Android откройте сайт в Chrome → меню ⋮ → Установить приложение / Добавить на главный экран. На компьютере используйте меню браузера или кнопку установки, если она доступна.';}
  function openCenter(){center.scrollTop=0;instructions.textContent=installHelp();showBuild();installNow.hidden=standalone()||legacy||!prompt;centerStatus.textContent=statusSource14;if(!center.open){if(typeof center.showModal==='function')center.showModal();else center.setAttribute('open','');}}
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;installNow.hidden=false;});
  window.addEventListener('appinstalled',()=>{prompt=null;installNow.hidden=true;setStatus('Приложение установлено.');if(center.open)instructions.textContent=installHelp();});
  function showBuild(){if(!secure||!navigator.serviceWorker.controller)return;const channel=new MessageChannel();channel.port1.onmessage=e=>{if(typeof e.data?.build==='string')buildText.textContent='Сборка: '+e.data.build;channel.port1.close()};navigator.serviceWorker.controller.postMessage({type:'GET_BUILD'},[channel.port2]);}
  let manualRequest=false,activationSent=null,watchdog=null;
  const watched=new WeakSet();
  function busy(value){
    update.disabled=updateNow.disabled=value;
    clearTimeout(watchdog);
    if(value)watchdog=setTimeout(()=>{manualRequest=false;activationSent=null;busy(false);setStatus('Проверка заняла больше времени, чем обычно. Попробуйте ещё раз.');},150000);
  }
  window.kudaUpdateState=(text,wait)=>{busy(!!wait);setStatus(text);};
  function safeToReload(){
    return !document.hidden&&!document.querySelector('dialog[open]')&&!document.activeElement?.matches('input,textarea,select,[contenteditable=true]');
  }
  function reloadWhenSafe(){
    if(!pendingReload||reloading)return;
    if(safeToReload()){reloading=true;location.reload();}
    else setStatus('Новая версия готова. Завершите редактирование, чтобы её открыть.');
  }
  function activate(){
    const worker=reg?.waiting;
    if(!worker)return false;
    if(activationSent===worker)return true;
    if(!manualRequest&&(!auto||!safeToReload())){
      setStatus('Доступна новая версия. Нажмите «Обновить приложение».');return true;
    }
    activationSent=worker;
    busy(true);setStatus('Применяем обновление…');
    worker.postMessage({type:'ACTIVATE_UPDATE'});
    return true;
  }
  function watch(worker){
    if(!worker||watched.has(worker))return;
    watched.add(worker);
    const changed=()=>{
      if(worker.state==='installed'){
        if(navigator.serviceWorker.controller)activate();
        else {busy(false);manualRequest=false;setStatus('Офлайн-копия подготовлена.');}
      }
      if(worker.state==='redundant'&&!reg?.waiting&&!reloading){
        manualRequest=false;busy(false);setStatus('Не удалось подготовить новую версию. Текущая версия сохранена.');
      }
    };
    worker.addEventListener('statechange',changed);changed();
  }
  async function register(){
    if(!secure)return null;
    if(!registering)registering=navigator.serviceWorker.register(new URL('sw.js',root),{scope:root.pathname,updateViaCache:'none'}).then(r=>{
      reg=r;
      r.addEventListener('updatefound',()=>watch(r.installing));watch(r.installing);
      if(r.waiting)activate();return r;
    }).catch(e=>{registering=null;setStatus('Офлайн-режим пока недоступен. Сайт работает через интернет.');throw e;});
    return registering;
  }
  async function check(manual=false){
    if(!manual&&(!secure||!auto||document.hidden||Date.now()-lastCheck<120000))return;
    if(pendingReload){reloadWhenSafe();return;}
    if(reg?.waiting&&manual){manualRequest=true;activate();return;}
    if(!navigator.onLine){setStatus('Нет подключения. Текущая версия сохранена.');return;}
    if(manual){manualRequest=true;busy(true);setStatus('Проверяем обновления…');}
    if(checking)return;
    checking=true;lastCheck=Date.now();
    try{
      if(nativeAndroid){
        manualRequest=false;
        if(typeof window.KudaAndroid.updateApp==='function')window.KudaAndroid.updateApp();
        else window.kudaUpdateState('Для первого обновления откройте приложение в RuStore.',false);
        return;
      }
      if(window.KUDA_DESKTOP){
        manualRequest=false;
        await window.kudaDesktopUpdate(setStatus);
        busy(false);return;
      }
      if(!secure){
        manualRequest=false;busy(false);
        setStatus(legacy?'Откройте приложение в RuStore для обновления.':'Обновите страницу через меню браузера.');return;
      }
      await register();
      if(activate())return;
      if(!reg.installing&&reg.active)await reg.update();
      if(activate())return;
      if(reg.installing){
        watch(reg.installing);setStatus(reg.active?'Загружаем файлы новой версии…':'Сохраняем каталог для работы без сети…');
      }else if(manualRequest&&!activationSent){
        manualRequest=false;busy(false);setStatus('Установлена последняя версия. Афиша проверяется отдельно.');
      }
    }catch{
      busy(false);manualRequest=false;activationSent=null;
      setStatus('Не удалось проверить обновление. Текущая версия сохранена.');
    }finally{checking=false;}
  }
  if(secure){
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      busy(false);manualRequest=false;
      if(!initialController){initialController=true;setStatus('Приложение готово к автономному запуску.');showBuild();return;}
      pendingReload=true;reloadWhenSafe();
    });
    register().then(()=>check(false)).catch(()=>{});
  }else setStatus(window.KUDA_DESKTOP?'Windows · автономный гид':localPreview?'Локальная демонстрация · обновления отключены.':nativeAndroid?(testBuild?'Тестовый APK · обновляется отдельно':'Обновление через RuStore. При установке приложение закроется.'):'');
  window.addEventListener('online',()=>{setStatus('Интернет подключён.');check(false);});
  window.addEventListener('offline',()=>setStatus('Без интернета · сохранённые данные могут быть устаревшими.'));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){reloadWhenSafe();check(false);}});
  document.addEventListener('focusout',()=>setTimeout(reloadWhenSafe,150));
  document.addEventListener('close',()=>setTimeout(reloadWhenSafe,100),true);
  setInterval(()=>{if(auto){reloadWhenSafe();check(false);}},5*60*1000);
  const backupKeys={profile:'barnaul-local-profile-v2',plan:'barnaul-plan-v1',preferences:'barnaul-preferences-v1'};
  function textField(v,max,required=false){if(v==null&&!required)return '';if(typeof v!=='string'||v.length>max||(required&&!v.trim()))throw Error('Invalid text');return v;}
  function dateField(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v+'T00:00:00Z'))||new Date(v+'T00:00:00Z').toISOString().slice(0,10)!==v)throw Error('Invalid date');return v;}
  function safeLink(v){if(!v)return '';try{const u=new URL(v);return u.protocol==='https:'||u.protocol==='http:'?u.href.slice(0,2000):'';}catch{return '';}}
  function cleanBackup(raw){
    if(!raw||raw.format!=='digital-outpost-local-backup'||raw.version!==1)throw Error('Invalid backup');
    const p=raw.profile;if(!p||!Array.isArray(p.favorites)||p.favorites.length>500||!Array.isArray(p.visits)||p.visits.length>1000)throw Error('Invalid profile');
    function entry(x,visit){if(!x||typeof x!=='object')throw Error('Invalid item');const name=textField(x.name,500,true);const v={id:textField(x.id,2000,true),name,address:textField(x.address,1000),url:safeLink(x.url),adult:x.adult!==false||/18\s*\+|ночной клуб|караоке/i.test(name)};if(visit){v.itemId=textField(x.itemId,2000,true);v.date=dateField(x.date);if(!Number.isFinite(Date.parse(x.visitedAt)))throw Error('Invalid visit');v.visitedAt=new Date(x.visitedAt).toISOString();}return v;}
    if(!Array.isArray(raw.plan)||raw.plan.length>1000)throw Error('Invalid plan');
    const cleanPlan=raw.plan.map(x=>{if(!x||typeof x!=='object')throw Error('Invalid plan item');const time=textField(x.time,5);if(time&&!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error('Invalid time');return {key:textField(x.key,2000,true),name:textField(x.name,500,true),address:textField(x.address,1000),detail:textField(x.detail,2000),adult:x.adult===true,time};});
    const prefs={...(raw.preferences||{})};if(prefs.theme==='rose')prefs.theme='india';if(!['ru','en','zh','hi','kk','de'].includes(prefs.lang)||!["night","taiga","sunset","river","shanghai","india","japan","egypt","folk","mountain"].includes(prefs.theme))throw Error('Invalid settings');
    return {format:'digital-outpost-local-backup',version:1,profile:{name:textField(p.name,60),favorites:p.favorites.map(x=>entry(x,false)),visits:p.visits.map(x=>entry(x,true))},plan:cleanPlan,preferences:{lang:prefs.lang,theme:prefs.theme,variant:[1,2,3].includes(prefs.variant)?prefs.variant:1}};
  }
  async function downloadFile(file){if(nativeAndroid){window.KudaAndroid.saveFile(file.name,await file.text());return;}const url=URL.createObjectURL(file);const a=create('a');a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}
  async function exportBackup(){try{const data=cleanBackup({format:'digital-outpost-local-backup',version:1,profile:JSON.parse(localStorage.getItem(backupKeys.profile)||'{"name":"","favorites":[],"visits":[]}'),plan:JSON.parse(localStorage.getItem(backupKeys.plan)||'[]'),preferences:JSON.parse(localStorage.getItem(backupKeys.preferences)||'{"lang":"ru","theme":"taiga"}')});const file=new File([JSON.stringify(data,null,2)],'kuda-segodnya-backup.json',{type:'application/json'});if(file.size>5000000)throw Error('Backup too large');if(ios&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:'Резервная копия'});backupStatus.textContent='Резервная копия передана.';return;}catch(e){if(e.name==='AbortError')return;}}await downloadFile(file);backupStatus.textContent='Резервная копия подготовлена.';}catch{backupStatus.textContent='Не удалось создать копию. Проверьте доступность локального хранилища и данные.';}}
  async function importBackup(){try{const file=backupFile.files?.[0];if(!file)return;if(file.size>5000000)throw Error('Too large');const v=cleanBackup(JSON.parse(await file.text()));if(!confirm('Заменить локальные данные? Избранное: '+v.profile.favorites.length+', посещения: '+v.profile.visits.length+', остановки: '+v.plan.length+'. Текущие записи будут заменены. Возрастной режим и настройка автообновления не изменятся.'))return;const old={};for(const [field,key] of Object.entries(backupKeys))old[key]=localStorage.getItem(key);try{for(const [field,key] of Object.entries(backupKeys))localStorage.setItem(key,JSON.stringify(v[field]));}catch(e){for(const [key,value] of Object.entries(old)){try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value)}catch{}}throw e;}location.reload();}catch{backupStatus.textContent='Не удалось восстановить копию. Используйте файл резервной копии этого приложения.';}finally{backupFile.value='';}}
  // Calendar export uses dates from event keys. Undated places get an explicitly selected date.
  function escapeICS(s){return String(s??'').replace(/\\/g,'\\\\').replace(/\r?\n|\r/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');}
  function fold(line){const enc=new TextEncoder();let out=[],part='';for(const ch of line){if(enc.encode(part+ch).length>75){out.push(part);part=' '+ch;}else part+=ch;}out.push(part);return out.join('\r\n');}
  function makeCalendar(items,day){const now=new Date().toISOString().replace(/[-:]|\.\d{3}/g,'');const rows=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Digital Outpost//Where Today//RU','CALSCALE:GREGORIAN'];let n=0;for(const item of items){let date=day;try{if(item.key.startsWith('event:')){const k=JSON.parse(item.key.slice(6));if(/^\d{4}-\d{2}-\d{2}$/.test(k[1]))date=k[1];}}catch{}if(!/^\d{4}-\d{2}-\d{2}$/.test(date))continue;const time=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(item.time||'')?item.time:null;const start=time?new Date(date+'T'+time+':00+07:00'):null;const dt=start&&Number.isFinite(+start)?'DTSTART:'+start.toISOString().replace(/[-:]|\.\d{3}/g,''):'DTSTART;VALUE=DATE:'+date.replace(/-/g,'');rows.push('BEGIN:VEVENT','UID:'+((globalThis.crypto?.randomUUID?.())||Date.now()+'-'+Math.random().toString(36).slice(2))+'@digital-outpost','DTSTAMP:'+now,dt,'SUMMARY:'+escapeICS(item.name),'LOCATION:'+escapeICS(item.address),'DESCRIPTION:'+escapeICS(item.detail||'Личный план. Уточните условия у организатора.'),'END:VEVENT');n++;}rows.push('END:VCALENDAR');return {n,text:rows.map(fold).join('\r\n')+'\r\n'};}
  function calendarControls(){if(location.hash!=='#plan'||typeof plan==='undefined'||!visiblePlan().length||panel.querySelector('.calendar50'))return;const box=create('section',null,'calendar50');const label=create('label','Дата для мест без даты (время Барнаула) ');const date=create('input');date.type='date';date.value=today();label.append(date);const msg=create('p');msg.setAttribute('role','status');const exportBtn=button('Сохранить в календарь (.ics)',async()=>{const result=makeCalendar(visiblePlan(),date.value);if(!result.n){msg.textContent='Нет записей с датой.';return;}const file=new File([result.text],'kuda-segodnya.ics',{type:'text/calendar'});try{if(navigator.canShare?.({files:[file]})&&standalone()&&ios){await navigator.share({files:[file],title:'Мой день'});msg.textContent='Файл передан.';return;}}catch(e){if(e.name==='AbortError')return;}await downloadFile(file);msg.textContent='Файл подготовлен: '+result.n+' записей. Откройте его в календаре.';});box.append(create('h3','Добавить план в календарь'),create('p','Мероприятия сохраняют дату из афиши; для остальных мест выберите дату. Без времени создаётся запись на весь день. Автоматических напоминаний приложение не назначает.'),label,exportBtn,msg);panel.append(box);}
  new MutationObserver(calendarControls).observe(panel,{childList:true});calendarControls();
})();
