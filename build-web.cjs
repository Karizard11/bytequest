const fs=require("node:fs");
const {createHash}=require("node:crypto");
const {join}=require("node:path");
const chunk=18*1024*1024;
function verifySize(bytes){
  if(bytes>=20*1024*1024)throw Error("Web asset must be smaller than 20 MiB");
}
function buildWeb({dir,read,app,arrival,pack,packs,css,sources}){
  const hash=createHash("sha256"),files=[],chunks={};
  fs.mkdirSync(join(dir,"labs"),{recursive:true});
  function emit(name,data){
    verifySize(Buffer.byteLength(data));
    fs.writeFileSync(join(dir,name),data);
    files.push(name);hash.update(name).update(data);
  }
  for(const [group,items] of Object.entries(packs)){
    const bytes=Buffer.from(JSON.stringify(items));
    chunks[group]=[];
    for(let i=0;i<bytes.length;i+=chunk){
      const path="labs/"+group+"-"+(i/chunk)+".bin";
      emit(path,bytes.subarray(i,i+chunk));chunks[group].push(path);
    }
  }
  emit("icon-512.png",fs.readFileSync("ports/icon.png"));
  emit("icon.svg",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#10162c"/><path fill="#74f6e4" d="M14 5h4v5h8v3h2v12H4V13h2v-3h8z"/><path fill="#10162c" d="M9 15h4v6H9zm10 0h4v6h-4z"/></svg>');
  emit("manifest.webmanifest",JSON.stringify({name:"ByteQuest",short_name:"ByteQuest",display:"standalone",scope:"./",start_url:"./",theme_color:"#10162c",background_color:"#10162c",icons:[
    {src:"icon-512.png",sizes:"512x512",type:"image/png"},{src:"icon.svg",sizes:"any",type:"image/svg+xml"}
  ]}));
  const loaderHash=createHash("sha256").update(require("./src/web/frame.cjs").loader).digest("base64");
  const policy="default-src 'none'; script-src 'self' blob: 'unsafe-eval' 'sha256-"+loaderHash+"'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' blob: data:; connect-src 'self' blob:; worker-src 'self' blob:; frame-src 'self' blob: data:; manifest-src 'self'; base-uri 'none'; form-action 'none'";
  const headers={"Content-Security-Policy":policy+"; frame-ancestors 'none'","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Cache-Control":"no-cache"};
  emit("game.css",css);
  emit("game.js",app);
  emit("launch.js","window.QUEST_CHUNKS="+JSON.stringify(chunks)+";\n"+pack+arrival);
  emit("register.js",read("src/web/register.js"));
  emit("index.html",read("index.html")
    .replace(/<meta http-equiv="Content-Security-Policy"[^>]+>/,'<meta http-equiv="Content-Security-Policy" content="'+policy+'">')
    .replace("<style>/*STYLE*/</style>",'<meta name="theme-color" content="#10162c"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg"><link rel="stylesheet" href="game.css">')
    .replace("<script>/*APP*/</script>",()=>sources+'<script src="launch.js"></script><script src="register.js"></script>'));
  fs.writeFileSync(join(dir,"_headers"),"/*\n"+Object.entries(headers).map(([k,v])=>"  "+k+": "+v).join("\n")+"\n");
  fs.writeFileSync(join(dir,"vercel.json"),JSON.stringify({headers:[{source:"/(.*)",headers:Object.entries(headers).map(([key,value])=>({key,value}))}]}));
  const worker=read("src/web/sw.js");
  const version=hash.copy().update(worker).digest("hex").slice(0,16);
  const labs=files.filter(x=>x.startsWith("labs/"));
  const core=files.filter(x=>!x.startsWith("labs/"));
  emit("sw.js","const CACHE='"+version+"',CORE_FILES="+JSON.stringify(core)+",LAB_FILES="+JSON.stringify(labs)+";\n"+worker);
  console.log("Web PWA",version,files.length,"assets",dir);
}
module.exports={buildWeb,verifySize};
