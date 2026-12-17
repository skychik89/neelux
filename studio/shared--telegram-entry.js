import {h,put} from './shared--ui.js';
import {api} from './shared--cloud.js';

// Link status is checked against the signed-in profile. The start URL stays in memory.
let current;
export function closeLink(){current?.()}
export function linking(){return Boolean(current)}
const bot='workneelux_bot';
const request=async(name,uid)=>{
 let timer;
 try{
  return await Promise.race([
   api('rpc/'+name,{method:'POST',body:{},expectedUser:uid}),
   new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),12000)})
  ]);
 }finally{clearTimeout(timer)}
};
function emblem(){
 const box=h('div',{class:'tg-orb','aria-hidden':'true'});
 const plane=document.createElementNS('http://www.w3.org/2000/svg','svg');
 plane.setAttribute('viewBox','0 0 64 64');
 for(const [d,fill] of [
  ['M5 28 56 8Q60 7 59 12L49 53Q48 57 44 54L30 44 22 51 18 37 5 32Q1 30 5 28Z','#fff'],
  ['M18 37 51 16 25 40 22 51Z','#b2e8ff'],['M22 51 25 40 30 44Z','#6fbce9']
 ]){
  const piece=document.createElementNS(plane.namespaceURI,'path');piece.setAttribute('d',d);piece.setAttribute('fill',fill);plane.append(piece)
 }
 box.append(plane);return box
}
// Return true only on an explicit positive response. Otherwise the caller stops boot;
// a confirmed connection starts a fresh boot to revalidate the session and role.
export async function requireTelegram({me,valid,again,logout,open,qr}){
 let initial;
 try{initial=await request('my_tg',me.id)}catch(err){
  if(err.code==='auth'||err.code==='account_changed')throw err;
 }
 if(!valid())return false;
 if(initial?.linked===true)return true;
 closeLink();
 let stopped=false,waiting=false,busy=false,poll,expiry,ticks=0,started=0;
 const name=h('strong',{},me.display_name||me.username||'Сотрудник');
 const status=h('div',{class:'tg-status',role:'status','aria-live':'polite'});
 const primary=h('a',{class:'tg-open',target:'_blank',rel:'noopener noreferrer',referrerpolicy:'no-referrer'},'Привязать Telegram',h('span',{'aria-hidden':'true'},'↗'));
 const check=h('button',{type:'button',class:'tg-check'},'Я нажал «Старт»');
 const renew=h('button',{type:'button',class:'tg-plain'},'Обновить ссылку');
 const leave=h('button',{type:'button',class:'tg-plain'},'Выйти из аккаунта');
 const codeBox=h('div',{class:'tg-code'});
 const scan=h('aside',{},codeBox,h('strong',{},'Или наведите камеру телефона'),h('small',{},'QR-код личный. Не пересылайте его.'));
 const heading=h('h1',{id:'tg-link-title'},'Привяжите Telegram');
 const steps=h('ol',{},h('li',{},h('span',{},'Откройте ',h('b',{},'@'+bot),' и нажмите «Старт».')),h('li',{},'Вернитесь в Studio. Вход продолжится автоматически.'));
 const body=h('div',{class:'tg-copy'},emblem(),h('div',{class:'tg-brand'},'NEELUX STUDIO'),heading,
  h('p',{id:'tg-link-text'},'Для входа нужен рабочий бот. В нём вы получите задачи, напоминания и новости команды.'),
  h('div',{class:'tg-who'},'Ваш профиль · ',name),steps,primary,check,status,
  h('div',{class:'tg-foot'},renew,leave));
 const panel=h('dialog',{class:'tg-gate','aria-labelledby':'tg-link-title','aria-describedby':'tg-link-text'},h('div',{class:'tg-frame'},body,qr?scan:null));
 scan.hidden=true;
 const alive=()=>!stopped&&valid()&&panel.open;
 const clearCode=()=>{clearTimeout(expiry);primary.removeAttribute('href');primary.hidden=true;renew.hidden=true;scan.hidden=true;put(codeBox)};
 function finish(){
  stopped=true;clearTimeout(poll);clearCode();
  window.removeEventListener('focus',resume);window.removeEventListener('online',resume);
  document.removeEventListener('visibilitychange',resume);
  if(current===finish)current=null;
  panel.close();panel.remove();
 }
 function say(text,state=''){status.textContent=text;status.dataset.state=state}
 function schedule(){
  clearTimeout(poll);
  if(document.hidden||!alive()||!started||Date.now()-started>600000)return;
  poll=setTimeout(()=>verify(false),ticks<12?2400:ticks<36?6000:16000)
 }
 function resume(){if(!document.hidden&&alive()&&!busy)verify(false)}
 function fail(text){
  say(text,'error');check.textContent='Повторить проверку';check.hidden=false
 }
 async function makeLink(){
  clearCode();clearTimeout(poll);started=0;
  check.hidden=true;say('Готовим личную ссылку…');
  const raw=await request('tg_link_code',me.id);
  if(!alive())return;
  const code=typeof raw==='string'?raw:raw?.code;
  if(!/^[a-z0-9]{6,20}$/i.test(code||''))throw Error('link');
  const url='https://t.me/'+bot+'?start='+code;
  primary.href=url;primary.hidden=false;renew.hidden=false;check.hidden=false;
  check.textContent='Я нажал «Старт»';
  started=Date.now();ticks=0;
  say('Ждём подтверждения в Telegram');
  expiry=setTimeout(()=>{if(alive()){clearCode();started=0;fail('Ссылка устарела. Нажмите «Повторить проверку», чтобы получить новую.')}},55*60000);
  if(qr)Promise.resolve().then(()=>qr(url)).then(img=>{
   if(alive()&&primary.href===url){put(codeBox,img);scan.hidden=false}
  }).catch(()=>{});
 }
 async function verify(manual,refresh=false,known=null){
  if(!alive()||busy)return;
  busy=true;check.disabled=renew.disabled=true;clearTimeout(poll);
  try{
   if(manual)say('Проверяем привязку…');
   const st=known||await request('my_tg',me.id);
   if(!alive())return;
   if(st?.linked===true){finish();again();return}
   if(st?.linked!==false||st.bot?.toLowerCase()!==bot){
    clearCode();started=0;fail('Рабочий бот пока недоступен. Повторите проверку позже или сообщите руководителю.');return
   }
   if(refresh||!primary.hasAttribute('href'))await makeLink();
   else{
    check.textContent='Я нажал «Старт»';
    if(manual)waiting=true;
    say(waiting?'Пока нет подтверждения. Нажмите «Старт» в боте. Если ссылка устарела, обновите её.':'Ждём подтверждения в Telegram')
   }
  }catch(err){
   if(!alive())return;
   if(err.code==='account_changed'||err.code==='auth'){finish();again();return}
   fail('Нет связи с сервером. Вход сохранён. Проверьте интернет и повторите проверку.')
  }finally{busy=false;if(alive()){check.disabled=renew.disabled=false;ticks++;schedule()}}
 }
 primary.onclick=e=>{
  if(!alive()||!primary.hasAttribute('href')){e.preventDefault();return}
  if(open){e.preventDefault();try{Promise.resolve(open(primary.href)).catch(()=>{if(alive())say('Не удалось открыть Telegram. Используйте QR-код.','error')})}catch{say('Не удалось открыть Telegram. Используйте QR-код.','error')}}
  waiting=false;started=Date.now();ticks=0;say('Нажмите «Старт» в боте. Studio подождёт вас здесь.');schedule()
 };
 check.onclick=()=>verify(true);renew.onclick=()=>{waiting=false;verify(true,true)};
 leave.onclick=()=>{if(!alive())return;finish();logout()};
 panel.addEventListener('cancel',e=>e.preventDefault());
 panel.addEventListener('close',()=>{if(!stopped){finish();if(valid())again()}});
 current=finish;clearCode();document.body.append(panel);panel.showModal();
 window.addEventListener('focus',resume);window.addEventListener('online',resume);
 document.addEventListener('visibilitychange',resume);
 if(initial)verify(false,false,initial);else fail('Не удалось проверить Telegram. Проверьте интернет и повторите попытку.');
 return false;
}
