import {shop} from "../state/collection";

// All shapes use whole pixels on the same 26px helmet grid as sprites.js.
const eyes={
  curious:"M9 13h3v5H9zM16 12h3v6h-3z",
  proud:"M8 13h5v2H8zM16 13h5v2h-5zM12 17h5v1h-5z",
  cheering:"M8 16v-3h2v-2h2v2h2v3h-2v-2h-2v2zM16 16v-3h2v-2h2v2h2v3h-2v-2h-2v2z",
  puzzled:"M8 12h2v2h2v-2h2v2h-2v2h2v2h-2v-2h-2v2H8v-2h2v-2H8zM17 13h4v2h-4z",
  aha:"M9 11h2v2h2v2h-2v2H9v-2H7v-2h2zM17 11h2v2h2v2h-2v2h-2v-2h-2v-2h2z"
};
const hats={
  [shop[0].value]:'<path fill="#253458" d="M5 6V4h3v-6h12v6h3v3H5z"/><path fill="#ff895d" d="M8 2h12v2H8z"/>',
  [shop[1].value]:'<path fill="#ffcd50" d="M6 6V0h2v2h4v-4h4v4h4V0h2v6z"/><path fill="#fe6173" d="M13 2h2v2h-2z"/>',
  [shop[11].value]:'<path fill="#92f873" d="M13 6V3H7v-5h5v2h3v-2h6v4h-6v4z"/>'
};
const pets={
  [shop[8].value]:'<path fill="#95baff" d="M0 4h2V2h7v2h2v4H0z"/><path fill="#60ffdb" d="M-1 5h13v1H-1zM3 9h5v1H3z"/>',
  [shop[9].value]:'<path fill="#ff765b" d="M-1 1h3v3h7V1h3v5h-2v3H8V8H3v1H1V6h-2z"/>',
  [shop[10].value]:'<path fill="#e49c69" d="M1 0h2v2h5V0h2v9H1z"/><path fill="#ffda84" d="M2 3h7v4H2z"/>',
  beacon:'<path fill="#ffde63" d="M-2 4h4V1h2v-2h3v2h2v3h4v2h-3v3H1V6h-3z"/>'
};
const dance={
  [shop[6].value]:'<path fill="#ff6686" d="M0 6h3V4h3V2h2V0h3v3H9v2H7v3H5v3H0z"/>',
  [shop[7].value]:'<path fill="#bd95ff" d="M1 0h7v2h2v6H8v2H1V8h-2V2h2z"/><path fill="white" d="M2 1h2v2H2zM5 4h2v2H5z"/>',
  [shop[12].value]:'<path stroke="#ffde63" stroke-width="2" d="M5 0v4m0 4v4M0 6h3m5 0h4M1 1l2 2m5 5 2 2"/>'
};
export function portrait(mood="curious",gear={}){
  const glasses=gear.visor===shop[2].value?'<path stroke="#fff4b3" fill="none" d="M6 10h8v9H6zM15 10h8v9h-8z"/>':
    gear.visor?'<path fill="#7557cf" d="M5 10h18v9H5z"/>':"";
  return `<svg viewBox="-4 -4 41 40" shape-rendering="crispEdges" class="buddy ${mood}" role="img" aria-label="Byte, ${mood}" style="--shell:${gear.paint||"var(--avatar,#fffef4)"}">
    <path fill="#101934" d="M5 34V23H1v-5h-2v-7h3V7h3V5h7V0h4v5h6v2h3v4h2v7h-2v4h-3v12H5z"/>
    <path fill="#a1b8e6" d="M6 31h6v2H6zM15 31h6v2h-6zM3 22h4v6H3zM21 22h4v6h-4zM4 9h20v11h-2v2H6v-2H4z"/>
    <path fill="var(--shell)" d="M4 9h2V7h15v2h2v9h-2v2H6v-2H4zM8 23h12v7H8z"/>
    <path fill="#172845" d="M6 12h2v-2h13v2h2v5h-2v2H8v-2H6zM11 25h7v3h-7z"/>
    ${glasses}<path fill="#5bffe2" d="M0 12h2v5H0zM25 12h2v5h-2zM13 1h2v2h-2zM13 26h3v1h-3z"/>
    <path class="eyes" fill="${gear.visor?"#ffe574":"#60ffdf"}" d="${eyes[gear.visor===shop[3].value?"aha":mood]}"/>
    ${hats[gear.hat]||""}
    ${gear.pet?`<g transform="translate(25 18)"><g class="pet">${pets[gear.pet]}<path fill="#192240" d="M3 4h1v2H3zM7 4h1v2H7z"/></g></g>`:""}
    ${mood==="cheering"&&gear.emote?`<g transform="translate(25 1)">${dance[gear.emote]}</g>`:""}</svg>`;
}
