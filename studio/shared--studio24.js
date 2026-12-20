import {move25} from './shared--motion25.js';
import {openHandoff as quickHandoff25} from './shared--handoff.js';
import {h,button,put,form,copy,toast,ctx,confirmBox} from './shared--ui.js';
import * as cloud from './shared--cloud.js';
import {catalog,findServices,price,quote,question,amount} from './shared--offers24.js';
import {friendInviteText} from './shared--partner-commission.js';

const row=(...kids)=>h('div',{class:'nx-row'},...kids);
const sub=t=>h('p',{class:'nx-sub'},t);
const tag=t=>h('span',{class:'nx-tag'},t);
const box=(...kids)=>h('article',{class:'card nx-box'},...kids);
const field=(label,attr)=>h('input',{'aria-label':label,placeholder:label,...attr});
const action=(text,fn,primary=false)=>button(text,fn,primary?'btn primary':'btn');
const saveText=s=>copy(s,'Текст скопирован').catch(()=>toast('Разрешите копирование в браузере','err'));
const date=t=>t?new Date(t).toLocaleString('ru-RU',{year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}):'Нет данных';
const localTime=t=>t?new Date(new Date(t).getTime()-new Date(t).getTimezoneOffset()*60000).toISOString().slice(0,16):'';
const panel=(...kids)=>h('div',{class:'nx-panel'},...kids);
const details=(title,...kids)=>h('details',{class:'nx-details'},h('summary',{},title),...kids);
const select=(label,obj)=>h('select',{'aria-label':label},Object.entries(obj).map(([v,n])=>h('option',{value:v},n)));
const api=(p_action,p_data={})=>cloud.rpc('studio24',{p_action,p_data});
const heading=(label,name,desc)=>h('header',{class:'nx-title'},h('span',{},label),h('h1',{},name),sub(desc));
const external=(label,url)=>h('a',{class:'btn',href:url,target:'_blank',rel:'noreferrer noopener'},label);
const stages={new:'Новый контакт',sent:'Приглашён',talk:'Обсуждаем',applied:'Подана заявка',joined:'Присоединился',stop:'Не связываться'};
const live=actor=>actor===ctx.me?.id&&ctx.workspace?.mode!=='partner';
export async function hiring(root){
 const me=ctx.me,actor=me.id;
 let lane='staff',people=[],team=false,rev=0;
 const tabs=row(),profile=panel(),results=panel(),q=field('Поиск по имени, контакту или источнику',{type:'search'}),filter=select('Этап',{'':'Все этапы',due:'Пора связаться',...stages});
 const admin=me.role==='admin',scope=select('Чьи контакты',{'mine':'Мои контакты','team':'Вся команда'});
 const city=field('Город или тематика',{maxlength:64}),links=row(),list=panel();
 const commission=await cloud.rpc('worker_commission').catch(()=>null);
 if(!live(actor))return;
 function search(){
  const place=city.value.trim();
  const subject=lane==='partner'?'автор канала вакансии удаленная работа сотрудничество':'ищу удаленную работу звонки переписка';
  const query=d=>'https://yandex.ru/search/?text='+encodeURIComponent([d,subject,place].join(' ').trim());
  put(links,external('Каналы Telegram',query('site:t.me')),external('Сообщества VK',query('site:vk.com')),external('Все площадки',query('')));
 }
 async function edit(p={}){
  const active=lane;
  const r=await form({title:p.id?'Контакт и следующий шаг':'Новый контакт',text:active==='partner'?'Партнёр по набору команды':'Сотрудник на звонки и переписку',fields:[
   {name:'title',label:'Имя или название площадки',required:true,value:p.title},
   {name:'contact',label:'Контакт или ссылка на публикацию',required:true,value:p.contact},
   {name:'source',label:'Где нашли',value:p.source,placeholder:'Например, сообщество VK'},
   {name:'stage',label:'Этап',type:'select',options:Object.entries(stages).map(([value,label])=>({value,label})),value:p.stage||'new'},
   {name:'follow_at',label:'Когда вернуться',type:'datetime-local',value:localTime(p.follow_at)},
   {name:'memo',label:'О чём договорились',type:'textarea',value:p.memo}],
   onSubmit:v=>{
    if(!live(actor))throw Error('Войдите заново');
    if(v.title.length<2||v.title.length>100||v.contact.length<3||v.contact.length>300||v.source.length>100||v.memo.length>1000)throw Error('Проверьте имя (2–100), контакт (3–300), источник (до 100) и заметку (до 1000 знаков)');
    return api('save',{...v,id:p.id,revision:p.revision,lane:active,follow_at:v.follow_at?new Date(v.follow_at).toISOString():null});
   }});
  if(r&&live(actor))await reload();
 }
 function draw(){
  const staff=lane==='staff';
  put(tabs,...[['staff','Сотрудники'],['partner','Партнёры']].map(([key,title])=>action(title,()=>{lane=key;filter.value='';q.value='';draw()},lane===key)));
  const text=staff?(me.invite_code?friendInviteText(me.invite_code,commission?.invite_rate):'В Neelux Studio открыта вакансия на звонки и переписку. Есть обучение, скрипты и подсказки для работы. Подать заявку → https://t.me/workneelux_bot'):
  'Ищем партнёров Neelux Studio. Вы приглашаете сотрудников на звонки и переписку. За первую закрытую сделку каждого приглашённого — 1 000 ₽, за его следующие сделки — 6%. Подайте заявку, укажите TikTok и при наличии Telegram-канал. После одобрения бот выдаст кодовое слово. https://t.me/partnerneelux_bot';
  put(profile,box(tag(staff?'01  /  Продажи':'02  /  Партнёрство'),h('h2',{},staff?'Звонки и переписка':'Набор сотрудников'),sub(staff?'Ищите тех, кто хочет работать с клиентами. Ставка в приглашении берётся из настроек вашего кода.':'Ищите авторов каналов и сообществ, которые готовы приводить сотрудников. Продажи клиентам ведёт команда.'),row(action('Скопировать вакансию',()=>saveText(text),true),external('Открыть бота',staff?'https://t.me/workneelux_bot':'https://t.me/partnerneelux_bot')),details('Посмотреть текст',h('p',{class:'nx-pre'},text))),
   box(h('h2',{},'Где искать'),city,links,sub('Ссылки открывают поиск по публичным публикациям. Сохраняйте подходящий контакт вручную. Учитывайте правила площадки и отказ от общения.')));
  search();filterList();
 }
 function filterList(){
  const trimmed=q.value.trim().toLowerCase();
  const rows=people.filter(p=>p.lane===lane&&[p.title,p.contact,p.source,p.owner].join(' ').toLowerCase().includes(trimmed)&&(!filter.value||(filter.value==='due'?p.follow_at&&Date.parse(p.follow_at)<=Date.now():p.stage===filter.value)));
  put(list,rows.length?rows.map(p=>box(row(tag(stages[p.stage]),team?sub(p.owner):null),h('h3',{},p.title),sub(p.contact),p.source&&sub(p.source),p.memo&&sub(p.memo),p.follow_at&&tag('Связаться · '+date(p.follow_at)),row(p.owner_id===actor?action('Изменить',()=>edit(p)):null,p.stage!=='stop'?action('Копировать контакт',()=>saveText(p.contact)):null))):sub('Здесь пока нет контактов по этому фильтру.'));
 }
 async function reload(){
  const i=++rev;team=scope.value==='team';people=[];put(list,sub('Загружаю контакты…'));
  try{const data=await api('list',{scope:scope.value});if(i===rev&&live(actor)){people=data;filterList()}}
  catch{if(i===rev)put(list,sub('Контакты сейчас недоступны. Проверьте подключение.'),action('Повторить',reload))}
 }
 city.oninput=search;q.oninput=filter.onchange=filterList;scope.onchange=reload;
 put(results,row(h('h2',{},'Контакты'),action('Добавить контакт',()=>edit(),true)),row(q,filter,admin?scope:null),list);
 put(root,panel(heading('Набор команды','Вакансии','Выберите, кого ищете. У каждой вакансии свой текст и список контактов.'),tabs,profile,results));draw();await reload();
}

