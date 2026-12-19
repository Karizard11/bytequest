import {objectCourses} from './polyglot'
import {toolbox} from './tools-course'
import {modeling} from './models'
export const otherCourses=[
 ['three','Three.js','Build real JavaScript meshes, then orbit the results, compare geometry and assemble a solar garden.','box','#74f1e0','After JavaScript','Solar garden',add=>modeling(add,false)],
 ['blender','Blender Python','Learn bpy through a simulated subset. Inspect your model, then use the included scripts in Blender.','boxes','#ffb372','After Python','Solar garden',add=>modeling(add,true)],
 ['jslibs','JavaScript Libraries','Process lists with Lodash and prepare chart data with d3-array.','javascript','#ffdc67','After JavaScript','Chart summary',toolbox],
 ...objectCourses
]
