import {render as tourney} from './shared--arena26.js';
import {render as growth} from './shared--growth26.js';
import {render as trainer,resetTrainer} from './shared--trainer.js';
import {beginVisit,enterCabinet} from './shared--presence255.js';
import {managerHelp,coachPanel} from './shared--coach-panel.js';
import {requireTelegram,closeLink,linking} from './shared--telegram-entry.js';
import {enterStudio,resetEntry} from './shared--entry25.js';
import * as U25 from './shared--workspace25.js';
import {leadOffers,hiring,offers,roster,quickMenu,estimator} from './shared--studio24.js';
import {catalog,quote} from './shared--offers24.js';
import {renderPartner,renderPartnerAdmin} from './shared--partner-workspace.js';
import {renderPartnerCommission,friendInviteLink,friendInviteText,telegramShareLink} from './shared--partner-commission.js';
import {CALL_GUIDE} from './shared--call-guide.js';
import {renderHandoffs,openHandoff} from './shared--handoff.js';
import * as cloud from './shared--cloud.js';
import * as data from './data.js';
import {h,put,button,form,confirmBox,toast,ctx,fmt,link,copy} from './shared--ui.js';
import {STAGES,money,phoneKey,fillTemplate} from './shared--core.js';
import {factsOf,finalize,studioOf} from './shared--adapt.js';
import {approvedCases} from './shared--knowledge-core.js';
import {CASES,SECTORS} from './shared--case-catalog.js';
import {detectChannel,formatMessage} from './shared--message-format.js';
import {mobileBrief,activateBriefs,bindBriefs,briefToggle} from './client-brief.js';
import {CLIENT_VIEWS,activeLead,dueLead} from './client-model.js';

