// Motion is decorative. Navigation, closing and saving never wait for an animation.
const media=window.matchMedia?.('(prefers-reduced-motion: reduce)');
const running=new Map();
const smooth='cubic-bezier(.18,.82,.22,1)';
const quiet=()=>document.hidden||media?.matches||document.documentElement.dataset.motion==='reduced'||document.querySelector('.nl-entry');
function cancel(node){
 const a=running.get(node);
 if(a){running.delete(node);a.cancel()}
}
function stop(){
 for(const a of running.values())a.cancel();
 running.clear();
}
document.addEventListener('visibilitychange',stop);
window.addEventListener('neelux:account-reset',stop);
media?.addEventListener?.('change',stop);
new MutationObserver(()=>{if(document.documentElement.dataset.motion==='reduced')stop()})
 .observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
function play(node,frames,ms,curve=smooth){
 if(!node?.animate||!node.isConnected)return;
 for(const el of running.keys())if(!el.isConnected)cancel(el);
 cancel(node);
 if(quiet())return;
 try{
  const a=node.animate(frames,{duration:ms,easing:curve});
  running.set(node,a);
  a.onfinish=a.oncancel=()=>{if(running.get(node)===a)running.delete(node)};
 }catch{/* Old WebViews can render the final state directly. */}
}
export function move25(el,kind='page',dir=1){
 if(!el||el.hidden||!el.isConnected||quiet())return;
 if(el.matches('.full,[data-slot]')||el.querySelector('[data-slot],webview'))return;
 const [x,y,from,ms]=({
  page:[0,12,.66,320],back:[-14,0,.7,285],card:[22,4,.58,355],
  pane:[13*dir,0,.62,280],queue:[0,6,.68,210],swap:[0,9,.63,285]
 })[kind];
 // A single short compositor effect, regardless of record count. No retained transforms.
 play(el,[{opacity:from,transform:'translate3d('+x+'px,'+y+'px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],ms);
 if(kind==='page'||kind==='card'){
  const parts=el.querySelectorAll(':scope > .card,:scope > .g26 > .g-panel,:scope > .g26 > .g-tabs,:scope > .x-rail,:scope > .m-card-link,:scope > .x-layout > .x-rail');
  for(let i=0;i<Math.min(parts.length,4);i++){
   const offset=.08*i;
   play(parts[i],[{translate:'0 9px',opacity:.55,offset},{translate:'0 0',opacity:1}],330+i*38);
  }
 }
}
export function nav25Motion(nav,previous){
 if(!nav||quiet())return;
 const selected=nav.querySelector('button[aria-current="page"],button.active');
 if(!selected)return;
 const key=selected.dataset.view||selected.title||selected.textContent;
 if(previous===key){play(nav.querySelector('.x-here'),[{opacity:.62,transform:'translateX(-4px)'},{opacity:1,transform:'none'}],160);return;}
 const glyph=selected.querySelector('svg');
 play(glyph,[{transform:'translateY(3px) scale(.8)'},{transform:'translateY(-1px) scale(1.055)',offset:.64},{transform:'none'}],275);
 const sub=nav.querySelector('.x-children');
 if(sub)play(sub,[{opacity:.5,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],205);
}
export function navKey25(nav){
 const b=nav?.querySelector('button[aria-current="page"],button.active');
 return b&&(b.dataset.view||b.title||b.textContent);
}
// One delegated response for pointer and keyboard clicks; no listeners per CRM row.
document.addEventListener('click',e=>{
 const button=e.target.closest?.('button,.btn,.qa,.x-btn,summary,[role="button"]');
 if(!button||button.matches(':disabled,[aria-disabled="true"]')||quiet())return;
 const scale=button.matches('.x-item,.m-lead-open,.m-card-link,summary,.qa,.nx-box') ? .987 : .965;
 play(button,[{scale:String(scale)},{scale:'1.006',offset:.7},{scale:'1'}],195,'cubic-bezier(.22,.74,.3,1)');
 const glyph=button.querySelector('svg');
 if(glyph&&!button.closest('nav'))play(glyph,[{rotate:'0deg',translate:'0 0'},{rotate:'-9deg',translate:'1px -2px',offset:.35},{rotate:'0deg',translate:'0 0'}],310);
},true);
// Only animate newly opened surfaces, never measure or clone their contents.
document.addEventListener('toggle',e=>{
 const box=e.target;
 if(quiet()||!box.open||!box.matches?.('details,dialog')||box.querySelector('webview,[data-slot]'))return;
 if(box.matches('dialog')){
  play(box,[{opacity:.55,scale:'.96',translate:'0 12px'},{opacity:1,scale:'1',translate:'0 0'}],310);
 }else{
  for(const item of Array.from(box.children).slice(1,5))
   play(item,[{opacity:.4,translate:'0 -6px'},{opacity:1,translate:'0 0'}],245);
 }
},true);
document.addEventListener('change',e=>{
 const field=e.target;
 if(field.matches?.('input[type=checkbox],input[type=radio]')&&!quiet())
  play(field,[{scale:'.82'},{scale:'1.12',offset:.55},{scale:'1'}],260);
},true);
