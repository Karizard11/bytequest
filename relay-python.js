import {pythonBanks} from "./series-python"
import outputs from "./series-traces.json"

// A changed interface for a second client. The first and last measurements
// never appear as a pair in the teaching sequence. Name both to make their
// meaning explicit and to remove the original dependence on column order.
const fields={
 trainai:"crates errors trips absolute_error predictions max_difference absolute_errors mse gradient updated_weight weight mae flags false_alerts excess inactive mae_1 gap slope beats_baseline",
 llmai:"tokens repeats first_id next_id pairs self_pairs outgoing max_probability seed continuing_tokens triples prefixes dot cosine max_score weighted_sum vocabulary missing contexts dead_end",
 ragai:"documents excluded all_text public_text chunks pairs overlaps best_index added_words expanded_size ranking top_id usable excluded_matches sources abstain retrieved rejected weights abstain",
 agentai:"actions unknown operations bookings history finished requests valid_total classes unknown allowed approved trimmed recent_keys processed stopped accepted skipped log pending",
 evalai:"correct accuracy dev_size in_dev passed slow true_positives true_negatives wins accuracy_gain streaks consecutive_pairs times late credits within_budget slow incorrect_slow accuracy release",
 studio1:"party valid decisions boarded remaining passengers fits strict_sizes answers detected tests both_outcomes failures unaffected totals previous_total original agree expected both_detected",
 studio4:"references first_row parties records cleaned unique_count valid total labels rejected pairs round_trip files skipped bookings passengers rejected passed bookings duplicates",
 studio5:"methods unsupported references seats statuses unsupported bookings reserved sql writes statuses storage statuses conflicts queued consolidated statuses reads statuses reserved",
 studio8:"delays coverage mean outliers peak empty_bars heights truncated_range seconds labels labels caption minimum distances rates winner peak caption heights summary",
 studio9:"first_date same_date totals total predictions errors training forecasts errors max_error covered missed predictions preferred_lag predictions mae radius covered lag unmet",
 studio10:"irradiance energy temperatures windy factors peak_dc converted peak_ac intervals hours power yield_kwh_per_kw losses peak_loss differences mae power energy_wh model_wh coverage",
 studio11:"training future_count minimum scaled slope predictions predictions max_error mae accepted mean changed count records outside all_outside errors rollback mae promote",
 studio15:"pattern parts present length allowed header handler routes query method context heading name cleaned errors redisplay selected permitted status redisplay",
 studio16:"name static_enabled status service raw conversion_failed valid errors seats display names shared_config blueprints matched status method_error status both_ok name is_json",
 studio17:"fields extra errors over_capacity receipt schema_type required methods accepted port dependency parameters status body title docs stale extra_acceptances status remaining",
 studio18:"shape broadcast_size predictions shape bias_gradient accumulated_weight_gradient errors mse gradients bias_gradient weight mse batch_sizes discarded predictions large_errors state restored training_size error",
 studio19:"count rows linear peak errors rmse losses predictions inference difference split training_mean gaps rises stopped_at epochs kernel change predictions promote"
}

export function reportTask(c,j,original){
 const names=fields[c.id]
 if(!names)return
 const u=pythonBanks[c.id][j]
 const [first,last]=names.split(" ").slice(2*j,2*j+2)
 const answer="def solve(x):\n    "+((u.pre?u.pre+"\n":"")+
  'return {"'+first+'": '+u.parts[0][1]+', "'+last+'": '+u.parts[3][1]+'}').replaceAll("\n","\n    ")
 const topic=[u.intro||"Use the input shown in the lab.",u.idea,
  "A dashboard now reads named fields. Write Python solve(x). Return a dictionary with exactly these two keys.",
  '"'+first+'" → '+u.parts[0][0],'"'+last+'" → '+u.parts[3][0],
  "Keep each value in its original type. The dashboard can read the fields in either order."].join("\n")
 const fixtures=[1,3,2]
 const lab=original.spec.fieldLab
 const fieldLab={...lab,answer,instructions:topic,chart:false,labels:[first,last],report:true,
  cases:fixtures.map(n=>u.cases[n]),
  expected:fixtures.map(n=>{
   const row=outputs[c.id][j][n]
   return {[first]:row[0],[last]:row[3]}
  })}
 return {...original,caption:"Dashboard request · "+c.units[j].title,topic,answer,
  context:["Original four measurements for reference",u.parts.map(([label],i)=>(i+1)+". "+label).join("\n")],
  spec:{...original.spec,fieldLab},
  hint:"Work out each value on its own. A dictionary pairs a quoted key with a value, for example {\"total\": count}. Check the two key names before submitting.",
  why:"The dashboard reads the result by key. Reordering the fields leaves their meaning intact. "+u.idea}
}
