const cast=[
 ["Pip","My ferry reads signs. I still have to steer.","#ff9369"],
 ["Ada","The till ate my lunch money. Count it twice.","#f0bf58"],
 ["Kai","I brought a spare bridge. It’s a plank.","#48ded1"],
 ["Noor","One loop was plenty. Now I have forty socks.","#b08cf9"],
 ["Sol","I labelled every crate. Even the cat.","#ff796e"],
 ["Luz","I can spot a typo at twenty paces. Nineteen in fog.","#89db75"],
 ["Mei","I trained the gulls to sort. They kept the chips.","#fa9aca"],
 ["Ari","My backup plan has a backup boat.","#8ba9fd"],
 ["Zee","I hear a tiny squeak. Check the hinges.","#70ebe6"],
 ["Indy","Last one to the beacon brings snacks!","#ffd76d"]
];
export function crew(i){
  const [name,line,tint]=cast[i%10],skin=["#ffcc9d","#ba714b","#f3a478","#975239"][i%4];
  return `<div class="crew"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
    <path fill="${tint}" d="M1 16v-2h3v-2h8v2h3v2zM2 8V3h2V1h8v2h2v5z"/>
    <path fill="#34243f" d="M2 5h12v7H2z"/><path fill="${skin}" d="M4 6h8v1h2v3h-2v2H4v-2H2V7h2z"/>
    <path fill="#23213a" d="M5 7h1v2H5zM10 7h1v2h-1zM7 10h3v1H7z"/>
    <path fill="${tint}" d="${["M1 4h14v2H1z","M0 3h3v4H0zM13 3h3v4h-3z","M4 0h3v4H4zM7 4h8v2H7z","M1 5h2v5H1zM13 5h2v5h-2z","M5 0h6v3H5z"][i%5]}"/>
    <path fill="white" d="M7 2h2v2H7z"/></svg><span><b>${name}</b>　${line}</span></div>`;
}