export function offers(root){
 const q=field('Например, бот для записи или ведение карт',{type:'search'}),category=select('Направление',{'':'Все направления',web:'Сайты и дизайн',bots:'Боты',ai:'ИИ',promo:'Продвижение',pack:'Пакеты'});
 const list=h('div',{class:'nx-grid'}),info=sub('');
 const modern=Boolean(document.documentElement.dataset.studio),chips=h('div',{class:'p-prices'});
 if(modern){category.hidden=true;for(const opt of category.options){
  chips.append(h('button',{type:'button',dataset:{cat:opt.value},onclick:()=>{if(category.value===opt.value)return;category.value=opt.value;draw();move25(list,'queue')}},opt.textContent));
 }}
 function draw(){
  if(modern)for(const b of chips.children)b.setAttribute('aria-pressed',String(b.dataset.cat===category.value));
  const items=findServices(q.value).filter(p=>!category.value||p.cat===category.value);
  info.textContent=items.length?'Найдено · '+items.length:'Точного совпадения нет. Уточните задачу и передайте на индивидуальный расчёт.';
  put(list,items.map(p=>box(row(tag(p.grp||'Пакет'),h('strong',{},price(p))),h('h3',{},p.name),sub(p.d),p.cx?sub('Итог после уточнения объёма'):null,details('Состав и вопрос клиенту',h('ul',{},(p.inc||[]).map(t=>h('li',{},t))),p.gift&&sub(p.gift),sub(question(p))),action('Копировать предложение',()=>saveText(quote(p))))));
  if(modern)items.forEach((v,i)=>{list.children[i].dataset.cat=v.cat});
 }
 q.oninput=category.onchange=draw;draw();
 put(root,panel(heading('Neelux AI','Услуги и цены','Прайс neelux.space · 12 декабря 2026. Суммы «от» зависят от объёма. Рекламный бюджет оплачивается отдельно.'),row(q,category),modern?chips:null,info,list));
}
export function estimator(rate,earned){
 if(!(Number(rate)>0))return null;
 const goal=field('Цель за месяц, ₽',{type:'number',min:1,step:1}),choice=select('Услуга для расчёта',Object.fromEntries(catalog.filter(p=>!p.hidden&&!p.unit).map(p=>[p.id,p.name+' · '+price(p)]))),out=sub('');
 function calc(){
  const p=catalog.find(x=>x.id===choice.value),one=p.price*Number(rate)/100;
  const gap=Math.max(0,Number(goal.value)-Number(earned||0));
  out.textContent='При ставке '+rate+'% и чеке '+amount(p.price)+' за сделку получится '+amount(one)+'. '+(goal.valueAsNumber>0?(gap?'До цели ещё '+amount(gap)+' · примерно '+Math.ceil(gap/one)+' сделок.':'Цель достигнута.'):'Укажите цель, чтобы рассчитать число сделок.');
 }
 goal.oninput=choice.onchange=calc;calc();
 return details('Моя цель и расчёт заработка',row(goal,choice),out,sub('Пример расчёта по прайсу. Начисления зависят от подтверждённой суммы сделки.'));
}

