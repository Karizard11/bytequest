// Use stable names for measurements across a chapter. Script-based introductions
// and the stand-alone delivery tasks have their own interfaces.
const reports={
 trainai:`-
estimate_baseline trips mean_time actual error
predict_trips estimates latest exact worst_error
measure_errors absolute squared mae mse
update_weight first_gradient gradients mean_gradient weight
train_passes first_weight weights prediction mae
flag_delays flags correct_alerts missed false_alerts
activate_units excess shortfall estimates inactive
choose_slope error_one error_two slope gap
evaluate_model slope prediction error beats_baseline`,
 llmai:`-
encode_words first_id ids recovered next_id
-
count_successors total counts probabilities highest
generate_pair seed first second contexts
inspect_context triples history continuations prefixes
compare_vectors dot length_a length_b cosine
weight_values largest weights first_best weighted_sum
smooth_counts vocabulary denominator probabilities unseen
generate_text contexts tokens sentence stopped`,
 ragai:`filter_sources total usable texts excluded
index_sources documents public expired available
split_passages count origins texts chunks
-
expand_query added scores new_matches size
rank_documents ranked first_two scores top_id
check_access usable scores best_id excluded_matches
verify_claim supporting_ids count evidence abstain
evaluate_retrieval retrieved useful precision rejected
find_evidence weights ranked evidence abstain`,
 agentai:`inspect_actions actions reads bookings unknown
describe_calls operations supported_keys unsupported bookings
log_actions log completed pending finished
validate_bookings requests valid_keys invalid_quantities total
classify_calls kinds resources tools unknown
check_permissions allowed permitted_keys denied_keys approved
trim_context removed keys recent distinct_keys
apply_budget processed remaining untouched stopped
prevent_repeats accepted duplicates count skipped
audit_actions log seats accepted unprocessed`,
 evalai:`-
split_trials size labels held_out seen
grade_trials passed failures pass_rate slow
count_outcomes true_positive false_positive false_negative true_negative
compare_candidates wins losses ties accuracy_change
measure_streaks streaks longest latest failed_pairs
summarise_latency times mean p75 slow
track_spending total mean per_success within_budget
compare_segments slow_count slow_accuracy other_accuracy slow_failure
decide_release accuracy worst_latency cost release`
}
export function aiContract(id,j){
 const row=reports[id]?.split("\n")[j]
 if(!row||row==="-")return
 const [entry,...keys]=row.split(" ")
 return {entry,keys}
}

const names={
 node:"readPort readRoster logArrival serveStatus appendAudit listManifest dispatchCommand countEvents serveSchedule serveRoster",
 ts:"awardPoints summariseTeam formatPayment describeEvent summariseValues decodePoint importRecord editProfile readFlag priceReceipt",
 jslibs:"batchItems reconcileStock groupDepartures publishTimes indexItems plotDay markTrend groupBins showStock describeChart",
 game:"collectCrystal unlockGate ridePlatform crossBridge enterRoom flipSwitch restartAtCheckpoint showReward countBumps finishTurn",
 systems:"sizePool inspectCache dispatchJobs planCapacity checkLatency mapPartitions checkReplicas countRetries admitRequests assessBurst",
 workai:"checkNotice",promptai:"checkBrief",vibeai:"checkPrototype",engai:"checkPatch",skillai:"checkSkill"
}
export function nameFunction(id,j,t){
 const w=t.spec?.webTest
 if(!w||!t.answer?.includes("function solve("))return false
 const choices=names[id]?.split(" ")
 const entry=w.fn?"apply"+w.fn[0].toUpperCase()+w.fn.slice(1):choices?.[j]||choices?.[0]
 if(!entry)return false
 const rename=s=>s?.replace(/\bsolve\b/g,entry)
 for(const key of ["answer","start","topic","sample"])t[key]=rename(t[key])
 t.spec={...t.spec,webTest:{...w,entry,reference:rename(w.reference),baseline:rename(w.baseline)}}
 return true
}
