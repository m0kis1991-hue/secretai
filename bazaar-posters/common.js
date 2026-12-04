function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const NS="http://www.w3.org/2000/svg";
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
// Generative pine branch drawn as vector needles
function pineBranch(g,x,y,ang,len,s,R,depth=0,pal){
  pal=pal||{back:['#0b2418','#0f2e1f','#123622'],front:['#1a4a31','#215a3b','#2a6b47','#3a8058'],tip:'#5f9c74',stem:'#3b2414'};
  const a=ang*Math.PI/180, bend=(R()-.5)*.35;
  const pt=t=>{const aa=a+bend*t;return[x+Math.cos(a)*len*t+Math.cos(aa+Math.PI/2)*len*bend*.25*t*t, y+Math.sin(a)*len*t+Math.sin(aa+Math.PI/2)*len*bend*.25*t*t, aa]};
  const layers=[[],[]];
  for(let t=0.04;t<=1.0;t+=0.012+R()*0.006){
    const [px,py,aa]=pt(t);
    for(const side of[-1,1]){
      const L=(34*(1-0.45*t)+R()*8)*s;
      const sp=(48+R()*22)*Math.PI/180*side;
      const na=aa+sp;
      const front=R()>0.45;
      layers[front?1:0].push([px,py,px+Math.cos(na)*L,py+Math.sin(na)*L,front]);
    }
  }
  const [ex,ey]=pt(1);
  el('path',{d:`M${x},${y} Q${pt(.5)[0]},${pt(.5)[1]} ${ex},${ey}`,stroke:pal.stem,'stroke-width':4*s*(depth?0.7:1),fill:'none','stroke-linecap':'round'},g);
  for(const l of layers[0]) el('line',{x1:l[0],y1:l[1],x2:l[2],y2:l[3],stroke:pal.back[Math.floor(R()*pal.back.length)],'stroke-width':2.6*s,'stroke-linecap':'round'},g);
  if(depth<1){
    for(const t of[0.32,0.58]){const[px,py,aa]=pt(t);const side=R()>.5?1:-1;
      pineBranch(g,px,py,aa*180/Math.PI+side*(30+R()*15),len*(0.42+R()*0.12),s*0.8,R,depth+1,pal);}
  }
  for(const l of layers[1]){const c=R()<0.08?pal.tip:pal.front[Math.floor(R()*pal.front.length)];
    el('line',{x1:l[0],y1:l[1],x2:l[2],y2:l[3],stroke:c,'stroke-width':2.3*s,'stroke-linecap':'round'},g);}
}
function berries(g,x,y,n,r,R){for(let i=0;i<n;i++){const bx=x+(R()-.5)*r*3.2,by=y+(R()-.5)*r*3.2;
  el('circle',{cx:bx+r*.15,cy:by+r*.2,r:r,fill:'rgba(0,0,0,.35)'},g);
  el('circle',{cx:bx,cy:by,r:r,fill:'url(#berry)'},g);
  el('circle',{cx:bx-r*.35,cy:by-r*.35,r:r*.28,fill:'rgba(255,255,255,.75)'},g);}}
function sparkle(g,x,y,r,fill,op){el('path',{d:`M${x},${y-r} Q${x},${y} ${x+r},${y} Q${x},${y} ${x},${y+r} Q${x},${y} ${x-r},${y} Q${x},${y} ${x},${y-r}Z`,fill,opacity:op},g)}
function star5(cx,cy,R1,R2,rot=-90){let d='';for(let i=0;i<10;i++){const r=i%2?R2:R1,a=(rot+i*36)*Math.PI/180;d+=(i?'L':'M')+(cx+Math.cos(a)*r).toFixed(2)+','+(cy+Math.sin(a)*r).toFixed(2)}return d+'Z'}
