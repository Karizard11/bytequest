import {guideFor} from './src/island/guide'

// Both groups use the live inputs. Keep the count visible even without color.
const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
const group=(x,y,d)=>`<g transform="translate(${x} ${y})">${d}</g>`
const ink='#132744',cream='#fff2d2',mint='#65ffcf',gold='#ffce55',coral='#ff6856'
const check=path('M4 10l3 -3 3 3 6 -6 3 3 -9 9z',ink)
function item(i,right,color){
 const base=rect(0,0,22,21,ink,3)+rect(1,1,20,17,color,2)+rect(2,1,18,3,cream)
 switch(i){
 case 0:case 2:return base+rect(8,1,6,8,ink)+rect(3,12,6,3,cream)
 case 1:return right?rect(6,0,9,21,ink)+rect(7,1,7,17,color):base+rect(3,6,16,1,ink)+rect(3,12,16,1,ink)
 case 3:return base+dot(11,10,6,ink)+dot(11,10,3,cream)
 case 4:return base+(right?path('M2 11l7 -6v3h10v5H9v3z',ink):rect(5,7,12,2,ink)+rect(5,11,7,2,ink))
 case 5:return right?path('M12 0H5L1 12H9L6 21L21 7H12L16 0',color):base+rect(10,1,2,17,ink)+rect(1,9,20,2,ink)
 case 6:return dot(11,10,10,ink)+dot(11,10,8,color)+dot(8,7,3,cream)
 case 7:return base+rect(4,6,14,2,ink)+rect(4,11,9,2,ink)
 case 8:return base+check
 case 9:return dot(11,10,10,ink)+dot(11,10,9,color)+path('M9 4L17 10 9 16z',ink)
 }
}
function centerpiece(i){
 const window=rect(-16,69,32,11,ink,2)+rect(-13,71,9,6,mint)+rect(0,71,11,6,mint)
 const pole=rect(-2,32,4,62,ink)+path('M0 33h25l-6 6 6 6H0',coral)
 const head=rect(-23,57,46,38,cream,9)+rect(-19,61,38,24,ink,6)+dot(-8,72,4,mint)+dot(8,72,4,mint)
 return [
  pole+rect(-20,65,40,31,cream)+window+rect(-24,60,48,6,coral,2),
  rect(-14,32,14,48,ink)+rect(-14,42,14,7,coral)+rect(-23,60,46,39,coral)+window+dot(-12,23,7,cream)+dot(-21,15,6,cream),
  pole+head,
  path('M-20 97L0 38 20 97H12L0 58 -12 97z',cream)+dot(0,40,10,coral)+dot(0,40,5,cream)+`<path d="M-16 22q-16 18 0 36M16 22q16 18 0 36" fill="none" stroke="${mint}" stroke-width="5"/>`,
  rect(-20,61,40,34,cream)+window+path('M-18 44H18L28 66H-28Z',coral)+path('M-6 44H6L10 66H-10Z',cream),
  rect(-8,38,16,10,ink)+rect(-20,44,40,50,ink,5)+repeat(3,k=>rect(-15,50+k*14,30,10,mint,2)),
  dot(0,69,23,cream)+rect(-23,69,46,26,cream)+window+path('M-7 56L21 30 29 41 0 65z',ink),
  repeat(3,k=>rect(-23,37+k*20,46,18,ink,3)+dot(-14,46+k*20,4,mint)+rect(-4,43+k*20,20,5,'#657ea2')),
  rect(-19,38,38,57,cream,4)+rect(-10,34,20,10,ink,3)+group(-11,47,check)+group(-11,68,check),
  head+rect(-17,43,34,8,coral,3)+dot(-20,43,6,gold)+dot(20,43,6,gold)
 ][i]
}
export function scene(p,[a,b]){
 const i=p.i,g=guideFor(i),night=[3,7,9].includes(i)
 const sky=rect(0,0,440,136,night?'#243360':'#65cae3')+dot(359,26,17,night?cream:'#ffe082')+
  (night?repeat(29,j=>dot((j*113)%440,7+j*25%49,1.2,cream)):repeat(4,j=>group(36+105*j,19+j*29%25,rect(-25,0,55,8,'#c3f2ff',5)+dot(-5,-2,9,'#c3f2ff'))))+
  path('M0 65l51 -27 48 26 54 -27 44 35 77 -26 42 23 86 -31 38 23v67H0',night?'#294574':'#44abb4')+
  path('M0 71L40 58 76 67 124 51 190 78 302 55 340 71 397 60 440 72V100H0',night?'#20405e':'#218b91')+
  rect(0,81,440,55,night?'#126185':'#1787aa')+repeat(32,j=>rect((j*127)%440,84+j*23%51,5+j%14,2,'#83eee7',1))
 const floor=i===0?path('M19 92H418L392 117H62Z',ink)+path('M19 92H418L410 100H34Z',coral)+repeat(10,j=>dot(87+j*29,108,3,cream)):
  rect(20,93,400,21,ink,6)+rect(19,93,402,6,cream,2)+repeat(17,j=>dot(39+j*23,107,4,'#557299'))
 const items=[a,b].map((n,j)=>repeat(n,k=>group(103+j*208+25*(k%4-(Math.min(4,n-4*Math.floor(k/4))-1)/2),72-22*Math.floor(k/4),item(i,j,j?mint:gold)))).join('')
 return `<svg class="picture24" viewBox="0 0 440 136" role="img" aria-label="${a} ${g.left}, ${b} ${g.right}">${sky}<g class="cargo24">${group(220,0,centerpiece(i))}${items}${floor}</g></svg>`
}

