// Render a fixed-size keepsake, without explorer names or private source code.
export function trophy(title,subtitle,art){
  const card=document.createElement("canvas");
  card.width=960;card.height=600;
  const ctx=card.getContext("2d");
  function box(color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  function label(text,y,size,color){
    ctx.fillStyle=color;ctx.font="bold "+size+"px monospace";
    ctx.textAlign="center";ctx.fillText(text,480,y,852);
  }
  box("#0f182e",0,0,960,600);
  box("#5fe8d5",16,16,928,568);
  box("#152649",24,24,912,552);
  for(let i=0;i<42;i++)box("#426795",48+21*i,48+i*73%432,4,4);
  label("BYTEQUEST  ★  I MADE THIS!",96,42,"#ffdc76");
  if(art){
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(art,144,120,672,294);
  }else{
    const rows=["11111111111","10111111101","10111111101","01111111110","00011111000","00001110000","00000100000","00001110000","00011111000"];
    rows.forEach((row,y)=>[...row].forEach((bit,x)=>{
      if(bit==="1")box(x===3?"#fff4b4":"#ffc85c",326+x*28,144+y*28,28,28);
    }));
  }
  label(title,478,40,"#fff");
  label(subtitle,536,25,"#88f5e3");
  card.toBlob(blob=>{
    if(!blob)return;
    const link=document.createElement("a");
    link.href=URL.createObjectURL(blob);
    link.download="ByteQuest-Trophy.png";
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  },"image/png");
}
