// Общий экран для ПК и телефона. Черновики живут только в рамках текущего входа.
import * as cloud from './shared--cloud.js';
import {h,put,icon,ctx,button,copy,confirmBox,fmt} from './shared--ui.js';

const scenarios={
 expensive:['Дорого','Дорого. Боюсь, что эти расходы не окупятся.','Признайте сомнение. Уточните, что клиент хочет получить за эти деньги.','Понимаю, важно заранее оценить отдачу. Какой результат сделал бы эти расходы оправданными для вас?'],
 think:['Я подумаю','Дайте подумать. Если решу, сам напишу.','Оставьте решение за клиентом. Предложите короткое резюме только с разрешения.','Конечно, решение за вами. Прислать короткое сравнение вариантов, чтобы было проще выбрать?'],
 hassite:['Сайт уже есть','У нас уже есть сайт. Зачем нам ещё один?','Узнайте, что работает на текущем сайте. Не предлагайте переделку вслепую.','Здорово, что сайт уже работает. Как вы сейчас отслеживаете, какие обращения приходят именно с него?'],
 insta:['Хватает соцсетей','Нас находят в Instagram. Другие каналы пока не нужны.','Обсудите, как обрабатывают обращения в нынешнем канале.','Понял вас. Как сейчас устроена работа с сообщениями, которые приходят после закрытия?'],
 who:['Откуда мой номер?','А вы кто и где взяли этот номер?','Назовите студию и реальный источник контакта. Если источник неизвестен, скажите об этом.','Я из Neelux Studio. Сейчас не вижу, откуда у нас ваш номер, поэтому сначала проверю источник. Извините за беспокойство.'],
 nointerest:['Нет интереса','Спасибо, нам это сейчас неинтересно.','Уважайте решение собеседника. Закончить разговор тоже хороший результат.','Спасибо, что ответили. Тогда не буду вас отвлекать. Хорошего дня!'],
 vendor:['Есть подрядчик','С продвижением уже помогает другая команда.','Не критикуйте коллег. Спросите, все ли задачи закрыты.','Понимаю. У вас с командой закрыты и привлечение клиентов, и обработка заявок?'],
 past:['Уже пробовали','Уже запускали рекламу. Деньги ушли, а клиентов почти не было.','Узнайте, на каком этапе терялись обращения. Не обещайте рост без данных.','Понимаю, почему не хочется повторять этот опыт. Вы получали мало обращений или люди обращались, но не доходили до покупки?'],
 stop:['Больше не звоните','Больше не звоните и не пишите мне.','Подтвердите отказ и завершите разговор. Не предлагайте другие каналы связи.','Понял вас, больше не будем связываться. Извините за беспокойство.']
};
const niches=['Салон красоты','Барбершоп','Студия маникюра','Стоматология','Автосервис','Кафе','Фитнес-клуб','Цветочный магазин','Интернет-магазин','Детейлинг'];
const modeFor=id=>({vendor:'hassite',past:'expensive',stop:'nointerest'})[id]||id;
let state=null;
export function resetTrainer(){state?.request?.abort();state?.box?.remove();state=null}
window.addEventListener('neelux:account-reset',resetTrainer);
const fresh=(uid,id='expensive',niche=niches[0],rounds=3)=>({uid,id,niche,rounds,log:[],draft:'',hist:null,box:h('div',{class:'nt-practice'})});
const act=(text,run,style='btn',glyph)=>button(text,run,style,glyph);
const info=t=>h('p',{class:'nt-note'},t);
const row=(...kids)=>h('div',{class:'nt-actions'},kids);
const label=t=>h('div',{class:'nt-label'},t);
const turns=s=>s.log.filter(m=>m.who==='me').length;
const limit=s=>['stop','nointerest'].includes(s.id)?1:s.rounds;
const alive=s=>s===state&&s.uid===ctx.me?.id;
export function render(root){
 const uid=ctx.me?.id;
 if(!uid||ctx.workspace?.mode==='partner')return;
 if(state?.uid!==uid){resetTrainer();state=fresh(uid)}
 const s=state;
 put(root,s.box);draw(s);
 if(!s.hist&&!s.result)history(s);
}
async function history(s){
 try{
  const list=await cloud.api('activity?user_id=eq.'+encodeURIComponent(s.uid)+'&kind=eq.train&select=meta,created_at&order=created_at.desc&limit=30',{expectedUser:s.uid});
  if(!alive(s)||s.result)return;
  s.hist=list.filter(x=>x.meta?.score!=null&&Number.isFinite(+x.meta.score)&&+x.meta.score>=0&&+x.meta.score<=10);
  s.histError=false;
 }catch{if(!alive(s))return;s.histError=true}
 const el=s.box.querySelector('.nt-history');if(el)el.replaceWith(stats(s));
}
function stats(s){
 const a=s.hist||[],v=a.map(x=>+x.meta.score);
 const metric=(t,n)=>h('div',{},h('b',{},n),h('small',{},t));
 return h('section',{class:'nt-history'},label('Моя практика'),
 s.histError?row(info('История временно недоступна'),act('Обновить',()=>history(s),'btn sm')):
 !s.hist?info('Загружаем оценки…'):!v.length?info('Здесь появятся оценки за пройденные тренировки.'):
 [h('div',{class:'nt-metrics'},metric('Попыток',v.length),metric('Средняя',(v.reduce((a,b)=>a+b,0)/v.length).toFixed(1)),metric('Лучшая',Math.max(...v))),
 info('Последние 30 тренировок · оценки из 10'),a.slice(0,3).map(x=>h('div',{class:'nt-past'},h('span',{},scenarios[x.meta.scenario]?.[0]||'Тренировка'),h('small',{},fmt(x.created_at,{day:'numeric',month:'short'})),h('b',{},x.meta.score+'/10')))]
 );
}
function start(s){
 s.log=[{who:'client',text:scenarios[s.id][1]}];draw(s);
}
function change(s,run){
 const next=fresh(s.uid,s.id,s.niche,s.rounds);
 next.hist=s.hist;next.box=s.box;s.request?.abort();state=next;
 if(run)start(next);else draw(next);
 if(!next.hist)history(next);
}
function setup(s){
 const select=h('select',{'aria-label':'Сфера клиента'},niches.map(n=>h('option',{value:n},n)));
 select.value=s.niche;select.onchange=()=>{s.niche=select.value};
 const pick=(title,chosen,run)=>h('button',{type:'button','aria-pressed':String(chosen),onclick:run},title);
 const short=limit(s)===1;
 return [h('div',{class:'nt-grid'},
 h('section',{class:'card nt-panel'},row(h('h2',{},'Что говорит клиент?'),act('Случайная ситуация',()=>{
 const ids=Object.keys(scenarios).filter(k=>k!==s.id);s.id=ids[Math.floor(Math.random()*ids.length)];draw(s)
 },'btn ghost sm','repeat')),
 h('div',{class:'nt-picks'},Object.entries(scenarios).map(([id,[t]])=>pick(t,s.id===id,()=>{s.id=id;draw(s)}))),
 h('div',{class:'nt-quote','aria-live':'polite'},label('Клиент'),h('p',{},'«'+scenarios[s.id][1]+'»')),
 h('label',{},'Сфера клиента',select),
 ['stop','nointerest'].includes(s.id)?info('Один ответ · завершите разговор с уважением к отказу.'):
 h('div',{class:'nt-picks'},[1,3].map(n=>pick(n===1?'Один ответ':'Диалог · 3 ответа',s.rounds===n,()=>{s.rounds=n;draw(s)}))),
 act('Начать тренировку',()=>start(s),'btn primary lg','play')),
 h('aside',{class:'card nt-panel'},stats(s),h('hr'),h('h3',{},short?'Короткая практика':'Диалог с Neelux AI'),info(short?'Напишите одну реплику и получите разбор с примером.':'Ответьте на три реплики клиента. В конце получите оценку и вариант первого ответа.'),
 info('Клиентам ничего не отправляется. Используйте вымышленные данные.')))];
}
function draw(s){
 if(!alive(s))return;
 put(s.box,h('div',{class:'heading'},h('div',{},h('p',{class:'eyebrow'},'Практика · Neelux AI'),h('h1',{},'Тренажёр возражений'))),s.log.length?chat(s):setup(s));
 const log=s.box.querySelector('.nt-log');if(log)log.scrollTop=log.scrollHeight;
}
function chat(s){
 const n=turns(s),max=limit(s),[name,,tip,example]=scenarios[s.id];
 const draft=h('textarea',{rows:3,maxlength:600,placeholder:'Как вы ответите?',value:s.draft,'aria-label':'Ваш ответ',disabled:s.busy});
 draft.oninput=()=>{s.draft=draft.value};
 draft.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&!e.isComposing){e.preventDefault();submit(s)}};
 const final=s.result;
 const top=row(h('div',{},label(s.niche),h('h2',{},name)),act('Сменить ситуацию',async()=>{
 if(!s.busy&&(final||(!s.draft&&!n)||await confirmBox('Сменить ситуацию?','Текущий диалог и черновик будут закрыты.','Сменить'))&&alive(s))change(s,false)
 },'btn ghost sm'));
 const log=h('div',{class:'nt-log',role:'log'},s.log.map(m=>h('div',{class:'nt-bubble '+m.who},h('small',{},m.who==='client'?'Клиент':'Вы'),h('p',{},m.text))));
 const prompt=s.busy?info('Neelux AI готовит '+(s.finishing?'разбор…':'ответ клиента…')):
 [s.error?h('div',{role:'alert'},info(s.error),h('details',{},h('summary',{},'Посмотреть пример без оценки'),h('p',{},example))):null,
 h('details',{class:'nt-hint'},h('summary',{},'Подсказка'),h('p',{},tip)),
 draft,row(act(s.error?'Повторить отправку':n+1===max?'Ответить и получить разбор':'Ответить',()=>submit(s),'btn primary','send'),
 n?act('Завершить и оценить',()=>submit(s,true),'btn ghost sm'):null),
 info('Учебный диалог с ИИ · не вводите контакты клиентов.')];
 return h('div',{class:'nt-grid'},h('section',{class:'card nt-panel'},top,
 h('div',{class:'nt-progress'},h('span',{},final?'Диалог завершён':'Ответ '+Math.min(n+1,max)+' из '+max),Array.from({length:max},(_,i)=>h('i',{class:i<n?'nt-hit':''}))),
 log,final?null:prompt),
 final?review(s):h('aside',{class:'card nt-panel nt-side'},label('Цель тренировки'),h('h3',{},max===1&&['nointerest','stop'].includes(s.id)?'Услышать отказ':'Понять сомнение клиента'),info(tip),stats(s)));
}
async function submit(s,end=false){
 if(!alive(s)||s.busy||s.result)return;
 const text=s.draft.trim();
 if(!text&&(!end||!turns(s))){s.box.querySelector('textarea')?.focus();return}
 const history=text?[...s.log,{who:'me',text}]:s.log;
 const finish=end||(s.error&&s.finishing)||turns(s)+1>=limit(s);
 s.busy=true;s.finishing=finish;s.error='';s.request=new AbortController();draw(s);
 const timer=setTimeout(()=>s.request.abort(),42000);
 try{
  const data=await cloud.ai('AI_TRAIN',{scenario:modeFor(s.id),niche:s.niche,history,finish},{},{expectedUser:s.uid,signal:s.request.signal});
  if(!alive(s))return;
  if(finish){
   if(!Number.isFinite(data?.score)||data.score<0||data.score>10||![data.good,data.improve].some(a=>Array.isArray(a)&&a.length))throw Error();
   const list=v=>Array.isArray(v)?v.filter(x=>typeof x==='string'&&x.trim()).slice(0,4):[];
   s.result={score:data.score,good:list(data.good),improve:list(data.improve),better:s.id==='stop'?scenarios.stop[3]:String(data.better||scenarios[s.id][3])};
   s.log=history;s.saving=true;
   saveScore(s);
  }else{
   if(typeof data?.reply!=='string'||!data.reply.trim())throw Error();
   s.log=[...history,{who:'client',text:data.reply.trim().slice(0,600)}];
  }
  s.draft='';
 }catch{if(alive(s))s.error='Neelux AI не ответил. Текст сохранён в этом окне. Повторите попытку.'}
 finally{clearTimeout(timer);s.busy=false;if(alive(s)){draw(s);if(s.result)s.box.querySelector('.nt-review')?.scrollIntoView({block:'nearest'})}}
}
async function saveScore(s){
 const meta={score:s.result.score,scenario:s.id,rounds:turns(s)};
 try{
  await cloud.api('activity',{expectedUser:s.uid,method:'POST',body:{kind:'train',meta},prefer:'return=minimal'});
  if(!alive(s))return;
  if(s.hist)s.hist=[{meta,created_at:new Date().toISOString()},...s.hist].slice(0,30);
 }catch{if(alive(s))s.saveError=true}
 finally{if(alive(s)){s.saving=false;const note=s.box.querySelector('.nt-review .nt-note');if(note)note.textContent=s.saveError?'Не удалось подтвердить сохранение оценки.':'Оценка сохранена в истории'}}
}
function review(s){
 const r=s.result;
 const block=(t,a)=>a.length?h('div',{},label(t),h('ul',{},a.map(v=>h('li',{},v)))):null;
 return h('section',{class:'card nt-panel nt-review'},row(h('h2',{},'Разбор ответа'),h('strong',{class:'nt-score'},r.score+' / 10')),
 info(s.saving?'Сохраняем оценку…':s.saveError?'Не удалось подтвердить сохранение оценки.':'Оценка сохранена в истории'),
 block('Получилось',r.good),block('Попробуйте иначе',r.improve),
 h('div',{class:'nt-quote'},label('Пример первого ответа'),h('p',{},r.better)),
 row(act('Скопировать',()=>copy(r.better),'btn sm','copy'),s.saved?info('В шаблонах'):act('В шаблоны',async()=>{
 if(s.adding||s.saved||!alive(s))return;s.adding=true;
 try{await cloud.api('templates',{expectedUser:s.uid,method:'POST',body:{title:scenarios[s.id][0]+' · '+s.niche,category:'Возражения',body:r.better},prefer:'return=minimal'});
 if(alive(s)){s.saved=true;window.dispatchEvent(new Event('neelux:template-added'));draw(s)}}finally{s.adding=false}
 },'btn sm','template')),
 row(act('Повторить ситуацию',()=>change(s,true),'btn primary','repeat'),act('Другой сценарий',()=>change(s,false),'btn ghost')));
}
