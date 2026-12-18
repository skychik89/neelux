import {api} from './shared--cloud.js';
import {ctx,ago} from './shared--ui.js';

// Opening Studio and reaching the working area are separate events.
// Session refresh alone is never a foreground visit.
let launch,inside,serial=0,pending=null,retry,last=0;
const allowed=()=>launch && launch.valid() && !document.hidden;
export function beginVisit(me,device,valid){
 serial++;clearTimeout(retry);inside=false;last=0;pending=null;
 launch={id:me.id,device,valid};
 pulse(true);
}
export function enterCabinet(me){
 if(launch?.id!==me.id||!launch.valid())return;
 inside=true;last=0;pulse();
}
function pulse(open=false){
 if(!allowed())return;
 const rec=launch,version=serial;
 const record=(path,body)=>api('rpc/'+path,{method:'POST',body,expectedUser:rec.id});
 if(open||!rec.started){
  rec.started=true;
  record('studio24',{p_action:'entry',p_data:{device:rec.device}}).catch(()=>{rec.started=false;});
 }
 if(!inside||ctx.me?.id!==rec.id||pending||Date.now()-last<20000)return;
 clearTimeout(retry);
 pending=record('touch',{}).then(()=>{if(version===serial)last=Date.now();}).catch(()=>{
  if(version===serial)retry=setTimeout(()=>pulse(),15000);
 }).finally(()=>{if(version===serial)pending=null});
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pulse(true)});
window.addEventListener('pageshow',()=>pulse());
window.addEventListener('online',()=>pulse());
setInterval(()=>pulse(),90000);

export async function accessMarks(){
 const id=ctx.me?.id;
 if(!id||ctx.me?.role!=='admin')return new Map();
 try{
  const rows=await api('rpc/studio24',{method:'POST',body:{p_action:'access',p_data:{}},expectedUser:id});
  return new Map((Array.isArray(rows)?rows:[]).map(x=>[x.member,x]));
 }catch{return new Map()}
}
const stamp=t=>t&&Number.isFinite(Date.parse(t))?new Date(t).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'нет отметки';
export function visitStatus(p,m){
 if(m?.opened&&(!p.last_seen_at||Date.parse(m.opened)>Date.parse(p.last_seen_at)+120000))return 'Открытие · '+stamp(m.opened);
 if(p.last_seen_at)return ago(p.last_seen_at);
 if(m?.authorized)return 'Авторизация · '+stamp(m.authorized);
 return 'Нет отметки';
}
export function visitDetails(m){
 if(!m)return 'Данные о входе недоступны';
 return 'Авторизация · '+stamp(m.authorized)+' · Открытие Studio'+(m.device==='pc'?' (ПК)':m.device==='mobile'?' (телефон)':'')+' · '+stamp(m.opened)+(m.refreshed?' · Обновление сессии · '+stamp(m.refreshed):'')+'. Авторизация возможна при регистрации. Обновление сессии может происходить в фоне.';
}