const $=id=>document.getElementById(id),root=$('content');
let pendingInvite=(location.hash.match(/^#partner-invite\/([a-f0-9]{64})$/i)||[])[1]||'',inviteCompleting=false;
let submittedTeamInvite=false;
let epoch=0,routeSeq=0,team=null,installPrompt=null,registration=null,aiLead=null,searchTimer=null,updating=false;
let dirtyCheck=()=>false,currentHash='#today',navigationPrompt=null,activeWriter=null,writerDraft=null;
const clientListState={term:'',stage:'',view:'all',sort:'recent'};
const names={growth:'План и ставка',tourney:'Турниры',trainer:'Тренажёр возражений',messages:'Сообщения',decisions:'Решения',vacancies:'Вакансии',offers:'Услуги и цены',roster:'Люди и дисциплина',handoffs:'Передачи клиентов',partnerAdmin:'Кабинет Влада',partnerRates:'Партнёры',today:'Сегодня',clients:'Клиенты',tasks:'Задачи',ai:'Neelux AI',more:'Ещё',balance:'Баланс',cases:'Кейсы',templates:'Шаблоны',feedback:'Обратная связь',settings:'Оформление',help:'Установка и помощь',invite:'Пригласить друга',callGuide:'Скрипт звонка'};
const iconName={handoffs:'send',today:'home',clients:'users',tasks:'task',ai:'spark',more:'sliders'};
const ico=n=>{const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('class','ic');e.setAttribute('aria-hidden','true');const u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','#i-'+n);e.append(u);return e;};
const stack=(...children)=>h('div',{class:'m-stack'},children);
const card=(...children)=>h('article',{class:'card'},children);
const intro=(title,text,eyebrow='Neelux Studio')=>h('header',{class:'m-intro'},h('p',{class:'eyebrow'},eyebrow),h('h1',{},title),text?h('p',{},text):null);
const label=(text,input)=>h('label',{class:'m-label'},text,input);
const note=text=>h('p',{class:'m-subtle'},text);
const empty=text=>h('p',{class:'m-empty'},text);
const row=(...children)=>h('div',{class:'m-row'},children);
const dateLocal=value=>{if(!value)return '';const d=new Date(value);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);};
const live=(e,id)=>epoch===e&&ctx.me?.id===id;
function go(route){location.hash=route;}
function requestedPage(){
 const match=location.hash.match(/^#([A-Za-z]+)(?:\/([0-9a-f-]{36}|due))?$/i);
 if(!match||!Object.hasOwn(names,match[1])||(match[2]&&match[1]!=='clients'))return '#today';
 return match[0];
}
async function discardChanges(){if(!dirtyCheck())return true;if(U25.sync25()&&currentHash.startsWith('#clients/')){toast('Черновик останется в этой сессии');return true;}if(!navigationPrompt)navigationPrompt=confirmBox('Уйти без сохранения?','В карточке есть изменения. Вернитесь и нажмите «Сохранить изменения», чтобы они остались в базе.','Уйти без сохранения').finally(()=>{navigationPrompt=null;});return navigationPrompt;}
function cardLink(title,subtitle,route,icon='chev'){return button('',()=>go(route),'card m-card-link').appendChild(h('div',{},row(h('div',{},h('strong',{},title),h('small',{},subtitle)),ico(icon)))).parentNode;}
let savedScroll25=0,loaded25=0;
function navMobile25(name){
 const nav=$('mobile-nav'),header=$('refresh').parentElement;
 let avatar=$('avatar25');
 if(!U25.sync25()){avatar?.remove();$('fast25')?.remove();return false}
 if(!$('fast25')){const b=U25.action('',()=>quickMenu(go,true),'search');b.id='fast25';b.setAttribute('aria-label','Найти действие');$('refresh').before(b)}
 if(!avatar){avatar=U25.action((ctx.me.display_name||ctx.me.username||'Я').trim().slice(0,1).toUpperCase(),()=>go('more'));avatar.id='avatar25';avatar.setAttribute('aria-label','Профиль');header.append(avatar)}
 const target=({tasks:'today',handoffs:'clients',invite:'balance',growth:'balance',tourney:'balance',templates:'messages',ai:'messages',trainer:'messages'})[name]||name;
 const items=[['today','Сегодня','home'],['clients','Клиенты','users'],['messages','Сообщения','chat'],['balance','Доход','wallet']];
 put(nav,...items.map(([id,label,icoName])=>h('button',{'aria-current':target===id?'page':'false',onclick:()=>go(id)},ico(icoName),label)));
 nav.hidden=false;return true;
}
function decorate25(page,name,id,me){
 if(!U25.sync25()){if(name==='more')page.prepend(U25.launch25(()=>route({force:true})));return}
 const items=[[['clients','База'],['handoffs','Переданы']],[['messages','Контакты'],['templates','Шаблоны'],['ai','Neelux AI']],[['balance','Баланс'],['invite','Приглашения']],[['tasks','Все задачи'],['today','Очередь']]];
 const row=items.find(r=>r.some(([v])=>v===name));
 if(!id&&name!=='today'&&row)page.prepend(U25.tabs25(row,name,go));
 if(name==='more')page.querySelector('header')?.after(h('div',{class:'x-short p-mobile-settings'},me.role==='admin'?U25.action('Управление',()=>go('decisions'),'sliders','x-lime'):null,U25.action('Все задачи',()=>go('tasks'),'task'),U25.action('Neelux AI',()=>go('ai'),'spark'),U25.looks25(()=>route({force:true}))));
 if(!row&&!['more','decisions'].includes(name))page.prepend(U25.action('Профиль',()=>go('more'),'chev'));
}
async function messages25(page,me){
 const search=h('input',{type:'search',placeholder:'Компания или телефон','aria-label':'Поиск диалогов'}),list=stack(),stamp=epoch;let request=0,timer;
 async function find(){
  const rev=++request;
  try{
   const leads=await data.queryClients(me,{term:search.value});
   if(!live(stamp,me.id)||rev!==request)return;
   put(list,...leads.map(l=>{
    const links=(l.socials||[]).filter(s=>/^https:\/\/(?:www\.)?(?:t\.me|vk\.com|vk\.ru)\//i.test(s)).slice(0,3).map(s=>{const a=link(s,/t\.me\//i.test(s)?'Telegram':'ВКонтакте');a.classList.add('x-btn');return a});
    const p=phoneKey(l.phones?.[0]||'');if(p){const a=link('https://wa.me/'+p,'WhatsApp');a.classList.add('x-btn');links.push(a)}
    const company=U25.action(l.name,()=>go('clients/'+l.id));company.prepend(U25.clientMark25(l.name));company.append(ico('chev'));
    return h('article',{class:'x-short p-contact-line'},company,h('div',{class:'x-actions'},...links,U25.action('Текст с AI',()=>{aiLead=l;go('ai')},'spark')));
   }),leads.length?null:note('Ничего не найдено. Проверьте название или телефон.'));
  }catch(e){if(live(stamp,me.id)&&rev===request)put(list,note('Не удалось загрузить контакты.'),U25.action('Повторить',find))}
 }
 search.oninput=()=>{clearTimeout(timer);request++;timer=setTimeout(find,260)};
 put(page,intro('Сообщения','Выберите контакт, чтобы открыть мессенджер. Почта доступна на ПК.'),stack(button('Тренажёр возражений',()=>go('trainer'),'btn','shield'),search,list));await find()
}
async function today25(page,me){
 const rows=await U25.day25(me),taskZone=h('div',{});
 if(ctx.me?.id!==me.id)return;
 const extra=[U25.action('Передать клиента',()=>openHandoff(null,{mobile:true}),'send'),U25.action('Набор',()=>go('vacancies'),'users')];
 put(page,taskZone,U25.home25(rows,{me,go,open:l=>go('clients/'+l.id),task:t=>{put(taskZone,taskCard(t,me),U25.action('Закрыть',()=>put(taskZone)));taskZone.scrollIntoView({block:'center'})},extra,notice:U25.notice25(team?.announcement),mobile:true}),!me.onboarded?firstSteps(me):null)
}
function renderNav(route){if(navMobile25(route))return;put($('mobile-nav'),...(ctx.workspace?.mode==='partner'?['today','clients','handoffs','ai','more']:['today','clients','tasks','ai','more']).map(id=>{const b=button(names[id],()=>go(id),'');b.prepend(ico(iconName[id]));b.setAttribute('aria-current',id===route||id==='more'&&!['today','clients','tasks','ai'].includes(route)?'page':'false');return b;}));$('mobile-nav').hidden=!ctx.me;}
function reset(){resetTrainer();closeLink();root.inert=false;resetEntry();U25.clear25();U25.room25(root,null);$('avatar25')?.remove();$('fast25')?.remove();savedScroll25=loaded25=0;epoch++;routeSeq++;clearTimeout(searchTimer);activeWriter?.abort();activeWriter=null;writerDraft=null;dirtyCheck=()=>false;currentHash='#today';Object.assign(clientListState,{term:'',stage:'',view:'all',sort:'recent'});aiLead=null;ctx.me=null;ctx.workspace=null;ctx.team=null;team=null;for(const dlg of document.querySelectorAll('dialog')){dlg.close();dlg.remove();}put(root);$('mobile-nav').hidden=true;$('account-label').textContent='Для вашей команды';window.dispatchEvent(new Event('neelux:account-reset'));}
async function login(existing=false){if(pendingInvite&&!existing)return inviteRegister();reset();await window.NeeluxAppearance.reset();const user=h('input',{name:'username',autocomplete:'username',autocapitalize:'none',spellcheck:'false',required:true,placeholder:'Ваш логин Studio'}),pass=h('input',{name:'password',type:'password',autocomplete:'current-password',required:true}),err=h('p',{class:'m-error',role:'alert'}),show=h('button',{class:'btn ghost',type:'button','aria-label':'Показать пароль'},'Показать');show.onclick=()=>{pass.type=pass.type==='password'?'text':'password';show.textContent=pass.type==='password'?'Показать':'Скрыть';show.setAttribute('aria-label',pass.type==='password'?'Показать пароль':'Скрыть пароль');};
 const submit=h('button',{class:'btn primary m-primary-block',type:'submit'},'Войти в Studio');
 const f=h('form',{},h('img',{class:'m-logo',src:'icons--icon192.png',alt:''}),h('h1',{},'Ваша Studio.\nТеперь с телефона.'),note('Войдите с тем же логином и паролем, что и на компьютере.'),label('Логин',user),label('Пароль',pass),show,err,submit);
 f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;err.textContent='';const landing=requestedPage();try{if(!navigator.onLine)throw Error('Для входа нужен интернет');await cloud.signIn(user.value.trim(),pass.value);pass.value='';if(pendingInvite){await cloud.rpc('partner_invite_claim',{p_token:pendingInvite});pendingInvite='';}history.replaceState(null,'',location.pathname+location.search+landing);await boot();}catch(x){err.textContent=x.message;}finally{submit.disabled=false;}};
 put(root,h('div',{class:'m-login card'},f,!pendingInvite?button('Подать заявку в команду',()=>openTeamRegistration(),'btn m-primary-block m-install'):null,button('Как установить на телефон',()=>help(root,false),'btn ghost m-install')));
}

function teamInviteFromHash() {
 try { return decodeURIComponent(location.hash).match(/^#register(?:\/([a-zа-яё0-9_-]{1,48}))?$/i); }
 catch { return null; }
}

async function openTeamRegistration() {
 const match=teamInviteFromHash();
 if(!match)history.replaceState(null,'',location.pathname+location.search+'#register');
 reset();
 const stamp=epoch;
 await window.NeeluxAppearance.reset();
 if(stamp!==epoch)return;

 const name=h('input',{name:'name',autocomplete:'name',maxlength:100,required:true});
 const username=h('input',{name:'username',autocomplete:'username',autocapitalize:'none',spellcheck:'false',maxlength:32,required:true});
 const password=h('input',{name:'password',type:'password',autocomplete:'new-password',minlength:8,required:true});
 const telegram=h('input',{name:'telegram',placeholder:'@username',autocapitalize:'none',spellcheck:'false',maxlength:64});
 const invite=h('input',{name:'invite',value:(match?.[1]||'').toUpperCase(),placeholder:'Код от того, кто вас пригласил',autocapitalize:'characters',spellcheck:'false',maxlength:48});
 const privacy=h('a',{class:'m-text-link',href:'https://neelux.space/privacy.html',target:'_blank',rel:'noopener noreferrer'},'Политика конфиденциальности');
 const error=h('p',{class:'m-error',role:'alert'});
 const terms=h('p',{class:'m-subtle',role:'status'});
 const checkCode=async code=>{
  const result=await cloud.teamInviteTerms(code);
  if(!result?.valid)throw Error('Код не найден или отключён. Уточните его у пригласившего.');
  return result;
 };
 const preview=button('Проверить код',async()=>{
  const code=invite.value.trim().toUpperCase();
  try{
   const result=code?await checkCode(code):null;
   const message=result?`Ставка по приглашению — ${Number(result.rate).toLocaleString('ru-RU')}%.`:'Введите код из приглашения.';
   if(invite.value.trim().toUpperCase()===code)terms.textContent=message;
  }catch(e){if(invite.value.trim().toUpperCase()===code)terms.textContent=e.message;}
 },'btn ghost');
 invite.oninput=()=>{terms.textContent='';};
 const submit=h('button',{class:'btn primary m-primary-block',type:'submit'},'Отправить заявку');
 const back=button('Уже есть аккаунт — войти',()=>{
  history.replaceState(null,'',location.pathname+location.search);
  return login();
 },'btn ghost m-primary-block m-install');
 const registrationForm=h('form',{},h('img',{class:'m-logo',src:'icons--icon192.png',alt:''}),h('h1',{},'Заявка в команду'),
  note('Создайте аккаунт Studio. Рабочие разделы откроются после одобрения руководителем.'),
  label('Имя и фамилия',name),label('Новый логин Studio',username),note('Латиница, цифры, точка или подчёркивание.'),
  label('Пароль — от 8 символов',password),label('Telegram — по желанию',telegram),
  label('Код приглашения — если есть',invite),preview,terms,error,submit);

 registrationForm.onsubmit=async event=>{
  event.preventDefault();
  if(submit.disabled)return;
  error.textContent='';
  if(!name.value.trim()){error.textContent='Укажите имя';name.focus();return;}
  if(password.value.length<8){error.textContent='Нужно не менее 8 символов';password.focus();return;}
  if(!navigator.onLine){error.textContent='Для отправки заявки нужен интернет.';return;}
  submit.disabled=true;
  back.disabled=true;
  try{
   const code=invite.value.trim().toUpperCase();
   invite.disabled=true;
   const acceptedInvite=code?await checkCode(code):null;
   await cloud.signUp({username:username.value,password:password.value,displayName:name.value,telegram:telegram.value,invite:code});
   password.value='';
   if(stamp!==epoch)return;
   submittedTeamInvite=Boolean(code)&&acceptedInvite?.source!=='partner_bot';
   history.replaceState(null,'',location.pathname+location.search+'#today');
   await boot();
  }catch(e){if(stamp===epoch)error.textContent=e.message;}
  finally{submit.disabled=false;back.disabled=false;invite.disabled=false;}
 };
 put(root,h('article',{class:'card m-login'},registrationForm,back,h('p',{class:'m-privacy'},privacy)));
}

async function inviteRegister(){
 reset();await window.NeeluxAppearance.reset();
 const username=h('input',{autocomplete:'username',autocapitalize:'none',required:true,placeholder:'Латиница, цифры, точка или _'}),name=h('input',{autocomplete:'name',required:true,value:'Влад'}),password=h('input',{type:'password',autocomplete:'new-password',required:true,minlength:8}),err=h('p',{class:'m-error',role:'alert'}),submit=h('button',{class:'btn primary',type:'submit'},'Создать мой аккаунт');
 const f=h('form',{},h('h1',{},'Личный кабинет партнёра'),note('Это персональная ссылка Влада. Выберите свой логин и пароль. Особые условия не передаются сотрудникам.'),label('Как к вам обращаться',name),label('Новый логин Studio',username),label('Пароль — от 8 символов',password),err,submit);
 f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;err.textContent='';try{if(password.value.length<8)throw Error('Нужно не менее 8 символов');await cloud.signUp({username:username.value.trim(),password:password.value,displayName:name.value.trim(),telegram:'',invite:''});password.value='';await cloud.rpc('partner_invite_claim',{p_token:pendingInvite});pendingInvite='';history.replaceState(null,'',location.pathname+'#today');inviteCompleting=true;await boot();}catch(e){err.textContent=e.message+' Если аккаунт уже создан, нажмите «Уже есть аккаунт» и войдите.';}finally{inviteCompleting=false;submit.disabled=false;}};
 put(root,h('article',{class:'card m-login'},f,button('Уже есть аккаунт — войти и подключить',()=>login(true),'btn ghost'),note('После регистрации владелец Studio одобрит доступ. Личный пароль никому сообщать не нужно.')));
}

async function boot(){closeLink();if(pendingInvite&&!inviteCompleting)return inviteRegister();const stamp=++epoch;ctx.me=null;ctx.workspace=null;$('mobile-nav').hidden=true;root.inert=false;put(root,card(h('h1',{},'Открываю Studio…'),note('Проверяю вход.')));try{const me=await cloud.myProfile();if(stamp!==epoch)return;if(!me)return teamInviteFromHash()?openTeamRegistration():login();
 if(me.status==='pending'){put(root,card(h('h1',{},'Заявка на рассмотрении'),note('Аккаунт создан. Руководитель должен одобрить доступ к Studio.'),submittedTeamInvite&&!me.invited_by?note('Код приглашения не привязался. Сообщите руководителю, от кого получили приглашение.'):null,button('Проверить доступ',()=>boot(),'btn primary'),button('Выйти',logout)));return;}
 if(me.status!=='active'){put(root,card(h('h1',{},'Доступ пока ограничен'),note('Обратитесь к руководителю.'),button('Проверить доступ',()=>boot(),'btn primary'),button('Выйти',logout)));return;}
 const workspace=await cloud.rpc('current_workspace');if(stamp!==epoch)return;
 if(workspace?.mode!=='partner'){
  beginVisit(me,'mobile',()=>stamp===epoch);
  const ready=await requireTelegram({me,valid:()=>stamp===epoch,again:boot,
   logout:async()=>{submittedTeamInvite=false;reset();try{await cloud.signOut()}finally{await login()}}});
  if(!ready||stamp!==epoch)return;
 }
 ctx.me=me;ctx.workspace=workspace;
 team=await cloud.teamSettings();if(stamp!==epoch)return;ctx.team=team;if(ctx.workspace.mode!=='partner')bindBriefs(me);await window.NeeluxAppearance.bind(me.id);if(stamp!==epoch)return;enterStudio(me,ctx.workspace);$('account-label').textContent=me.display_name||me.username;renderNav('today');await route();if(stamp===epoch&&ctx.workspace?.mode!=='partner')enterCabinet(me);
 }catch(e){if(stamp!==epoch)return;if(e.code==='auth')return login();put(root,card(h('h1',{},'Не удалось подключиться'),h('p',{class:'m-error'},e.message),note('Вход сохранён. Данные не удалялись.'),button('Повторить',boot,'btn primary'),button('Выйти из этого аккаунта',logout,'btn ghost')));}}
async function logout(){if(!await confirmBox('Выйти из Studio?','Данные в базе останутся. Несохранённые изменения и черновик AI на телефоне будут закрыты. Для повторного входа понадобятся логин и пароль.','Выйти'))return;submittedTeamInvite=false;history.replaceState(null,'',location.pathname+location.search+'#today');reset();await cloud.signOut();await login();}
async function route({force=false}={}){if(!ctx.me)return;const target=location.hash||'#today';if(dirtyCheck()&&(force||target!==currentHash)){if(!await discardChanges()){history.replaceState(null,'',currentHash);return;}}activeWriter?.abort();activeWriter=null;dirtyCheck=()=>false;const me=ctx.me,stamp=epoch,seq=++routeSeq;const raw=location.hash.slice(1)||'today',[name,id]=raw.split('/');const routeName=Object.hasOwn(names,name)?name:'today';const previous=currentHash,prevNav=U25.navKey25($('mobile-nav'));renderNav(routeName);
 if(previous!==target)U25.nav25Motion($('mobile-nav'),prevNav);
 root.setAttribute('aria-busy','true');
 root.inert=true;
 const slow=setTimeout(()=>{if(seq===routeSeq&&live(stamp,me.id))put(root,h('div',{class:'m-skeleton','aria-label':'Загрузка'}),note('Обновляю данные…'))},145);
 const page=h('div',{});
 try{if(ctx.workspace?.mode==='partner'){if(routeName==='more'){put(page,intro('Мой кабинет'),stack(cardLink('Моя команда','Обычная Studio для ваших сотрудников','tasks','users'),cardLink('Данные кабинета','Каталог и пароль','help','sliders'),cardLink('Оформление','Четыре привычные темы','settings','sliders'),button('Выйти',logout,'btn ghost')));}else if(routeName==='settings')await settings(page,me);else await renderPartner(page,({today:'home',tasks:'team',help:'settings'})[routeName]||routeName,{mobile:true,go});}else if(routeName==='decisions'&&me.role==='admin'&&U25.sync25())await U25.decisions25(page,me,go,true);else if(routeName==='messages'&&U25.sync25())await messages25(page,me);else if(['messages','decisions'].includes(routeName))await more(page,me);else if(routeName==='handoffs')await renderHandoffs(page,{mobile:true});else if(routeName==='partnerAdmin')await renderPartnerAdmin(page);else if(routeName==='partnerRates'){const panel=h('section',{});page.append(panel);await renderPartnerCommission(panel);}else if(routeName==='clients'&&id==='due'){clientListState.view='due';await clients(page,me);}else if(routeName==='clients'&&id)await client(page,me,id);else await ({growth,tourney,vacancies:hiring,offers,roster,today,clients,tasks,ai,more,balance,cases,templates,feedback,settings,help,invite,callGuide,trainer})[routeName](page,me);if(!live(stamp,me.id)||seq!==routeSeq)return;if(ctx.workspace?.mode!=='partner')decorate25(page,routeName,id,me);if(!U25.sync25()&&!['today','clients','tasks','ai','more'].includes(routeName))page.prepend(button('Назад в меню',()=>go('more'),'btn ghost m-back'));U25.room25(root,routeName,routeName==='clients'&&id&&id!=='due');put(root,...page.childNodes);root.inert=false;currentHash=location.hash||'#today';dirtyCheck=page._dirtyCheck||(()=>false);activateBriefs(root);const returning=loaded25&&routeName==='clients'&&!id;window.scrollTo({top:returning?savedScroll25:0,behavior:'instant'});if(returning||routeName!=='clients')loaded25=0;root.focus({preventScroll:true});if(previous!==currentHash)U25.move25(root,routeName==='clients'&&id&&id!=='due'?'card':returning?'back':'page');document.title=`${names[routeName]} · Neelux Studio`;}catch(e){if(!live(stamp,me.id)||seq!==routeSeq)return;if(e.code==='auth')return login();put(root,intro(names[routeName]),card(h('h2',{},'Не удалось открыть раздел'),h('p',{class:'m-error'},e.message),note('Данные сохранены. Проверьте интернет и попробуйте ещё раз.'),button('Повторить',route,'btn primary'),button('На сегодня',()=>go('today'),'btn ghost')));}finally{clearTimeout(slow);if(seq===routeSeq){root.inert=false;root.removeAttribute('aria-busy')}}}
async function today(page,me){
 if(U25.sync25())return today25(page,me);
 const [stats,taskRows,reminders]=await data.overview(me);
 put(page,intro(`Здравствуйте, ${(me.display_name||me.username).split(' ')[0]}`,'Всё важное для рабочего дня — на одном экране.',new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long',weekday:'long'})),stack(
  card(row(h('h2',{},'Быстрые действия'),button('Все действия',()=>quickMenu(go,true),'btn ghost')), button('Передать клиента',()=>openHandoff(null,{mobile:true}),'btn primary m-primary-block'),
   cardLink('Вакансии','Найти сотрудников и партнёров','vacancies','users'),
   cardLink('Кому перезвонить',reminders.length?`В подборке: ${reminders.length}`:'Проверить напоминания','clients/due','phone'),
   cardLink('Пригласить друга','Поделиться ссылкой на регистрацию','invite','users')),
  !me.onboarded?firstSteps(me):null,
  team?.announcement?card(h('p',{class:'eyebrow'},'От команды'),h('p',{class:'m-notes'},team.announcement)):null,
  h('div',{class:'m-section-title'},h('h2',{},'Пора связаться'),button('Все клиенты',()=>{clientListState.view='due';go('clients');},'btn ghost')),
  reminders.length?stack(reminders.slice(0,3).map(l=>leadCard(l,{brief:false}))):card(note('Просроченных напоминаний нет. Следующую дату можно поставить в карточке клиента.')),
  h('div',{class:'m-section-title'},h('h2',{},'Мои задачи'),button('Все задачи',()=>go('tasks'),'btn ghost')),
  taskRows.length?stack(taskRows.slice(0,3).map(t=>taskCard(t,me))):card(note('Активных задач нет.')),
  h('div',{class:'m-grid'},h('article',{class:'card m-stat'},h('small',{},'Доступно к выводу'),h('b',{},money(data.balanceOf(stats))),h('small',{},'Ваш реальный баланс')),h('article',{class:'card m-stat'},h('small',{},'За месяц'),h('b',{},money(stats.earned_month)),h('small',{},'Начисления Studio'))),
  cardLink('Баланс и выплаты','Посмотреть начисления и запросы выплат','balance','wallet')));
}
function firstSteps(me){
 const exercise=h('details',{},h('summary',{},'Потренироваться на примере'),
  note('Салон принимает заявки в мессенджере. Спросите, как он записывает клиентов и сколько заявок теряется.'),
  note('Если с записью всё удобно, не предлагайте её замену. Если теряются заявки, предложите автоматизацию и уточните, кому показать пример.'));
 return card(h('h2',{},'Первый день в Studio'),
  h('ol',{},h('li',{},'Откройте карточку клиента и посмотрите разбор Neelux AI.'),
   h('li',{},'Уточните задачу клиента и запишите итог разговора.'),
   h('li',{},'Выберите нужные услуги и передайте заинтересованного клиента.')),exercise,
  button('Понятно, начинаю',async()=>{await data.write(me,`profiles?id=eq.${data.uuid(me.id)}`,'PATCH',{onboarded:true});me.onboarded=true;await route();},'btn ghost'));
}
function guide(me,lead,onOutcome){
 const script=team?.call_script;
 const selected=script?.nodes?.start&&Object.values(script.nodes).every(n=>n.say&&Array.isArray(n.options))?script:CALL_GUIDE;
 const path=['start'],body=h('div',{});
 const outcomes={end_win:['Клиент согласен','call',0],end_callback:['Перезвонить',null,1],end_followup:['Прислать пример',null,2],end_lost:['Отказ','lost',0],end_stop:['Не связываться','lost',0]};
 const vars={name:lead?.name||'',niche:lead?.niche||'',city:lead?.city||'',me:(me.display_name||me.username).split(' ')[0]};
 function draw(){
  const key=path.at(-1),node=selected.nodes[key],outcome=outcomes[key];
  if(outcome){put(body,h('h3',{},outcome[0]),onOutcome?button('Записать в карточку',()=>onOutcome(...outcome),'btn primary'):note('Откройте клиента в Studio, чтобы сохранить реальный звонок.'),button('Начать заново',()=>{path.splice(1);draw();},'btn ghost'));return;}
  put(body,h('h3',{},node.title||'Что сказать'),h('p',{},fillTemplate(node.say,vars)),node.tip?note(node.tip):null,
   h('div',{class:'m-reminder-quick'},node.options.filter(([,id])=>selected.nodes[id]||outcomes[id]).map(([title,id])=>button(title,()=>{path.push(id);draw();},'btn'))),
   path.length>1?button('На шаг назад',()=>{path.pop();draw();},'btn ghost'):null);
 }
 draw();
 return card(body,h('details',{},h('summary',{},'Ответы на возражения'),h('div',{class:'m-reminder-quick'},(selected.objections||[]).filter(([,id])=>selected.nodes[id]).map(([title,id])=>button(title,()=>{path.push(id);draw();},'btn')))));
}
function callGuide(page,me){put(page,intro('Скрипт звонка','Выберите ответ клиента, чтобы увидеть следующую реплику.'),button('Тренажёр возражений',()=>go('trainer'),'btn','shield'),guide(me));}
async function invite(page,me){
 const [people,rewards,commission]=await Promise.all([
  cloud.select('profiles',`invited_by=eq.${data.uuid(me.id)}&select=status`),
  cloud.rpc('staff_reward_progress').catch(()=>null),
  cloud.rpc('worker_commission').catch(()=>null)
 ]);
 const url=me.invite_code?friendInviteLink(me.invite_code):null;
 const bonus=rewards?.bonus ?? team?.referral_bonus;
 put(page,intro('Пригласить друга','Друг откроет ссылку и подаст заявку с телефона.'),stack(card(
  bonus>0?note(`${money(bonus)} за первую подтверждённую сделку друга. Для выплаты нужна своя подтверждённая сделка за последние 30 дней.`):null,
  rewards&&bonus>0?note(rewards.eligible?'Условие по твоей активности выполнено.':'Первый шаг — подтверди свою сделку.'):null,
  url?h('a',{class:'btn primary m-primary-block',href:telegramShareLink(url,'Приглашаю в команду Neelux Studio'),target:'_blank',rel:'noopener noreferrer'},'Поделиться в Telegram'):note('Код приглашения пока недоступен.'),
  url?button('Скопировать приглашение',()=>copy(friendInviteText(me.invite_code,commission?.invite_rate),'Приглашение скопировано'),'btn ghost'):null),
  card(h('h2',{},'Мои приглашения'),note(`В команде: ${people.filter(p=>p.status==='active').length} · На рассмотрении: ${people.filter(p=>p.status==='pending').length}`),
   rewards?note(`Подтверждённые бонусы: ${money(rewards.earned)} · В ожидании: ${rewards.waiting}`):null)));
}
function leadCard(l,{brief=true}={}){
 const open=button('',()=>{if(U25.sync25()){savedScroll25=window.scrollY;loaded25=1}go('clients/'+l.id)},'m-lead-open');open.append(row(h('div',{},h('strong',{},document.documentElement.dataset.studio?U25.clientMark25(l.name):null,l.name),h('small',{},[l.niche,l.city].filter(Boolean).join(' · '))),ico('chev')),
  h('div',{class:'m-lead-badges'},h('span',{class:'m-chip'},STAGES[l.stage]||'Новый'),h('span',{class:'m-chip'},l.website?'Есть сайт':'Сайт не указан'),l.rating!=null?h('span',{class:'m-chip'},'Рейтинг '+l.rating):null),
  ...(!l.remind_at?[]:[h('p',{class:'m-reminder'+(dueLead(l)?' overdue':'')},`${dueLead(l)?'Пора связаться':'Напоминание'} · ${fmt(l.remind_at)}`)]));
 return h('article',{class:'card m-client-card'},open,brief?mobileBrief(l,{compact:true}):null);
}
async function clients(page,me){
 let offset=0,request=0,rows=[];const stamp=epoch;
 const search=h('input',{type:'search',value:clientListState.term,placeholder:'Компания, имя, @профиль или телефон','aria-label':'Поиск клиентов',autocomplete:'off'});
 const stage=h('select',{'aria-label':'Этап клиента'},h('option',{value:''},'Все этапы'),...Object.entries(STAGES).map(([value,name])=>h('option',{value},name)));stage.value=clientListState.stage;
 const sort=h('select',{'aria-label':'Порядок клиентов'},h('option',{value:'recent'},'Недавно обновлённые'),h('option',{value:'reminder'},'Сначала напоминания'));sort.value=clientListState.sort;
 const list=stack(),tabs=h('div',{class:'m-client-tabs','aria-label':'Быстрые фильтры'}),status=h('p',{class:'m-subtle',role:'status'}),next=button('Показать ещё 40 клиентов',()=>load(true),'btn m-primary-block');
 function drawTabs(){put(tabs,...CLIENT_VIEWS.map(([value,title])=>h('button',{class:'btn'+(clientListState.view===value?' active':''),'aria-pressed':String(clientListState.view===value),onclick:()=>{clientListState.view=value;drawTabs();load();}},title)));}
 async function load(append=false){
  const run=++request;next.disabled=true;status.textContent='Ищу клиентов…';list.setAttribute('aria-busy','true');
  try{
   const found=await data.queryClients(me,{...clientListState,offset:append?offset:0});if(!live(stamp,me.id)||run!==request)return;
   rows=append?[...rows,...found]:found;offset=rows.length;
   put(list,...(rows.length?rows.map(l=>leadCard(l)):[card(h('h2',{},'Ничего не найдено'),note(clientListState.view==='due'?'В этой подборке нет просроченных напоминаний.':'Попробуйте другую сферу, телефон или фильтр.'),button('Сбросить поиск и фильтры',()=>{Object.assign(clientListState,{term:'',stage:'',view:'all',sort:'recent'});search.value='';stage.value='';sort.value='recent';drawTabs();load();},'btn'))]));
   next.hidden=found.length<40;status.textContent=`В подборке показано: ${rows.length}`;if(list.isConnected)activateBriefs(root);
  }catch(e){if(run===request&&live(stamp,me.id)){status.textContent='Не удалось обновить список. '+e.message;if(!rows.length)put(list,card(button('Повторить поиск',()=>load(),'btn primary')));}}
  finally{if(run===request){next.disabled=false;list.removeAttribute('aria-busy');}}
 }
 search.oninput=()=>{clientListState.term=search.value;clearTimeout(searchTimer);searchTimer=setTimeout(()=>load(),250);};stage.onchange=()=>{clientListState.stage=stage.value;load();};sort.onchange=()=>{clientListState.sort=sort.value;load();};
 const add=async()=>{const result=await form({title:'Новый клиент',text:'Клиент закрепится за вами. База проверит совпадения.',submit:'Добавить в мою базу',fields:[{name:'name',label:'Название',required:true},{name:'phone',label:'Телефон',type:'tel'},{name:'city',label:'Город'},{name:'niche',label:'Ниша'}],onSubmit:v=>data.addLead(me,v)});if(result&&live(stamp,me.id)){toast(result.reason||'Карточка обработана');await load();}};
 if(U25.sync25()){
  drawTabs();
  const panel=h('details',{class:'p-mobile-filter'},h('summary',{},'Фильтры и авторазбор'),tabs,label('Этап клиента',stage),label('Порядок клиентов',sort),briefToggle());
  const reset=button('Сбросить',()=>{Object.assign(clientListState,{term:'',stage:'',view:'all',sort:'recent'});search.value='';stage.value='';sort.value='recent';drawTabs();load()},'btn ghost');
  const current=h('div',{class:'p-chosen'}),btn=button('Добавить',add,'btn primary','plus');btn.setAttribute('aria-label','Добавить клиента');
  function state(){
   const picked=[clientListState.view==='all'?'':CLIENT_VIEWS.find(([k])=>k===clientListState.view)?.[1],stage.value?stage.selectedOptions[0].textContent:'',sort.value==='recent'?'':'По напоминанию'].filter(Boolean);
   current.hidden=!picked.length&&!search.value;
   put(current,h('span',{},picked.join(' · ')||'Поиск по базе'),reset)
  }
  panel.addEventListener('change',state);tabs.addEventListener('click',state);search.addEventListener('input',state);reset.addEventListener('click',state);
  const title=intro('Мои клиенты');title.append(btn);state();search.placeholder='Компания, телефон или город';
  put(page,title,h('div',{class:'p-find-clients'},search,panel,current,status,list,next));await load();return
 }
 drawTabs();put(page,intro('Мои клиенты','Нажмите на клиента: контакты, разбор Neelux AI и следующий шаг — внутри.'),stack(
  h('div',{class:'m-filter'},label('Найти клиента',search),tabs,h('details',{},h('summary',{},'Этап и порядок'),label('Этап клиента',stage),label('Порядок клиентов',sort))),
  briefToggle(),button('Добавить клиента',add,'btn primary'),status,list,next));await load();
}
async function client(page,me,id){
 const stamp=epoch,l=await data.getLead(me,id);if(!live(stamp,me.id))return;
 const stage=h('select',{},...Object.entries(STAGES).map(([value,name])=>h('option',{value},name)));stage.value=l.stage;
 const notes=h('textarea',{rows:5,value:l.notes||'',placeholder:'Что обсудили, что важно клиенту, какой следующий шаг…'}),reminder=h('input',{type:'datetime-local',value:dateLocal(l.remind_at)}),saveState=h('p',{class:'m-subtle',role:'status'});
 const values=()=>JSON.stringify([stage.value,notes.value,reminder.value]);let baseline=values();const modern=U25.sync25(),draft=modern?U25.draft25(me,l,[stage,notes,reminder]):null;page._dirtyCheck=()=>values()!==baseline;
 const changed=()=>{draft?.remember();saveState._reveal?.();saveState.textContent=page._dirtyCheck()?'Есть несохранённые изменения':'Все изменения сохранены';saveState.classList.toggle('m-unsaved',page._dirtyCheck());};for(const input of [stage,notes,reminder]){input.addEventListener('input',changed);input.addEventListener('change',changed);}
 const save=async()=>{const saved=values();const updated=await data.saveLead(me,l,{stage:stage.value,notes:notes.value,remind_at:reminder.value});if(!live(stamp,me.id))return;l.updated_at=updated.updated_at;baseline=saved;if(!page._dirtyCheck())draft?.clear();else draft?.remember();toast('Изменения сохранены');if(!page._dirtyCheck()){dirtyCheck=()=>false;await route();}else changed();};
 const contacts=h('div',{class:'m-contact-grid'});for(const p of (l.phones||[]).slice(0,2)){const k=phoneKey(p);if(k)contacts.append(h('a',{class:'btn',href:'tel:+'+k},ico('phone'),'Позвонить'),h('a',{class:'btn',href:'https://wa.me/'+k,target:'_blank',rel:'noopener noreferrer'},'WhatsApp'));}
 for(const url of (l.socials||[]).slice(0,5)){const a=link(url,/t\.me/.test(url)?'Telegram':/vk\./.test(url)?'ВКонтакте':'Другой контакт');a.classList.add('btn');contacts.append(a);}
 if(l.website){const a=link(l.website,'Открыть сайт');a.classList.add('btn');contacts.append(a);}
 const write=brief=>{aiLead={...l,_brief:brief?{service:brief.service,angle:brief.angle,question:brief.question}:null};go('ai');};
 const quick=h('div',{class:'m-reminder-quick'},[[1,'Завтра'],[3,'Через 3 дня'],[0,'Убрать']].map(([days,title])=>button(title,()=>{if(!days)reminder.value='';else{const d=new Date();d.setDate(d.getDate()+days);d.setHours(10,0,0,0);reminder.value=dateLocal(d);}changed();},'btn ghost')));
 const recordOutcome=(title,nextStage,days)=>{
  if(!activeLead({stage:stage.value}))return;
  const previous=notes.value.trimEnd();
  const log=`${new Date().toLocaleDateString('ru-RU')} · ${title}`;
  if(previous.length+log.length+1>15000){toast('Сократите заметку, чтобы добавить итог звонка');return;}
  if(nextStage)stage.value=nextStage;
  const next=new Date();next.setDate(next.getDate()+days);next.setHours(10,0,0,0);
  reminder.value=days?(reminder.value&&new Date(reminder.value)>new Date()?reminder.value:dateLocal(next)):'';
  if(!previous.endsWith(log))notes.value=[previous,log].filter(Boolean).join('\n');
  changed();
 };
 const callOutcome=(title,nextStage,days)=>button(title,()=>recordOutcome(title,nextStage,days),'btn');
 const history=stack(),trail=h('details',{},h('summary',{},'История действий'),history);let loaded=false;trail.ontoggle=async()=>{if(!trail.open||loaded)return;put(history,note('Загружаю историю…'));try{const rows=await cloud.select('activity',`user_id=eq.${data.uuid(me.id)}&meta->>lead=eq.${data.uuid(id)}&select=kind,meta,created_at&order=created_at.desc&limit=40`);if(!live(stamp,me.id))return;put(history,...(rows.length?rows.map(r=>h('div',{},h('b',{},({touch:'Контакт с клиентом',lead_update:'Карточка обновлена',stage:'Этап изменён',deal:'Клиент передан'}[r.kind]||'Действие')),note(fmt(r.created_at)))):[note('Записей пока нет.')]));loaded=true;}catch(e){put(history,note(e.message));}};
 put(page,button('Назад к клиентам',()=>go('clients'),'btn ghost m-back'),intro(l.name,[l.niche,l.city].filter(Boolean).join(' · ')),stack(
  card(h('p',{class:'eyebrow'},'1 · Связаться'),contacts.childNodes.length?contacts:note('Контакты пока не указаны.'),l.address?note(l.address):null),
  coachPanel(()=>({lead:l,niche:l.niche,myName:me.display_name})),managerHelp(l,me),
  activeLead(l)?h('details',{class:'card'},h('summary',{},'Скрипт звонка'),guide(me,l,(...result)=>{recordOutcome(...result);saveState.scrollIntoView({block:'center'}); })):null,
  card(h('h2',{},'Клиент готов к следующему шагу?'),note('Передайте сразу несколько направлений: сайт, продвижение, автоматизация или мерч.'),button('Передать клиента',()=>{if(modern&&page._dirtyCheck()){toast('Сохраните изменения перед передачей');return}return openHandoff(l,{mobile:true})},'btn primary m-primary-block')),
  card(h('p',{class:'eyebrow'},'2 · Понять задачу'),mobileBrief(l,{onWrite:write}),leadOffers(l)),
  card(h('p',{class:'eyebrow'},'3 · Зафиксировать следующий шаг'),h('div',{class:'m-detail'},
   activeLead(l)?h('section',{},h('h2',{},'Как прошёл звонок?'),h('div',{class:'m-reminder-quick'},callOutcome('Не ответил',null,1),callOutcome('Перезвонить',null,1),callOutcome('Заинтересован','replied',1),callOutcome('Отказ','lost',0))):null,
   label('Этап',stage),label('Заметки и договорённости',notes),label('Напомнить',reminder),quick,note('Проверьте этап и дату, затем нажмите «Сохранить изменения». Напоминание появится в разделе «Сегодня».'),h('div',{class:'m-save-area'},saveState,button('Сохранить изменения',save,'btn primary m-primary-block')))),card(trail)));
 if(modern){
  const block=page.lastElementChild,[contact,...parts]=[...block.children],hist=parts.pop(),next=parts.pop(),offer=parts.pop(),transfer=parts.pop(),save=next.querySelector('.m-save-area');
  const main=stack(offer.querySelector('.m-client-brief')?.summary25,...parts,next),dataPanel=stack(contact),proposal=stack(offer,transfer);
  const links=contact.querySelector('.m-contact-grid');
  const heading25=page.querySelector('h1');heading25?.prepend(U25.clientMark25(l.name));
  const summary=h('div',{class:'x-context'},h('b',{},[STAGES[l.stage],l.remind_at?fmt(l.remind_at):'',me.display_name].filter(Boolean).join(' · ')),h('p',{},l.notes?.trim().split('\n').at(-1)||''));
  save.classList.add('x-save');save.hidden=!page._dirtyCheck();saveState._reveal=()=>{save.hidden=!page._dirtyCheck()};
  put(block,summary,links,...U25.panels25([['next','Контакт',main],['log','История',hist,()=>{trail.open=true}],['info','Данные',dataPanel],['offer','Предложение и AI',proposal]]),save);
  contact.prepend(h('p',{},[l.name,l.niche,l.city].filter(Boolean).join(' · ')));contact.querySelector('.eyebrow')?.remove();
  if(page._dirtyCheck())changed();
 }
}

function taskCard(t,me){const overdue=t.status==='open'&&t.due_at&&new Date(t.due_at)<Date.now();return card(h('strong',{},t.title),t.body?h('p',{class:'m-notes'},t.body):null,h('p',{class:'m-task-status'+(overdue?' overdue':'')},t.due_at?`${overdue?'Просрочено · ':''}${fmt(t.due_at)}`:'Без срока'),h('div',{class:'m-task-actions'},button(t.status==='open'?'Выполнить задачу':'Вернуть в работу',async()=>{if(!await confirmBox(t.status==='open'?'Задача выполнена?':'Вернуть задачу?',t.title,t.status==='open'?'Да, выполнена':'Вернуть'))return;await data.taskStatus(me,t);toast('Статус сохранён');await route();},'btn'+(t.status==='open'?' primary':''))));}
async function tasks(page,me){
 let status='open',sequence=0;const stamp=epoch,body=stack(),tabs=h('div',{class:'m-task-tabs','aria-label':'Какие задачи показать'});
 function drawTabs(){put(tabs,...[['open','Активные'],['done','Выполненные']].map(([value,title])=>h('button',{class:'btn','aria-pressed':String(status===value),onclick:()=>{status=value;drawTabs();draw();}},title)));}
 async function draw(){const n=++sequence;put(body,note('Обновляю задачи…'));try{const rows=await data.taskList(me,status);if(!live(stamp,me.id)||n!==sequence)return;if(U25.sync25()&&rows.length){U25.organizeTasks25(body,rows,t=>taskCard(t,me));return}put(body,...(rows.length?rows.map(t=>taskCard(t,me)):[card(h('h2',{},status==='open'?'Всё выполнено':'Здесь будут завершённые задачи'),note(status==='open'?'Новых поручений нет. Можно добавить своё дело кнопкой выше.':'После выполнения задача переместится сюда.'))]));}catch(e){if(live(stamp,me.id)&&n===sequence)put(body,card(note(e.message),button('Повторить загрузку',draw,'btn')));}}
 drawTabs();put(page,intro('Мои задачи','Откройте поручение, выполните его и подтвердите готовность.'),stack(tabs,button('Добавить свою задачу',async()=>{const r=await form({title:'Своя задача',text:'Задача будет доступна вам и на компьютере.',submit:'Сохранить задачу',fields:[{name:'title',label:'Что сделать',required:true},{name:'body',label:'Подробности',type:'textarea'},{name:'due',label:'Срок',type:'datetime-local'}],onSubmit:v=>data.createTask(me,v)});if(r&&live(stamp,me.id)){toast('Задача создана');status='open';drawTabs();await draw();}},'btn primary'),body));await draw();
}

async function balance(page,me){
 const [[stats,earnings,payouts],commission]=await Promise.all([data.moneyData(me),cloud.rpc('worker_commission').catch(()=>null)]),available=data.balanceOf(stats);
 const request=button('Запросить выплату',async()=>{
  const r=await form({title:'Запрос выплаты',text:`Доступно ${money(available)}. Минимум ${money(team?.min_payout||500)}.`,submit:'Отправить запрос',fields:[{name:'amount',label:'Сумма, ₽',type:'number',min:team?.min_payout||500,value:Math.floor(available),required:true},{name:'details',label:'Телефон СБП или карта и банк',required:true}],onSubmit:v=>data.requestPayout(me,team||{},v)});
  if(r){toast('Запрос сохранён');await route();}
 },'btn primary');
 request.disabled=available<(team?.min_payout||500);request.title=request.disabled?'Для запроса нужно накопить минимальную сумму':'';
 const kind={deal:'За сделку',payout:'Выплата',adjust:'Корректировка',bonus:'Бонус',prize:'Премия',leader:'Команда',referral:'За приглашение',reversal:'Отмена'};
 const earned=earnings.map(e=>h('article',{},row(h('div',{},h('b',{},e.note||kind[e.kind]||'Начисление'),h('small',{class:'m-date'},fmt(e.created_at))),h('strong',{class:Number(e.amount)>0?'m-positive':'m-negative'},money(e.amount)))));
 const paid=payouts.map(p=>h('article',{},row(h('strong',{},money(p.amount)),h('span',{class:'m-chip'},({pending:'Ожидает',paid:'Выплачено',rejected:'Отклонено'}[p.status]||p.status))),note(fmt(p.created_at)),p.admin_comment?h('p',{},p.admin_comment):null));
 put(page,intro('Мой баланс','Начисления и выплаты из действующей Studio.'),stack(
  h('article',{class:'card m-stat m-money'},h('small',{},'Доступно к выводу'),h('b',{},money(available)),note(`В обработке: ${money(stats.pending_payout)} · За месяц: ${money(stats.earned_month)}`),commission?.rate!=null?note(`Ваша ставка за сделку — ${Number(commission.rate).toLocaleString('ru-RU')}%.`):null),request,note(request.disabled?`Запрос станет доступен от ${money(team?.min_payout||500)}. Уже ожидающие суммы учитываются отдельно.`:'После отправки руководитель увидит ваш запрос. Его состояние появится ниже.'),
  estimator(commission?.rate,stats.earned_month),card(h('h2',{},'Последние начисления'),earned.length?h('div',{class:'m-list'},earned):empty('Начислений пока нет.')),
  card(h('h2',{},'Запросы выплат'),paid.length?h('div',{class:'m-list'},paid):empty('Запросов пока нет.'))
 ));
}
async function ai(page,me){
 const chosen=aiLead;aiLead=null;
 if(chosen)writerDraft={source:chosen,task:'first',channel:'Авто',name:chosen.name,niche:chosen.niche,context:chosen._brief?'Идеи предыдущего разбора — гипотезы для уточнения, не подтверждённые потребности: '+JSON.stringify(chosen._brief):'',outputs:[]};
 if(!writerDraft)writerDraft={source:null,task:'first',channel:'Авто',name:'',niche:'',context:'',outputs:[]};
 const draft=writerDraft,stamp=epoch;let source=draft.source;
 const task=h('select',{},...[['first','Первое сообщение'],['reply','Ответ клиенту'],['offer','Предложение услуги'],['call','Скрипт звонка'],['custom','Свой запрос']].map(([v,l])=>h('option',{value:v},l)));task.value=draft.task;
 const channel=h('select',{},...[['Авто','Определить по клиенту'],['tg','Telegram'],['wa','WhatsApp'],['vk','ВКонтакте'],['plain','Без форматирования']].map(([v,l])=>h('option',{value:v},l)));channel.value=draft.channel;
 const name=h('input',{value:draft.name,placeholder:'Например: барбершоп «…»'}),niche=h('input',{value:draft.niche}),context=h('textarea',{rows:5,value:draft.context,placeholder:'Вставьте сообщение клиента. Что нужно ответить или предложить?'});
 name.readOnly=niche.readOnly=!!source;
 const results=stack(),status=h('p',{class:'m-ai-notice',role:'status'}),selectedNote=note(source?'Используются данные выбранного клиента из вашей базы.':'Выберите клиента из базы или введите название и нишу вручную.');
 const choice=h('select',{'aria-label':'Клиент из моей базы'},h('option',{value:''},'Ввести вручную'));if(source)choice.append(h('option',{value:source.id},source.name));choice.value=source?.id||'';
 let available=source?[source]:[];
 data.queryClients(me).then(rows=>{if(!live(stamp,me.id)||draft!==writerDraft)return;available=[...new Map([...available,...rows].map(l=>[l.id,l])).values()];const selected=choice.value;put(choice,h('option',{value:''},'Ввести вручную'),...available.map(l=>h('option',{value:l.id},l.name)));choice.value=selected;}).catch(()=>{selectedNote.textContent='Не удалось загрузить список клиентов. Можно ввести данные вручную или открыть AI из карточки.';});
 const suggestion=h('p',{class:'nx-sub nx-pre'}),product=h('select',{'aria-label':'Что предлагаем'},h('option',{value:''},'Подобрать автоматически'),catalog.filter(p=>!p.hidden).map(p=>h('option',{value:p.name},p.name)));product.value=draft.service||'';product.onchange=()=>{const p=catalog.find(x=>x.name===product.value);suggestion.textContent=p?quote(p):'';draft.service=product.value;};product.onchange();
 const remember=()=>{Object.assign(draft,{source,task:task.value,channel:channel.value,name:name.value,niche:niche.value,context:context.value});};for(const e of [task,channel,name,niche,context]){e.addEventListener('input',remember);e.addEventListener('change',remember);}
 choice.onchange=()=>{source=available.find(l=>l.id===choice.value)||null;name.value=source?.name||'';niche.value=source?.niche||'';name.readOnly=niche.readOnly=!!source;selectedNote.textContent=source?'Используются данные выбранного клиента из вашей базы.':'Укажите название, нишу и контекст вручную.';remember();};
 const coach=coachPanel(()=>({lead:source,niche:niche.value,context:context.value,myName:me.display_name,service:product.value}));for(const e of [product,choice,niche,context]){e.addEventListener('change',coach.refresh);e.addEventListener('input',coach.refresh);}
 const showOutputs=()=>put(results,...draft.outputs.map((v,i)=>{const output=h('textarea',{class:'m-answer',value:v,'aria-label':`Вариант ${i+1}`});output.oninput=()=>{draft.outputs[i]=output.value;};return card(h('h2',{},`Вариант ${i+1}`),note('Можно отредактировать текст перед копированием.'),output,button('Копировать',async()=>{await navigator.clipboard.writeText(output.value);toast('Текст скопирован');},'btn primary m-primary-block'));}));showOutputs();
 const cancel=button('Остановить подготовку',()=>activeWriter?.abort(),'btn ghost m-primary-block');cancel.hidden=true;
 const generate=button('Подготовить текст',async()=>{
  remember();const controller=new AbortController();activeWriter=controller;status.textContent='Neelux AI готовит ответ…';cancel.hidden=false;for(const field of [choice,task,channel,name,niche,context,product])field.disabled=true;
  try{
   await data.guard(me);const lead=source||{name:name.value,niche:niche.value};if(!lead.name?.trim())throw Error('Выберите клиента или укажите название.');
   const facts=factsOf(lead),studio=studioOf(team),selected=detectChannel({selected:channel.value,lead});
   const r=await cloud.ai('AI_WRITE',{task:task.value==='call'?'custom':task.value,tone:'Дружелюбно',channel:selected,client:lead.name,niche:lead.niche,city:lead.city,service:product.value,facts,context:(task.value==='call'?'Подготовь разговорный скрипт звонка: начало, выяснение потребности, предложение и следующий шаг. ':'')+context.value,myName:me.display_name?.split(' ')[0],length:'Сбалансированно',caseMode:'Авто по нише',allowReserve:true,studio:{about:studio.about}},{},{expectedUser:me.id,signal:controller.signal});
   if(!live(stamp,me.id)||controller.signal.aborted||!root.querySelector('#m-ai-form'))return;
   const valid=finalize(r.variants,{facts,studio,task:task.value,extra:context.value+'\n'+JSON.stringify(r.strategy?.case||{})+'\n'+JSON.stringify(r.approvedFacts||[])});if(!valid.variants.length)throw Error('Ответ не прошёл проверку фактов. Повторите запрос.');
   status.textContent=r.notice||'Ответ готов. Проверьте факты и скопируйте подходящий вариант.';draft.outputs=valid.variants.map(v=>['vk','plain'].includes(selected)?formatMessage(v,selected).plain:v);showOutputs();
  }catch(e){if(!live(stamp,me.id))return;status.textContent=controller.signal.aborted?'Подготовка остановлена. Предыдущий текст сохранён.':String(e.message).startsWith('NEELUX AI')?e.message:'NEELUX AI: '+e.message;}
  finally{cancel.hidden=true;for(const field of [choice,task,channel,name,niche,context,product])field.disabled=false;if(activeWriter===controller)activeWriter=null;}
 },'btn primary m-primary-block','spark');
 put(page,intro('Neelux AI','1. Выберите клиента. 2. Укажите задачу. 3. Проверьте и скопируйте текст.'),stack(card(h('div',{id:'m-ai-form'},label('Клиент из моей базы',choice),selectedNote,label('Клиент',name),label('Ниша',niche),label('Что подготовить',task),label('Мессенджер',channel),label('Что предлагаем',product),suggestion,button('Услуги и цены',()=>go('offers'),'btn ghost'),label('Контекст и пожелания',context),coach,generate,cancel,status)),results,
  card(note('AI ничего не отправляет клиенту сам. Черновик остаётся в памяти этого сеанса, пока вы не выйдете из аккаунта.'),button('Очистить черновик',async()=>{if(!await confirmBox('Очистить черновик?','Введённый контекст и подготовленные варианты будут убраны с этого телефона. База клиента не изменится.','Очистить'))return;writerDraft=null;await route();},'btn ghost'))));
}

async function cases(page){let items=CASES,warning='';try{items=approvedCases(await cloud.select('neelux_current_knowledge','select=*&limit=1000'));}catch{warning='Не удалось обновить каталог. Ниже сохранённые кейсы Studio.';}put(page,intro('Кейсы студии','Примеры работ по сферам.'),warning?note(warning):null,h('div',{class:'m-cases'},items.map(c=>card(c.image?h('img',{src:'shared--'+c.image.replaceAll('/','--'),alt:c.name,loading:'lazy',width:600,height:340}):null,h('p',{class:'eyebrow'},SECTORS[c.sector]||'Проект'),h('h2',{},c.name),h('p',{},c.summary),h('div',{class:'actions'},link(c.url,'Посмотреть сайт'),button('Скопировать кейс',async()=>{await navigator.clipboard.writeText(`Проект Neelux Studio — ${c.name}\n${c.summary}\n${c.url}`);toast('Кейс скопирован');},'btn'))))));}
async function templates(page){const list=await cloud.select('templates','select=id,title,body,category,niches&order=uses.desc,created_at.desc&limit=100');put(page,intro('Шаблоны','Общие и ваши личные тексты Studio.'),stack(...(list.length?list.map(t=>card(h('details',{},h('summary',{},t.title),note([t.category,t.niches].filter(Boolean).join(' · ')),h('p',{class:'m-notes'},t.body),button('Копировать текст',async()=>{await navigator.clipboard.writeText(t.body);toast('Шаблон скопирован');},'btn')))):[card(note('Шаблонов пока нет. Подготовьте текст в Neelux AI.'))])));}
async function feedback(page,me){const rows=await cloud.select('staff_warnings',`user_id=eq.${data.uuid(me.id)}&select=*&order=created_at.desc&limit=100`);put(page,intro('Обратная связь','Замечания, договорённости и ваши пояснения.'),stack(...(rows.length?rows.map(w=>card(row(h('h2',{},w.kind==='warning'?'Выговор':'Замечание'),h('span',{class:'m-chip'},({active:'В работе',closed:'Закрыто',revoked:'Отменено'}[w.status]||w.status))),h('p',{class:'m-notes'},w.reason),h('b',{},'Что исправить'),h('p',{class:'m-notes'},w.expected_action),w.due_at?note('Срок: '+fmt(w.due_at)):null,note(w.acknowledged_at?'Вы ознакомились '+fmt(w.acknowledged_at):'Вы ещё не подтвердили ознакомление'),h('div',{class:'actions'},!w.acknowledged_at?button('Я ознакомился',async()=>{await data.rpc(me,'staff_warning_respond',{p_id:w.id,p_action:'acknowledge',p_note:''});toast('Ознакомление сохранено');await route();},'btn'):null,w.status==='active'?button('Ответить / оспорить',async()=>{const r=await form({title:'Ваше пояснение',fields:[{name:'note',label:'Что хотите пояснить',type:'textarea',required:true}],onSubmit:v=>data.rpc(me,'staff_warning_respond',{p_id:w.id,p_action:'reply',p_note:v.note})});if(r){toast('Пояснение сохранено');await route();}},'btn primary'):null),feedbackHistory(w))):[card(note('Записей нет.'))])));}
function feedbackHistory(w){const box=stack(),details=h('details',{},h('summary',{},'История'),box);let loaded=false;details.ontoggle=async()=>{if(!details.open||loaded)return;try{const rows=await cloud.select('staff_warning_events',`warning_id=eq.${data.uuid(w.id)}&select=kind,note,created_at&order=created_at.asc,id.asc`);put(box,...rows.map(e=>h('div',{},h('b',{},({issued:'Создано',acknowledged:'Ознакомление',reply:'Пояснение',closed:'Закрыто',revoked:'Отменено'}[e.kind]||'Изменение')),note(fmt(e.created_at)),e.note?h('p',{class:'m-notes'},e.note):null)));loaded=true;}catch(e){put(box,note(e.message));}};return details;}
async function settings(page,me){const A=window.NeeluxAppearance,p=A.get(),choices=h('fieldset',{class:'m-theme-choices'},h('legend',{},'Цветовая тема'));for(const t of A.presets){const input=h('input',{type:'radio',name:'appearance',value:t.id});input.checked=t.id===p.theme;input.onchange=async()=>{try{await A.set({theme:t.id});toast('Тема сохранена для вашего аккаунта на телефоне');}catch(e){toast(e.message);}};choices.append(h('label',{},input,t.name));}
 const check=(text,field,initial,make)=>{const input=h('input',{type:'checkbox'});input.checked=initial;input.onchange=async()=>{try{await A.set(make(input.checked));}catch(e){toast(e.message);}};return h('label',{class:'m-check'},input,text);};put(page,intro('Оформление','Те же четыре темы, что и на компьютере.'),card(choices,check('Уменьшить анимации','motion',p.motion==='reduced',v=>({motion:v?'reduced':'auto'})),check('Уменьшить прозрачность','solid',p.solid,v=>({solid:v})),note('Выбор сохраняется отдельно для вашего аккаунта на этом устройстве.')));}
async function more(page,me){
 put(page,intro('Моё пространство',me.display_name||me.username),stack(
  h('h2',{class:'m-menu-group'},'Команда'),cardLink('План и ставка','Смены и повышение процента','growth','flag'),cardLink('Турниры','Билеты, места и призы','tourney','medal'),cardLink('Вакансии','Тексты и контакты по двум направлениям','vacancies','users'),me.role==='admin'?cardLink('Люди и дисциплина','Регистрация, задачи и выговоры','roster','users'):null,cardLink('Услуги и цены','Прайс, состав и пакеты','offers','folder'),
  h('h2',{class:'m-menu-group'},'Для работы с клиентами'),
  cardLink('Передачи клиентов','Несколько услуг, получатели и состояния заявок','handoffs','send'),
  cardLink('Тренажёр возражений','Учебный диалог с Neelux AI и разбор ответа','trainer','shield'),
  cardLink('Скрипт звонка','Готовые реплики и ответы на возражения','callGuide','phone'),
  cardLink('Пригласить друга','Ссылка и прогресс приглашений','invite','users'),
  me.role==='admin'?cardLink('Кабинет Влада','Личное приглашение и каталог партнёра','partnerAdmin','users'):null,
  me.role==='admin'?cardLink('Партнёры','Ставки и коды приглашения','partnerRates','users'):null,
  cardLink('Кейсы студии','Найдите пример по сфере клиента и скопируйте ссылку','cases','folder'),
  cardLink('Шаблоны сообщений','Выберите готовый текст и адаптируйте под разговор','templates','template'),
  h('h2',{class:'m-menu-group'},'Моя работа и деньги'),
  cardLink('Баланс и выплаты','Посмотрите реальные начисления и статус запросов','balance','wallet'),
  cardLink('Обратная связь','Ознакомьтесь с договорённостями и оставьте пояснение','feedback','chat'),
  h('h2',{class:'m-menu-group'},'Моё приложение'),
  cardLink('Оформление','Четыре темы, прозрачность и плавность анимаций','settings','sun'),
  cardLink('Установка и помощь','Установка на телефон, Telegram и обновления','help','info'),
  button('Выйти из аккаунта',logout,'btn ghost')));
}

async function help(page,me){const content=stack(card(h('h2',{},'Установить на iPhone'),h('p',{},'Откройте эту страницу в Safari → «Поделиться» → «На экран Домой». Если есть переключатель «Открывать как веб-приложение», включите его.')),card(h('h2',{},'Установить на Android'),h('p',{},'Откройте страницу в Chrome → меню ⋮ → «Установить приложение» или «Добавить на главный экран».'),installPrompt?button('Установить Neelux',async()=>{await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;},'btn primary'):null),card(h('h2',{},'Уведомления через Telegram'),note(me?'Telegram привязан. В боте можно управлять уведомлениями о задачах, клиентах и выплатах.':'Привяжите Telegram при входе в Studio.'),me?link('https://t.me/workneelux_bot','Открыть рабочий бот'):null),card(h('h2',{},'Что доступно на телефоне'),note('Клиенты, заметки и напоминания, задачи, Neelux AI, кейсы, шаблоны, баланс и обратная связь работают с общей базой.'),note('Сборщики, локальные файлы проектов и автоматизация встроенных WhatsApp/VK остаются в компьютерной Studio. Контакты на телефоне открываются отдельными приложениями.')),card(h('h2',{},'Связь и обновления'),note('Для рабочих данных нужен интернет. Без сети открывается только оболочка; отправка изменений не ставится в скрытую очередь.'),registration?.waiting?button('Установить готовое обновление',()=>{updating=true;registration.waiting.postMessage({type:'ACTIVATE_UPDATE'});},'btn primary'):null,link('https://neelux.space/privacy.html','Политика конфиденциальности'),note('Мобильная версия '+NEELUX_MOBILE_CONFIG.version)));put(page,intro('Установка и помощь'),content);if(!me)page.append(button('Вернуться ко входу',login,'btn ghost'));}
$('refresh').onclick=()=>ctx.me?.status==='active'?route({force:true}):boot();window.addEventListener('hashchange',()=>{if(ctx.me?.status==='active')route();});
window.NeeluxConfirmReload=()=>{dirtyCheck=()=>false};
window.NeeluxApplyUpdate=async reg=>{if(!reg.waiting)return;if(!await confirmBox('Обновить Studio?','Сохранённые данные останутся в базе. Несохранённые изменения и черновик AI на этом телефоне будут закрыты.','Обновить'))return;dirtyCheck=()=>false;updating=true;reg.waiting.postMessage({type:'ACTIVATE_UPDATE'});};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;});
function network(){const offline=!navigator.onLine;$('offline').hidden=!offline;if(!offline&&ctx.me&&!dirtyCheck())route();}
window.addEventListener('online',network);window.addEventListener('offline',network);network();
let resume=0;document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ctx.me&&Date.now()-resume>30000&&!dirtyCheck()&&!activeWriter){resume=Date.now();boot();}});
window.addEventListener('beforeunload',e=>{if(dirtyCheck()){e.preventDefault();e.returnValue='';}});
chrome.storage.onChanged.addListener(ch=>{if(!ch.auth)return;const before=ch.auth.oldValue?.user?.id,after=ch.auth.newValue?.user?.id;if((ctx.me||linking())&&(before!==after||!after)){reset();if(after)boot();else login();}});
let refreshing=false;if('serviceWorker'in navigator){navigator.serviceWorker.register('sw.js',{scope:'./'}).then(r=>{registration=r;}).catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(refreshing||!updating)return;refreshing=true;location.reload();});}
boot();
