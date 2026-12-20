// These panels use exactly the same move IDs as the keyboard controls below
// them. A pointer can set a value directly or step along a route.
const mint="#5be6c3",gold="#ffd265",red="#ff886c",blue="#5f8bd6";
const sequence=(n,draw)=>Array.from({length:n},(_,k)=>draw(k)).join("");
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="3"/>`;
const text=(x,y,s,c="white")=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${s}</text>`;
const tile=(id,label,art)=>`<g data-pick="${id}" role="button" aria-label="${label}" tabindex="0">${art}</g>`;
const svg=(art,h=108)=>`<svg class="console10" viewBox="0 0 320 ${h}" style="aspect-ratio:320/${h}">${art}</svg>`;

export function routes(i,list,chosen,load){
  if(i===3)return svg(sequence(3,k=>{
    const y=22+42*k,active=chosen===k+1;
    return tile(k,list[k],`<path d="M18 64 L90 ${y} H230 L302 64" stroke="${active?gold:blue}" stroke-width="${active?6:3}" fill="none" class="${active?"packet":""}"/>`+
      rect(72,y-17,176,34,active?"#366488":"#243859")+text(160,y+4,list[k])+
      (k===1?text(28,68,load,gold)+text(295,68,"HQ",mint):""));
  }),130);
  const bug=i===8;
  return svg(list.map((label,k)=>{
    const x=4+63*k,on=chosen===k+1,num=label.match(/\d+/g).at(-1);
    const mark=bug?(label.includes("allow")?mint:red):gold;
    const art=bug?rect(x+11,19,33,27,mark)+rect(x+17,26,6,6,"#182341")+rect(x+32,26,6,6,"#182341")+
      text(x+28,87,label.includes("allow")?"OPEN":"SHUT",mark):
      sequence(9,n=>rect(x+8+n*5,19,1+(Number(num)+n*3)%4,27,"#dbedff"))+text(x+28,87,"Row "+(k+1),gold);
    return tile(k,label,rect(x,5,57,94,on?"#30658a":"#243859")+art+text(x+28,66,num)+
      (on?rect(x,96,57,4,mint):""));
  }).join(""));
}
export function grid(trail,rocks,bad){
  const p=trail.at(-1);
  return svg(sequence(9,k=>{
    const x=70+k%3*60,y=2+Math.floor(k/3)*54;
    const cell=rect(x,y,56,50,trail.includes(k)?"#21615d":"#233b61");
    if(k===p)return cell+rect(x+10,y+11,36,27,bad?red:mint)+rect(x+14,y+15,28,16,"#101934")+
      rect(x+18,y+19,4,7,"white")+rect(x+34,y+19,4,7,"white")+rect(x+26,y+5,4,7,gold);
    const rock=rocks.includes(k),dx=k%3-p%3,dy=Math.floor(k/3)-Math.floor(p/3);
    const art=cell+(rock?`<path fill="#818baa" d="M${x+6} ${y+37}l8-22 17-6 16 16 3 12z"/>`:k===8?
      `<path fill="${gold}" d="M${x+28} ${y+5}l6 12 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z"/>`:rect(x+24,y+21,8,8,blue));
    const d=dy<0?0:dx>0?1:dy>0?2:3;
    return Math.abs(dx)+Math.abs(dy)===1?tile(d,["Up","Right","Down","Left"][d],art):art;
  }),165);
}
export function consoles(i,j,[x,y]){
  if(i===4){
    const base=12+4*j;
    return svg(sequence(base/2+1,k=>{
      const h=72*k*(base-2*k)/(base*base/8),left=8+k*304/(base/2+1);
      return tile(10+k,"Price "+k,rect(left,6,24,94,"#182845")+rect(left,80-h,24,h+3,x===k?gold:blue)+text(left+12,98,k));
    }));
  }
  if(i===5||i===7){
    const cloud=i===7,units=cloud?6+3*j:7+2*j;
    return svg(sequence(2,row=>{
      const value=row?(cloud?units-x:y):x;
      const capacity=cloud?(row?10:6):(row?units:3+j);
      return text(38,31+row*49,(cloud?["Node A","Node B"]:["Homes","Store"])[row])+
        sequence(units,k=>tile(10+row*25+k+1,"Set "+(k+1),
          rect(77+k*19,9+row*49,16,34,k>=value?"#223b57":k>=capacity||!cloud&&k+1+(row?x:y)>units?red:row?mint:gold)+
          rect(80+k*19,16+row*49,10,4,"#121e34")));
    }));
  }
  if(i===6){
    const pos=v=>130-v*13;
    const path=`<path stroke="${mint}" stroke-width="3" d="M38 ${pos(y)}L286 ${pos(y+2*x)}"/>`;
    return svg(sequence(10,k=>rect(30,pos(k),268,1,"#263859")+text(16,pos(k)+4,k))+path+sequence(3,k=>{
      const target=(j+1)*k+3-j,px=38+k*124;
      return `<circle cx="${px}" cy="${pos(target)}" r="9" fill="none" stroke="${gold}" stroke-width="3"/>`+
        sequence(10,n=>tile(10+k*25+n,"Set prediction at "+k+" to "+n,rect(px-15,pos(n)-6,30,13,"transparent")+
        (n===x*k+y?rect(px-5,pos(n)-5,10,10,mint):"")));
    }),144);
  }
  return "";
}
export function sorter(xs){
  return svg(xs.map((x,k)=>rect(10+76*k,92-19*x,60,x*19,[blue,mint,red,gold][x-1])+text(40+76*k,86,x,"#101932")+
    (k===3?"":tile(k,"Swap "+x+" and "+xs[k+1],rect(59+k*76,4,37,32,"#385077")+text(77+k*76,25,"⇄")))).join(""));
}
