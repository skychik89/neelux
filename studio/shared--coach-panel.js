import {h,put} from './shared--ui.js';
import {api} from './shared--cloud.js';
import {estimate,advice,identity} from './shared--coach26.js';
export function coachPanel(get) {
 const label=h('summary',{}),body=h('div',{class:'coach-body'}),box=h('details',{class:'nx-coach'},label,body);
 box.refresh=()=>{
  const input=get(),v=estimate(input),i=identity(input);
  label.textContent='Подсказка AI · '+(v.budget?(v.official?'':'≈ ')+v.budget:'Что спросить');
  put(body,h('strong',{},v.title),h('small',{},(v.official?'По прайсу. ':v.budget?'Предварительная оценка для сотрудника. ':'')+v.detail),h('b',{},v.ask),h('span',{},advice(input)),h('small',{},[i.author?'Отправитель · '+i.author:'От команды студии',i.contact?'Контакт · '+i.contact:'Имя клиента неизвестно, обращение на «вы»'].join('   /   ')));
 };
 box.refresh();return box;
}
export function managerHelp(l,me){
 if(!l?.id||!me?.id||l.owner_id!==me.id||me.role==='admin')return null;
 const note=h('textarea',{rows:2,maxlength:420,placeholder:'Например, нужна оценка сложной интеграции','aria-label':'Вопрос руководителю'}),msg=h('small',{role:'status'});
 const send=h('button',{class:'btn primary',type:'button',onclick:async()=>{
  if(send.disabled)return;
  if(note.value.trim().length<3){msg.textContent='Напишите, с чем помочь.';note.focus();return;}
  send.disabled=true;msg.textContent='Сохраняем вопрос…';
  try{
   const r=await api('rpc/studio_request_help',{method:'POST',expectedUser:me.id,body:{p_lead:l.id,p_question:note.value.trim()}});
   msg.textContent=r?.duplicate?'По этому клиенту уже ждём ответа.':r?.queued?'Вопрос сохранён. Уведомление в очереди.':'Вопрос сохранён в центре руководителя.';
   note.disabled=true;send.textContent='Ждём ответа';
  }catch{send.disabled=false;msg.textContent='Не удалось подтвердить отправку. Проверьте соединение и повторите.';}
 }},'Отправить вопрос');
 return h('details',{class:'nx-coach'},h('summary',{},'Помощь руководителя'),h('div',{class:'coach-body'},h('small',{},'Руководитель увидит название компании и ваш вопрос. Ответ придёт в рабочий бот, если уведомления включены.'),note,send,msg));
}