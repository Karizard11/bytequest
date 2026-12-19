const fs = require('fs')
require('esbuild').buildSync({entryPoints:['catalog.js'],platform:'node',bundle:true,outfile:'library.cjs'})
const {courses} = require('./library.cjs')
const lessons = id => courses.find(c => c.id===id).lessons
fs.writeFileSync('obj7.json',JSON.stringify(courses.filter(c=>c.id.startsWith('obj'))))
fs.writeFileSync('models7.json',JSON.stringify({bpy:lessons('blender'),three:lessons('three')}))
fs.mkdirSync('../outputs',{recursive:true})
require('./syllabus.cjs')
