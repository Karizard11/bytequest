
// Canvas artwork is drawn at logical world coordinates for both the chart and the sailing game.
import {sails,random} from './tides'
export const islands=[[141,424],[396,502],[668,409],[921,505],[925,212],[669,151],[400,220],[148,174]]
export const docks=islands.map(([x,y],i)=>[x+(i===3||i===4?-100:100),y+43])
export const treasure=[[77,290],[263,568],[545,353],[768,570],[997,357],[802,151],[283,132],[513,93]]
export const circuit=[[257,396],[314,298],[510,294],[584,193],[793,228],[932,340],[807,439],[694,542],[516,490],[388,386],[239,444]]
export const MW=1070,MH=665
const navy='#163455',snow='#fff9dd',pine='#0f6669',amber='#ffbc4c',pink='#ff7665',mint='#6fffd1'
const tau=Math.PI*2
export function art(c){
 const fill=col=>{c.fillStyle=col;c.fill()}
 const outline=(col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 const oval=(x,y,a,b,col,border,w=2)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,tau);fill(col);if(border)outline(border,w)}
 const box=(x,y,w,h,col,border,r=0)=>{c.beginPath();if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);fill(col);if(border)outline(border,2)}
 const poly=(points,col,border,w=2)=>{
  c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p)
  if(col){c.closePath();fill(col)}
  if(border)outline(border,w)
 }
 const line=(p,col,w=2)=>poly(p,null,col,w)
 const local=(x,y,k,fn)=>{c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()}
 const label=(s,x,y,k,col)=>{c.font='bold '+k+'px Space, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)}
 const glow=(x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');oval(x,y,r,r,g)}
 function rock(x,y,k){
  local(x,y,k,()=>{
   oval(0,3,24,10,'#073d6380','#95ffff9f',2)
   poly([[-19,2],[-13,-12],[0,-20],[14,-14],[20,3],[10,9],[-8,9]],'#44648b',navy)
   poly([[-18,1],[-13,-12],[0,-20],[14,-14],[2,-7],[-7,4]],'#99b2c1')
   poly([[0,-20],[14,-14],[2,-7],[-9,-12]],'#d0dce2')
   line([[-20,6],[-6,11],[6,10]],'#efffff',2)
  })
 }
 function palm(x,y,k){
  local(x,y,k,()=>{
   oval(3,0,13,4,'#0c6d6444')
   line([[0,0],[3,-15],[0,-26]],'#733f43',6)
   line([[-1,-1],[2,-15],[-1,-26]],'#edac61',3)
   for(let i=0;i<6;i++){
    c.save();c.translate(0,-26);c.rotate(i*tau/6-.35)
    poly([[0,0],[3,-7],[11,-9],[19,-4],[11,-4],[8,-2],[10,0]],i%2?'#38bd68':'#84e361',pine,1.6)
    c.restore()
   }
   oval(0,-23,3,3,amber)
  })
 }
 function fir(x,y,k){
  local(x,y,k,()=>{
   oval(0,0,12,4,'#0c6d6433')
   box(-2,-10,4,10,'#814c47')
   for(let j=0;j<3;j++){
    const a=14-3*j,b=-6-j*9
    poly([[-a,b],[0,b-a*1.5],[a,b],[1,b+4]],['#128679','#1ab686','#66df80'][j],pine,1.7)
    poly([[-a+2,b],[0,b-a*1.5+3],[0,b+2]],'#acfb8266')
   }
  })
 }
 function coast(x,y,w,h,seed,grass){
  const r=random(seed*1877+822),shape=[]
  for(let j=0;j<24;j++){const a=j*tau/24,k=.88+r()*.18;shape.push([Math.cos(a)*w*k,Math.sin(a)*h*k])}
  local(x,y,1,()=>{
   const layer=(scale,dy,col,border,width)=>poly(shape.map(([a,b])=>[a*scale,b*scale+dy]),col,border,width)
   layer(1.39,8,'#39ead042','#8afce128',4)
   layer(1.17,8,'#48eed998','#bffded86',3)
   layer(1.06,9,'#a1f9de','#daffff',2.6)
   layer(1,9,'#af6950',navy,2)
   layer(1,4,'#edaa61')
   layer(1,0,'#ffe19a','#ffedb4',2)
   layer(.88,-3,'#299564')
   layer(.88,-8,grass,'#b1f181',2)
   for(let j=0;j<55;j++){
    const a=r()*tau,b=Math.sqrt(r())*.79
    oval(Math.cos(a)*w*b,Math.sin(a)*h*b-8,1+r()*3,1,r()>.5?'#ffffff51':'#145c542f')
   }
  })
 }
 function flag(x,y,k,col){
  line([[x,y],[x,y-26*k]],navy,2*k)
  poly([[x,y-27*k],[x+19*k,y-23*k],[x,y-16*k]],col,navy,1.6*k)
 }
 function cabin(x,y,w,h,roof,high=false){
  local(x,y,1,()=>{
   oval(3,2,w*.66,9,'#003c5d4d')
   box(-w/2,-h,w,h,high?'#566ca0':'#fff4cb',navy,2)
   box(w*.2,-h,w*.28,h-1,high?'#344875':'#ffc67f')
   for(let b=0;b<Math.floor(h/14);b++)for(let j=0;j<3;j++){
    box(-w*.36+j*w*.27,-11-b*14,w*.14,8,high?'#5befe7':'#409fb3',navy,1)
    box(-w*.36+j*w*.27,-10-b*14,w*.14,2,snow)
   }
   poly([[-w*.62,-h+1],[-w*.35,-h-17],[w*.36,-h-17],[w*.62,-h+1]],roof,navy)
   line([[-w*.36,-h-15],[w*.35,-h-15]],'#fff7cbcc',2)
   line([[-w*.55,-h+2],[w*.54,-h+2]],navy,3)
   if(!high)box(-5,-15,10,15,'#8a5550',navy,2)
  })
 }
 function sunPanel(x,y){
  local(x,y,1,()=>{
   box(-2,-15,4,16,'#596485',navy)
   poly([[-19,-7],[-12,-29],[20,-29],[13,-7]],'#5248ac',navy,3)
   poly([[-18,-9],[-12,-28],[14,-28],[-3,-9]],'#4074e1')
   for(let j=0;j<4;j++)line([[-12+j*10,-28],[-18+j*10,-8]],'#8adef6',1.5)
   line([[-15,-18],[16,-18]],'#bbf1ff',1.5)
  })
 }
 function port(i,on,total){
  const [x,y]=islands[i],warm=[0,1,3,6].includes(i)
  local(x,y,1,()=>{
   coast(0,0,105,55,i,['#60d57a','#9eda62','#55c9a3','#bbd55a','#73d2b3','#83c88a','#9cd972','#59bb98'][i])
   rock(-91,37,.44);rock(-107,29,.27);rock(91,-25,.43)
   for(const a of [-1,1])for(const j of [0,1,2])(warm?palm:fir)(a*(59+13*j),-24+12*j,.83+j*.12)
   const dock=i===3||i===4?-1:1
   for(let j=0;j<6;j++)box(dock*(56+6*j)-4,23+j*3,12,12,'#dd8853',navy,1)
   for(let j=0;j<6;j++)line([[dock*(53+6*j),23+j*3],[dock*(63+6*j),23+j*3]],'#ffdb84',3)
   if(i===0){
    cabin(-22,14,56,31,pink)
    local(23,9,1,()=>{
     poly([[-22,0],[-13,-79],[13,-79],[22,0]],snow,navy,3)
     for(const j of [0,1]){const w=20-j*4,h=-9-j*37;poly([[-w,h],[w,h],[w-2,h-17],[-w+2,h-17]],'#ed5148')}
     box(-18,-83,36,7,navy)
     box(-12,-102,24,19,'#ffe66e',navy,3)
     box(-6,-100,5,14,snow)
     poly([[-18,-101],[0,-115],[18,-101]],pink,navy)
     box(-4,-41,8,12,navy,null,3);flag(0,-114,.8,pink)
     glow(0,-92,27,'#ffea5d99')
    })
   }else if(i===1){
    cabin(0,-12,54,46,'#ff7052');flag(0,-75,1,pink)
    for(let j=0;j<3;j++){
     const a=(j-1)*42
     cabin(a,15,38,27,[mint,pink,amber][j])
     for(let k=0;k<5;k++)box(a-21+k*8.4,-17,8.5,10,k%2?snow:['#36cda9','#ff635b','#ffaf4e'][j],null,2)
    }
   }else if(i===2){
    for(const [a,b,h] of [[0,-10,76],[-40,9,48],[39,6,58],[0,19,35]]){cabin(a,b,34,h,'#77b7fa',true);line([[a-12,b-h-5],[a+11,b-h-5]],mint,3)}
   }else if(i===3){
    cabin(-38,-5,38,27,amber)
    for(const a of [-9,35])sunPanel(a,-9)
    for(const a of [-40,0,40])sunPanel(a,25)
    local(48,-13,1,()=>{
     box(-3,-58,6,58,snow,navy);for(let j=0;j<3;j++){
      c.save();c.translate(0,-58);c.rotate(j*tau/3+.5);poly([[0,0],[7,-9],[3,-36],[-2,-34]],snow,navy);c.restore()
     }oval(0,-58,5,5,pink,navy)
    })
   }else if(i===4){
    oval(0,-33,46,43,'#b18aff',navy,3)
    oval(-9,-41,32,31,'#94cdff')
    line([[-21,-69],[-30,-55],[-31,-43]],snow,5)
    box(-53,-36,106,42,'#dedbff',navy,5)
    box(-56,-38,112,8,'#494884',navy)
    for(let k=-2;k<=2;k++)box(k*21-6,-24,12,22,k?'#59bdd8':navy,navy,3)
    line([[8,-69],[32,-95]],navy,17);line([[9,-70],[32,-95]],'#abacf7',11);line([[26,-104],[41,-90]],navy,7)
   }else if(i===5){
    for(let a of [-32,-3]){box(a,-83,17,61,'#faad6a',navy);for(let n=0;n<3;n++)box(a,-80+18*n,17,8,pink);box(a-2,-89,21,7,navy)}
    cabin(-12,10,72,36,'#de6852')
    local(37,2,1,()=>{
     line([[0,0],[10,-35],[-9,-52]],navy,17);line([[0,0],[10,-35],[-9,-52]],amber,11)
     oval(10,-35,8,8,pink,navy);line([[-15,-38],[-19,-46],[-9,-52],[1,-45],[-2,-38]],navy,5)
    })
   }else if(i===6){
    cabin(0,8,82,53,'#ed65a2')
    for(const a of [-41,41]){box(a-12,-52,24,66,'#ffcdde',navy,4);poly([[a-16,-50],[a,-88],[a+16,-50]],'#9067f1',navy);flag(a,-85,.64,pink);box(a-4,-40,8,16,navy,null,4)}
    oval(0,-32,13,13,navy);poly([[-3,-40],[8,-32],[-3,-24]],snow)
   }else{
    cabin(-27,12,39,35,'#7da6df',true)
    local(17,7,1,()=>{
     poly([[-21,2],[-10,-81],[10,-81],[21,2]],'#eaf2ff',navy)
     box(-26,-80,52,30,'#4cb5ca',navy,6)
     for(let n=-1;n<=1;n++)box(n*15-5,-75,10,17,navy,null,2)
     box(-28,-87,56,9,'#ff945a',navy,3)
     line([[0,-87],[0,-114]],navy,4);oval(0,-115,5,5,pink,navy)
    })
   }
   for(let j=0;j<total;j++){
    const a=11*(j-(total-1)/2)
    oval(a,30,5,5,j<on?'#ffed6b':'#408e7d',j<on?'#b46e38':'#b2ec88',1.4)
    if(j<on)glow(a,30,12,'#fff274aa')
   }
   if(on===total)flag(-54,10,1.25,amber)
   if(on>0)for(let j=0;j<Math.min(3,on);j++)oval(-66+j*7,12+j%2*6,3,3,j%2?pink:snow)
  })
 }


 function boat(x,y,k,type,t,dir=1){
  const [,color,trim]=sails[type]||sails[0]
  local(x,y+Math.sin(t*3)*1.8,k,()=>{
   c.scale(dir,1)
   oval(0,4,34,10,'#00396477')
   poly([[-32,-12],[-12,-8],[29,-14],[20,4],[10,8],[-17,8],[-27,2]],'#783f48',navy,3)
   poly([[-30,-10],[-12,-6],[27,-12],[24,-6],[-10,-1],[-27,-4]],'#ffb547')
   line([[-4,-7],[-4,-60]],navy,4)
   poly([[-3,-57],[-24,-19],[-3,-13]],trim,navy,2.5)
   poly([[0,-52],[19,-36],[25,-18],[1,-13]],color,navy,2.5)
   poly([[1,-41],[16,-33],[19,-28],[1,-33]],trim)
   poly([[-5,-61],[-22,-58],[-5,-52]],color,navy,2)
   line([[-33,5],[-15,11],[12,11],[31,3]],'#ebffff',3)
   oval(-25,3,3,2,snow)
  })
 }
 function gem(x,y,k,t,col='#ffca4f'){
  local(x,y+Math.sin(t*3+x)*3,k,()=>{
   glow(0,0,32,'#fff49177')
   poly([[-17,-5],[-9,-14],[9,-14],[17,-5],[0,15]],col,navy,2.8)
   poly([[-16,-5],[-8,-13],[0,-6],[0,13]],'#ff8e3d')
   poly([[-8,-13],[7,-13],[0,-6]],snow)
   poly([[0,-6],[14,-5],[0,12]],'#ffe071')
   line([[-19,-15],[-11,-15]],snow,3);line([[-15,-19],[-15,-11]],snow,3)
  })
 }
 function cloud(x,y,k,t){
  local(x,y+Math.sin(3*t)*2,k,()=>{
   oval(1,11,24,9,'#17305266')
   for(const [a,b,r] of [[-12,0,11],[11,-1,12],[0,-9,14]])oval(a,b,r,r,'#8058ac',navy,2.5)
   for(const [a,b,r] of [[-12,-2,9],[11,-3,10],[0,-11,12]])oval(a,b,r,r,'#b388fa')
   box(-11,-7,5,8,navy,null,2);box(7,-7,5,8,navy,null,2)
   poly([[-3,4],[6,4],[2,11],[9,11],[-6,26],[-2,15],[-9,15]],'#ffde60',navy,1.6)
  })
 }
 function chest(x,y,k,t){
  local(x,y+Math.sin(t*2+x)*2,k,()=>{
   glow(0,0,35,'#ffe26e88')
   oval(0,8,20,6,'#09547999',snow,1.5)
   box(-16,-14,32,24,'#ac5741',navy,5);box(-16,-13,32,10,'#ffa54c',navy,3)
   for(const a of [-11,11])box(a-2,-12,4,20,'#ffdb5d')
   box(-4,-6,8,9,'#ffed80',navy,1)
   line([[12,-25],[12,-15]],snow,3);line([[7,-20],[17,-20]],snow,3)
  })
 }
 function water(w,h,night=false){
  const g=c.createLinearGradient(0,0,w*.24,h)
  const stops=night?['#0c1941','#253677','#12496f']:['#0d638f','#138cb0','#105886']
  stops.forEach((col,i)=>g.addColorStop(i*.5,col))
  box(0,0,w,h,g)
  const r=random(5588)
  for(let j=0;j<240;j++){
   const a=r()*w,b=r()*h
   oval(a,b,8+r()*55,2+r()*8,j%2?'#0784af22':'#02335e0f')
   line([[a,b],[a+r()*19+3,b]],'#b0fffc32',1+r()*1.8)
  }
  for(let j=0;j<13;j++){
   const a=r()*w,b=r()*h
   for(let k=0;k<7;k++)oval(a+r()*50,b+r()*17,3,1.4,'#07295333')
  }
 }
 function atlas(night,counts){
  water(MW,MH,night)
  for(const [x,y] of islands){glow(x,y,166,night?'#5a92fa77':'#47ffddcc')}
  c.setLineDash([3,12])
  for(let i=0;i<8;i++){
   const [a,b]=islands[i],[x,y]=islands[(i+1)%8]
   c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+x)/2+31,(b+y)/2-31,x,y);outline('#d1ffff88',3)
  }
  c.setLineDash([])
  for(const [x,y,k] of [[38,550,.62],[46,568,.4],[310,388,.45],[563,500,.53],[808,69,.64],[826,73,.38],[840,368,.37],[68,80,.56],[56,74,.38],[516,599,.87],[538,604,.4],[778,311,.44]])rock(x,y,k)
  for(let i=0;i<8;i++)port(i,...counts[i])
  if(night){
   box(0,0,MW,MH,'#1510475d')
   for(const [x,y] of islands){
    glow(x,y-25,78,'#ffe89744')
    for(const a of [-16,0,16]){glow(x+a,y-13,13,'#ffe05aaa');oval(x+a,y-13,2,3,'#fffdbf')}
   }
  }
 }
 function sparkle(w,h,t){
  for(let j=0;j<45;j++){
   const a=(j*137.4+t*11)%w,b=(j*j*79.7)%h
   c.globalAlpha=.32+.27*Math.sin(j+t*1.5)
   line([[a-5,b],[a,b-2],[a+5,b]],'#deffff',1.8)
  }
  c.globalAlpha=1
 }
 function birds(t){
  for(let i=0;i<6;i++){
   const x=(t*23+240+i*23+Math.floor(i/3)*310)%(MW+60)-30,y=(i<3?346:100)+Math.sin(t*.5+i)*12
   const f=Math.cos(t*4+i)*5-1
   line([[x-8,y+f],[x-4,y-3],[x,y],[x+4,y-3],[x+8,y+f]],'#07476c77',4)
   line([[x-8,y+f-1],[x-4,y-4],[x,y-1],[x+4,y-4],[x+8,y+f-1]],snow,2)
  }
 }
 return {oval,box,line,local,label,glow,coast,rock,palm,fir,flag,boat,gem,chest,cloud,atlas,water,sparkle,birds}
}
export function surface(canvas,w,h,render){
 const scale=1.5
 function setup(el){
  el.width=w*scale;el.height=h*scale
  const ctx=el.getContext('2d')
  ctx.scale(scale,scale);ctx.lineJoin=ctx.lineCap='round'
  return ctx
 }
 const bg=document.createElement('canvas'),c=setup(canvas),b=setup(bg)
 const draw=art(c)
 function paint(){render(art(b),b)}
 paint()
 return {paint,c,draw,reset(){c.drawImage(bg,0,0,w,h)}}
}

