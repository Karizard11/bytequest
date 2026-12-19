import {Buffer} from "buffer"

// One disposable volume for one exercise run. No system files or IndexedDB.
export function memoryFS(){
  const data=new Map(),folders=new Set(["/","/work"]),times=new Map()
  let clock=1700000000000
  const error=(code,p)=>{throw Object.assign(Error(code+" "+p),{code})}
  const parent=p=>p.slice(0,p.lastIndexOf("/"))||"/"
  const check=p=>{if(!data.has(p)&&!folders.has(p))error("ENOENT",p)}
  async function stat(p){
    check(p)
    const dir=folders.has(p),time=times.get(p)||0
    return {mode:dir?0o40755:0o100644,size:data.get(p)?.length||0,mtimeMs:time,ctimeMs:time,
      mtime:new Date(time),ctime:new Date(time),dev:1,ino:time/1000,uid:0,gid:0,
      isFile:()=>!dir,isDirectory:()=>dir,isSymbolicLink:()=>false}
  }
  const fs={
    stat,lstat:stat,
    async readFile(p,opts){
      check(p)
      if(folders.has(p))error("EISDIR",p)
      const b=Buffer.from(data.get(p))
      return opts==="utf8"||opts?.encoding?b.toString("utf8"):b
    },
    async writeFile(p,src){
      check(parent(p))
      if(folders.has(p))error("EISDIR",p)
      times.set(p,clock+=1000)
      data.set(p,Buffer.from(src))
    },
    async mkdir(p){
      if(folders.has(p)||data.has(p))error("EEXIST",p)
      check(parent(p));folders.add(p)
    },
    async readdir(p){
      check(p)
      return [...folders,...data.keys()].filter(k=>k!==p&&parent(k)===p).map(k=>k.slice(k.lastIndexOf("/")+1)).sort()
    },
    async unlink(p){check(p);data.delete(p)},
    async rmdir(p){
      if((await fs.readdir(p)).length)error("ENOTEMPTY",p)
      folders.delete(p)
    },
    async readlink(p){error("EINVAL",p)},
    async symlink(){error("ENOSYS","links")}
  }
  return {promises:fs}
}
