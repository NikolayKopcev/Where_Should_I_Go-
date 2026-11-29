// Public, on-demand schedules. Each parser trusts only links to its own publisher.
const kassy = "https://barnaul.kassy.ru/venue/";
const publishers = [
  {name:"Филармония Алтайского края", url:kassy+"gosudarstvennaya-filarmoniya-altaya-13/", parse:ticketListings},
  {name:"Театр драмы им. В. М. Шукшина", url:kassy+"teatr-dramy-im-v-m-shukshina-40/", parse:ticketListings},
  {name:"ДК «Мотор»", url:kassy+"dvorec-kultury-motor-16/", parse:ticketListings},
  {name:"Театр кукол «Сказка»", url:"https://www.teatr-skazka22.ru/", parse:puppetListings},
  {name:"Pioneer Cinema", url:"https://pioneer-cinema.ru/", parse:filmListings}
];
const months = "января февраля марта апреля мая июня июля августа сентября октября ноября декабря".split(" ");
const entities = {nbsp:" ",amp:"&",quot:'"',apos:"'",lt:"<",gt:">",mdash:"—",ndash:"–",laquo:"«",raquo:"»"};
const localDate = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Barnaul",year:"numeric",month:"2-digit",day:"2-digit"});
const dayLength = 86400000;
const pad = n => String(n).padStart(2,"0");

function plain(value="") {
  return value.replace(/<[^>]*>/g," ").replace(/&(#x[\da-f]+|#\d+|\w+);/gi,(all,key)=>{
    if(key[0]!=="#") return entities[key]??all;
    const number=key[1].toLowerCase()==="x"?parseInt(key.slice(2),16):Number(key.slice(1));
    return number<=0x10ffff ? String.fromCodePoint(number) : "";
  }).replace(/\s+/g," ").trim();
}
function listing(source,name,day,time,link,price) {
  if (!name || !day || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||!link) return null;
  const url=new URL(link,source.url);
  if(url.origin!==new URL(source.url).origin || url.pathname==="/") return null;
  return {name:plain(name).slice(0,220),date:day,time,venue:source.name,url:url.href,price:price||"Цена у организатора"};
}
function dateString(year,month,day) {
  const index=months.indexOf(month.toLowerCase());
  if(index<0) return "";
  const date=new Date(Date.UTC(Number(year),index,Number(day)));
  return date.getUTCMonth()===index ? date.toISOString().slice(0,10) : "";
}
function ticketListings(html,source) {
  const records=[];
  for(const card of html.split(/<h2\b[^>]*>/i).slice(1)){
    const title=card.match(/<a\b[^>]*href=["']([^"']*\/events\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
    const schedule=card.match(/<p\b[^>]*class=["']venue["'][^>]*>([\s\S]*?)<\/p>/i);
    if(!title||!schedule) continue;
    const date=plain(schedule[1]).match(/(\d{1,2})\s+([а-яё]+)\s+(20\d{2})\s+(\d{1,2}:\d{2})/i);
    if(!date) continue;
    const priceText=plain(card.split(/<\/li>/i)[0]).match(/Билеты в наличии:\s*([\d ][\d –—-]*)/i)?.[1]?.trim();
    records.push(listing(source,title[2],dateString(date[3],date[2],date[1]),date[4].padStart(5,"0"),title[1],priceText?priceText+" ₽":null));
  }
  return records.filter(Boolean);
}
function puppetListings(html,source,from) {
  const year=Number(from.slice(0,4)), currentMonth=Number(from.slice(5,7));
  const records=[];
  for(const card of html.split(/<div\s+class=["']content-item["']/i).slice(1)) {
    const title=card.match(/class=["']title["'][^>]*>\s*<a[^>]*href=["']([^"']*\/repertuar\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
    const getClass=key=>plain(card.match(new RegExp('class=["\x27]'+key+'["\x27][^>]*>([^<]+)<','i'))?.[1]);
    const day=getClass("day"),month=getClass("month").toLowerCase(), time=getClass("time").replace(/\s+/,":").padStart(5,"0");
    if(!title || !day || !month) continue;
    const monthNumber=months.indexOf(month)+1;
    const eventYear=(currentMonth===12 && monthNumber===1) ? year+1 : (currentMonth===1 && monthNumber===12) ? year-1 : year;
    records.push(listing(source,title[2],dateString(eventYear,month,day),time,title[1],null));
  }
  return records.filter(Boolean);
}
function filmListings(html,source) {
  const records=[];
  for(const card of html.split(/<div\s+data-schedule-card\b/i).slice(1)) {
    const date=card.match(/data-schedule-day="(20\d{2}-\d{2}-\d{2})"/)?.[1];
    const link=card.match(/class="film__head"[^>]*href="([^"]+)"/)?.[1];
    const name=card.match(/class="film__title">([\s\S]+?)<\/div>/)?.[1];
    if(!date||!name||!link) continue;
    for(const match of card.matchAll(/<div\s+class="schedule__seance-time[^"]*"([^>]*)>\s*(\d{1,2}:\d{2})\s*<\/div>/g)){
      const price=match[1].match(/title="от (\d[\d ]*) руб\.?"/)?.[1];
      records.push(listing(source,name,date,match[2].padStart(5,"0"),link,price?"от "+price+" ₽":null));
    }
  }
  return records.filter(Boolean);
}

async function readPublisher(source,from,through) {
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),12000);
  try{
    const response=await fetch(source.url,{signal:controller.signal,headers:{Accept:"text/html"}});
    if(!response.ok) throw Error("HTTP");
    const html=await response.text();
    const listings=source.parse(html,source,from);
    // An unrecognized page (captcha, template change) is not proof of an empty calendar.
    if(!listings.length) throw Error("no recognized listings");
    const week=listings.filter(e=>e.date>=from && e.date<=through);
    return {name:source.name,url:source.url,status:"ok",events:week};
  } catch {
    return {name:source.name,url:source.url,status:"unavailable",events:[]};
  } finally {clearTimeout(timeout);}
}

export async function getFeed(request,env,ctx) {
  const now=new Date(),from=localDate.format(now),through=localDate.format(+now+6*dayLength);
  const key=new URL(request.url);
  key.search="?window="+from+"&schema=1";
  const cache=globalThis.caches?.default;
  try {const hit=await cache?.match(key.href);if(hit) return hit;} catch {}
  const sources=await Promise.all(publishers.map(src=>readPublisher(src,from,through)));
  const successful=sources.filter(source=>source.status==="ok").length;
  const status=successful===0?"unavailable":successful===sources.length?"ok":"partial";
  const events=new Map();
  for(const source of sources) for(const event of source.events) {
    const id=[event.date,event.time,event.venue,event.url].join("|");
    const last=events.get(id);
    if(!last || Number(event.price.replace(/\D/g,""))<Number(last.price.replace(/\D/g,""))) events.set(id,event);
  }
  const checkedAt=now.toISOString();
  const body={status,from,through,timezone:"Asia/Barnaul",checkedAt,updatedAt:successful?checkedAt:null,
    sources:sources.map(({events,...info})=>({...info,count:events.length})),
    events:[...events.values()].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)||a.name.localeCompare(b.name,"ru"))};
  const result=Response.json(body,{status:successful?200:503,headers:{
    "Access-Control-Allow-Origin":"*", "Cache-Control":successful?"public, max-age="+(status==="ok"?900:120):"no-store"
  }});
  if(successful && cache && ctx?.waitUntil) ctx.waitUntil(cache.put(key.href,result.clone()).catch(()=>{}));
  return result;
}
