'use strict';
(() => {
  const base='https://barnaul-weekly-afisha.adoredpath16.chatgpt.site/community/';
  const keyName='barnaul-private-profile-v1';
  let key='';try{key=localStorage.getItem(keyName)||''}catch{}
  let profile=null,applying=false;
  const el=(tag,text)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;return n};
  async function api(path,method='GET',body,token=key){
    let res;try{res=await fetch(base+path,{method,headers:{...(body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined,credentials:'omit'});}
    catch{throw Error('Нет связи с общим сервисом. Попробуйте позже.')}
    const data=await res.json().catch(()=>({}));if(!res.ok)throw Error(data.error||'Сервис временно недоступен.');return data;
  }
  const dialog=el('dialog');dialog.style.cssText='max-width:min(480px,95vw);max-height:88vh;width:100%;border:1px solid #879e92;border-radius:16px;padding:20px;background:#fffdf8;color:#143c33;overflow:auto;box-sizing:border-box';
  document.body.append(dialog);
  let currentVenue='',generation=0,notice;
  function action(label,fn,parent){const b=el('button',label);b.type='button';b.style.margin='5px 4px 4px 0';b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){notice.textContent=e.message}finally{b.disabled=false}};parent.append(b);return b}
  function screen(title){generation++;dialog.replaceChildren();if(!dialog.open)dialog.showModal();action('Закрыть',()=>dialog.close(),dialog);dialog.append(el('h2',title));notice=el('p');notice.setAttribute('role','status');dialog.append(notice);}
  function field(label,input){const l=el('label',label+' ');l.style.cssText='display:block;margin:12px 0';l.append(input);dialog.append(l);return input}
  function storeKey(value){key=value;try{if(value)localStorage.setItem(keyName,value);else localStorage.removeItem(keyName)}catch{}}
  async function applyProfile(data){profile=data;const p=data.prefs;if(p?.lang&&p?.theme){applying=true;try{window.guidePreferences?.set(p)}finally{applying=false}}}
  function prefs(){return window.guidePreferences?.get()||{lang:'ru',theme:'taiga'}}
  window.addEventListener('guide-preferences',async()=>{if(key&&!applying)try{await api('profile','PUT',prefs())}catch{}});
  function showProfile(){
    screen('Профиль');
    if(key){
      dialog.append(el('p','Ваш ключ нужен для входа на другом устройстве. Храните его только у себя.'));
      action('Показать мой ключ',()=>{const i=el('input');i.value=key;i.readOnly=true;i.style.width='95%';field('Личный ключ',i);i.select()},dialog);
      action('Сохранить оформление в профиле',async()=>{await api('profile','PUT',prefs());notice.textContent='Настройки сохранены.'},dialog);
      action('Выйти',()=>{storeKey('');profile=null;showProfile()},dialog);
    }else{
      dialog.append(el('p','С профилем можно переносить оформление на другие устройства. С 16 лет можно оценивать места и отправлять отзывы и фотографии.'));
      const over=field('Мне исполнилось 16 лет',el('input'));over.type='checkbox';
      action('Создать профиль',async()=>{const p=await api('register','POST',{over16:over.checked},'');storeKey(p.key);await applyProfile(p);await api('profile','PUT',prefs());showProfile();notice.textContent='Профиль создан. Сохраните ключ для входа.'},dialog);
      const secret=field('Ключ существующего профиля',el('input'));secret.type='password';secret.autocomplete='off';
      action('Войти по ключу',async()=>{const v=secret.value.trim(),p=await api('profile','GET',null,v);storeKey(v);await applyProfile(p);showProfile()},dialog);
    }
    if(currentVenue)action('Вернуться к отзывам',()=>showVenue(currentVenue),dialog);
  }
  async function imageUpload(file){
    if(!file)return '';
    if(file.size>10e6)throw Error('Выберите фото до 10 МБ.');
    const url=URL.createObjectURL(file),image=new Image();try{await new Promise((ok,no)=>{image.onload=ok;image.onerror=()=>no(Error('Не удалось прочитать фотографию.'));image.src=url});
      const canvas=el('canvas'),ratio=Math.min(1,960/Math.max(image.width,image.height));canvas.width=Math.max(1,Math.round(image.width*ratio));canvas.height=Math.max(1,Math.round(image.height*ratio));canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/jpeg',0.68).split(',')[1];}finally{URL.revokeObjectURL(url)}
  }
  async function showVenue(venue){
    currentVenue=venue;screen(venue);const g=generation;notice.textContent='Загружаем отзывы…';
    const result=await api('list?venue='+encodeURIComponent(venue),'GET',null,'');
    if(g!==generation)return;
    notice.textContent=result.count?'★ '+result.average+' · Оценок: '+result.count:'Опубликованных отзывов пока нет.';
    for(const row of result.rows){
      const card=el('article');card.append(el('strong','★ '+row.stars+' / 5'),el('p',row.note));
      if(row.photo){const img=el('img');img.src=base+'photo/'+encodeURIComponent(row.id);img.alt='Фотография посетителя';img.loading='lazy';img.style.maxWidth='100%';card.append(img)}
      if(key)action('Пожаловаться',async()=>{await api('report','POST',{id:row.id});card.remove();notice.textContent='Жалоба отправлена.'},card);dialog.append(card);
    }
    if(!key){action('Войти и оставить отзыв',showProfile,dialog);return}
    if(!profile)await applyProfile(await api('profile'));if(g!==generation)return;
    if(!profile.over16){dialog.append(el('p','Публиковать отзывы и фото можно с 16 лет.'));return}
    const stars=field('Ваша оценка',el('select'));
    for(let n=5;n>0;n--){const o=el('option',n+' ★');o.value=n;stars.append(o)}
    const note=field('Отзыв',el('textarea'));note.maxLength=1000;
    const photo=field('Фото места или блюда',el('input'));photo.type='file';photo.accept='image/*';
    dialog.append(el('small','Отправляйте свои фотографии. После проверки отзыв заменит вашу предыдущую оценку этого места.'));
    action('Отправить на проверку',async()=>{await api('review','POST',{venue,stars:Number(stars.value),note:note.value,photo:await imageUpload(photo.files[0])});note.value='';photo.value='';notice.textContent='Отправлено модератору.'},dialog);
  }
  function attach(){
    document.querySelectorAll('article[data-venue]').forEach(card=>{if(card.querySelector('[data-reviews]'))return;
      const b=el('button','Отзывы и фото');b.type='button';b.dataset.reviews='';b.onclick=()=>showVenue(card.dataset.venue).catch(e=>notice.textContent=e.message);(card.querySelector('.actions')||card).append(b)});
  }
  const panel=document.getElementById('panel');if(panel)new MutationObserver(attach).observe(panel,{childList:true,subtree:true});attach();
  const profileButton=el('button','Профиль');profileButton.onclick=()=>{currentVenue='';showProfile()};document.querySelector('header')?.append(profileButton);
  const ageLabel=el('label','18+ '),ageToggle=el('input');ageToggle.type='checkbox';ageToggle.checked=adultMode();ageToggle.setAttribute('aria-label','Мне исполнилось 18 лет');ageToggle.onchange=()=>{try{localStorage.setItem('barnaul-adult-v1',ageToggle.checked?'yes':'no')}catch{}render()};ageLabel.append(ageToggle);document.querySelector('header')?.append(ageLabel);
  if(key)api('profile').then(applyProfile).catch(()=>{});
  if(location.hash==='#moderation'){
    screen('Проверка отзывов');const secret=field('Ключ модератора',el('input'));secret.type='password';let batch=el('section');dialog.append(batch);
    action('Загрузить очередь',async()=>{batch.replaceChildren();const data=await api('moderation','GET',null,secret.value);
      for(const row of data.rows){const item=el('article');item.append(el('h3',row.venue),el('p','★ '+row.stars+' · '+row.note));
        if(row.photo){const r=await fetch(base+'photo/'+row.id,{headers:{Authorization:'Bearer '+secret.value}});if(!r.ok)throw Error('Ошибка фото');const img=el('img');const url=URL.createObjectURL(await r.blob());img.onload=()=>URL.revokeObjectURL(url);img.src=url;img.style.maxWidth='100%';item.append(img)}
        for(const [label,approve] of [['Одобрить',true],['Удалить',false]])action(label,async()=>{await api('moderation','POST',{id:row.id,approve},secret.value);item.remove()},item);batch.append(item);}
      notice.textContent=data.rows.length?'На проверке: '+data.rows.length:'Очередь пуста.'},dialog);
  }
})();
