let preferences;
export function configureHaptics(save){preferences=save}
export function haptic(kind,host=globalThis){
  if(!preferences||preferences.reduce||preferences.haptics===false||host.document?.hidden)return;
  try{
    if(host.questHaptic)host.questHaptic(kind);
    else host.navigator?.vibrate?.(({run:8,hit:16,win:20,level:[15,45,20]})[kind]);
  }catch{/* Optional device capability. */}
}
