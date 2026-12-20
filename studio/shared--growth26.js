import {h,put,ctx,button,toast,confirmBox,copy,link} from './shared--ui.js';
import * as cloud from './shared--cloud.js';
import {move25} from './shared--motion25.js';
import {money} from './shared--core.js';
const el=(c,...nodes)=>h('div',{class:c},...nodes);
const note=text=>h('p',{class:'g-note'},text);
const row=(...nodes)=>el('g-row',...nodes);
const box=(title,...nodes)=>el('g-panel',h('h3',{},title),...nodes);
const fold=(title,...nodes)=>h('details',{class:'g-panel'},h('summary',{},title),...nodes);
const btn=(t,fn,on=false)=>button(t,fn,on?'btn primary':'btn');
const days=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
const labels={open:'В работе',review:'На проверке',ok:'Зачтено',miss:'Пропуск',leave:'На согласовании',excused:'Освобождение'};
const levels=[[0,0],[3,0],[6,0],[10,1],[15,2],[20,3]];
const fmt=v=>String(v).split('-').reverse().join('.');
const norm=v=>String(v||'').toLowerCase().replace(/ё/g,'е').replace(/@/g,'');
const todayText='График по Москве. Выходные и согласованные пропуски не влияют на прогресс.';
export async function render(root){
 const me=ctx.me,admin=me.role==='admin',page=el('g26'),call=(p_action='read',p_data={})=>cloud.rpc('studio_growth26',{p_action,p_data});
 let data=await call();
 if(ctx.me!==me)return;
 const refresh=async(action,body)=>{
  if(ctx.me!==me||!page.isConnected)return;
  const updated=await call(action,body);
  if(ctx.me!==me||!page.isConnected)return;
  data=updated;draw();move25(page,'swap');toast('Сохранено');
 };
 const send=(title,body,action,rec)=>async()=>{if(await confirmBox(title,body))await refresh(action,rec)};
 const fields=(title,max)=>h('input',{type:'number',inputmode:'numeric',min:0,max,value:'0','aria-label':title});
 function report(){
  const calls=fields('Разговоры',10),replies=fields('Ответы',50);
  const proof=h('textarea',{placeholder:'Какие компании, с кем говорили, чем закончился разговор. Для TikTok приложите ссылки на примеры ответов. Без персональных данных.',rows:4,maxlength:1500,'aria-label':'Подтверждение работы'});
  const track=h('progress',{value:'0',max:50,'aria-label':'Цель дня'}),total=h('strong',{'aria-live':'polite'});
  const submit=btn('Сдать отчёт',async()=>{
   if(proof.value.trim().length<8)throw Error('Добавьте подтверждение работы');
   if(+replies.value&&!/https:\/\/([\w-]+\.)?tiktok\.com\/\S+/i.test(proof.value))throw Error('Добавьте ссылку на TikTok');
   await refresh('submit',{calls:+calls.value,replies:+replies.value,note:proof.value,day:data.today});
  },true);
  function update(){
   const value=+calls.value*5 + +replies.value,left=Math.max(0,50-value);
   const valid=[calls,replies].every(x=>x.value!==''&&x.validity.valid);
   track.value=valid?value:0;
   total.textContent=!valid?'Введите 0–10 разговоров и 0–50 ответов':left?'Осталось разговоров: '+Math.ceil(left/5)+' или ответов: '+left:'50 / 50 · Можно сдавать';
   submit.disabled=!!left||!valid;
  }
  calls.oninput=replies.oninput=update;update();
  return box('Сегодня · до 23:59 МСК',note('Запишите до 10 разговоров и до 50 ответов. Допускается любой набор на 50 баллов.'),
   el('g-fields',h('label',{},'Разговоры × 5',calls),h('label',{},'Ответы × 1',replies)),track,total,proof,submit);
 }
 function leave(d){
  const reason=h('textarea',{maxlength:1000,placeholder:'Укажите причину',rows:2,'aria-label':'Пояснение'});
  return fold('Объяснить пропуск или запросить выходной',reason,btn('На согласование',async()=>{
   if(reason.value.trim().length<5)throw Error('Опишите причину подробнее');await refresh('leave',{day:d.day,note:reason.value});
  }));
 }
 function manager(){
  const q=h('input',{type:'search',placeholder:'Имя, фамилия, логин, @Telegram','aria-label':'Поиск сотрудника'}),list=el('g-stack');
  function search(){
   const people=data.people.filter(p=>norm(q.value).trim().split(/\s+/).every(v=>norm([p.name,p.login,p.tg].join(' ')).includes(v)));
   put(list,...people.map(p=>{
    const checks=days.map((day,i)=>h('input',{type:'checkbox',value:String(i+1),checked:p.days?.includes(i+1)}));
    const grade=p.role==='leader'?17:20;
    return fold(p.name+' · @'+p.login+' · '+p.rate+'%',note([p.tg,p.grade==='manager'?'Личный менеджер':p.role==='admin'?'Администратор':p.role==='leader'?'Тимлид':'Сотрудник'].filter(Boolean).join(' · ')),
     p.role==='admin'?null:row(...checks.map((c,i)=>h('label',{},c,' '+days[i]))),
     p.role==='admin'?null:btn('Сохранить график',async()=>{
      const active=checks.filter(c=>c.checked).map(c=>+c.value);
      if(await confirmBox(p.name,active.length?'С завтрашнего дня · '+active.map(i=>days[i-1]).join(', ')+' (МСК)':'Остановить план с завтрашнего дня?'))await refresh('schedule',{uid:p.id,days:active});
     }),
     data.owner&&p.grade!=='manager'&&['admin','leader'].includes(p.role)?btn(p.grade?'Снять ставку должности':'Назначить '+grade+'%',send(p.name,'Изменится ставка будущих сделок. Права доступа сохранятся.','assign',{uid:p.id,grade:p.grade?'off':p.role})):null);
   }),people.length?null:note('Никого не нашли'));
  }
  search();q.oninput=search;
  const queue=data.queue.map(d=>{
   const user=data.people.find(p=>p.id===d.uid),ref={uid:d.uid,day:d.day};
   const reason=h('textarea',{placeholder:'Причина отказа или выговора',maxlength:1000,rows:2,'aria-label':'Причина решения'});
   const decision=async warn=>{
    if(reason.value.trim().length<(warn?10:5))throw Error('Укажите причину подробнее');
    await send(warn?'Выдать выговор?':'Вернуть отчёт или отказать в выходном?',user?.name+' · '+fmt(d.day)+' · '+reason.value,warn?'warn':'deny',{...ref,note:reason.value})();
   };
   return fold((user?.name||'Сотрудник')+' · '+fmt(d.day)+' · '+labels[d.state],
    note('Разговоров: '+d.calls+' · Ответов: '+d.replies+' · Пропусков за 7 смен: '+d.misses),
    d.evidence?h('p',{},d.evidence):null,d.reason?note(d.reason):null,
    row(d.state==='review'?btn('Зачесть смену',send('Подтвердить работу?',user?.name+' · '+fmt(d.day),'approve',ref),true):null,
    btn('Исключить из плана',send('Согласовать пропуск?',user?.name+' · '+fmt(d.day),'excuse',ref))),
    d.state!=='miss'||d.misses>=2?reason:null,d.state!=='miss'?btn('Отклонить',()=>decision(false)):d.misses>=2?btn('Рассмотреть выговор',()=>decision(true)):note('Первый пропуск. Ждём пояснение.'));
  });
  return [box('На разбор · '+queue.length,...(queue.length?queue:[note('Открытых отчётов и пропусков нет.')])),box('График и ставки',note('Назначайте только согласованные смены. '+todayText),q,list)];
 }
 function draw(){
  const cd=data.history.find(d=>d.day===data.today),index=data.target-10,next=levels[index+1],base=Number(data.rate);
  const head=el('g-hero',el('g-text',h('small',{},admin?'УПРАВЛЕНИЕ КОМАНДОЙ':'МОЯ СТАВКА'),h('b',{},base+'%'),h('span',{},money(40000*base/100)+' со сделки на 40 000 ₽'),
   data.until?note('Повышение до '+new Date(data.until).toLocaleDateString('ru-RU')):null),el('g-gem',...Array.from({length:5},(_,i)=>h('i',{style:'--i:'+i}))));
  const ladder=box('Рост ставки',el('g-scale',...levels.map(([d,n],i)=>el(i<=index?'g-lit':'',h('b',{},i+10+'%'),h('span',{},d?d+' см.':'Старт'),n?h('span',{},'+ '+n+' рез.'):null))),
   note('Зачтено смен: '+data.days+' из 20. Результатов: '+data.results+'.'),
   h('strong',{},base>=15?'Достигнут предел программы активности':next?'До '+(index+11)+'% по активности · смен: '+Math.max(0,next[0]-data.days)+' · результатов: '+Math.max(0,next[1]-data.results):'Все цели достигнуты'),
   note('Результат — принятый клиент или одобренная анкета с вашим кодом. Считаем последние 20 проверенных смен. Повышение действует минимум 30 дней. Действует наибольшая из ставок.'));
  const recruitment=fold('Продвижение команды · TikTok',note('Отвечайте тем, кто спрашивает об удалённой работе. Повторы и массовые рассылки не учитываются. Сохраняйте ссылки на ответы для проверки.'),
   link('https://t.me/neelux1','Открыть @neelux1 ↗'),...['У нас в Neelux обучают холодным звонкам. За оплаченную сделку на 40 000 ₽ комиссия составит 4 000 ₽. Подробнее в Telegram @neelux1','Можно начать без опыта. В Neelux есть тренажёр звонков и помощь наставника. Условия в Telegram @neelux1'].map(t=>el('g-sample',note(t),btn('Скопировать',()=>copy(t,'Текст скопирован')))));
  put(page,head,...(admin?manager():[
   cd?.state==='open'?report():box('Мой график',h('strong',{},cd?labels[cd.state]:data.daysOfWeek?.length?'Сегодня нет назначенной смены':'Руководитель ещё не назначил график'),note(todayText)),
   cd?.state==='open'?leave(cd):null,ladder,recruitment,
   box('История смен',note('График · '+(data.daysOfWeek?.map(i=>days[i-1]).join(' ')||'не назначен')),...data.history.map(d=>el('g-log',h('strong',{},fmt(d.day)+' · '+labels[d.state]),note('Разговоры · '+d.calls+' / Ответы · '+d.replies),d.reason?note(d.reason):null,d.state==='miss'&&!d.warning_id&&(Date.parse(data.today)-Date.parse(d.day))/86400000<=7?leave(d):null)))
  ]));
 }
 draw();put(root,page);
}