export async function roster(root){
 const actor=ctx.me.id;
 if(ctx.me.role!=='admin')throw Error('Только для администратора');
 const q=field('Имя, фамилия, логин или @Telegram',{type:'search'}),filter=select('Статус сотрудника',{'':'Все сотрудники',pending:'Ожидают допуска',active:'Активные',blocked:'Заблокированы',overdue:'Просрочки',warnings:'Выговоры',bot:'Без привязки бота'});
 const list=panel(),top=panel();let state;
 async function refresh(next){
  const res=next||await api('overview');if(!live(actor))return;
  state=res;
  const {rules,people,pings}=state;
  const counts=[['Профилей',people.length],['На рассмотрении',people.filter(p=>p.status==='pending').length],['Есть просрочки',people.filter(p=>p.overdue).length],['Приветствия за 7 дней',pings]];
  put(top,h('div',{class:'nx-stats'},counts.map(([t,v])=>box(sub(t),h('strong',{},v)))),
   teamAnswer(state),details('Правила чата и выговоров',
    sub('При входе в рабочий чат бот один раз упоминает новичка, если привязки и совпадения имени Telegram нет. Статус регистрации не публикуется.'),
    action(rules.reminders?'Отключить приветствия':'Включить приветствия',async()=>refresh(await api('rules',{reminders:!rules.reminders}))),
    sub('Только новые задания включившего правило администратора для сотрудников со сроком от суток. Через час просрочки бот напомнит лично. Через сутки после подтверждённой доставки возможен выговор, если задача всё ещё открыта, срок и исполнитель не менялись. Проверка с 09 до 20 МСК. Без штрафов.'),
    sub(rules.since?'Включено с '+date(rules.since):'Автовыговоры выключены'),
    action(rules.since?'Отключить автовыговоры':'Включить автовыговоры',async()=>{
     if(await confirmBox('Изменить правило?',rules.since?'Автоматические проверки будут остановлены.':'Правило применяется к вашим новым поручениям. Сотрудник сможет ответить, а вы — отменить выговор.','Подтвердить'))await refresh(await api('rules',{auto:!rules.since}));
    })));
  draw();
 }
 async function revoke(w){
  if(await form({title:'Отменить выговор',fields:[{name:'reason',label:'Причина отмены',required:true}],onSubmit:v=>cloud.rpc('staff_warning_respond',{p_id:w.id,p_action:'revoke',p_note:v.reason})}))await refresh();
 }
 function draw(){
  const k=filter.value;
  const found=state.people.filter(p=>(!k||p.status===k||(k==='bot'&&!p.linked)||(k==='warnings'&&p.warnings)||(k==='overdue'&&p.overdue))&&q.value.toLowerCase().replace(/ё/g,'е').replace(/@/g,'').trim().split(/\s+/).every(v=>[p.name,p.login,p.telegram].join(' ').toLowerCase().replace(/ё/g,'е').includes(v)));
  put(list,...(found.length?found.map(p=>details(p.name+' · @'+p.login+' · '+({active:'Активен',pending:'На рассмотрении',blocked:'Доступ закрыт'}[p.status]||p.status),
   row(tag(({admin:'Администратор',leader:'Лидер',worker:'Сотрудник'})[p.role]||p.role),tag(p.linked?'Бот подключён':'Нет привязки'),tag('Просрочки · '+p.overdue),tag('Активные замечания · '+p.warnings)),
   sub('Регистрация · '+date(p.joined)),sub('Авторизация · '+date(p.authorized)),sub('Открытие Studio'+(p.device==='pc'?' (ПК)':p.device==='mobile'?' (телефон)':'')+' · '+date(p.opened)),sub('Активность в кабинете · '+date(p.last)),p.refreshed?sub('Обновление сессии · '+date(p.refreshed)+' (возможно в фоне)'):null,sub('Последняя смена · '+date(p.shift)),sub('Пригласил · '+(p.inviter||'Не указан')),
   state.warnings.filter(w=>w.user_id===p.id).map(w=>box(sub(date(w.created_at)+' · '+({active:'Открыто',revoked:'Отменено',closed:'Закрыто'}[w.status]||w.status)),h('p',{},w.reason),w.status==='active'?action('Отменить',()=>revoke(w)):null)))):[sub('По этому фильтру никого нет.')]));
 }
 filter.onchange=q.oninput=draw;
 await refresh();
 if(!live(actor))return;
 put(root,panel(heading('Управление','Люди и дисциплина','От новых регистраций к давним. Дата и время указаны по вашему устройству.'),top,row(q,filter,action('Обновить',()=>refresh())),list));
}

