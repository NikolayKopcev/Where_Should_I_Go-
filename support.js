'use strict';
(()=>{
 const $=(box,q)=>box.querySelector(q);
 function dialog(id,title,content){
  const box=document.createElement('dialog');
  box.id=id;box.className='kuda-dialog928';
  box.setAttribute('aria-labelledby',id+'-title');
  box.innerHTML='<div class="heading928"><h2 id="'+id+'-title">'+title+'</h2><button type="button" class="dismiss928" aria-label="Закрыть">×</button></div>'+content;
  document.body.append(box);
  $(box,'.dismiss928').onclick=()=>box.close();
  box.addEventListener('click',e=>{if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close();}});
  return box;
 }
 const gallery=dialog('art928','Барнаул в рисунках',
  '<img alt=""><div class="choice928"><button type="button">Рисунок</button><button type="button">Фотография</button></div><p></p><a rel="noopener noreferrer" target="_blank">Источник фотографии</a> · <a rel="noopener noreferrer" target="_blank">Лицензия</a>');
 function view(name,photo){
  const im=window.venueArtRegistry?.[name]||window.venueHousePaintings?.[name]||window.venueHouseIllustrations?.[name]||window.venueMonumentArt?.[name];
  if(!im||im.thematic||(im.status!=='approved'&&!im.local))return;
  if(!im.originalLocal)photo=false;
  $(gallery,'h2').textContent=name;
  const src=photo?im.originalLocal:(im.art||im.local);
  const img=$(gallery,'img');img.alt=im.artAlt||name;img.src=window.offlineFiles?.[src]||src;
  $(gallery,'p').textContent=im.originalLocal?(photo?'Фотограф · '+im.author:im.artCredit)+'. '+(photo?im.note:im.changes):im.visualReference?im.artCredit+'. '+im.changes:im.credit;
  const links=gallery.querySelectorAll('a');links[0].href=im.source;links[0].textContent=im.thematic?'Исторический источник':im.visualReference?'Визуальный источник':'Источник фотографии';links[1].hidden=!!im.thematic||!!(im.visualReference&&!im.reference);links[1].href=im.license||im.reference||im.source;links[1].textContent=im.license?'Лицензия':im.visualReference?'Дополнительный источник':'Фоторепортаж о реставрации';
  gallery.querySelectorAll('.choice928 button').forEach((b,i)=>{
   b.hidden=!!i&&!im.originalLocal;b.setAttribute('aria-pressed',String(!!i===photo));b.onclick=()=>view(name,!!i);
  });
  if(!gallery.open)gallery.showModal();
 }
 const form=dialog('report928','Сообщить об ошибке',
  '<form><label>Что случилось?<select name="type"><option>Ошибка приложения</option><option>Ошибка обновления</option><option>Неточность в афише</option><option>Неверные данные места</option><option>Идея или предложение</option></select></label>'+
  '<label>Описание<textarea name="message" rows="4" maxlength="1600" required placeholder="Что вы нажали, чего ожидали и что произошло?"></textarea></label>'+
  '<label class="include928"><input type="checkbox" name="include"><span></span></label>'+
  '<details><summary>Посмотреть текст обращения</summary><textarea name="preview" aria-label="Текст обращения" readonly rows="6" data-no-i18n></textarea></details>'+
  '<p class="notice928">Обращение увидит команда гида. Оно не публикуется. Не указывайте имена, телефоны и другие личные данные.</p>'+
  '<label class="include928"><input type="checkbox" name="consent" required>Разрешаю отправить текст обращения и выбранные сведения команде гида</label>'+
  '<div class="report-actions928"><button type="submit">Отправить</button><button type="button" id="copy928">Скопировать текст</button><button type="button" id="reset928">Очистить</button></div>'+
  '<p role="status" data-no-i18n></p></form>');
 const f=$(form,'form'), fields=f.elements, status=$(form,'[role=status]');
 const type=fields.namedItem('type'), message=fields.namedItem('message'), include=fields.namedItem('include'), preview=fields.namedItem('preview');
 const draft='kuda:last-feedback-draft928';
 let context='',requestId='',busy=false;
 const categories=Array.from(type.options,o=>o.textContent);
 const consent=fields.namedItem('consent');
 function newId(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')}
 function update(save=true){
  message.setCustomValidity('');
  preview.value=[type.value,message.value.trim(),include.checked?context:''].filter(Boolean).join('\n\n');
  if(save){
   status.textContent='';
   try{
    if(!message.value.trim())sessionStorage.removeItem(draft);
    else sessionStorage.setItem(draft,JSON.stringify([type.selectedIndex,message.value,include.checked,context,requestId]));
   }catch{}
  }
 }
 function showForm(){
  if(busy){if(!form.open)form.showModal();return;}
  consent.checked=false;
  if(!message.value.trim()){
   const section=location.hash.slice(1).split('/')[0].split('-')[0];
   const pages={krai:'Районы',republic:'Районы',home:'Главная',sections:'Каталог',illustrations:'Рисунки',section:'Раздел',venue:'Место',event:'Событие',agenda:'Афиша',routes:'Маршруты',profile:'Профиль',plan:'Мой день',about:'О проекте',privacy:'Конфиденциальность',discover:'Подбор отдыха'};
   const sectionName=pages[section]||'Главная';
   const platform=window.KudaAndroid?(/KudaPreview/.test(navigator.userAgent)?'Android (тест)':'Android'):window.KUDA_DESKTOP?'Windows':matchMedia('(display-mode: standalone)').matches?'Веб-приложение':'Сайт';
   const place=['section','venue','event','krai','republic'].includes(section)?document.querySelector('#panel h2')?.textContent?.slice(0,100):'';
   context=[platform,'9.0.5',window.guideCity9||'Барнаул',sectionName,place].filter(Boolean).join(' · ');
   try{
    const saved=JSON.parse(sessionStorage.getItem(draft));
    if(Array.isArray(saved)&&typeof saved[1]==='string'&&typeof saved[3]==='string'){
     type.selectedIndex=saved[0];message.value=saved[1];include.checked=!!saved[2];context=saved[3].slice(0,300);requestId=/^[a-f0-9]{32}$/.test(saved[4])?saved[4]:'';
    }
   }catch{}
  }
  $(form,'.include928 span').textContent='Приложить сведения · '+context;
  update(false);status.textContent=message.value?'Сохранён черновик в этой вкладке.':'';
  if(!form.open)form.showModal();
  form.scrollTop=0;
 }
 f.addEventListener('input',event=>{
  if(event.target!==consent){requestId='';consent.checked=false;}
  update();
 });
 function validate(){
  if(!message.value.trim())message.setCustomValidity('Опишите, пожалуйста, что произошло.');
  return message.reportValidity();
 }
 async function copy(){
  try{await navigator.clipboard.writeText(preview.value);status.textContent='Текст скопирован. Отправки ещё не было.';}
  catch{
   $(form,'details').open=true;preview.focus();preview.select();
   let done=false;try{done=document.execCommand('copy');}catch{}
   status.textContent=done?'Текст скопирован.':'Выделите текст обращения и скопируйте вручную.';
  }
 }
 $(form,'#copy928').onclick=()=>{if(validate())copy();};
 $(form,'#reset928').onclick=()=>{f.reset();requestId='';update();showForm();message.focus();};
 f.onsubmit=async e=>{
  e.preventDefault();if(busy||!validate()||!consent.checked)return;
  if(!requestId)requestId=newId();
  update();
  const payload={category:categories[type.selectedIndex],message:message.value.trim(),context:include.checked?context:'',consent:true,id:requestId};
  const controls=Array.from(f.elements).filter(x=>x!==preview);
  busy=true;controls.forEach(b=>b.disabled=true);
  status.textContent='Отправляем…';
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
  try{
    const res=await fetch('https://kuda-altai-agenda.adoredpath16.chatgpt.site/feedback',{
      method:'POST',body:JSON.stringify(payload),headers:{'Content-Type':'application/json'},
      referrerPolicy:'no-referrer',credentials:'omit',redirect:'error',cache:'no-store',signal:controller.signal
    });
    if(res.status===429){status.textContent='Слишком много обращений. Попробуйте позже. Текст сохранён в форме.';return;}
    const result=await res.json();
    if(!res.ok||result.ok!==true||result.id!==requestId)throw Error('Unconfirmed');
    f.reset();requestId='';update();$(form,'details').open=false;
    status.textContent='Обращение принято. Номер '+payload.id.slice(0,8)+'. Спасибо!';
  }catch{
    status.textContent='Нет подтверждения отправки. Текст остался в форме. Проверьте соединение и повторите попытку или скопируйте текст.';
  }finally{busy=false;clearTimeout(timer);controls.forEach(b=>b.disabled=false);}
 };
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-report928],[data-art928],[data-original928]');
  if(!b)return;
  if(b.hasAttribute('data-report928'))showForm();
  else view(b.dataset.art928||b.dataset.original928,b.hasAttribute('data-original928'));
 });
})();
