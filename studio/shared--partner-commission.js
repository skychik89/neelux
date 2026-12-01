import * as cloud from './shared--cloud.js';
import {button, copy, ctx, form, h, put, toast} from './shared--ui.js';

const formatRate = rate => `${Number(rate).toLocaleString('ru-RU')}%`;
export const teamInviteLink = code => `https://neelux.space/studio/#register/${encodeURIComponent(code)}`;
const botInviteLink = code => `https://t.me/workneelux_bot?start=invite_${encodeURIComponent(code)}`;
export const friendInviteLink = botInviteLink;
export function friendInviteText(code, rate) {
 const terms=rate==null?'Условия по ссылке.':`Ставка по моему коду — ${formatRate(rate)} с подтверждённой сделки.`;
 return `Привет! В Neelux Studio ищем людей, которым интересно общаться с бизнесом и находить клиентов. Даём обучение, скрипты и подсказки для звонков. ${terms}\n\nПодать заявку с телефона: ${botInviteLink(code)}`;
}
export const telegramShareLink = (url,text='') => `https://t.me/share/url?${new URLSearchParams({url,text})}`;

export async function renderPartnerCodes(container, person, {admin=false}={}) {
 const actor=ctx.me?.id;
 const codes=await cloud.rpc('partner_codes',{p_partner:person.id});
 if(ctx.me?.id!==actor)return;
 const mutate=async (action,values)=>{
  if(ctx.me?.id!==actor||await cloud.userId()!==actor)throw Error('Аккаунт изменился');
  await cloud.rpc(action,values);
  await renderPartnerCodes(container,person,{admin});
 };
 put(container,
  codes.length?codes.map(item=>h('article',{class:'card'},h('b',{},item.label),
   h('p',{class:'muted'},`${item.code} · ${item.active?'Активен':'Отключён'} · ${item.approved} из ${item.registrations} одобрены`),
   h('div',{class:'actions'},
    item.active?button('Ссылка Studio',()=>copy(teamInviteLink(item.code),'Ссылка скопирована'),'btn'):null,
    item.active?button('Ссылка на бота',()=>copy(botInviteLink(item.code),'Ссылка скопирована'),'btn'):null,
    admin?button(item.active?'Отключить':'Включить',()=>mutate('partner_code_set',{p_code:item.code,p_active:!item.active}),'btn ghost'):null)))
  :h('p',{class:'muted'},'Дополнительных кодов пока нет.'),
  admin&&person.active?button('Создать код',()=>form({title:'Новый код приглашения',fields:[{name:'label',label:'Где используется',placeholder:'Например, Telegram-канал',required:true}],
   onSubmit:v=>mutate('partner_code_add',{p_partner:person.id,p_label:v.label})}),'btn primary'):null);
}

export async function renderPartnerCommission(root) {
 const actor = ctx.me?.id;
 if (ctx.me?.role !== 'admin') throw Error('Раздел доступен администратору');
 const settings = await cloud.rpc('partner_commissions_list');
 if (ctx.me?.id !== actor) return;
 const partners = settings.people.filter(person => person.partner);
 const candidates = settings.people.filter(person => person.active && !person.partner);
 const save = async (id, rate) => {
  if (ctx.me?.id !== actor || await cloud.userId() !== actor) throw Error('Аккаунт изменился');
  await cloud.rpc('partner_commission_save',{p_partner:id,p_rate:rate});
  toast('Настройка сохранена');
  await renderPartnerCommission(root);
 };
 const add = async () => {
  await form({title:'Добавить партнёра',text:'Выбери действующий аккаунт. Его обычный код станет приглашением для сотрудников партнёра.',fields:[
   {name:'person',label:'Аккаунт',type:'select',required:true,options:[{value:'',label:'Выбери аккаунт'},...candidates.map(person=>({value:person.id,label:`${person.name} · ${person.username}`}))]},
   {name:'rate',label:'Процент сотруднику',type:'number',step:'0.01',min:0,value:settings.base_rate,required:true}
  ],onSubmit:values=>save(values.person,Number(values.rate))});
 };
 const edit = async person => {
  await form({title:`Ставка для приглашённых от ${person.name}`,text:'Ставка применяется при подтверждении будущих сделок. Вручную назначенная личная ставка сотрудника имеет приоритет.',fields:[
   {name:'rate',label:'Процент сотруднику',type:'number',step:'0.01',min:0,value:person.rate??settings.base_rate,required:true}
  ],onSubmit:values=>save(person.id,Number(values.rate))});
 };
 put(root,h('div',{class:'heading'},h('div',{},h('h1',{},'Партнёры'),h('p',{},`Базовая ставка сотрудника — ${formatRate(settings.base_rate)}. Здесь можно задать свою ставку для людей, пришедших по коду партнёра.`)),
  candidates.length ? button('Добавить партнёра',add,'btn primary','plus') : null),
  partners.length ? h('div',{class:'handoff-list'},partners.map(person=>{
   const codeList=h('div',{class:'handoff-list'});
   const codes=h('details',{},h('summary',{},'Дополнительные коды'),codeList);
   codes.ontoggle=()=>{if(codes.open)renderPartnerCodes(codeList,person,{admin:true}).catch(e=>put(codeList,h('p',{role:'alert'},e.message)));};
   return h('article',{class:'card'},
   h('h2',{},person.name),h('p',{class:'muted'},`${person.username} · Приглашённых: ${person.registrations}${person.active?'':' · Аккаунт неактивен'}`),
   h('p',{},person.rate==null?`Базовая ставка · ${formatRate(settings.base_rate)}`:`Ставка для приглашённых · ${formatRate(person.rate)}`),
   person.invite_code?h('p',{},'Код приглашения ',h('b',{},person.invite_code)):null,
   h('div',{class:'actions'},person.active?button('Изменить ставку',()=>edit(person),'btn primary'):null,
    person.active&&person.invite_code?button('Скопировать ссылку',()=>copy(teamInviteLink(person.invite_code),'Ссылка скопирована'),'btn'):null,
    person.rate!=null?button('Вернуть базовую ставку',()=>form({title:'Вернуть базовую ставку?',text:`При подтверждении сделок будет применяться базовая ставка ${formatRate(settings.base_rate)}, если у сотрудника нет личной ставки или надбавки.`,submit:'Вернуть базовую ставку',onSubmit:()=>save(person.id,null)}),'btn ghost'):null),codes);
  }))
   : h('article',{class:'card'},h('p',{},'Добавь партнёра из действующих аккаунтов Studio.')));
}
