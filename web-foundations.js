// Validate what the browser renders. Accept equivalent formatting and
// additional harmless markup rather than comparing the student's source.
const page='<article class="card"><p>Ferry</p></article><p id="outside">Pier</p>'
const rows={
 css:{
  4:['Select one card','Make the text in the card blue. Leave the outside line alone. The lab supplies the two elements below.',
   '.card {\n\n}', '.card { color: blue; }',
   'style(".card p","color")==="rgb(0, 0, 255)" && style("#outside","color")===style("body","color") && style("body","color")!=="rgb(0, 0, 255)"',
   '<div class="card">Ferry</div>\n<p>Pier</p>\n\n.card { color: green; }','A dot selects a class. The rule affects the card. Its text uses the new colour and the separate paragraph keeps its original appearance.'],
  5:['Let a child inherit a colour','Give the card the colour green. Its paragraph should take that colour from its parent. Keep the outside line unchanged.',
   '.card { color: green; }\n.card p { color: red; }','.card { color: green; }\n.card p { color: inherit; }',
   'style(".card","color")==="rgb(0, 128, 0)" && style(".card p","color")===style(".card","color") && style("#outside","color")!==style(".card","color")',
   '.card { color: blue; }\n.card p { color: inherit; }','A paragraph inside the card is its child. inherit uses the colour of the parent. Removing an overriding colour rule can have the same effect.'],
  6:['Scale text with the reader','Use rem to make the card text 1.5 times the root font size. The other line should keep its normal size.',
   '.card { }','.card { font-size: 1.5rem; }',
   'Math.abs(num(".card p","fontSize")-num("html","fontSize")*1.5)<0.05 && num("#outside","fontSize")===num("body","fontSize") && /rem\\b/i.test(source)',
   '.card { font-size: 2rem; }','One rem equals the font size of the root html element. With a root size of 16 pixels, 2rem makes 32 pixels.'],
  9:['Fit an oversized card','The card asks for 900px. Keep that request and add a maximum width of 100% so it fits its parent.',
   '.card { width: 900px; }','.card { width: 900px; max-width: 100%; }',
   'style(".card","maxWidth")==="100%" && (()=>{const body=document.body,old=body.style.width; try{return [320,1000].every(w=>{body.style.width=w+"px";return Math.abs(num(".card","width")-Math.min(900,w))<0.1})}finally{body.style.width=old}})()',
   '.photo { width: 600px; max-width: 100%; }','A maximum places a ceiling on the requested width. In a 320px parent this photo can use at most 320px.']
 }
}
export function webMission(id,n) {
 const spec=rows[id]?.[n]
 if(!spec)return
 const [caption,brief,start,answer,check,sample,trace]=spec
 const fixture=id==='css'?page:''
 const guide={title:caption,idea:id==='css'?'Read the selector before the braces. Inside them, each property names something you can change.':'Read the tags as a description of the page. The browser uses their meaning to draw the result.',sample,trace}
 return {l:{lang:id.toUpperCase(),view:true,fixture},spec:{check},guide,caption,topic:brief+(fixture?'\n'+fixture:''),start,answer,why:trace,application:true}
}
