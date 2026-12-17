// Neelux Studio · short, local, non-blocking sign-in sequence.
const tau=2*Math.PI, {sin,cos}=Math;
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>t*t*(3-2*t);
const span=(x,a,b)=>clamp((x-a)/(b-a));
const shine=(g,x,y,r,color)=>{
 const a=g.createRadialGradient(x,y,0,x,y,r);
 a.addColorStop(0,color);a.addColorStop(1,'transparent');
 g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r);
};
function star(g,x,y,r,angle,fill){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(r,r);
 g.beginPath();g.moveTo(0,-1);
 for(let i=0;i<4;i++){g.bezierCurveTo(.12,-.22,.23,-.12,1,0);g.rotate(Math.PI/2)}
 g.closePath();g.fillStyle=fill;g.fill();g.restore();
}
function contour(w,l,cut,z){
 const x=w/2,y=l/2,c=cut;
 return [[-x+c,-y],[x-c,-y],[x,-y+c],[x,y-c],[x-c,y],[-x+c,y],[-x,y-c],[-x,-y+c]].map(([u,v])=>[u,v,z]);
}
const metals=['#202337','#5d657e','#eff5ff','#909bb0','#303643','#dbe7fd','#fbffff','#657380'];
const lime=['#36520b','#82ae04','#eeff8d','#b2e500','#527404','#d3ff0b','#faffdf','#91b50f'];
// Project the front, back and bevel rings of a solid. Shade each visible facet.
function solid(g,project,width,length,accent,sweep){
 const rings=[[-17,4],[-13,0],[12,0],[17,5]].map(([z,c])=>contour(width-c*2,length-c*2,9-c*.5,z).map(project));
 const faces=[];
 const polygon=(points,fill)=>{
  const [a,b,c]=points;
  if((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])<0)return;
  faces.push({points,fill,depth:points.reduce((s,p)=>s+p[2],0)/points.length});
 };
 const ramp=accent?lime:metals;
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
  const k=(i+1)%8,a=rings[j],b=rings[j+1];
  polygon([a[i],a[k],b[k],b[i]],ramp[(i+2+3*j)%8]);
 }
 polygon([...rings[0]].reverse(),ramp[0]);
 const p=rings[3],top=p[0],bottom=p[4];
 const gradient=g.createLinearGradient(top[0]-18,top[1],bottom[0]+28,bottom[1]);
 const colors=accent?['#fcffae','#ccff00','#a9dc00','#d9ff22','#86ad00','#eaff74']:['#ffffff','#b0bfd0','#596075','#eef6ff','#8996b6','#faffff'];
 colors.forEach((v,i)=>gradient.addColorStop([0,.17,.48,.64,.92,1][i],v));
 polygon(p,gradient);
 faces.sort((a,b)=>a.depth-b.depth);
 for(const {points,fill} of faces){
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
  g.fillStyle=fill;g.fill();g.lineWidth=.85;g.strokeStyle=fill;g.stroke();
  if(points===p){
   g.save();g.clip();const x=-340+sweep*680;
   const streak=g.createLinearGradient(x-58,0,x+58,42);
   ['#ffffff00','#ffffff22','#ffffffdb','#ffffff50','#ffffff00'].forEach((v,i)=>streak.addColorStop(i/4,v));
   g.fillStyle=streak;g.fillRect(-240,-240,480,480);g.restore();
   g.strokeStyle='#ffffffa0';g.lineWidth=1.15;g.stroke();
  }
 }
}
function drawMark(g,t){
 const land=span(t,0,1050),leave=ease(span(t,1760,2220)),f=1-(1-land)**4;
 const yaw=-1.24+1.55*f-.24*ease(span(t,600,2000)),pitch=.6-.84*f+.18*land;
 g.save();g.rotate(-.16*(1-f)+.035*sin(t*.002));const scale=.62+.38*f+.12*leave;
 g.scale(scale,scale);
 for(const index of [-1,1,0]){
  const mid=index===0,u=span(t,mid?190:index<0?40:100,mid?970:870);
  if(!u)continue;
  const distance=(1-u)**4,turn=(mid?-.68:0)+distance*(mid?1.3:index*.64);
  const x0=57*index+index*230*distance,y0=(mid?180:-100)*distance;
  const transform=([a,b,c])=>{
   const x=x0+a*cos(turn)-b*sin(turn),y=y0+a*sin(turn)+b*cos(turn),z=c+(mid?31:0);
   const X=x*cos(yaw)+z*sin(yaw),Z=z*cos(yaw)-x*sin(yaw);
   const Y=y*cos(pitch)-Z*sin(pitch),D=Z*cos(pitch)+y*sin(pitch),s=750/(750-D);
   return [s*X,s*Y,D];
  };
  g.save();g.globalAlpha*=ease(span(u,0,.39));solid(g,transform,mid?43:48,mid?189:175,mid||index<0,span(t,640,1590));g.restore();
 }
 g.restore();
}
function orbitPoint(a,tilt,r,k){
 const x=cos(a)*r,y=sin(a)*r*k;
 return [x*cos(tilt)-y*sin(tilt),x*sin(tilt)+y*cos(tilt)];
}
function sky(g,t,front){
 const arrive=1-(1-span(t,0,1200))**3,tail=1-ease(span(t,1080,1950));
 for(let j=0;j<3;j++){
  const tilt=-.34+.42*(1-arrive)+j*.16,r=221+45*j+70*(1-arrive),k=.32+.08*j;
  const head=-3.6+7.56*arrive+.00035*t-.86*j;
  g.save();g.beginPath();g.ellipse(0,0,r,r*k,tilt,front?0:Math.PI,front?Math.PI:tau);
  g.lineWidth=j?.68:1;g.strokeStyle=j?'#bddcfc30':'#daff572e';g.globalAlpha*=tail*(front?.38:1);g.stroke();
  if(j<2){
   const path=g.globalAlpha;
   for(let n=0;n<65;n++){
    const a=head-n*.032;if((sin(a)>0)!==front)continue;
    const [x,y]=orbitPoint(a,tilt,r,k),[xx,yy]=orbitPoint(a-.035,tilt,r,k);
    g.beginPath();g.moveTo(x,y);g.lineTo(xx,yy);g.lineWidth=(1-n/68)*(j?1.8:3);
    g.strokeStyle=j?'#cfdaff':'#eaff90';g.globalAlpha=path*(1-n/65)**2;g.stroke();
    if(!n){shine(g,x,y,32,j?'#aeacff99':'#dfff00cc');star(g,x,y,8,.1,'#fff')}
   }
  }
  g.restore();
 }
}
function frame(g,t){
 g.save();g.globalAlpha=ease(span(t,0,290));
 const bloom=ease(span(t,160,1030));
 shine(g,-28,6,212,'rgba(169,220,15,'+(.07+.15*bloom)+')');
 shine(g,88,-45,162,'#95aaff22');
 for(let i=0;i<53;i++){
  const a=i*2.39996,r=122+(i*113%200)+(1-bloom)*84;
  const x=cos(a)*r,y=sin(a)*r*.58-.22*cos(a)*r;
  g.fillStyle=i%3?'#dce2f9':'#deff68';g.globalAlpha=(.28+.18*sin(i+t/350))*bloom;
  g.beginPath();g.arc(x,y,.5+(i%6)*.18,0,tau);g.fill();
 }
 g.globalAlpha=ease(span(t,0,320));sky(g,t,false);drawMark(g,t);sky(g,t,true);
 const pulse=ease(span(t,790,1120))*(1-.35*ease(span(t,1120,1470)));
 if(pulse){
  shine(g,104,-103,63*pulse,'#d7ff267d');
  star(g,104,-103,34*pulse,(pulse-1)*1.8,'#d7ff22');
  star(g,104,-103,20*pulse,(pulse-1)*1.8,'#ffffe9');
  star(g,-118,73,10*pulse,.15,'#f1f3ff');
 }
 g.restore();
}

