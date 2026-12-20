// These keys are the persisted v1 contract. Keep previous drafts even when an
// exercise changes shape. Linked and repair tasks have distinct source slots.
export function lessonSlots(c,r,model,tasks){
  const {ci}=c,{p,key}=r;
  const studioTask=r.foundation?.task?.spec
  const newReport=studioTask?.fields || studioTask?.webTest?.entry || studioTask?.fieldLab?.reportKeys || c.id==="studio14" || (studioTask?.fieldLab?.entry && studioTask.fieldLab.entry!=="solve") || studioTask?.reportFields
  const changedExercise = newReport || (ci===0 && [3,8,41,43].includes(p)) || (ci===1 && p>=13 && p<=31) || (ci===36 && p===3) || (c.id==="studio1" && p>=50) || (c.ai && r.foundation?.task?.spec?.fieldLab?.kind==="script");
  const draftKey = (n) => key + (model.revision || "") + (changedExercise ? "_sequence" : "") + (tasks[n].application && c.id==="rust" ? "_rover" : tasks[n].application || tasks[n].linked || tasks[n].repair ? "_app" : "_s") + n;
  return {draftKey,nameKey:key+"_binding",stage:"step26_"+key+(model.revision||""),help:"help26_"+key};
}
