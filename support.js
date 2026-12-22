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
 const categories=['Ошибка приложения','Ошибка обновления','Неточность в афише','Неверные данные места','Идея или предложение'];
 // Local-only conversation keys; never put these in URLs or telemetry.
 const chats=dialog('supportChat930','Переписка с разработчиком',
  '<p class="notice928">Ответы появятся здесь. Переписка хранится в Яндекс Облаке в России. Не указывайте личные данные.</p>'+
  '<label>Обращение<select name="ticket"></select></label><div class="report-actions928"><button type="button" data-chat-new>Новое обращение</button><button type="button" data-chat-refresh>Проверить ответы</button></div>'+
  '<div class="support-chat-log" aria-live="polite"></div><form><label class="support-chat-category">Тема<select name="category"></select></label><label>Сообщение<textarea name="body" required maxlength="1600" rows="4"></textarea></label>'+
  '<label class="include928"><input type="checkbox" name="allow" required>Согласен на обработку обращения командой гида</label><div class="report-actions928"><button type="submit">Отправить</button></div></form>'+
  '<details><summary>Перенос переписки на другое устройство</summary><p>Код даёт доступ к переписке. Не передавайте его другим людям.</p><div class="report-actions928"><button type="button" data-chat-copy>Показать код</button></div><input name="recovery" aria-label="Код обращения" autocomplete="off" spellcheck="false"><button type="button" data-chat-restore>Восстановить по коду</button></details>'+
  '<p role="status" data-no-i18n></p>');
 const chatStore='kuda:support-ydb1',chatForm=$(chats,'form'),chatSelect=$(chats,'select[name=ticket]'),chatCategory=chatForm.elements.namedItem('category'),chatBody=chatForm.elements.namedItem('body'),chatAllow=chatForm.elements.namedItem('allow'),chatStatus=$(chats,'[role=status]'),chatLog=$(chats,'.support-chat-log'),chatRecovery=$(chats,'input[name=recovery]');
 const chatHex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
 const chatValid=t=>t&&/^[a-f0-9]{32}$/.test(t.id)&&/^[a-f0-9]{64}$/.test(t.key);
 let chatList=[],chatActive=null,chatBusy=false;
 for(const c of categories)chatCategory.add(new Option(c,c));
 try{const raw=JSON.parse(localStorage.getItem(chatStore)||'[]');if(Array.isArray(raw))chatList=raw.filter(chatValid).slice(0,100)}catch{}
 function chatSave(){try{localStorage.setItem(chatStore,JSON.stringify(chatList));return true}catch{return false}}
 function chatOptions(){chatSelect.replaceChildren(new Option('Новое обращение',''));for(const t of chatList)chatSelect.add(new Option((t.category||'Обращение')+' · '+t.id.slice(0,8),t.id));chatSelect.value=chatActive?.id||'';$(chats,'.support-chat-category').hidden=!!chatActive?.confirmed;$(chats,'[data-chat-copy]').disabled=!chatActive}
 function chatDraw(rows){chatLog.replaceChildren();for(const row of rows){if(!row||typeof row.message!=='string')continue;const article=document.createElement('article'),head=document.createElement('strong'),body=document.createElement('p');article.className=row.sender==='owner'?'support-chat-owner':'support-chat-visitor';head.textContent=row.sender==='owner'?'Разработчик':'Вы';body.textContent=row.message;article.append(head,body);chatLog.append(article)}chatLog.scrollTop=chatLog.scrollHeight}
 function chatSet(t){chatActive=t||null;chatBody.value=t?.pending?.text||'';chatAllow.checked=false;chatRecovery.value='';chatStatus.textContent='';chatDraw([]);chatOptions()}
 async function chatRequest(payload){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),32000);
  try{const res=await fetch('https://functions.yandexcloud.net/d4eoi03gule1jrru9n6g',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(payload),credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',signal:controller.signal});if(res.status===429)throw Error('slow');if(res.status===403)throw Error('blocked');const data=await res.json();if(!res.ok||data.ok!==true||data.threadId!==payload.threadId||!Array.isArray(data.messages))throw Error(res.status===413?'full':data.reason==='not_configured'?'not_configured':res.status===404?'missing':'unconfirmed');return data}
  finally{clearTimeout(timer)}
 }
 function chatToggle(on){chatBusy=on;for(const b of chats.querySelectorAll('button,select,textarea,input'))if(!b.classList.contains('dismiss928'))b.disabled=on;if(!on)chatOptions()}
 function chatError(e){return e.message==='slow'?'Слишком много запросов. Подождите минуту.':e.message==='blocked'?'Приём обращений сейчас недоступен. Текст сохранён.':e.message==='full'?'Достигнут лимит переписки. Создайте новое обращение.':e.message==='not_configured'?'Адрес поддержки ещё не настроен.':e.message==='missing'?'Обращение не найдено или срок хранения истёк.':'Нет подтверждения. Повторите попытку при наличии интернета.'}
 async function chatRefresh(){
  if(chatBusy||!chatActive)return;const t=chatActive;chatToggle(true);
  try{const data=await chatRequest({action:'read',threadId:t.id,key:t.key});t.confirmed=true;t.category=data.category;if(t.pending&&data.messages.some(m=>m.id===t.pending.id)){delete t.pending;chatBody.value=''}chatSave();chatDraw(data.messages);chatStatus.textContent=data.status==='closed'?'Обращение закрыто. Новое сообщение откроет его снова.':'Ответы проверены.'}
  catch(e){if(e.message==='missing'&&t.pending?.action==='create'){delete t.pending;chatSave();chatStatus.textContent='Обращение не найдено. Проверьте текст и отправьте заново.'}else chatStatus.textContent=chatError(e)}
  finally{chatToggle(false)}
 }
 function showChats(){if(!chats.open)chats.showModal();if(!chatActive&&!chatBody.value&&chatList.length)chatSet(chatList[chatList.length-1]);chatOptions();if(chatActive&&!chatBody.value)chatRefresh()}

 chatSelect.onchange=()=>{chatSet(chatList.find(t=>t.id===chatSelect.value));if(chatActive)chatRefresh()};
 $(chats,'[data-chat-new]').onclick=()=>chatSet(null);
 $(chats,'[data-chat-refresh]').onclick=chatRefresh;
 $(chats,'[data-chat-copy]').onclick=()=>{if(chatActive){chatRecovery.value=chatActive.id+'.'+chatActive.key;chatRecovery.focus();chatRecovery.select();chatStatus.textContent='Сохраните код в безопасном месте.'}};
 $(chats,'[data-chat-restore]').onclick=()=>{const [id,key,...extra]=chatRecovery.value.trim().split('.');if(extra.length||!chatValid({id,key})){chatStatus.textContent='Проверьте код.';return}let t=chatList.find(v=>v.id===id);if(t&&t.key!==key){chatStatus.textContent='Код не совпадает с сохранённым.';return}if(!t){t={id,key,confirmed:false};if(chatList.length>=100){chatStatus.textContent='Достигнут лимит локальных обращений.';return}chatList.push(t);if(!chatSave()){chatList.pop();chatStatus.textContent='Нет доступа к локальному хранилищу.';return}}chatSet(t);chatRefresh()};
 chatForm.onsubmit=async e=>{
  e.preventDefault();if(chatBusy||!chatAllow.checked||!chatBody.value.trim())return;
  let t=chatActive,created=false;
  if(!t){if(chatList.length>=100){chatStatus.textContent='Достигнут лимит локальных обращений.';return}t={id:chatHex(16),key:chatHex(32),category:chatCategory.value,confirmed:false};chatList.push(t);chatActive=t;created=true}
  const text=chatBody.value.trim(),action=t.confirmed?'send':'create',old=t.pending;
  if(old&&old.text!==text){chatStatus.textContent='Сначала проверьте ответы или повторите исходное сообщение. Новое сообщение можно отправить отдельным обращением.';return}
  const messageId=old?.text===text&&old.action===action?old.id:chatHex(16);
  t.pending={id:messageId,text,action};
  if(!chatSave()){if(created){chatList.pop();chatActive=null}chatStatus.textContent='Не удалось сохранить ключ переписки. Отправка отменена.';return}
  chatToggle(true);
  try{
   const data=await chatRequest({action,threadId:t.id,key:t.key,messageId,message:text,category:t.category,context:'',consent:true});t.confirmed=true;t.category=data.category;delete t.pending;chatSave();chatBody.value='';chatAllow.checked=false;chatDraw(data.messages);chatStatus.textContent='Сообщение принято. Проверяйте ответы здесь.';
  }catch(error){chatStatus.textContent=chatError(error);if(created)chatOptions()}
  finally{chatToggle(false)}
 };

 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-report928],[data-art928],[data-original928]');
  if(!b)return;
  if(b.hasAttribute('data-report928'))showChats();
  else view(b.dataset.art928||b.dataset.original928,b.hasAttribute('data-original928'));
 });
})();
