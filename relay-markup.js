// Grade the rendered document, including labels, constraints and submission
// data. A different valid markup structure can satisfy the same brief.
const text=(selector,...values)=>["text",selector,...values]
const html=[
 ["Build an English page (en) titled Tide board. Put h1 Crossings in main. Follow with two sections, each with an h2 and a paragraph. Use East with Open and West with Closed, in that order.",
 `<html lang="en"><head><title>Tide board</title></head><body>
<main><h1>Crossings</h1>
<section><h2>East</h2><p>Open</p></section>
<section><h2>West</h2><p>Closed</p></section></main>
</body></html>`,
 "The title names the browser tab. Use a separate heading for each section in the page.",
 ["lang","en"],["title","Tide board"],text("main h1","Crossings"),["count","main section",2,"Create two sections."],text("main section h2","East","West"),text("main section h2 + p","Open","Closed"),["order","main h1","main section"]],
 ["Add h1 Journey. Create an ordered list with two items, Book then Travel. Inside Travel nest a bulleted list with a link Timetable to #times and a link Fares to #fares. Add matching h2 destinations with those titles.",
 `<h1>Journey</h1>
<ol><li>Book</li><li>Travel<ul>
<li><a href="#times">Timetable</a></li>
<li><a href="#fares">Fares</a></li>
</ul></li></ol>
<h2 id="times">Timetable</h2><h2 id="fares">Fares</h2>`,
 "Keep the inner list inside the Travel item. Check each fragment against its destination ID.",
 text("h1","Journey"),["count","ol > li",2,"Use two top-level steps."],["own","ol > li:first-child","Book"],["own","ol > li:last-child","Travel"],text("ol > li:last-child > ul > li a","Timetable","Fares"),text('ul a[href="#times"]',"Timetable"),text('ul a[href="#fares"]',"Fares"),text("h2#times","Timetable"),text("h2#fares","Fares")],
 ["Begin with a Skip to trips link targeting main#trips. Then add a nav with a Help link to footer#help. Inside main put h1 Today and a non-submitting Refresh button. Give the footer the text Ticket office.",
 `<a href="#trips">Skip to trips</a>
<nav><a href="#help">Help</a></nav>
<main id="trips"><h1>Today</h1><button type="button">Refresh</button></main>
<footer id="help">Ticket office</footer>`,
 "Use landmarks for navigation targets. A button that refreshes a list should not submit a form.",
 text('a[href="#trips"]',"Skip to trips"),text('nav a[href="#help"]',"Help"),text("main#trips h1","Today"),text("main button[type=button]","Refresh"),text("footer#help","Ticket office"),["order",'a[href="#trips"]',"nav","main","footer"]],
 ["Build a table captioned Capacity with scoped column headings Port and Free. Use scoped row headings Oak and Bay with 3 and 0 places respectively. Follow it with a form containing a required email input named email labelled Notify me and a submit button Join.",
 `<table><caption>Capacity</caption>
<tr><th scope="col">Port</th><th scope="col">Free</th></tr>
<tr><th scope="row">Oak</th><td>3</td></tr>
<tr><th scope="row">Bay</th><td>0</td></tr></table>
<form><label>Notify me<input type="email" name="email" required></label><button>Join</button></form>`,
 "The caption describes the table. Use row and column scopes so a single number can be read with both headings.",
 text("table caption","Capacity"),text("th[scope=col]","Port","Free"),text("th[scope=row]","Oak","Bay"),["grid","table",["Port","Free"],["Oak","3"],["Bay","0"]],["label","form input[name=email][type=email][required]","Notify me"],text("form button:not([type=button]):not([type=reset])","Join"),["order","table","form"]],
 ["Make a figure containing gem.svg with alternative text Blue crystal and caption Sample A. Follow it with an initially open disclosure. Its summary is Inspection and its definition list pairs Cut with Oval and Grade with A.",
 `<figure><img src="gem.svg" alt="Blue crystal"><figcaption>Sample A</figcaption></figure>
<details open><summary>Inspection</summary>
<dl><dt>Cut</dt><dd>Oval</dd><dt>Grade</dt><dd>A</dd></dl></details>`,
 "The caption labels this sample. The alternative text describes the image. Set the initial state on the disclosure itself.",
 ["has",'figure img[src^="data:image/svg+xml,"][alt="Blue crystal"]',"Check the image source and alternative text."],text("figure figcaption","Sample A"),text("details[open] > summary:first-child","Inspection"),text("details dl dt","Cut","Grade"),text("details dl dt + dd","Oval","A"),["order","figure","details"]],
 ["Inside article add h1 Voyage, then a time showing 4 July with machine date 1911-07-04. Add a figure with blockquote Land ahead and a caption citing Bridge log using cite. Follow it with a link Full log to log.html.",
 `<article><h1>Voyage</h1><time datetime="1911-07-04">4 July</time>
<figure><blockquote>Land ahead</blockquote><figcaption><cite>Bridge log</cite></figcaption></figure>
<a href="log.html">Full log</a></article>`,
 "Separate what readers see from the machine-readable date. Mark the work’s title as a citation.",
 text("article h1","Voyage"),text('article time[datetime="1911-07-04"]',"4 July"),text("article figure blockquote","Land ahead"),text("article figcaption cite","Bridge log"),["relative","log.html","Full log"],["order","article h1","article time","article figure","article a"]],
 ["Build a form with a Trip fieldset. Show From named start, read-only with value Bay. Show Code named code, disabled with value OLD. Add a required To input named end and a submit button Find. The form should send Bay but omit the disabled code.",
 `<form><fieldset><legend>Trip</legend>
<label>From<input name="start" readonly value="Bay"></label>
<label>Code<input name="code" disabled value="OLD"></label>
<label>To<input name="end" required></label>
</fieldset><button>Find</button></form>`,
 "Read-only controls are still successful form controls. A disabled control is excluded from the submitted entries.",
 text("form fieldset > legend:first-child","Trip"),["label","fieldset input[readonly][name=start]","From"],["label",'fieldset input[disabled][name=code][value="OLD"]',"Code"],["label","fieldset input[required][name=end]","To"],["data","form",{start:["Bay"],code:[],end:[""]}],text("form button:not([type=button]):not([type=reset])","Find")],
 ["Build a form. In a Pass fieldset offer two radios named fare. Use Day with value d selected and Week with value w. Add checkboxes Bike and Bag named extra with values bike and bag, both checked in that order. Finish with a submit button Buy.",
 `<form><fieldset><legend>Pass</legend>
<label>Day<input type="radio" name="fare" value="d" checked></label>
<label>Week<input type="radio" name="fare" value="w"></label></fieldset>
<label>Bike<input type="checkbox" name="extra" value="bike" checked></label>
<label>Bag<input type="checkbox" name="extra" value="bag" checked></label>
<button>Buy</button></form>`,
 "A radio group sends one selected value. Several checked boxes can submit the same name more than once.",
 text("form fieldset > legend:first-child","Pass"),["label","fieldset input[type=radio][name=fare][value=d]","Day"],["label","fieldset input[type=radio][name=fare][value=w]","Week"],["label","input[type=checkbox][name=extra][value=bike]","Bike"],["label","input[type=checkbox][name=extra][value=bag]","Bag"],["data","form",{fare:["d"],extra:["bike","bag"]}],text("form button:not([type=button]):not([type=reset])","Buy")],
 ["Build a form with a required number input named seats labelled Seats. Accept only 2, 4 or 6. Link it to the visible help text Pairs only. Offer Oak then Pine as datalist suggestions on a text input named stop labelled Stop. Add a submit button Check.",
 `<form><label>Seats<input name="seats" type="number" min="2" max="6" step="2" required aria-describedby="pairs"></label>
<p id="pairs">Pairs only</p><label>Stop<input name="stop" list="ports"></label>
<datalist id="ports"><option value="Oak"></option><option value="Pine"></option></datalist>
<button>Check</button></form>`,
 "Set the first and last valid values as bounds and use the step between allowed values. The help text and suggestion list have different links.",
 ["label","form input[type=number][name=seats][required]","Seats"],["valid","input[name=seats]",[["",false],["0",false],["2",true],["3",false],["4",true],["5",false],["6",true],["8",false]]],["help","input[name=seats]","Pairs only"],["label","form input[name=stop]","Stop"],["suggest","input[name=stop]","Oak","Pine"],text("form button:not([type=button]):not([type=reset])","Check")],
 ["In main put h1 Review, progress labelled Stage at 3 of 4, then a table captioned Fare with scoped column headings Item and Cost and a row Trip and 50. End with a form containing a required checkbox labelled Confirm details named approved with value yes, initially unchecked, and a submit button Pay.",
 `<main><h1>Review</h1><label>Stage<progress value="3" max="4"></progress></label>
<table><caption>Fare</caption><tr><th scope="col">Item</th><th scope="col">Cost</th></tr>
<tr><td>Trip</td><td>50</td></tr></table>
<form><label>Confirm details<input type="checkbox" name="approved" value="yes" required></label><button>Pay</button></form></main>`,
 "Use a labelled progress element and keep confirmation an active choice. The checkbox must start unchecked.",
 text("main h1","Review"),["label","main progress","Stage"],["progress","main progress",3,4],text("main table caption","Fare"),text("main th[scope=col]","Item","Cost"),["grid","main table",["Item","Cost"],["Trip","50"]],["label","main form input[type=checkbox][name=approved][value=yes][required]","Confirm details"],["data","form",{approved:[]}],text("form button:not([type=button]):not([type=reset])","Pay"),["order","main h1","progress","table","form"]]
]

