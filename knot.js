(()=>{
 const canvas=document.querySelector('#knot'),ctx=canvas.getContext('2d');
 const {PI,sin,cos,hypot}=Math,TAU=2*PI;
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const unit=a=>a.map(v=>v/hypot(...a));
 function arc(t){return [sin(t)+2*sin(2*t), cos(t)-2*cos(2*t),-1.18*sin(3*t)]}
 const points=[];
 let seed=571;
 const rand=()=>((seed=seed*16807%2147483647)-1)/2147483646;
 function sample(t,v,rad,loose){
  const p=arc(t), b=arc(t+.0001), tangent=unit(b.map((x,i)=>x-p[i]));
  const u=unit(cross(tangent,[0,0,1])),w=cross(tangent,u);
  const n=u.map((x,i)=>x*cos(v)+w[i]*sin(v));
  points.push([...p.map((x,i)=>x+rad*n[i]),...n,loose]);
 }
 for(let i=0;i<532;i++)for(let j=0;j<80;j++)sample(TAU*i/532,TAU*j/80+TAU*3*i/532,.79,0);
 for(let i=0;i<3900;i++) sample(rand()*TAU,rand()*TAU,.8+Math.pow(rand(),3)*.88,.4+rand()*.7);
 let tilt=0,turn=0;
 function draw(){
  const W=canvas.clientWidth,H=canvas.clientHeight,d=Math.min(2.5,devicePixelRatio||1.5);
  if(!W||!H)return;
  if(canvas.width!==Math.round(W*d)||canvas.height!==Math.round(H*d)){canvas.width=Math.round(W*d);canvas.height=Math.round(H*d)}
  ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);
  const a=-.54+tilt, b=.19+turn,c=-.34,X=cos(a),Y=sin(a),B=cos(b),C=sin(b),D=cos(c),E=sin(c);
  const scale=Math.min(W/8.86,H/8.08), size=scale/66;
  const buckets=Array.from({length:18},()=>[]);
  for(const [x,y,z,i,j,k,m] of points){
   const h=y*X-z*Y, q=y*Y+z*X, g=x*B+q*C, depth=q*B-x*C;
   const nz=(j*Y+k*X)*B-i*C, shade=Math.max(0,Math.min(1,.52+.16*depth-.12*nz+.11*j));
   const px=W*.48+(g*D-h*E)*scale*1.11,py=H*.53+(g*E+h*D)*scale;
   const r=m?m*size:(.66+shade*.85)*size;
   buckets[m?Math.floor(m*8):Math.floor(shade*17)].push(px,py,r);
  }
  for(let n=0;n<buckets.length;n++){
   let list=buckets[n];const rgb=document.documentElement.dataset.theme==='dark' ? [60+n*5,95+n*5,255] : [24,66,248];
   ctx.fillStyle='rgba('+rgb.join(',')+','+(.14+.05*n)+')';
   ctx.beginPath();
   for(let i=0;i<list.length;i+=3){const x=list[i],y=list[i+1],r=list[i+2];ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,TAU)}
   ctx.fill();
  }
 }
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let raf=0;
 function update(a,b){tilt=a;turn=b;if(!raf)raf=requestAnimationFrame(()=>{draw();raf=0})}
 canvas.onpointermove=e=>{if(e.pointerType==='mouse'&&!motion.matches)update(.18*(e.offsetY/canvas.clientHeight-.5),.23*(e.offsetX/canvas.clientWidth-.5))};
 canvas.onpointerleave=()=>update(0,0);
 window.addEventListener('themechange',draw);new ResizeObserver(draw).observe(canvas);draw();
})();
