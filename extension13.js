import {caseUnits} from './case-lab13'
import {workshops} from './workshop13'
export function extensions(c){return [...caseUnits(c),...workshops(c)].sort((a,b)=>a.track-b.track)}
