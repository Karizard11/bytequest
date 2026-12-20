// Task positions refer to the authored plan before optional linked work is skipped.
// Revision changes isolate rewritten tasks from a previous version's history.
export const taskId = (key, revision, index) => [key, revision || "", index].join(":");
export const stageId = (key, step) => taskId(key, "stage", step);
export const stageKey=(key,revision)=>"step26_"+key+(revision||"");
export const taskKey=/^[\w-]{1,80}:[\w-]{0,40}:\d{1,3}$/;
