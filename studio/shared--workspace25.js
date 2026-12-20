import {h,put,icon,ctx,toast,fmt,initials} from './shared--ui.js';
import * as cloud from './shared--cloud.js';
import {move25} from './shared--motion25.js';
export {move25,nav25Motion,navKey25} from './shared--motion25.js';
const doc=document.documentElement;
const key=()=> 'studio.layout25.'+ctx.me?.id;
const saved=(k)=>{try{return localStorage.getItem(k)}catch{return null}};
const store=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{toast('Не удалось сохранить настройку на устройстве');return false}};
const styles=[['orbit','Орбита'],['paper','Бумага'],['glass','Призма'],['classic','Studio 24']];
export function active25(){
 const value=saved(key());
 return ctx.me&&ctx.workspace?.mode!=='partner'?(styles.some(([id])=>id===value)?value:'glass'):'classic';
}
export function sync25(){
 const style=active25();
 if(style==='classic')delete doc.dataset.studio;
 else doc.dataset.studio=style;
 return style!=='classic';
}
export const action=(title,run,glyph='',cls='')=>h('button',{class:'x-btn '+cls,dataset:{glyph},type:'button',onclick:run},glyph?icon(glyph):null,title);
export function looks25(refresh){
 return h('div',{class:'x-looks'},h('b',{},'Вид рабочего места'),styles.map(([id,text])=>h('button',{type:'button','aria-pressed':String(id===active25()),onclick:()=>{if(store(key(),id)){sync25();refresh()}}},text)));
}
export function launch25(refresh){const b=action('Попробовать Studio 25',()=>{if(store(key(),'glass')){sync25();refresh()}},'spark','x-try');b.title='Попробовать Studio 25';b.setAttribute('aria-label',b.title);return b}
export function tabs25(items,active,go){
 return h('div',{class:'x-tabs'},items.map(([id,name])=>h('button',{type:'button','aria-pressed':String(id===active),onclick:()=>go(id)},name)));
}
export function panels25(items){
 let last=-1;
 const panels=items.filter(Boolean),bar=tabs25(panels,panels[0][0],select);
 function select(id){
  panels.forEach(([key,,body,run],i)=>{body.hidden=id!==key;bar.children[i].setAttribute('aria-pressed',String(!body.hidden));if(!body.hidden){run?.();if(last>=0&&last!==i)move25(body,'pane',i>last?1:-1);last=i}});
 }
 select(panels[0][0]);
 return [bar,...panels.map(p=>p[2])];
}
// One personal queue. The ordering never changes deadlines or CRM status.
export function queue25(tasks,leads,now=Date.now()){
 const end=new Date(now);end.setHours(24,0,0,0);
 const unique=new Map();
 for(const l of leads){
  if(!l.id||!['new','contacted','replied','call'].includes(l.stage))continue;
  const waiting=l.last_in_at&&Date.parse(l.last_in_at)>(Date.parse(l.last_out_at)||0);
  const due=Date.parse(l.remind_at);
  if(!waiting&&!(due<+end)&&!(l.stage==='new'&&!l.remind_at))continue;
  const rank=waiting?0:due<+end?1:3;
  const k='l'+l.id;
  if(unique.has(k)&&unique.get(k).rank<=rank)continue;
  unique.set(k,{key:k,l,rank,title:l.name,at:rank===0?l.last_in_at:l.remind_at,kind:rank===0?'Ответить':rank===1?'Перезвонить':'Первый контакт',hint:l.notes?.trim().split('\n').at(-1)||[l.niche,l.city].filter(Boolean).join(' · ')});
 }
 for(const t of tasks){
  if(t.status==='done'||Date.parse(t.due_at)>=+end)continue;
  const k='t'+t.id;
  unique.set(k,{key:k,rank:2,title:t.title,kind:'Поручение',hint:t.body,at:t.due_at,t});
 }
 return [...unique.values()].sort((a,b)=>a.rank-b.rank||(Date.parse(a.at)||Infinity)-(Date.parse(b.at)||Infinity));
}
export async function day25(me){
 const end=new Date();end.setHours(24,0,0,0);
 const get=q=>cloud.select('leads','owner_id=eq.'+me.id+'&select=id,name,owner_id,stage,remind_at,last_in_at,last_out_at,notes,niche,city&'+q);
 const [tasks,due,inbox,fresh]=await Promise.all([
 cloud.select('tasks','assignee_id=eq.'+me.id+'&status=eq.open&select=*&order=due_at.asc.nullslast&limit=200'),
 get('stage=in.(new,contacted,replied,call)&remind_at=lt.'+encodeURIComponent(end.toISOString())+'&order=remind_at&limit=200'),
 get('stage=in.(new,contacted,replied,call)&last_in_at=not.is.null&order=last_in_at.desc&limit=300'),
 get('stage=eq.new&remind_at=is.null&order=created_at.desc&limit=30')]);
 return queue25(tasks.filter(t=>!t.assignee_id||t.assignee_id===me.id),[...due,...inbox,...fresh].filter(l=>l.owner_id===me.id));
}
function jewel25(){
 const frame=h('div',{class:'p-sky','aria-hidden':'true'},
  h('i',{class:'p-orbit'}),h('i',{class:'p-orbit second'}),
  h('div',{class:'p-shadow'}),h('img',{src:new URL('./shared--prism25.webp',import.meta.url).href,alt:'',class:'p-gem',draggable:'false',decoding:'async'}),
  [0,1,2,3,4,5].map(i=>h('i',{class:'p-star s'+i})));
 return frame;
}
function when25(value){
 if(!value)return '';
 const d=new Date(value);
 return d.toDateString()===new Date().toDateString()?fmt(value,{hour:'2-digit',minute:'2-digit'}):fmt(value);
}
function rankChip25(rank){return h('span',{class:'x-icon',dataset:{rank}},icon(['chat','phone','task','users'][rank]))}
export function clientMark25(name){
 const hue=Array.from(name||'').reduce((n,c)=>n+c.charCodeAt(0),0)%4;
 return h('span',{class:'p-monogram',dataset:{rank:hue},'aria-hidden':'true'},initials(name));
}
function queueItem25(r,run){
 const late=r.rank!==0&&Date.parse(r.at)<Date.now();
 return h('button',{class:'x-item',type:'button',dataset:{rank:r.rank},onclick:()=>run(r)},
  rankChip25(r.rank),h('span',{class:'x-desc'},h('b',{},r.title),r.hint?h('span',{},r.hint):null),
  h('span',{class:'p-time'},h('small',{},r.kind),r.at?h('time',{class:late?'x-late':'',datetime:r.at},late?icon('clock'):null,late?'Просрочено · ':'',when25(r.at)):null),icon('chev'));
}
function summary25(rows,apply){
 const group=h('div',{class:'p-totals','aria-label':'Фильтр по виду дела'});
 const labels=['Ответы','Звонки','Задачи','Новые'];
 labels.forEach((text,rank)=>{
  const n=rows.filter(v=>v.rank===rank).length;
  group.append(h('button',{type:'button',dataset:{rank},disabled:!n,'aria-pressed':'false',onclick:()=>apply(rank)},rankChip25(rank),h('span',{},h('b',{},n),h('small',{},text))));
 });
 return group;
}
function art25(){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 360 230');svg.setAttribute('aria-hidden','true');svg.classList.add('x-art');
 function add(parent,tag,attrs){const el=document.createElementNS(svg.namespaceURI,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);parent.append(el);return el}
 const g=add(svg,'defs',{}),shine=add(g,'linearGradient',{id:'x-silver',x1:'0%',y1:'70%',x2:'90%',y2:'0%'});
 ['#9ea3aa','#e8f0ff','#575d6b','#fafaff','#cbff35','#597800','#efffc7'].forEach((color,i)=>add(shine,'stop',{offset:i/6,'stop-color':color}));
 const shape=add(svg,'g',{transform:'translate(191 118) rotate(-24)'});
 for(let i=0;i<42;i++)add(shape,'ellipse',{cx:(i-21)*3,cy:0,rx:62+9*Math.sin(i*.15),ry:101,transform:'rotate('+(i*2-42)+')',stroke:'url(#x-silver)','stroke-width':i%7===0?3:1.35,fill:'none'});
 add(shape,'ellipse',{cx:0,cy:0,rx:182,ry:54,fill:'none',stroke:'#eeffba','stroke-opacity':'.62'});
 for(const [cx,cy,r] of [[152,30,9],[-165,-22,5],[-144,34,3]])add(shape,'circle',{cx,cy,r,fill:'#d0ff36'});
 return svg;
}
export function home25(rows,{me,go,open,task,refresh,stats={},start,notice,extra,mobile=false}){
 const wrap=h('div',{class:'x-day'}),list=h('div',{class:'x-list'}),part=h('div',{class:'x-wrap'});
 const header=h('section',{class:'x-hero'}),count=h('span',{class:'x-total'}),date=new Date().toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'});
 const order=h('select',{'aria-label':'Сортировка очереди',onchange:()=>draw()},h('option',{value:'priority'},'Важные'),h('option',{value:'time'},'По сроку'));
 let filter='all',limit=8;
 function run(row){if(!row)return go('clients');if(row.t)return task(row.t);return open(row.l)}
 const kicker=h('div',{class:'x-kicker'},date[0].toUpperCase()+date.slice(1));
 const heroBody=h('div',{class:'x-copy'});
 const art=jewel25();
 let lastFilter;
 const steps=summary25(rows,rank=>{filter=filter===rank?'all':rank;limit=8;draw()});
 function draw(){
  const view=rows.filter(v=>filter==='all'||(typeof filter==='number'?v.rank===filter:filter==='tasks'?v.t:v.l));
  if(order.value==='time')view.sort((a,b)=>(Date.parse(a.at)||Infinity)-(Date.parse(b.at)||Infinity));
  const next=view[0],late=next?.rank!==0&&Date.parse(next?.at)<Date.now();
  const title=next?[next.kind,late?'Срок прошёл':'',when25(next.at)].filter(Boolean).join(' · '):'Свободное время';
  count.textContent=view.length;
  for(const [i,b] of [...steps.children].entries())b.setAttribute('aria-pressed',String(filter===i));
  for(const [i,b] of [...filters.children].entries())b.setAttribute('aria-pressed',String(filter===['all','leads','tasks'][i]));
  put(heroBody,h('div',{class:'p-heading'},kicker,h('h1',{},'Сегодня')),
    h('div',{class:'p-upnext'},h('div',{class:'x-next'},h('span',{},title),h('strong',{},next?.title||'Можно выбрать нового клиента')),
    h('div',{class:'x-actions'},action(next?'Начать':'К клиентам',()=>run(next),'chev','x-lime'),start)));
  put(list,...view.slice(0,limit).map(r=>queueItem25(r,run)),view.length>limit?action('Показать ещё',()=>{limit+=12;draw()}):null,!view.length?h('p',{class:'x-empty'},'Всё готово. Задачи на другие дни доступны в общем списке.'):null);
  if(lastFilter!==undefined&&lastFilter!==filter){move25(list,'queue');move25(heroBody.querySelector('.p-upnext'),'queue')}
  lastFilter=filter;
 }
 const filters=tabs25([['all','Все'],['leads','Клиенты'],['tasks','Задачи']],filter,id=>{filter=id;limit=8;draw()});
 header.append(heroBody,doc.dataset.studio==='paper'?art25():art);
 part.append(h('div',{class:'x-line'},h('h2',{},'Очередь ',count),order),filters,list);
 const side=h('aside',{class:'x-rail'},h('div',{class:'x-short p-quick'},h('h3',{},'Быстрый доступ'),action('Мой план и ставка',()=>go('growth'),'flag'),action('Турниры',()=>go('tourney'),'medal'),extra,
  action('Все задачи',()=>go('tasks'),'task'),action('Neelux AI',()=>go('ai'),'spark'),
  action('Услуги и цены',()=>go('offers'),'folder'),action('Пригласить друга',()=>go('invite'),'gift')),
  notice);
 if(doc.dataset.studio==='glass'){
  const update=side.querySelector('[data-glyph="repeat"]');
  if(update){update.title=update.textContent;update.setAttribute('aria-label',update.title);update.classList.add('p-refresh');part.querySelector('.x-line').append(update)}
 }
 wrap.classList.add('p-day');
 wrap.append(header,h('div',{class:'x-grid'},steps,part,side));draw();return wrap;
}
export function notice25(text){
 if(!text)return null;
 const id=key()+'.read';let hash=0;for(const ch of text)hash=(Math.imul(31,hash)+ch.codePointAt(0))|0;
 if(saved(id)===String(hash))return null;
 const box=h('section',{class:'x-short'},h('h3',{},'От команды'),h('p',{},text),action('Прочитано',()=>{store(id,String(hash));box.remove()}));return box;
}

