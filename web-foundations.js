// Validate what the browser renders. Accept equivalent formatting and
// additional harmless markup rather than comparing the student's source.
const page='<article class="card"><p>Ferry</p></article><p id="outside">Pier</p>'
const rows={
 html:{
  4:['Write the visible part of a page','Put a paragraph saying Boarding now in the body. Keep the page title Ferry in the head.',
   '<html>\n<head><title>Ferry</title></head>\n<body>\n\n</body>\n</html>','<html><head><title>Ferry</title></head>\n<body><p>Boarding now</p></body></html>',
   'document.title === "Ferry" && text("body p") === "Boarding now"',
   '<html>\n<head><title>Harbor</title></head>\n<body><p>Arrivals</p></body>\n</html>','The head stores page information. Its title appears on the tab. The body holds the visible paragraph. A p tag starts it and /p closes it.'],
  5:['Describe a page for a reader','Set the page language to French using fr. Give the tab the title Port. Keep the visible heading Quai.',
   '<html><head></head>\n<body><h1>Quai</h1></body></html>','<html lang="fr"><head><title>Port</title></head>\n<body><h1>Quai</h1></body></html>',
   'document.documentElement.lang.toLowerCase()==="fr" && document.title==="Port" && text("h1")==="Quai"',
   '<html lang="en">\n<head><title>Bay</title></head>\n<body><h1>Dock</h1></body>\n</html>','lang on html describes the language of the page. This helps screen readers choose a pronunciation. The title names the tab and h1 names the visible page.'],
  6:['Build a heading hierarchy','Make Routes the single main heading. Put West beneath it as a second-level heading. Follow that heading with the paragraph Daily.',
   '<h1>Routes</h1>','<h1>Routes</h1>\n<h2>West</h2>\n<p>Daily</p>',
   'all("h1").length===1 && text("h1")==="Routes" && text("h1 ~ h2")==="West" && text("h2 ~ p")==="Daily"',
   '<h1>Travel</h1>\n<h2>East</h2>\n<p>Weekly</p>','h1 names the whole page. h2 starts a section under it. A paragraph gives the detail for that section.'],
  9:['Give matching sections equal importance','Keep the main heading and Morning section. Add Evening as a second section at the same level as Morning.',
   '<h1>Trips</h1>\n<h2>Morning</h2>','<h1>Trips</h1>\n<h2>Morning</h2>\n<h2>Evening</h2>',
   'all("h1").length===1 && text("h1")==="Trips" && texts("h2").join("|")==="Morning|Evening" && text("h1 ~ h2")==="Morning"',
   '<h1>Menu</h1>\n<h2>Food</h2>\n<h2>Drinks</h2>','Food and Drinks are sections of the same menu. Using h3 for Drinks would suggest a subsection of Food.']
 },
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
