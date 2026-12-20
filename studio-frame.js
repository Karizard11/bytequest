// This module is bundled only for isolated, script-only preview frames.
import {createApp,computed,h,ref,nextTick} from "@vue/runtime-dom"
import {select} from "d3-selection"
import {scaleLinear,scaleBand} from "d3-scale"
import * as arrays from "d3-array"

import {inspectFrame} from "./studio-verify"
const d3={...arrays,select,scaleLinear,scaleBand}
window.runStudio=(code,frame)=>inspectFrame(code,frame,window,d3,{createApp,computed,h,ref,nextTick})
