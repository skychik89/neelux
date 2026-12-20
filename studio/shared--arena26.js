import {h,put,button,ctx,empty} from './shared--ui.js';
import {money} from './shared--core.js';
import {move25} from './shared--motion25.js';
import * as cloud from './shared--cloud.js';
const el=(c,...nodes)=>h('div',{class:c},...nodes);
const box=(title,...nodes)=>el('g-panel',h('h3',{},title),...nodes);
const note=t=>h('p',{class:'g-note'},t);
const names={weekly:'Неделя',monthly:'Месяц',lead_day:'Первая сделка',sniper:'Снайпер',daily_raffle:'Розыгрыш дня'};
export async function render(root){
 const t=ctx.team||{},actor=ctx.me;
 if(!t.t_enabled)return put(root,empty('medal','Турниры выключены','Руководитель может включить их в настройках.'));
 const m=new Date(Date.now()+10800000),today=m.toISOString().slice(0,10),start=Date.parse(today+'T00:00:00+03:00')-((m.getUTCDay()+6)%7)*86400000;
 const [board,monthly,draws]=await Promise.all([cloud.rpc('tournament_board',{p_from:new Date(start).toISOString()}),cloud.rpc('studio_growth26',{p_action:'month'}),cloud.select('draws','select=*&order=created_at.desc&limit=40')]);
 if(actor!==ctx.me)return;
 const total=board.reduce((s,x)=>s+Number(x.tickets),0),week=board.filter(x=>+x.tickets>0),mine=board.find(x=>x.is_me),tabs=el('g-tabs'),body=el('g-stack');
 const ticket=Number(mine?.tickets||0),pct=n=>total?Number((n*100/total).toFixed(1))+'%':'—';
 const hero=el('g-hero g-arena',el('g-text',h('small',{},'NEELUX  /  ТУРНИРЫ'),h('b',{},ticket),h('span',{},'Билеты недели · всего '+total),
 note(actor.role==='admin'?'Режим организатора':ticket?'Доля билетов · '+pct(ticket):'Первая подтверждённая сделка даст 5 билетов')),
 el('g-award',h('span',{},'N'),h('i'),h('i'),h('i')));
 const prizes=list=>el('g-prizes',list.map((pr,i)=>el('g-prize',h('small',{},i+1+' место'),h('b',{},pr))));
 function rank(list,month){
  const pos=list.findIndex(x=>x.is_me);
  const items=list.map((x,i)=>el('g-player'+(x.is_me?' g-self':''),h('small',{},i+1),h('strong',{},x.display_name+(x.is_me?' · вы':'')),h('span',{},month?x.closed+' сд.'+(x.deals_sum!=null?' · '+money(x.deals_sum):''):x.tickets+' бил. · '+pct(+x.tickets))));
  return box(month?'По сумме оплаченных сделок':'По числу билетов',pos>=0?note('Ваше место · '+(pos+1)+' из '+list.length):null,
   ...items.slice(0,10),items.length>10?h('details',{},h('summary',{},'Остальные участники · '+(items.length-10)),...items.slice(10)):null,
   items.length?null:note('Здесь появятся участники после первой подтверждённой сделки.'));
 }
 const pages=[
 ['Неделя',()=>[box('Розыгрыш · воскресенье, 18:00 МСК',prizes([money(t.t_w1)+(t.t_w1_rate?' + '+t.t_w1_rate+'% на неделю':''),money(t.t_w2),t.t_w3_prize]),note('5 билетов за каждую личную сделку. Ещё 3 за первую сделку приглашённого друга, если у вас есть своя за неделю.'),note('Каждый билет участвует в случайном розыгрыше. Доля билетов меняется до подведения итогов.')),rank(week,false)]],
 ['Месяц',()=>[box('Гран-при',prizes([money(t.t_m1)+' '+(t.t_m1_prize||''),money(t.t_m2),money(t.t_m3)]),note('Лучшему тимлиду · '+money(t.t_m_leader)+'. При одинаковой сумме выше тот, у кого больше сделок.')),rank(monthly,true)]],
 ['Сегодня',()=>[['lead_day','Первая сделка',t.t_day_lead,'Первая подтверждённая сделка за сегодня'],['sniper','Снайпер',t.t_day_sniper,'Самая крупная сделка дня'],['daily_raffle','Розыгрыш дня',t.t_day_raffle,'Сделка и новых контактов: '+t.plan_contacts]].map(([key,title,amount,rule])=>{
 const hit=draws.find(x=>x.kind===key&&x.period===today);
 return box(title+' · '+money(amount),note(rule),h('strong',{},hit?.results?.[0]?.name||'Итоги ещё не объявлены'));
 })],
 ['Итоги',()=>{const rows=draws.filter(x=>x.results?.length);return rows.length?rows.map(x=>box((names[x.kind]||'Турнир')+' · '+x.period,...x.results.map(r=>el('g-row',h('b',{},r.name+(r.user_id===actor.id?' · вы':'')),r.prize)))):[box('Победители',note('Здесь появятся результаты розыгрышей.'))]}]];
 function show(k){Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));put(body,...pages[k][1]());move25(body,'pane')}
 pages.forEach(([label],i)=>tabs.append(button(label,()=>show(i),'g-tab')));
 put(root,el('g26',hero,tabs,body,note('Денежные призы смотрите в разделе дохода. Неденежные вручает руководитель. Отмена сделки снимает её билеты.')));show(0);
}
