const esbuild=require('esbuild')
const code=esbuild.buildSync({entryPoints:['src/curriculum/catalogue.js'],bundle:true,platform:'node',write:false}).outputFiles[0].text
const obj={exports:{}}
new Function('module','exports','require',code)(obj,obj.exports,require)
const {library,plan}=obj.exports
require('fs').writeFileSync('cap26.json',JSON.stringify(library.map(c=>plan(c.ci,99).tasks.map(t=>({code:t.choices?null:t.answer,choice:t.choices?.indexOf(t.answer),runs:!!t.l})))))
