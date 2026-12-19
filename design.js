export const ui=(check,hint)=>({check,hint})
export function html(a){
 const h=(title,why,read,code,options,because,tryTest,goal,start,answer,check,hint)=>a(title,why,read,code,options,because,ui(tryTest,"Compare the preview with the example and check both tags."),goal,start,answer,ui(check,hint),{view:true})
 h('Your first web page','A browser reads HTML to find out what is on a page. A heading names the page. Start with a small piece of a page and watch the browser draw it.',
'~<h1>~ opens a top-level heading. ~</h1>~ closes it. Together with the content they form an element.|The words between the tags appear on the page. The tags give those words a role.',
'<h1>@Welcome@Base camp@</h1>',['Welcome','<h1>','A button'],'The browser uses the tags to choose a heading style. Only the content is shown.','text("h1")==="Base camp"',
'Write a top-level heading that reads ~Sky Harbor~.','','<h1>Sky Harbor</h1>','text("h1")==="Sky Harbor"','Put Sky Harbor between an opening h1 and a closing /h1 tag.')
 h('Headings and paragraphs','A heading tells readers what comes next. A paragraph groups a few related sentences. Choose elements by what the words mean.',
'~h2~ introduces a section below the main heading. ~p~ marks a paragraph.|Write sibling elements one after another. The browser gives each of these elements its own line and spacing.',
'<h2>Weather</h2>\n<p>@Sunny@Cloudy@</p>',['Weather above Sunny','One heading','Two buttons'],'The closing tag ends the heading before the paragraph begins.','text("p")==="Cloudy"',
'Below the title, add a level-two heading ~Forecast~ followed by a paragraph ~Light rain~.','<h1>Camp</h1>','<h1>Camp</h1>\n<h2>Forecast</h2>\n<p>Light rain</p>','text("h1")==="Camp"&&text("h1 + h2")==="Forecast"&&text("h2 + p")==="Light rain"','Close each element before opening the next one.')
 h('A document’s structure','A complete page has instructions for the browser and content for the reader. Separating them gives each part a clear home.',
'~<!doctype html>~ selects modern HTML. Inside ~html~, the ~head~ holds information such as the tab title.|~body~ holds the visible page. Our preview shows the body. Checks can also read the title.',
'<!doctype html>\n<html>\n<head><title>Trips</title></head>\n<body><h1>@Hike@Swim@</h1></body>\n</html>',['Hike','Trips','Both titles'],'Trips is the document title. Only Hike belongs to the visible body.','text("h1")==="Swim"&&document.title==="Trips"',
'Give the document a tab title of ~Log~ and a visible h1 of ~Day one~.','<!doctype html>\n<html>\n<head></head>\n<body></body>\n</html>','<!doctype html>\n<html>\n<head><title>Log</title></head>\n<body><h1>Day one</h1></body>\n</html>','document.title==="Log"&&text("body h1")==="Day one"','Title belongs in head. The heading belongs in body.')
 h('Emphasize important words','You can put an element inside another element. This is called nesting. It lets one part of a sentence carry extra meaning.',
'~strong~ marks importance. ~em~ adds stress. Browsers usually show bold and italic text for them.|Close the inner element first, then close its parent.',
'<p>Bring <strong>@water@boots@</strong>.</p>',['Only water is bold','Everything is bold','A heading'],'Only the word between the strong tags gets the extra importance.','text("p strong")==="boots"',
'Write the paragraph ~Wear a helmet~. Mark only ~helmet~ as important.','<p>Wear a helmet</p>','<p>Wear a <strong>helmet</strong></p>','text("p")==="Wear a helmet"&&text("p strong")==="helmet"','Nest strong inside the paragraph around just the last word.')
 h('Links and destinations','A link connects a visible label to a destination. An attribute supplies extra information inside an opening tag.',
'~a~ creates a link. Its ~href~ attribute gives the destination. The reader sees the label between the tags.|A destination beginning with # points to a matching id on the same page. Use each id only once.',
'<a href="#camp">@Visit@Explore@</a>\n<h2 id="camp">Camp</h2>',['Visit','camp','#camp'],'The destination is an attribute. Visit is the clickable label.','text("a")==="Explore"',
'Create a link labeled ~Map~ pointing to the heading whose id is ~route~.','<h2 id="route">Our route</h2>','<a href="#route">Map</a>\n<h2 id="route">Our route</h2>','text(\'a[href="#route"]\')==="Map"&&!!$("#route")','Use href="#route" inside the opening link tag.')
 h('Lists','Use a list for a collection. If the order changes the meaning, choose an ordered list.',
'~ul~ makes a bulleted list. ~ol~ makes a numbered list.|Each ~li~ is a list item inside the outer element. The browser supplies the markers.',
'<ol>\n  <li>Pack</li>\n  <li>@Leave@Rest@</li>\n</ol>',['2 numbered items','2 bullets','1 item'],'The outer ol selects numbers. Two li elements give two entries.','text("ol li:last-child")==="Rest"',
'Make a bulleted packing list with ~Map~ followed by ~Tent~.','','<ul>\n  <li>Map</li>\n  <li>Tent</li>\n</ul>','texts("ul > li").join("|")==="Map|Tent"','Use ul outside and one li per item.')
 h('Images and alternatives','A picture needs a source. A text alternative explains its purpose to someone who cannot see it.',
'~src~ points to the picture. This lab supplies a local file called gem.svg.|~alt~ describes the image in context. An img element has no closing tag. Decorative images can use empty alt text.',
'<img src="gem.svg" alt="Crystal" width="@36@64@">',['36 pixels wide','64 pixels wide','A text link'],'The width attribute sets the display width in pixels. The alt text describes the picture.','num("img","width")===64',
'Show gem.svg at width 48 with the alternative text ~Blue crystal~.','<img src="gem.svg">','<img src="gem.svg" alt="Blue crystal" width="48">','!!$("img")&&$("img").alt==="Blue crystal"&&num("img","width")===48&&$("img").naturalWidth>0','Use the src, alt and width attributes in the same opening tag.')
 h('Page landmarks','Meaningful regions help readers and assistive technology find their way. These elements describe the role of blocks of content.',
'~header~ holds introductory content. ~main~ identifies the primary content. ~footer~ carries closing information.|Keep one primary main region. Nest your headings and paragraphs inside their appropriate regions.',
'<header>Log</header>\n<main><p>@Arrived@Departed@</p></main>\n<footer>Byte</footer>',['Arrived is in main','Log is in main','Byte is in main'],'The paragraph is nested inside main. The other two labels are its neighbors.','text("main p")==="Departed"',
'Put an h1 called ~Journal~ in a header, a paragraph ~Day 2~ in main and ~By Jo~ in a footer.','','<header><h1>Journal</h1></header>\n<main><p>Day 2</p></main>\n<footer>By Jo</footer>','text("header h1")==="Journal"&&text("main p")==="Day 2"&&text("footer")==="By Jo"','Give each piece its own parent region.')
 h('Buttons','A button triggers an action. A native button already knows how to accept keyboard focus and activation.',
'~type="button"~ is a general action. Inside a form, ~type="submit"~ requests submission.|The word inside the element becomes its visible label. A button needs behavior from JavaScript for a custom action.',
'<button type="button">@Start@Restart@</button>',['Start','button','submit'],'The type says how it behaves. The inner text says what the user sees.','text("button")==="Restart"',
'Make a button called ~Launch~ that will not submit a surrounding form.','','<button type="button">Launch</button>','text("button")==="Launch"&&$("button").type==="button"&&!$("button").disabled','Give the opening tag an explicit type of button.')
 h('Labels and fields','A form collects information. A label tells a person what to type, and a text input creates an editable field.',
'Match ~for~ on the label to ~id~ on the input. Clicking the label then focuses that field.|~name~ identifies the value when a form submits. ~required~ asks the browser to reject an empty field.',
'<label for="pet">@Pet@Buddy@</label>\n<input id="pet" name="pet" required>',['An editable field','A picture','A list'],'The input is editable. The label describes it, and both point to pet.','text("label")==="Buddy"',
'Add a label ~Pilot~ for a required text field. Use ~pilot~ for both id and name.','<input id="pilot">','<label for="pilot">Pilot</label>\n<input id="pilot" name="pilot" required>','text("label")==="Pilot"&&$("label").control===$("#pilot")&&$("#pilot")?.required&&$("#pilot").name==="pilot"&&$("#pilot").type==="text"','Set for on the label and required on the input.')
 h('Tables for data','Tables let readers compare facts in aligned rows and columns. A heading cell identifies what the numbers mean.',
'~tr~ groups a row. ~th~ labels a column or row. ~td~ holds one data value.|Use ~scope="col"~ on a column heading to make its relationship explicit.',
'<table>\n<tr><th scope="col">XP</th></tr>\n<tr><td>@5@8@</td></tr>\n</table>',['XP above 5','5 above XP','Two columns'],'Each row contains one cell, so the table has one column.','text("td")==="8"',
'Build a table with column headings ~Item~ and ~Count~, then one row containing ~Map~ and ~2~.','<table>\n</table>','<table>\n  <tr><th scope="col">Item</th><th scope="col">Count</th></tr>\n  <tr><td>Map</td><td>2</td></tr>\n</table>','texts("tr th").join()==="Item,Count"&&texts("tr td").join()==="Map,2"&&all("tr").length===2','Use one tr for headings and another for the values.')
 h('Project · Festival page','Build a small announcement that lets people sign up. Think through what a visitor needs to know and what they need to do.',
'Combine a heading, an explanation and a form. ~type="email"~ asks for an email-shaped address.|The form groups the field with its submit button. This preview stays offline and sends no data.',
'<form>\n<label for="mail">Email</label>\n<input id="mail" type="email" required>\n<button type="submit">@Join@Register@</button>\n</form>',['An email field','A password field','A link'],'The input type controls what the browser expects. Typing in the field lets you inspect it.','text("button")==="Register"',
'Inside main, add an h1 ~Sky Fest~, a paragraph with a date and a form. Label a required email input ~Email~, use id and name ~email~, and add a submit button ~Join~.','<main>\n</main>','<main>\n<h1>Sky Fest</h1>\n<p>16 June</p>\n<form>\n<label for="email">Email</label>\n<input type="email" id="email" name="email" required>\n<button type="submit">Join</button>\n</form>\n</main>','text("main h1")==="Sky Fest"&&!!text("main p")&&text("main form label")==="Email"&&$("label").control===$("#email")&&!!$("form input#email[type=email][required][name=email]")&&text("form button")==="Join"&&$("button").type==="submit"','Check the regions first, then the label connection and all input attributes.')
}