let active=null,account=null;
export function resetEntry(){account=null;active?.()}
export function enterStudio(me,workspace){
 if(me?.status!=='active'||!me.id||workspace?.mode==='partner'||account===me.id)return;
 active?.();account=me.id;
 if(document.hidden||document.documentElement.dataset.motion==='reduced'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 try{playEntry()}catch{active?.()}
}
// The login does not await this effect. No remote resources or stored user data.
export function playEntry(){
 active?.();
 const panel=document.createElement('div'),canvas=document.createElement('canvas'),g=canvas.getContext('2d');
 if(!g)return;
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='reduced')return;
 const title=document.createElement('div'),brand=document.createElement('span'),studio=document.createElement('span');
 panel.className='nl-entry';panel.setAttribute('aria-hidden','true');
 brand.textContent='Neelux';studio.textContent='Studio';title.append(brand,' ',studio);panel.append(canvas,title);
 let raf,timeout,start,ended=false,ratio,dimension;
 const clear=()=>{
  if(ended)return;
  ended=true;active=null;clearTimeout(timeout);cancelAnimationFrame(raf);
  window.removeEventListener('keydown',clear,true);document.removeEventListener('visibilitychange',clear);
  panel.remove();canvas.width=canvas.height=1;
 };
 active=clear;
 panel.addEventListener('click',clear);panel.addEventListener('wheel',clear,{passive:true});
 panel.addEventListener('touchmove',clear,{passive:true});
 window.addEventListener('keydown',clear,true);document.addEventListener('visibilitychange',clear);
 
 timeout=setTimeout(clear,2600);document.body.append(panel);
 const run=now=>{
  try{
   if(ended)return;
   start??=now;
   const t=now-start;
   if(t>=2220||document.documentElement.dataset.motion==='reduced')return clear();
   const size=Math.round(Math.min(innerWidth*1.22,innerHeight*1.05,820));
   if(size!==dimension){
    dimension=size;ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(size*ratio);canvas.height=Math.round(size*.625*ratio);
    canvas.style.width=size+'px';canvas.style.height=size*.625+'px';
    title.style.fontSize=Math.max(22,size*.054)+'px';title.style.top='calc(45% + '+size*.183+'px)';
    g.setTransform(canvas.width/800,0,0,canvas.height/500,canvas.width/2,canvas.height/2);
   }
   g.clearRect(-401,-251,802,502);
   frame(g,t);
   const exit=ease(span(t,1610,2020)),lift=ease(span(t,1650,2220)),show=1-(1-span(t,590,1290))**4;
   title.style.transform='translate3d(-50%,'+Math.round((1-show)*28-exit*17+lift*innerHeight*.32)+'px,0)';
   title.style.opacity=show*(1-exit);
   canvas.style.opacity=1-exit;
   canvas.style.transform='translate(-50%,-50%) translateY('+Math.round(lift*innerHeight*.32)+'px)';
   panel.style.transform='translate3d(0,'+(-100*lift)+'%,0)';
   panel.style.borderRadius='0 0 '+Math.round(40*sin(lift*Math.PI))+'px '+Math.round(40*sin(lift*Math.PI))+'px';
   raf=requestAnimationFrame(run);
  }catch{clear()}
 };
 raf=requestAnimationFrame(run);
 return clear;
}
