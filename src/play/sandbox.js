export function sandbox(open){
  open(`<h2>Sky painter</h2><p>How many rockets fit in a loop?</p>
    <label>Rockets <input type="range" min="1" max="32" value="7"></label>
    <label>Paint <input type="color" value="#fcd061"></label>
    <pre id="pattern"></pre><div id="sky"></div><button id="fire" class="primary">Launch!</button>`);
  const sky=document.getElementById("sky"),panel=sky.parentElement;
  const count=panel.querySelector('[type="range"]'),color=panel.querySelector('[type="color"]');
  function launch(){
    sky.replaceChildren();
    document.getElementById("pattern").textContent='for i in range('+count.value+'):\n    rocket("'+color.value+'")';
    for(let i=0;i<+count.value;i++){
      const star=document.createElement("span");
      star.textContent="✧";star.style.color=color.value;
      star.style.left=Math.random()*90+"%";star.style.top=Math.random()*75+"%";
      sky.append(star);
      if(!document.body.classList.contains("still"))star.animate([{transform:"translateY(220px) scale(.25)"},{transform:"scale(1.6)"},{transform:"scale(1)"}],{duration:650,delay:45*i});
    }
  }
  count.oninput=color.onchange=document.getElementById("fire").onclick=launch;
  launch();
}