export function css(a){
 const c=(title,why,read,source,opts,whyAnswer,prop,value,goal,answer,checks,hint,fixture='<div class="box">Base camp</div>',selector='.box')=>{
 const test=entries=>entries.map(([p,v])=>'style('+JSON.stringify(selector)+','+JSON.stringify(p)+')==='+JSON.stringify(v)).join('&&')
 a(title,why,read,source,opts,whyAnswer,ui(test([[prop,value]]),'Inspect the highlighted declaration and keep its unit.'),goal,selector+' {\n  \n}',selector+' {\n  '+answer+'\n}',ui(typeof checks==='string'?checks:test(Object.entries(checks)),hint),{view:true,fixture})
 }
 const pair='<div class="box"><span>A</span><span>B</span><span>C</span></div>'
 c('Your first style','HTML gives a page its content. CSS describes how it looks. We supply a small page in each lesson so you can experiment on it.',
 'A selector chooses what to style. ~.box~ matches an element whose HTML has ~class="box"~.|A declaration pairs a property and a value inside braces. ~color~ changes the letters.',
 '.box { color: @blue@red@; }',['Blue text','A blue page','A blue border'],'Color sets the foreground text. The page behind it stays unchanged.','color','rgb(255, 0, 0)',
 'Set the text of .box to green.','color: green;',{color:'rgb(0, 128, 0)'},'Spell the property color and separate it from green with a colon.')
 c('Contrast','Text and its background need to be easy to distinguish. Pair a light foreground with a dark surface or the reverse.',
 '~background-color~ fills the surface. ~color~ controls the text.|A semicolon ends one declaration so the next can start.',
 '.box {\n  color: white;\n  background-color: @navy@black@;\n}',['White on navy','Navy on white','White on white'],'The two properties affect different parts of the same element.','backgroundColor','rgb(0, 0, 0)',
 'Give the box a black background and white text.','background-color: black;\n  color: white;',{backgroundColor:'rgb(0, 0, 0)',color:'rgb(255, 255, 255)'},'Set both the foreground and background.')
 c('Type size and weight','A heading can stand out through larger, heavier lettering. CSS lets you control these separately.',
 '~px~ is a CSS pixel. Keep the unit attached to the number.|Weight 400 is normal and 700 is bold in many typefaces.',
 '.box { font-size: @18@28@px; font-weight: 700; }',['Bold 18px','Regular 18px','Bold 700px'],'The size has a unit. Weight is a separate number.','fontSize','28px',
 'Make the text 24 pixels tall in CSS font size and bold with weight 700.','font-size: 24px;\n  font-weight: 700;',{fontSize:'24px',fontWeight:'700'},'Use font-size and font-weight in one rule.')
 c('Space inside a box','The box model describes an element as content surrounded by padding, a border and an outer margin.',
 '~padding~ adds space between the content and its edges.|One value applies on all sides. Two values set top and bottom first, then left and right.',
 '.box { background: gold; padding: 8px @16@24@px; }',['16px on the left','8px on the left','No space'],'The second value sets horizontal space.','paddingLeft','24px',
 'Set 10px of vertical padding and 20px on both horizontal sides.','padding: 10px 20px;',{paddingTop:'10px',paddingBottom:'10px',paddingLeft:'20px',paddingRight:'20px'},'Vertical comes before horizontal.')
 c('Borders and corners','A border visually marks the edge of a component. Rounded corners change its shape without changing the text.',
 'The border shorthand combines width, style and color in one declaration.|~border-radius~ rounds corners. Zero leaves square corners.',
 '.box { border: 2px solid blue; border-radius: @0@12px@; }',['Square corners','Round corners','No border'],'A zero radius keeps the corners straight. The border remains visible.','borderRadius','12px',
 'Draw a 3px solid navy border with an 8px corner radius.','border: 3px solid navy;\n  border-radius: 8px;',{borderTopWidth:'3px',borderTopStyle:'solid',borderTopColor:'rgb(0, 0, 128)',borderRadius:'8px'},'Include a border style or the border will not draw.')
 c('Space between elements','Margin creates space outside an element. It is useful for separating a heading from the next region.',
 'Compare the colored surface with the blank space outside it.|~margin-bottom~ adds space below the element. Padding would enlarge the colored surface itself.',
 '.box { background: gold; margin-bottom: @4@28@px; }',['4px outside','4px inside','4px border'],'The margin is outside the gold area.','marginBottom','28px',
 'Give the upper box 16px of bottom margin and 6px of top padding.','margin-bottom: 16px;\n  padding-top: 6px;',{marginBottom:'16px',paddingTop:'6px'},'Use one margin and one padding property.','<div class="box">Morning</div><div>Evening</div>')
 c('Predictable widths','By default a declared width usually applies to content. Padding and borders can push a component beyond its intended width.',
 '~box-sizing: border-box~ includes padding and borders inside the declared width.|Here 20 pixels of total horizontal padding leave 100 pixels of content inside 120.',
 '.box { background: gold; width: @120@150@px; padding: 10px; box-sizing: border-box; }',['120px total','140px total','100px total'],'The box uses border-box, so the declared width already includes padding.','width','150px',
 'Create a 180px wide border-box with 12px padding on every side.','width: 180px; padding: 12px; box-sizing: border-box;',{width:'180px',boxSizing:'border-box',padding:'12px'},'Include the sizing rule as well as the numeric dimensions.')
 c('Which rule wins?','Several rules may target one element. The browser uses the cascade to decide what to show.',
 'For ordinary rules of the same origin and layer, a class selector is more specific than an element selector.|With equal specificity the later declaration wins. Read the matching selectors before changing a value.',
 '.box { color: @blue@green@; }\ndiv { color: red; }',['Blue','Red','Black'],'The class is more specific, even though the div rule comes later.','color','rgb(0, 128, 0)',
 'Color only the element with class box purple. Leave the other div unchanged.','color: purple;','style(".box","color")==="rgb(128, 0, 128)"&&style("#other","color")!=="rgb(128, 0, 128)"','Use the class selector. A bare div selector matches both.','<div class="box">Primary</div><div id="other">Secondary</div>')
 c('Flexbox','Flexbox arranges children along one main direction. Style their parent so the children can share a row or a column.',
 '~display: flex~ starts a flex layout. The default direction is a row.|~gap~ adds space between children without adding extra space at the outside edges.',
 '.box { display: flex; gap: @6@24@px; }',['A row','A column','A hidden list'],'A flex container places these items in a row by default.','columnGap','24px',
 'Stack the three items vertically using flex-direction column and a 10px gap.','display: flex; flex-direction: column; gap: 10px;',{display:'flex',flexDirection:'column',rowGap:'10px'},'Put all three declarations on the parent.',pair)
 c('Center with two axes','In a flex row the main direction is horizontal. The cross direction is vertical. Centering along both requires two decisions.',
 '~justify-content~ aligns the group along the main axis. ~align-items~ aligns across it.|Height creates vertical room where the difference becomes visible.',
 '.box { display: flex; height: 90px; justify-content: @center@flex-end@; align-items: center; }',['Centered both ways','At the top','On the left'],'Both axes use center. Changing only justify-content moves the group horizontally.','justifyContent','flex-end',
 'Center the items on both axes in a flex row with a height of 100px.','display: flex; height: 100px; justify-content: center; align-items: center;',{height:'100px',display:'flex',justifyContent:'center',alignItems:'center'},'Give each axis its own center value.',pair)
 c('Grid columns','Grid arranges items in rows and columns. It suits layouts where several rows need the same column lines.',
 '~grid-template-columns~ describes the columns. Each ~1fr~ takes one equal share of the available space.|If there are more children than columns, the next child starts another row.',
 '.box { display: grid; grid-template-columns: 1fr 1fr; gap: @4@18@px; }',['Two columns','Three columns','One column'],'Two tracks are defined. The third item wraps onto the next row.','columnGap','18px',
 'Make three equal grid columns, separated by 12px.','display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px;','style(".box","display")==="grid"&&style(".box","columnGap")==="12px"&&style(".box","gridTemplateColumns").split(" ").length===3&&Math.max(...all("span").map(e=>e.offsetWidth))-Math.min(...all("span").map(e=>e.offsetWidth))<=1','Use three 1fr tracks on the parent.',pair)
 c('Project · Explorer card','A responsive card should fit both a wide panel and a narrow phone. Combine a flexible width with a maximum width.',
 '~width: 100%~ fills the parent. ~max-width~ caps the result when space is abundant.|Use border-box to keep padding inside the limit. Resize the window to inspect the result.',
 '.box { background: gold; width: 100%; max-width: @150@210@px; }',['At most 150px','Always 100px','At least 150px'],'A maximum is an upper bound. A narrower parent can still shrink the card.','maxWidth','210px',
 'Build a navy card with white text, 16px padding and 12px rounded corners. Use border-box, width 100% and max-width 300px.','box-sizing: border-box; width: 100%; max-width: 300px;\n  background: navy; color: white; padding: 16px; border-radius: 12px;','style(".box","backgroundColor")==="rgb(0, 0, 128)"&&style(".box","color")==="rgb(255, 255, 255)"&&style(".box","padding")==="16px"&&style(".box","borderRadius")==="12px"&&style(".box","boxSizing")==="border-box"&&style(".box","maxWidth")==="300px"&&(style(".box","width")==="100%"||Math.abs(num(".box","width")-Math.min(300,document.body.getBoundingClientRect().width))<1)&&/(^|[;{])\\s*width\\s*:\\s*100%/.test(source)','Check the size limit, box model, colors, padding and corners.','<article class="box"><strong>Byte</strong><p>Explorer · Sky Harbor</p></article>')
}

