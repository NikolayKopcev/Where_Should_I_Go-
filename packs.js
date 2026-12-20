const PACK_HASHES9={"japan.css":"98358cf30339601d9df7954ca2082917d582aee78a7ba1f36d2528fb1b95dbb3","altai.json":"7713ff2e36d2939077d734f5c06d244854d9620b36f06fc9f6fe393a46b5c16a","shanghai.css":"3f68b6e632f99a260a7af3f0ca8fb0be1dcb44b7342e7ea61462e61a918e5c92","republic.json":"21e6f117febb6f86b00399099ed1e1c4f225d556dfe98500c81fa6dab0477610","rubtsovsk.json":"ce6d46894ba041efb3c4813ecc1782ce35cf5d1c0bf2f62bd4f053dd0b704e28","biysk.json":"fe16f0ba760cb80b22391a370fba72a4d144760795771b6c066101eb1170030b","india.css":"50e9b80a11849069c524ba3c7208b4a1707c93c280ecc8c9cf745a8f3360d0c1","belokurikha.json":"e938156f356fa707d6c4280881ce90104a7cb5b563fa48d7a51eb3529e9707ee","folk.css":"66f8457e4172697d51baceb231c233b1011c0e584056a4aff7d4104ebf5d80d1","egypt.css":"e1a6e097688b79dd349902e3edf2b0bc6c3d679bed5e202720fff3dee1fd8815"};
async function checkedPack9(path,limit){
 if(!Object.prototype.hasOwnProperty.call(PACK_HASHES9,path))throw Error('Unknown pack');
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),15000);
 try{
 const r=await fetch(new URL('packs/'+path,document.baseURI),{cache:'no-store',credentials:'omit',redirect:'error',signal:controller.signal});
 if(!r.ok)throw Error('HTTP');
 if(Number(r.headers.get('content-length'))>limit)throw Error('Size');
 const reader=r.body?.getReader();let bytes;
 if(reader){const chunks=[];let total=0;try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>limit){await reader.cancel();throw Error('Size');}chunks.push(value);} }finally{reader.releaseLock();}bytes=new Uint8Array(total);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}}
 else{bytes=new Uint8Array(await r.arrayBuffer());if(bytes.byteLength>limit)throw Error('Size');}
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 if(hash!==PACK_HASHES9[path])throw Error('Integrity');return new TextDecoder('utf-8',{fatal:true}).decode(bytes);
 }finally{clearTimeout(timer);}
}
(() => {
'use strict';
const ids=['shanghai','india','japan','egypt','folk'];
const names=['Китайская тушь','Индийский сад','Японский','Египетский','Русский народный'];
const prefix='guide-decoration-v1:';
const read=id=>{try{return localStorage.getItem(prefix+id)||''}catch{return ''}};
const style=document.createElement('style');document.head.append(style);
function apply(){const id=window.guidePreferences.get().theme;const stored=ids.includes(id)&&read(id);const expected='/* theme-pack-11 */\n:root[data-theme='+id+'][data-decor='+id+'] .guide-settings summary{border:3px double var(--line)}\n:root[data-theme='+id+'][data-decor='+id+'] .folder{border-style:double;border-width:3px}\n';style.textContent=stored===expected?stored:'';if(stored)document.documentElement.dataset.decor=id;else delete document.documentElement.dataset.decor;}
const box=document.createElement('section');box.className='pack9';
const heading=document.createElement('strong');heading.textContent='Дополнительный декор';box.append(heading);
const status=document.createElement('small');status.setAttribute('role','status');
for(const [i,id] of ids.entries()){
 const button=document.createElement('button');button.type='button';
 const update=()=>button.textContent=(read(id)?'Удалить: ':'Скачать: ')+names[i];update();
 button.onclick=async()=>{button.disabled=true;try{
 if(read(id)){localStorage.removeItem(prefix+id);status.textContent='Дополнение удалено';}
 else {const css=await checkedPack9(id+'.css',100000);if(!css||css.length>100000||/@import|url\s*\(/i.test(css))throw Error('Invalid pack');localStorage.setItem(prefix+id,css);status.textContent='Дополнение сохранено';window.guidePreferences.set({theme:id});}
 }catch{status.textContent='Не удалось изменить дополнение. Проверьте подключение и свободную память.'}finally{apply();update();button.disabled=false;}};
 box.append(button);
}box.append(status);document.querySelector('.settings-body').append(box);window.addEventListener('guide-preferences',apply);apply();
})();
 ;(()=>{
'use strict';
const ids={'Бийск':'biysk','Рубцовск':'rubtsovsk','Белокуриха':'belokurikha','Алтайский край':'altai','Республика Алтай':'republic'};
const key=c=>'guide-city-pack:'+c;
const base='Барнаул';
function valid(rows,c){return Array.isArray(rows)&&rows.length>0&&rows.length<=5000&&rows.every(p=>p&&p.city===c&&['name','section','category','address','url','detail'].every(k=>typeof p[k]==='string'&&p[k].length<=2000)&&/^https:\/\//i.test(p.url));}
function read(c){if(window.areas928?.[c])return window.areas928[c];try{const r=JSON.parse(localStorage.getItem(key(c)));return valid(r,c)?r:null}catch{return null}}
const added=new Map();
function merge(c){const rows=read(c);if(!rows)return;for(const p of rows)if(!window.places.some(x=>x.name===p.name&&cityOf(x)===c)){const row={...p,history:'',hours:''};window.places.push(row);if(!added.has(c))added.set(c,new Set());added.get(c).add(row);}}
function unmerge(c){const set=added.get(c);if(set){for(let i=window.places.length-1;i>=0;i--)if(set.has(window.places[i]))window.places.splice(i,1);added.delete(c);}}
const available=c=>c===base||Object.hasOwn(ids,c)&&!!read(c);
const words={
ru:['Город / регион','Города и регионы','Скачать и открыть','Открыть','Удалить','Установлен','Выбран','Загрузка…','Не удалось скачать город. Проверьте подключение и свободную память.','Не удалось сохранить выбор города.','Удалить дополнение города?','Городской гид'],
en:['City','Additional cities','Download and open','Open','Remove','Installed','Selected','Downloading…','Could not download city. Check connection and storage.','Could not save city selection.','Remove city pack?','City guide'],
zh:['城市','其他城市','下载并打开','打开','删除','已安装','已选择','下载中…','无法下载城市。请检查网络和存储空间。','无法保存城市选择。','删除城市数据包？','城市指南'],
hi:['शहर','अतिरिक्त शहर','डाउनलोड करें और खोलें','खोलें','हटाएँ','स्थापित','चयनित','डाउनलोड हो रहा है…','शहर डाउनलोड नहीं हुआ। कनेक्शन और स्टोरेज जाँचें।','शहर का चयन सहेजा नहीं जा सका।','शहर का पैक हटाएँ?','शहर की गाइड'],
kk:['Қала','Қосымша қалалар','Жүктеп ашу','Ашу','Жою','Орнатылған','Таңдалған','Жүктелуде…','Қаланы жүктеу мүмкін болмады. Байланыс пен жадты тексеріңіз.','Қала таңдауын сақтау мүмкін болмады.','Қала пакетін жою керек пе?','Қала гиді'],
de:['Stadt','Weitere Städte','Herunterladen und öffnen','Öffnen','Entfernen','Installiert','Ausgewählt','Wird geladen…','Stadt konnte nicht geladen werden. Verbindung und Speicher prüfen.','Stadtauswahl konnte nicht gespeichert werden.','Stadtpaket entfernen?','Stadtführer']};
const w=()=>words[window.guidePreferences.get().lang]||words.ru;
const tr=s=>window.guidePreferences.translateText(s);
for(const c of Object.keys(ids))merge(c);
if(!available(window.guideCity9)){window.guideCity9=base;try{localStorage.removeItem('guide-city9')}catch{}}
const select=document.createElement('select');select.id='guide-city15';
const city=document.querySelector('header .city');city.dataset.noI18n='';
const label=document.createElement('label');label.htmlFor=select.id;city.replaceChildren(label,select);
const feedback=document.createElement('small');feedback.setAttribute('role','status');city.append(feedback);
const box=document.createElement('section');box.className='pack9 city-packs15';box.dataset.noI18n='';
const h=document.createElement('strong');const list=document.createElement('div');list.className='city-pack-list15';const status=document.createElement('small');status.setAttribute('role','status');box.append(h,list,status);document.querySelector('.settings-body').append(box);
let busy=false;
async function refreshInstalled17(){for(const c of Object.keys(ids)){if(window.areas928?.[c])continue;const previous=read(c);if(!previous)continue;try{const t=await checkedPack9(ids[c]+'.json',2000000);const next=JSON.parse(t);if(!valid(next,c)||JSON.stringify(previous)===JSON.stringify(next)||!read(c))continue;localStorage.setItem(key(c),t);unmerge(c);merge(c);draw();render();}catch{/* preserve the installed city on network, checksum or storage errors */}}}

function draw(){feedback.textContent=status.textContent;const t=w();label.textContent=t[0];select.setAttribute('aria-label',t[0]);select.replaceChildren(...[base,...Object.keys(ids)].map(c=>new Option(tr(c)+(available(c)?'':' ↓'),c)));select.value=window.guideCity9;select.disabled=busy;h.textContent=t[1];list.replaceChildren();
for(const c of [base,...Object.keys(ids)]){const installed=available(c),active=c===window.guideCity9;const row=document.createElement('div');row.className='city-pack-row15';const name=document.createElement('strong');name.textContent=tr(c);const state=document.createElement('small');state.textContent=active?t[6]:installed?t[5]:'';const open=document.createElement('button');open.type='button';open.dataset.cityOpen=c;open.textContent=installed?t[3]:t[2];open.disabled=busy||active;open.onclick=()=>installed?choose(c):download(c);row.append(name,state,open);if(installed&&c!==base&&!window.areas928?.[c]){const remove=document.createElement('button');remove.type='button';remove.dataset.cityRemove=c;remove.textContent=t[4];remove.disabled=busy;remove.onclick=()=>removePack(c);row.append(remove);}list.append(row);}
const sub=document.querySelector('.brand-sub60');if(sub){sub.dataset.noI18n='';sub.textContent=w()[11]+' · '+tr(window.guideCity9);}const foot=document.querySelector('footer > span');if(foot){foot.dataset.noI18n='';foot.textContent=tr(window.guideCity9)+' · '+w()[11];}document.title=tr('Куда сегодня?')+' — '+tr(window.guideCity9);}
function choose(c,keepHash=false){if(!available(c))return false;status.textContent='';try{localStorage.setItem('guide-city9',c);}catch{status.textContent=w()[9];draw();return false;}window.guideCity9=c;agendaCity=c;agendaDate='';agendaQuery='';agendaSection='Все';discoverCity70=null;discoverPrevious905=[];draw();if(!keepHash&&location.hash!=='#sections')location.hash='sections';render();window.dispatchEvent(new CustomEvent('guide-city-changed',{detail:{city:c}}));document.querySelector('.guide-settings')?.removeAttribute('open');window.scrollTo(0,0);return true;}
async function download(c){if(busy)return;busy=true;status.textContent=w()[7];draw();try{const t=await checkedPack9(ids[c]+'.json',2000000);if(t.length>2000000||!valid(JSON.parse(t),c))throw Error('Invalid');localStorage.setItem(key(c),t);merge(c);status.textContent='';choose(c);}catch{status.textContent=w()[8];}finally{busy=false;draw();}}
function removePack(c){if(busy||c===base||window.areas928?.[c]||!available(c)||!confirm(w()[10]))return;try{if(window.guideCity9===c&&!choose(base))return;localStorage.removeItem(key(c));unmerge(c);status.textContent='';draw();render();}catch{status.textContent=w()[9];}}
function openArea928(){const c=regionHash928();if(c&&c!==window.guideCity9)choose(c,true)}
window.addEventListener('hashchange',openArea928);openArea928();
select.onchange=()=>available(select.value)?choose(select.value):download(select.value);window.cityPacks9={has:available,select:choose};window.addEventListener('guide-preferences',draw);agendaCity=window.guideCity9;draw();render();refreshInstalled17();
})();
