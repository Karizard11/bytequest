import {pythonBanks} from "./series-python"
import {reportInputs} from "./field-course"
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

// These field projects request measurements two and four together for
// the first time. Both names belong to the client and remain case-sensitive.
const fieldKeys={
 ds:"after_undo popped waiting matches depth parent without_second reversed_middle evicted write_index first_count counts runs encoded free_count first_free visit_order edge_count degrees isolated",
 algo:"found at_or_above pair_sums first_max_index reached unvisited open_count nearest_distance swaps sorted merged_length unique right_peak first_peak_index pair_count matched_weight first_packs common_multiple best_gain last_gain",
 data:"recorded missing largest filtered_mean mean population_sd site_counts site_means median filled_total distinct top_count largest_rise rising_days rolling_sums last_deviation mae bias mae decision",
 science:"last_row means calibrated negative_hours changes falling_hours first_value peak_hour clipped adjustment centered standardized interpolated at_hour_two intercept residuals litres cumulative_litres held_kwh difference_kwh",
 ml:"later_count boundary_features predictions rmse scale scaled_features intercept errors baseline_mae winner actual_alerts missed worst_error flagged_fraction validation_sizes training_means remaining_mae change forecasts max_raw_error",
 solar:"azimuth zenith_cosine utc_hour local_minutes dni horizontal_direct projection horizontal_angle ground_fraction reflected diffuse global_error rise double_wind_temperature reference_watts delta_watts unlimited_watts clipped_watts interval_wh specific_yield",
 i2c:"read_byte clocks address_bits address_bytes second_byte little_endian recovered present missing address_sum low_byte scaled_word negative celsius winner write_byte last_value high_indices humidity_invalid temperature_delta",
 rs485:"margin level last_id terminated spans long_count first_gap available trial_end remaining bits duration_ms idle late_ms recovered success_start duration busy_fraction poll_start success",
 modbus:"count first_word checksum data_bytes amps kilowatts length valid received first_word amps excess charge remaining_percent stored_kwh missing_kwh low label net_watts words",
 netplus:"prefix mask usable last_host second_subnet addresses broadcast usable_peer failure_fraction all_failed unallocated fits connected passed network_address decision all_affected ticket no_failures failed_checks"
}

export function reportTask(c,j,original){
 const field=fieldKeys[c.id]
 const names=field||fields[c.id]
 if(!names)return
 const lab=original.spec.fieldLab
 const {u,cases}=field?reportInputs(c.id,j,lab):{u:pythonBanks[c.id][j]}
 const index=field?1:0
 const [first,last]=names.split(" ").slice(2*j,2*j+2)
 const answer="def solve(x):\n    "+((u.pre?u.pre+"\n":"")+
  'return {"'+first+'": '+u.parts[index][1]+', "'+last+'": '+u.parts[3][1]+'}').replaceAll("\n","\n    ")
 const intro=field?lab.instructions.split("\nWrite Python ")[0].replace(lab.entry+"(x)","solve(x)"):u.intro
 const topic=[intro||"Use the input shown in the lab.",u.idea,
  "A dashboard now reads named fields. Write Python solve(x). Return a dictionary with exactly these two keys.",
  '"'+first+'" → '+u.parts[index][0],'"'+last+'" → '+u.parts[3][0],
  "Keep each value in its original type. The dashboard can read the fields in either order.",
  lab.budget?"The final input has 96 prices. Stay within "+lab.budget+" executed Python lines per input.":""].filter(Boolean).join("\n")
 const fixtures=[1,3,2]
 const fieldLab={...lab,entry:"solve",reportKeys:null,kind:lab.kind==="script"?"debug":lab.kind,answer,instructions:topic,chart:false,labels:[first,last],report:true,
  cases:cases||fixtures.map(n=>u.cases[n])}
 // The field runtime executes its reference on the same input and verifies
 // bus transactions. Series labs use independently generated traces.
 if(!field)fieldLab.expected=fixtures.map(n=>{
  const row=outputs[c.id][j][n]
  return {[first]:row[0],[last]:row[3]}
 })
 return {...original,caption:"Dashboard request · "+c.units[j].title,topic,answer,
  context:["Chapter measurements for reference",u.parts.map(([label],i)=>(i+1)+". "+label).join("\n")],
  spec:{...original.spec,fieldLab},
  hint:"Work out each value on its own. A dictionary pairs a quoted key with a value, for example {\"total\": count}. Check the two key names before submitting.",
  why:"The dashboard reads the result by key. Reordering the fields leaves their meaning intact. "+u.idea}
}