export function quickMenu(go,isMobile){
 const modern=Boolean(document.documentElement.dataset.studio);
 const paths=[['План и ставка','growth'],['Турниры','tourney'],['Вакансии','vacancies'],['Услуги и цены','offers'],['Передать клиента','handoffs'],['Пригласить друга','invite'],['Мои задачи','tasks'],['Шаблоны','templates'],['Кейсы студии','cases'],['Тренажёр возражений','trainer'],['Скрипт звонка',isMobile?'callGuide':'calls'],['Баланс',isMobile?'balance':'money'],['Neelux AI','ai'],['Оформление','settings']];
 if(modern)paths.unshift(['Мои клиенты','clients'],['Сообщения','messages']);
 if(ctx.me.role==='admin')paths.unshift(['Люди и дисциплина','roster']);
 const d=h('dialog',{class:'modal nx-panel nx-quick'+(modern?' p-fast':'')}),input=field('Найти действие',{type:'search'}),body=panel();
 function draw(){
  const actions=paths.filter(([t])=>t.toLowerCase().includes(input.value.toLowerCase().trim())).map(([t,id])=>{
    const item=action(t,async()=>{d.close();if(modern&&id==='handoffs')return quickHandoff25(null,{mobile:isMobile});go(id)});
    if(modern){item.classList.add('p-shortcut');item.dataset.room=({vacancies:'find',offers:'sites',handoffs:'todo',invite:'gift',tasks:'todo',templates:'chats',cases:'sites',calls:'chats',callGuide:'chats',trainer:'chats',clients:'people',messages:'chats',roster:'people',money:'cash',balance:'cash',settings:'prefs'})[id]||'spark'}
    return item;
   });put(body,...(actions.length?actions:[sub('Попробуйте другое слово')]));
 }
 input.oninput=draw;draw();
 d.append(row(h('h2',{},'Быстрые действия'),action('Закрыть',()=>d.close())),input,body);
 d.onclose=()=>d.remove();document.body.append(d);d.showModal();input.focus();
}