const drafts=new Map();
export function clear25(){drafts.clear();delete doc.dataset.studio}
export function draft25(me,lead,fields){
 const id=me.id+'/'+lead.id,old=drafts.get(id),baseline=fields.map(f=>f.value);
 if(old&&old.stamp===lead.updated_at){
  fields.forEach((f,i)=>{f.value=old.fields[i]??f.value});
  toast('Восстановлен черновик. Проверьте и сохраните изменения.');
 }else if(old){toast('Карточка изменилась. Заметка из черновика добавлена для проверки.');const note=fields[1];note.value+='\n'+old.fields[1]}
 const remember=()=>{if(ctx.me?.id!==me.id)return;
  const values=fields.map(f=>f.value);
  if(values.every((v,i)=>baseline[i]===v))drafts.delete(id);
  else drafts.set(id,{stamp:lead.updated_at,fields:values});
 };
 for(const el of fields){el.addEventListener('change',remember);el.addEventListener('input',remember)}
 return {remember,clear:()=>{drafts.delete(id);fields.forEach((f,i)=>baseline[i]=f.value)}};
}
export function shortcuts25(l,stage,remind,notes,update){
 const choose=(text,state,days)=>{
  if(state)stage.value=state;
  const d=new Date();d.setDate(d.getDate()+days);d.setHours(10,0,0,0);
  remind.value=days?local(d):'';
  notes.value=[notes.value.trimEnd(),new Date().toLocaleDateString('ru-RU')+' · '+text].filter(Boolean).join('\n');
  update()
 };
 return h('div',{class:'x-actions'},[['Не ответили','',1],['Написать позже','',1],['Есть интерес','replied',1],['Отказ','lost',0]].map(([text,...args])=>action(text,()=>choose(text,...args))));
}
const local=d=>new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
function managerPanel(me,go,mobile){
 const content=h('div',{class:'mgr-body'}),status=h('small',{role:'status'}),editor=h('textarea',{rows:7,maxlength:1500,'aria-label':'Комментарий к отчёту',value:'Что сделал — \nНужно решение Дмитрия — \nПлан на завтра — '});
 const box=h('section',{class:'card mgr-day'},h('div',{class:'card-head'},h('h2',{},'День менеджера'),action('Обновить цифры',()=>refresh(),'refresh')),content,status);
 let seq=0;
 const stillHere=()=>ctx.me?.id===me.id&&ctx.me?.role==='admin'&&ctx.workspace?.mode!=='partner'&&box.isConnected;
 async function refresh(){
  const rev=++seq;
  status.textContent='Собираем сводку…';
  try{
   const data=await cloud.api('rpc/studio_manager_day',{method:'POST',body:{},expectedUser:me.id});
   if(!stillHere()||rev!==seq)return;
   if(!data?.report)throw Error();
   const section=(title,value,empty)=>h('details',{},h('summary',{},title),h('div',{class:'mgr-lines'},value||empty));
   const copy=action('Скопировать отчёт',async()=>{
    if(!stillHere()||rev!==seq)return;
    const text=data.report+'\n\n'+editor.value.trim();
    try{await navigator.clipboard.writeText(text);status.textContent='Скопировано. Отправьте отчёт Дмитрию в личку.'}
    catch{const out=h('textarea',{'aria-label':'Текст для копирования',rows:10,readOnly:true,value:text});content.querySelector('[aria-label="Текст для копирования"]')?.remove();content.append(out);out.focus();out.select();status.textContent='Скопируйте выделенный текст.'}
   },'copy','x-lime');
   put(content,h('div',{class:'mgr-lines'},data.report),
    h('small',{},'По отметкам Studio. Ниже до пяти записей в каждом разделе.'),
    section('Мои поручения',data.assigned,'Открытых поручений нет.'),
    section('Новички за 72 часа',data.newcomers,'Новых регистраций нет.'),
    section('Просроченные контакты',data.overdue,'Все напоминания в срок.'),
    h('div',{class:'mgr-buttons'},action('Мои задачи',()=>go('tasks'),'task'),action('Передачи',()=>go('handoffs'),'send'),action('Команда',()=>go('roster'),'users')),
    h('label',{},'Комментарий к отчёту',editor),copy);
   status.textContent='Черновик хранится до выхода из раздела. Отправка вручную.';
  }catch{if(stillHere()&&rev===seq){put(content);status.textContent='Сводка недоступна. Нажмите «Обновить цифры».';}}
 }
 setTimeout(()=>{if(stillHere())refresh()},0);
 return box;
}
export async function decisions25(root,me,go,mobile){
 if(me.role!=='admin'||ctx.workspace?.mode==='partner')throw Error('Раздел доступен администратору');
 const kinds=[['profiles','status=eq.pending','Заявки на вход','users'],['deals','status=eq.new','Новые сделки','send'],['payouts','status=eq.pending','Выплаты','wallet'],['tasks','status=eq.open&due_at=lt.'+encodeURIComponent(new Date().toISOString()),'Задачи с просрочкой','clock']];
 const counts=await Promise.all(kinds.map(([table,filter])=>cloud.select(table,filter+'&select=id&limit=1000').then(rows=>rows.length===1000?'1000+':String(rows.length)).catch(()=>'—')));
 if(ctx.me?.id!==me.id||ctx.me.role!=='admin')return;
 put(root,h('div',{class:'x-day'},h('div',{class:'x-hero'},h('div',{class:'x-copy'},h('div',{class:'x-kicker'},'Управление студией'),h('h1',{},'Решения'),h('div',{class:'x-meta'},'Обновлено в '+new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})),action('Обновить',()=>decisions25(root,me,go,mobile),'repeat','x-lime')),doc.dataset.studio==='paper'?art25():jewel25()),
 h('div',{class:'x-decisions'},kinds.map(([,filter,label,glyph],i)=>h(mobile?'div':'button',{class:'x-short',...(mobile?{}:{onclick:()=>go(i===3?'a-tasks':'a-requests')})},h('span',{class:'x-icon',dataset:{rank:[3,0,2,1][i]}},icon(glyph)),h('strong',{},counts[i]),h('b',{},label)))),
 managerPanel(me,go,mobile),
 mobile?h('div',{class:'x-short'},h('p',{},'Проверка заявок и подтверждение выплат доступны в Studio на ПК.'),action('Команда',()=>go('roster'),'users'),action('Партнёры',()=>go('partnerRates'),'gift'),action('Передачи',()=>go('handoffs'),'send'),action('Моя работа',()=>go('today'),'home')):null));
}

