// Compile in isolation so the shipped index cannot drift from lesson generation.
const esbuild = require("esbuild");
function courseIndex(){
  const source=esbuild.buildSync({
    stdin:{contents:`
      import {library,projectKeys} from "./src/curriculum/catalogue";
      import {projectFor} from "./project-briefs";
      module.exports={projects:[...projectKeys],courses:library.map(c=>{
        const project=c.kit?projectFor(c):null;
        return {mainCount:c.mainCount,total:c.lessons.length,coreCount:c.coreCount,
          first:{title:c.units[0].title,project:project?.title,sprints:project?.sprints.map(([name])=>[name])}}
      })}`,resolveDir:__dirname},
    platform:"node",bundle:true,write:false,format:"cjs"
  }).outputFiles[0].text;
  const mod={};
  new Function("module","require",source)(mod,require);
  return mod.exports;
}
module.exports={courseIndex};