const styles=[
 ["Make .notice a white panel with navy text and a 30rem maximum width. Give only the h2 a navy background, white text, 1.25rem size and weight 700. The paragraph should inherit the panel color.",
 ".notice { color: navy; background: white; max-width: 30rem; }\n.notice h2 { background: navy; color: white; font-size: 1.25rem; font-weight: 700; }",
 "Set the inherited value on the parent. Set both foreground and background on the heading.",[],[["h2","background-color"],[".notice","outer-width","large"]]],
 ["Give .card a solid navy border, 6px on the left and 2px elsewhere. Use 16px vertical and 12px horizontal padding. Round only the right corners to 14px. Leave a 20px bottom margin.",
 ".card { border: 2px solid navy; border-left-width: 6px; padding: 16px 12px; border-radius: 0 14px 14px 0; margin-bottom: 20px; }",
 "A later side-specific declaration can change one border width. Radius values begin at the top left.",[],[[".card","border-left-color border-left-style"]]],
 ["Lay out .row as wrapping flex with 8px gaps. Each direct div should have a 104px border-box width including 12px padding and a 2px solid navy border. Use navy text. Prevent shrinking.",
 ".row { display: flex; flex-wrap: wrap; gap: 8px; }\n.row > div { box-sizing: border-box; width: 104px; padding: 12px; color: navy; border: 2px solid navy; flex-shrink: 0; }",
 "Size includes the edge and padding. Allow a line break rather than shrinking the boxes.",[],[[".row","flex-wrap"],[".row > div","border-left-width border-left-style border-left-color flex-shrink"]]],
 ["Use grid on .board with a 16px row gap and 8px column gap. Start with one column. From 520px use two equal columns. From 960px use three in the ratio 2 to 1 to 1. Give each direct div white text, a navy background and 10px padding.",
 `.board { display: grid; grid-template-columns: 1fr; gap: 16px 8px; }
@media (min-width: 520px) { .board { grid-template-columns: 1fr 1fr; } }
@media (min-width: 960px) { .board { grid-template-columns: 2fr 1fr 1fr; } }
.board > div { background: navy; color: white; padding: 10px; }`,
 "Write the narrow layout first. Later rules can replace just the track sizes. Put the vertical gap first.",[520,960]],
 ["Center .panel horizontally at a maximum width of 36ch. Center h2 in navy at 1.75rem. Keep the paragraph left aligned at 1.125rem with line height 1.5 times its own font size. Preserve scaling when text size doubles.",
 ".panel { max-width: 36ch; margin-inline: auto; }\nh2 { text-align: center; color: navy; font-size: 1.75rem; }\np { font-size: 1.125rem; line-height: 1.5; text-align: left; }",
 "Center the box with margins and the heading with text alignment. Use a relative unit for each font size.",[],[["h2","text-align"]]],
 ["Give .panel line height 1.75 and an upper width of 28ch. Use navy links with a dotted underline offset by 4px. Allow unbroken codes to wrap anywhere, even with doubled text.",
 ".panel { line-height: 1.75; max-width: 28ch; }\na { color: navy; text-decoration: underline dotted; text-underline-offset: 4px; overflow-wrap: anywhere; }",
 "Set the wrapping rule on the long link. Keep a visible decoration in addition to color.",[],[[".panel","outer-width"],["a","overflow-wrap","large"]]],
 ["Center .panel. Make the border box at most 480px wide and at least 144px tall. Use 12px vertical and 20px horizontal padding. Let it grow with content. Scale h2 at 4vw with a lower bound of 20px and an upper bound of 36px.",
 ".panel { box-sizing: border-box; max-width: 480px; min-height: 144px; margin-inline: auto; padding: 12px 20px; }\nh2 { font-size: clamp(20px, 4vw, 36px); }",
 "Use a minimum height so larger text can expand the card. Keep the fluid size between the two limits.",[500,900]],
 ["Use flex on .row. Stack buttons with 8px gaps below 640px. From 640px use a horizontal row with 16px gaps. Buttons need at least 44px height. Only on keyboard focus show a solid navy outline 4px wide with 2px offset.",
 ".row { display: flex; flex-direction: column; gap: 8px; }\n@media (min-width: 640px) { .row { flex-direction: row; gap: 16px; } }\nbutton { min-height: 44px; }\nbutton:focus-visible { outline: 4px solid navy; outline-offset: 2px; }",
 "Keep the focus rule separate from the layout breakpoint. Check the regular state too.",[640]],
 ["Constrain .panel to 600px and use its inline size for a container query. Inside, make .filters a wrapping flex row with 8px gaps. Buttons grow and shrink equally, with minimum height 44px. Start with a 100% basis. At a panel width of 440px use a basis of 160px.",
 ".panel { max-width: 600px; container-type: inline-size; }\n.filters { display: flex; flex-wrap: wrap; gap: 8px; }\nbutton { min-height: 44px; flex: 1 1 100%; }\n@container (min-width: 440px) { button { flex-basis: 160px; } }",
 "The threshold applies to the panel. The viewport also includes the page margins.",[472]],
 ["Build a wrapping flex .toolbar with centered items on both axes, 8px row gaps, 16px column gaps and 12px padding. From 700px spread items using space-between. Give .badge navy text on gold and 8px corners. Only on keyboard focus show a solid navy button outline 3px wide and offset by 4px.",
 ".toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px 16px; padding: 12px; }\n@media (min-width: 700px) { .toolbar { justify-content: space-between; } }\n.badge { color: navy; background: gold; border-radius: 8px; }\nbutton:focus-visible { outline: 3px solid navy; outline-offset: 4px; }",
 "Start with the narrow alignment and override just the main axis at the breakpoint. Keep the keyboard indicator visible at every width.",[700]]
]
export function revisedMarkup(id,j,t){
 if(id==="css"){
  const [topic,answer,hint,breakpoints,extra=[]]=styles[j]
  const css={target:answer,breakpoints,checks:[...t.spec.css.checks,...extra]}
  return {topic,answer,hint,spec:{...t.spec,css}}
 }
 if(id!=="html")return null
 const [topic,answer,hint,...checks]=html[j]
 return {topic,answer,hint,spec:{...t.spec,html:checks}}
}