export function leadOffers(l){
 const search=field('Что нужно клиенту?',{type:'search'}),list=panel();
 const d=details('Подобрать услугу и цену',search,list);
 const needs=String(l.notes||'').trim();
 function draw(){
  const q=search.value.trim()||needs;
  const items=q?findServices(q).slice(0,3):[];
  put(list,...(items.length?items.map(p=>box(h('strong',{},p.name+' · '+price(p)),sub(question(p)),action('Скопировать предложение',()=>saveText(quote(p))))):[sub('Опишите задачу, например «нужна онлайн-запись» или «логотип». Неизвестные услуги передайте на расчёт.')]));
 }
 search.oninput=draw;d.ontoggle=()=>{if(d.open)draw()};
 return d;
}
function teamAnswer(data){
 const q=field('Кто закрыл больше сделок за неделю?',{type:'search'}),out=panel();
 async function run(){
  const s=q.value.toLowerCase(),days=s.includes('месяц')?30:s.includes('сегодня')?1:7;
  const start=new Date();start.setDate(start.getDate()-days+1);start.setHours(0,0,0,0);
  const from=start.toISOString(),people=data.people;
  let rows=[],description='Данные на '+date(Date.now());
  if(/регист|нович|приш[её]л/.test(s)){
   rows=people.filter(p=>Date.parse(p.joined)>=start.getTime()).map(p=>p.name+' · '+date(p.joined));description='Зарегистрированы с '+date(from);
  }else if(/просроч|выговор|бот/.test(s)){
   const key=s.includes('бот')?'linked':s.includes('выговор')?'warnings':'overdue';
   rows=people.filter(p=>key==='linked'?!p.linked:p[key]>0).map(p=>p.name+' · '+(key==='linked'?'нет привязки':p[key]));
  }else if(/сдел|пиш|контакт|заработ|выруч|напис/.test(s)){
   const stats=await cloud.rpc('team_overview',{p_from:from});
   const key=/заработ|выруч/.test(s)?'revenue':/контакт|пиш|напис/.test(s)?'contacts':'deals_accepted';
   description=({contacts:'Контакты',revenue:'Выручка',deals_accepted:'Подтверждённые сделки'})[key]+' с '+date(from);
   rows=stats.filter(p=>p.role!=='admin'&&p.status==='active'&&Number(p[key])>0).sort((a,b)=>b[key]-a[key]).map(p=>p.display_name+' · '+(key==='revenue'?amount(Number(p[key])):p[key]));
  }else{put(out,sub('Спросите про регистрации, сделки, выручку, контакты, просрочки, выговоры или привязку бота.'));return}
  put(out,tag(description),rows.length?rows.map(t=>sub(t)):sub('По этому запросу результатов нет.'));
 }
 const btn=action('Показать',run,true);
 q.onkeydown=e=>{if(e.key==='Enter')btn.click()};
 return details('Сводка по команде',sub('Данные Studio. Период по умолчанию — 7 дней, включая сегодня. «За месяц» — 30 дней.'),row(q,btn),row(...['Сделки за неделю','Регистрации сегодня','У кого просрочки?'].map(t=>action(t,()=>{q.value=t;btn.click()}))),out);
}
