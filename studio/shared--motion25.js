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
  page:[0,10,.53,245],back:[-12,0,.68,210],card:[20,4,.45,270],
  pane:[11*dir,0,.56,208],queue:[0,5,.64,164],swap:[0,8,.56,210]
 })[kind];
 // A single short compositor effect, regardless of record count. No retained transforms.
 play(el,[{opacity:from,transform:'translate3d('+x+'px,'+y+'px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],ms);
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
},true);