const roomStyles25={
 chats:['messages','mailbox','templates','feedback','calls','callGuide','trainer','dispatch'],
 cash:['money','balance','partnerRates','a-partner-rates'],
 todo:['tasks','a-tasks','handoffs','a-requests','a-goals','a-quality','workflow'],
 people:['clients','team','roster','a-people','a-live','a-overview','a-leads','a-partner','partnerAdmin'],
 sites:['offers','cases','projects','learn','knowledge','help','a-funnel'],
 find:['vacancies','maps','gis','vkg','avito','instagram'],
 spark:['ai','sales','intelligence','automation'],
 gift:['invite','tourney'],
 prefs:['settings','a-settings','profile25','more']
};
export function room25(el,id,detail=false){
 if(!el)return;
 const room=Object.entries(roomStyles25).find(([,ids])=>ids.includes(id))?.[0];
 delete el.dataset.room;delete el.dataset.page25;
 if(!room||detail||!doc.dataset.studio||ctx.workspace?.mode==='partner')return;
 el.dataset.room=room;el.dataset.page25=id;
}
export function organizeTasks25(list,rows,render){
 const filters=h('div',{class:'p-task-filter'}),body=h('div',{class:'p-list-body'});
 const todo=rows.filter(t=>t.status==='open');
 const dates=new Date();dates.setHours(24,0,0,0);
 const now=Date.now();
 const options=[['Все',()=>true],['Просрочены',t=>Date.parse(t.due_at)<now],['До конца дня',t=>Date.parse(t.due_at)>=now&&Date.parse(t.due_at)<+dates],['Без срока',t=>!t.due_at]];
 function filterBy(index){
  [...filters.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  put(body,...rows.filter(options[index][1]).map(render));
 }
 if(todo.length>1)options.forEach(([label,test],i)=>{
  const n=todo.filter(test).length;
  filters.append(h('button',{type:'button',dataset:{rank:[0,1,3,2][i]},disabled:!n,onclick:()=>filterBy(i)},label,h('b',{},n)));
 });
 filterBy(0);put(list,filters,body);return list;
}
export function sectionLinks25(root){
 const q=h('input',{type:'search',placeholder:'Найти инструмент','aria-label':'Поиск по названию инструмента'});
 const tiles=[...root.querySelectorAll('.x-short')];
 const empty=h('p',{class:'muted',hidden:true},'Ничего не найдено. Попробуйте другое название.');
 q.oninput=()=>{
  const text=q.value.toLocaleLowerCase().trim();
  for(const tile of tiles){
   const links=[...tile.querySelectorAll('.x-btn')];
   for(const link of links)link.hidden=!link.textContent.toLocaleLowerCase().includes(text)&&!tile.querySelector('h3')?.textContent.toLocaleLowerCase().includes(text);
   tile.hidden=links.every(b=>b.hidden);
  }
  empty.hidden=tiles.some(t=>!t.hidden);
 };
 root.before(q,empty);
}
