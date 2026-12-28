// Animated water and floating maple leaves, shared by the price and category views.
let stopWater = () => {};
function mountWaterSurfaces(){
 stopWater();
 const surface=document.querySelector('.water-surface');
 if(!surface){stopWater=()=>{};return}
 const canvas=surface.querySelector('.water-canvas');
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let w=1,h=1,frame=0,last=0,active=true;
 const rand=(i,s)=>{const n=Math.sin(i*91.73+s*43.19)*43758.5453;return n-Math.floor(n)};
 const streaks=Array.from({length:260},(_,i)=>({x:rand(i,1),y:rand(i,2),len:rand(i,3),phase:rand(i,4)*6.28}));
 const floating=Array.from({length:32},(_,i)=>({x:rand(i,5),y:rand(i,6),size:10+rand(i,7)*23,phase:rand(i,8)*6.28,color:i%5}));
 const palettes=[['#ffce64','#d77326'],['#ffab40','#b94722'],['#f37d35','#a83224'],['#e9b55b','#a75b29'],['#ffdf86','#da8631']];
 const leafPoints=[[0,-1],[.18,-.43],[.39,-.68],[.34,-.24],[.85,-.49],[.68,-.08],[1,.04],[.52,.23],[.65,.43],[.21,.38],[.06,.65],[0,.91],[-.08,.65],[-.22,.39],[-.67,.43],[-.52,.22],[-1,.04],[-.68,-.08],[-.85,-.49],[-.34,-.24],[-.39,-.68],[-.18,-.43]];
 function drawLeaf(x,y,size,angle,color){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size*.72);
  ctx.beginPath();leafPoints.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();
  ctx.shadowColor='#17212b99';ctx.shadowBlur=3;ctx.shadowOffsetY=3;
  const g=ctx.createLinearGradient(-.5,-1,.7,.8);g.addColorStop(0,palettes[color][0]);g.addColorStop(1,palettes[color][1]);ctx.fillStyle=g;ctx.fill();
  ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle='#843b2666';ctx.lineWidth=.035;ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,.88);ctx.lineTo(0,-.8);ctx.moveTo(0,.29);ctx.lineTo(-.69,-.36);ctx.moveTo(0,.29);ctx.lineTo(.69,-.36);ctx.moveTo(0,.35);ctx.lineTo(-.73,.05);ctx.moveTo(0,.35);ctx.lineTo(.73,.05);
  ctx.strokeStyle='#8c492c88';ctx.lineWidth=.025;ctx.stroke();ctx.restore();
 }
 function resize(){
  const box=surface.getBoundingClientRect();
  w=Math.max(1,box.width);h=Math.max(1,box.height);
  const ratio=Math.min(devicePixelRatio||1,1.35,1000/w,1800/h);
  canvas.width=Math.max(1,Math.round(w*ratio));canvas.height=Math.max(1,Math.round(h*ratio));
  ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
  draw(0);
 }
 function draw(t){
  const base=ctx.createLinearGradient(0,0,0,h);
  base.addColorStop(0,'#805138');base.addColorStop(.24,'#675153');base.addColorStop(.56,'#384b5c');base.addColorStop(1,'#24394d');
  ctx.fillStyle=base;ctx.fillRect(0,0,w,h);
  ctx.save();ctx.translate(w*.57,0);ctx.scale(1,.52);
  const glow=ctx.createRadialGradient(0,0,0,0,0,Math.max(w,h)*.7);
  glow.addColorStop(0,'#ffe9a7dd');glow.addColorStop(.28,'#ffb65c88');glow.addColorStop(.65,'#d6753833');glow.addColorStop(1,'#d6753800');
  ctx.fillStyle=glow;ctx.fillRect(-w,-h,w*2,h*3);ctx.restore();
  for(const s of streaks){
   const y=s.y*h, wave=Math.sin(t*.7+s.phase+s.y*14);
   const x=s.x*w+wave*12, len=8+s.len*(18+w*.12);
   const bright=Math.max(0,1-Math.abs(x-w*.57)/(w*.47))*Math.max(0,1-s.y*1.35);
   ctx.strokeStyle=bright>.23?'rgba(255,209,127,'+(.10+bright*.30)+')':'rgba(161,190,204,.13)';
   ctx.lineWidth=1+s.len*1.5;
   ctx.beginPath();ctx.moveTo(x-len/2,y);ctx.quadraticCurveTo(x,y+wave*2.5,x+len/2,y);ctx.stroke();
  }
  for(let i=0;i<7;i++){
   const phase=(t*.105+rand(i,11))%1;
   const x=(.08+rand(i,12)*.84)*w,y=(.17+rand(i,13)*.75)*h;
   ctx.beginPath();ctx.ellipse(x,y,5+phase*40,2+phase*10,0,0,Math.PI*2);
   ctx.strokeStyle='rgba(204,222,221,'+(.25*(1-phase))+')';ctx.lineWidth=1.5;ctx.stroke();
  }
  for(const l of floating){
   const x=((l.x*w+Math.sin(t*.24+l.phase)*15+t*2.1)%(w+50)+w+50)%(w+50)-25;
   const y=l.y*h+Math.sin(t*.65+l.phase)*3;
   drawLeaf(x,y,l.size*(.72+l.y*.35),l.phase+Math.sin(t*.31+l.phase)*.24,l.color);
  }
 }
 function tick(ms){
  if(!active)return;
  if(!document.hidden && ms-last>42){draw(ms/1000);last=ms}
  frame=requestAnimationFrame(tick);
 }
 const observer=new ResizeObserver(resize);observer.observe(surface);
 const update=()=>{cancelAnimationFrame(frame);resize();if(!reduced.matches)frame=requestAnimationFrame(tick)};
 reduced.addEventListener('change',update);update();
 stopWater=()=>{active=false;cancelAnimationFrame(frame);observer.disconnect();reduced.removeEventListener('change',update)};
}
