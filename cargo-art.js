// A single scene with independent motion for the gantry, status lamps and load.
export function yardArt(chapter){
 const [top,low,sun,port,water]=[
 ['#337bc5','#a8f0e6','#fff3a6','#32749b','#149abb'],
 ['#6256b4','#ffbc96','#fff1ab','#525883','#467baa'],
 ['#1e9fa8','#ffe3ae','#fffdc4','#387e8e','#169cae'],
 ['#733f99','#ff8f84','#ffe5a4','#544378','#564c91'],
 ['#191f58','#7554b6','#d7efff','#373a71','#39409b']
 ][chapter]
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const rack=(x,y,color)=>`<g transform="translate(${x} ${y})"><rect width="72" height="28" rx="2" fill="#142f52"/><rect x="2" y="2" width="68" height="23" fill="${color}"/><path d="M6 4h60" stroke="#fff" opacity=".4"/>${repeat(8,i=>'<path d="M'+(8+i*8)+' 7v16" stroke="#193657" opacity=".35" stroke-width="3"/>')}<path d="M8 15h16v6H8z" fill="#ffefbd"/></g>`
 const crane=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})" stroke="${port}" fill="none"><path stroke-width="6" d="M-24 103L0 4l22 99M-50 34H99"/><path stroke-width="2" d="M-45 30L0 4l91 26M-47 30h142M-14 72l22-23m-17 0l23 23M66 34v36m7-36v36"/><path fill="${port}" d="M-47 38h24v13h-24zM59 70h21v5H59zM6 37h19v14H6z"/><path d="M9 39h12v5H9z" fill="${sun}"/></g>`
 return `<svg class="yardArt" viewBox="0 0 620 236" aria-hidden="true">
 <defs><linearGradient id="cargoSky" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient>
 <linearGradient id="cargoRay" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".7"/><stop offset="1" stop-color="currentColor" stop-opacity=".08"/></linearGradient>
 <pattern id="yardStripe" width="20" height="10" patternUnits="userSpaceOnUse"><path d="M0 10l8-10h10l-8 10" fill="#ffbc55"/></pattern></defs>
 <rect width="620" height="156" fill="url(#cargoSky)"/>
 <circle cx="472" cy="76" r="58" fill="${sun}" opacity=".15"/><circle cx="472" cy="76" r="39" fill="${sun}"/>
 ${chapter===4?repeat(40,i=>'<circle r="1.2" fill="white" cx="'+(i*137%620)+'" cy="'+(i*i*7%93)+'"/>'):''}
 <path d="M-5 57h36l14-11h27l10 8h57l13 7h-157M358 51h34l14-7h26l12 9h39l-9 4H358M500 86h89l17-13h21v17H500" fill="white" opacity=".38"/>
 <path d="M0 142V90l56 23 41-28 86 34 59-20 114 32 91-24 54 13 48-20 71-13v72" fill="${port}" opacity=".4"/>
 <g fill="${port}">${repeat(31,i=>{let y=114+i*i*13%29;return '<rect x="'+(20*i)+'" width="21" y="'+y+'" height="'+(151-y)+'"/><path stroke="'+sun+'" stroke-width="3" d="M'+(20*i+5)+' '+(y+6)+'h4"/>'})}</g>
 ${crane(52,21,1.22)}${crane(201,66,.85)}${crane(585,44,1.04)}
 <path d="M0 145h620v48H0z" fill="${water}"/>
 ${repeat(44,i=>'<rect x="'+(i*113%600)+'" y="'+(146+i*i%33)+'" width="'+(4+i*7%44)+'" height="2" fill="#cffafe" opacity=".36"/>')}
 <path d="M377 150h118l-14 15h-92z" fill="#1f385d"/><path d="M401 150v-13h17v-9h9v9h37v13z" fill="#fff0d7"/><path stroke="#275477" stroke-width="5" stroke-dasharray="7 4" d="M405 143h55"/>
 ${rack(-3,147,'#ff8051')}${rack(70,147,'#45c7c2')}${rack(19,119,'#ffb453')}${rack(533,147,'#e56765')}${rack(570,119,'#edb657')}
 <path fill="#112542" d="M0 189h620v47H0z"/><path fill="#354b69" d="M0 170h620v10H0z"/>
 <path fill="#14233f" d="M0 176h620v36H0z"/>
 <path fill="#7294aa" d="M0 176h620v4H0z"/>
 ${repeat(23,i=>`<g transform="translate(${11+i*27} 193)"><circle r="10" fill="#54718c"/><circle r="7" fill="#293a5a"/><circle r="3" fill="#88a9c2"/></g>`)}
 <path fill="#587696" d="M0 206h620v5H0z"/><path fill="url(#yardStripe)" d="M0 211h620v9H0z"/>
 <path fill="#2d4164" d="M0 223h620v5H0z"/>
 <g class="cargoBox"><rect x="-37" y="117" width="74" height="59" rx="5" fill="#442c49"/><path d="M-34 122h68v50h-68z" fill="#f19245"/><path fill="#ffca69" d="M-34 122h68v8h-68zM-34 165h68v6h-68z"/><path fill="#ac553c" d="M-28 122h5v50h-5zM23 122h5v50h-5z"/><rect x="-18" y="133" width="36" height="25" rx="3" fill="#fff2c6"/><text id="crateNumber" x="0" y="152" text-anchor="middle" font-family="monospace" font-size="18" font-weight="bold" fill="#283655">01</text></g>
 <g stroke="#142442" stroke-width="5"><rect x="232" y="44" width="22" height="134" rx="6" fill="#58749d"/><rect x="366" y="44" width="22" height="134" rx="6" fill="#58749d"/>
 <rect x="217" y="26" width="186" height="56" rx="12" fill="#edf6f5"/><rect x="246" y="35" width="128" height="38" rx="7" fill="#13253e"/></g>
 <path d="M225 49h13m-13 8h13m144-8h13m-13 8h13" stroke="#627898" stroke-width="4"/>
 <path stroke="#ffc157" stroke-width="6" stroke-dasharray="7 5" d="M243 138v32m134-32v32"/>
 <path d="M269 85h82l14 88H255z" fill="url(#cargoRay)" opacity=".65"/><path d="M266 85h88" stroke="currentColor" stroke-width="4"/>
 <text id="scanStatus" fill="currentColor" font-family="monospace" font-weight="bold" text-anchor="middle" x="310" y="61" font-size="19">READY</text>
 <g class="yardBot"><path d="M156 85h38v7h-38zM166 69h18v29h-18z" fill="#163456"/><path d="M175 54v13" stroke="#17304c" stroke-width="4"/><circle cx="175" cy="53" r="4" fill="#ffc755"/>
 <rect x="146" y="65" width="58" height="35" rx="12" fill="#d9f3ff" stroke="#17304c" stroke-width="4"/><rect x="154" y="71" width="42" height="22" rx="7" fill="#152747"/><path d="M168 78v9m14-9v9" stroke="currentColor" stroke-width="5"/><path d="M166 105h18" stroke="currentColor" stroke-width="4"/></g></svg>`
}

