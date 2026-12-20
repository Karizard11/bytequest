import {caseUnits} from './case-lab'
import {workshops} from './workshops'
export function extensions(c){return [...caseUnits(c),...workshops(c)].sort((a,b)=>a.track-b.track)}
