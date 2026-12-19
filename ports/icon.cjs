// Render the existing game logo at app-icon sizes.
const fs=require('fs'),path=require('path'),{chromium}=require('playwright-core')
const u32=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n);return b}
async function make(){
 const browser=await chromium.launch({channel:'chrome',headless:true})
 const tab=await browser.newPage()
 await tab.goto(require('url').pathToFileURL(path.resolve('../outputs/ByteQuest.html')).href)
 const icons=[]
 for(const [i,n] of [128,256,512,1024].entries()){
  const png=Buffer.from(await tab.evaluate(n=>{
    const c=document.createElement('canvas');c.width=c.height=n
    const g=c.getContext('2d');g.scale(n/1024,n/1024)
    function tile(p,r,color){g.fillStyle=color;g.beginPath();g.roundRect(p,p,1024-2*p,1024-2*p,r);g.fill()}
    const fill=g.createLinearGradient(230,0,760,950)
    fill.addColorStop(0,'#273062');fill.addColorStop(1,'#10132f')
    tile(90,192,'#0b0e1e');tile(94,188,'#42d9d1');tile(110,175,fill)
    g.imageSmoothingEnabled=false
    g.drawImage(document.getElementById('logo'),148,213,728,616)
    return c.toDataURL().split(',')[1]
  },n),'base64')
  if(n===512)fs.writeFileSync('ports/icon.png',png)
  icons.push(Buffer.from(['ic07','ic08','ic09','ic10'][i]),u32(png.length+8),png)
 }
 const data=Buffer.concat(icons)
 fs.writeFileSync('ports/icon.icns',Buffer.concat([Buffer.from('icns'),u32(data.length+8),data]))
 await browser.close()
}
make().catch(e=>{console.error(e);process.exit(1)})
