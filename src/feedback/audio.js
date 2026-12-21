export function melody(name,combo=0) {
  const notes={tap:[440],win:[392,494,587],bonk:[270,190],chest:[392,523,659,784,1047]};
  return notes[name].map(n=>n*2**(Math.min(combo,8)/12));
}
export function synth(enabled){
  let audio, timer, step=0;
  let paused=false;
  const pause=()=>{paused=true;audio?.suspend().catch(()=>{})};
  const resume=()=>{paused=false;if(enabled())audio?.resume().catch(()=>{})};
  globalThis.addEventListener?.("questPause",pause);
  globalThis.addEventListener?.("questResume",resume);
  function tone(freq,duration=.12,delay=0,type="sine",volume=.04){
    if(paused||!enabled()||document.hidden)return;
    try {
      audio??=new AudioContext();
      if(audio.state==="suspended")audio.resume().catch(()=>{});
      const at=audio.currentTime+delay;
      for(const harmonic of [1,2]){
        const osc=audio.createOscillator(), gain=audio.createGain();
        osc.type=type;
        osc.frequency.setValueAtTime(freq*harmonic,at);
        osc.frequency.exponentialRampToValueAtTime(freq*harmonic*(freq<280?.56:1.04),at+duration);
        gain.gain.setValueAtTime(.0001,at);
        gain.gain.exponentialRampToValueAtTime(volume/(harmonic**2),at+.009);
        gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
        osc.connect(gain).connect(audio.destination);
        osc.start(at);osc.stop(at+duration+.01);
      }
    }catch{/* Quiet mode on hosts without audio. */}
  }
  function effect(name,combo){
    melody(name,combo).forEach((n,i)=>tone(n,name==="tap"?.07:.22,.085*i,"triangle",name==="tap"?.016:.045));
  }
  function ambient(on){
    clearInterval(timer);
    if(on&&enabled()&&!document.hidden)timer=setInterval(()=>tone([330,494,587,659,494,440,392,294][step++%8],.54,0,"sine",.018),670);
  }
  return {tone,effect,ambient,dispose(){globalThis.removeEventListener?.("questPause",pause);globalThis.removeEventListener?.("questResume",resume);ambient(false);audio?.close()}};
}
