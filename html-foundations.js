// One-based positions. The first three lessons of each chapter live in design.js and web.js.
const workshops=new Map();
const T=(selector,...texts)=>["text",selector,...texts];
const H=(selector,tip)=>["has",selector,tip];
const L=(selector,name)=>["label",selector,name];
const O=(...selectors)=>["order",...selectors];
const F=selector=>["focus",selector];
const D=fields=>["data","form",fields];
const V=(selector,...cases)=>["valid",selector,cases];
const picture=alt=>H('img[src^="data:image/svg+xml,"][alt="'+alt+'"]',"Use gem.svg and check the image description.");
const link=(id,name,where="")=>T(where+'a[href="#'+id+'"]',name);
const submit=name=>T('form button:is([type=submit],:not([type]))',name);
function page(n,title,requires,idea,sample,trace,hint,topic,answer,rules,start=""){
  const mode=n%10===0?"Mini-project":start?"Debug":n%10===7?"Mixed review":"Write";
  const guide={title,idea,sample,trace};
  const task={l:{lang:"HTML",view:true},caption:title,application:true,guide,
    topic,start,answer,spec:{html:rules},hint,why:idea};
  workshops.set(n,{mode,requires,guide,task});
}
export function htmlFoundation(n){return workshops.get(n)}

// 1 · Give a departure page a readable outline.
page(4,"Recover the boarding notice",[2,3],
  "A tab title helps people return to a page. A paragraph puts the message on the page.",
  '<head><title>Train</title></head><body><p>Delayed</p></body>',
  "Train goes on the tab. Delayed appears in the window.",
  "Split the words between title and p. Only Ferry belongs inside title.",
  "Keep Ferry as the tab title. Move Boarding now into a paragraph on the page.",
  '<head><title>Ferry</title></head><body><p>Boarding now</p></body>',
  [["title","Ferry"],T("p","Boarding now")],'<head><title>Ferry Boarding now</title></head>\n<body></body>');
page(5,"Set the reading language",[1,3],
  "The lang attribute tells speech tools which pronunciation to use.",
  '<html lang="en"><head><title>Bay</title></head><body><h1>Pier</h1></body></html>',
  "The language belongs on html. Use fr for French.",
  "Put lang in the opening html tag. Give head and body one child each.",
  "Build a French page with tab title Port and main heading Quai.",
  '<html lang="fr"><head><title>Port</title></head><body><h1>Quai</h1></body></html>',
  [["lang","fr"],["title","Port"],T("h1","Quai")]);
page(6,"Repair the outline",[1,2],
  "Heading levels describe how sections fit together.",
  '<h1>Trip</h1><h2>Meals</h2><h2>Seats</h2>',
  "Meals and Seats are peers. Both sit one level below Trip.",
  "Find the first heading that skips a level. Change both its tags together.",
  "Keep Crossing as the page heading. Give Tickets and Times equal second-level headings in that order.",
  '<h1>Crossing</h1><h2>Tickets</h2><h2>Times</h2>',
  [T("h1","Crossing"),T("h2","Tickets","Times")],'<h1>Crossing</h1>\n<h3>Tickets</h3>\n<h2>Times</h2>');
page(7,"Encode a literal tag",[2],
  "Use character references to show symbols that would otherwise start markup.",
  '<p>Use &lt;h2&gt; here</p>',
  "The browser turns &lt; into < and &gt; into > without creating another heading.",
  "Escape only the pair of angle brackets around the letter p in the sentence.",
  "Write one paragraph that displays exactly Use <p> here.",
  '<p>Use &lt;p&gt; here</p>',[T("p","Use <p> here")]);
page(8,"Separate two announcements",[1,2],
  "Separate paragraphs let readers move between pieces of information.",
  '<h1>Alerts</h1><p>Rain</p><p>Wind</p>',
  "Each pair of p tags creates its own block. A newline in the source usually becomes a space.",
  "Close the first paragraph before starting the ID reminder.",
  "Write a page heading Updates followed by two paragraphs, Gate 4 and Bring ID.",
  '<h1>Updates</h1><p>Gate 4</p><p>Bring ID</p>',[T("h1","Updates"),T("p","Gate 4","Bring ID"),O("h1","p")]);
page(9,"Close a subsection",[2,6],
  "A subsection can contain its own heading and paragraph.",
  '<h1>Ship</h1><h2>Deck</h2><h3>Seats</h3><p>Free</p>',
  "Seats belongs to Deck. Close the third-level heading before the paragraph starts.",
  "Check the number after the slash in the third heading.",
  "Fix the mismatched heading. Keep Route, Bay and Pier as levels 1, 2 and 3, then add a paragraph North.",
  '<h1>Route</h1><h2>Bay</h2><h3>Pier</h3><p>North</p>',
  [T("h1","Route"),T("h2","Bay"),T("h3","Pier"),T("p","North"),O("h3","p")],'<h1>Route</h1>\n<h2>Bay</h2>\n<h3>Pier</h2>');
page(10,"Departure board",[5,6,8],
  "Give the tab a useful name and organise the information people see when they arrive.",
  '<html lang="en"><head><title>Rail</title></head><body><h1>Today</h1><h2>West</h2><p>10:15</p></body></html>',
  "Read down the page. Each departure time follows the heading it belongs to.",
  "Finish the head first. In the body, write a heading and time pair for each stop.",
  "Build an English (en) page titled Ferries. Under h1 Departures add two h2 stops, Bay then Hill. Follow each immediately with a paragraph showing 08:00 then 09:30.",
  '<html lang="en"><head><title>Ferries</title></head><body>\n<h1>Departures</h1>\n<h2>Bay</h2><p>08:00</p>\n<h2>Hill</h2><p>09:30</p>\n</body></html>',
  [["lang","en"],["title","Ferries"],T("h1","Departures"),T("h2","Bay","Hill"),T("h2 + p","08:00","09:30")]);

// 2 · Make a route index.
page(14,"Repair a fragment link",[12],
  "A fragment names one destination on the current page.",
  '<a href="#east">East route</a><h2 id="east">East</h2>',
  "The hash starts the fragment in href. Leave it off the id.",
  "Start at Prices. Copy its id into the link address after the hash.",
  "Make the Fares link jump to the Prices h2 with id cost.",
  '<a href="#cost">Fares</a><h2 id="cost">Prices</h2>',
  [link("cost","Fares"),T("h2#cost","Prices")],'<a href="#price">Fares</a>\n<h2 id="cost">Prices</h2>');
page(15,"Point to a nearby file",[12],
  "A relative path can name another file in the same folder. Navigation stays disabled in the preview.",
  '<a href="times.html">Train times</a>',
  "The file name goes inside href. The text between tags tells readers where the link goes.",
  "Keep spaces in the link text. Use only the file name and extension for its address.",
  "Write a link labelled Ferry map to map.html in the same folder. Use the bare file name.",
  '<a href="map.html">Ferry map</a>',[["relative","map.html","Ferry map"]]);
page(16,"Give steps a sequence",[13],
  "An ordered list numbers steps that need to happen in sequence.",
  '<ol><li>Find</li><li>Buy</li></ol>',
  "Each step is an li inside the same ol.",
  "Open the numbered list once. Close it after the third item.",
  "Write a numbered list of three steps in order, Queue, Scan, Board.",
  '<ol><li>Queue</li><li>Scan</li><li>Board</li></ol>',[T("ol > li","Queue","Scan","Board"),["count","ol",1,"Keep the steps in one ordered list."]]);
page(17,"Flag a safety instruction",[11,13],
  "Strong importance can apply to a short part of a longer item.",
  '<ul><li>Pack <strong>water</strong></li></ul>',
  "Only water carries strong importance. The verb stays ordinary text.",
  "Close the second item after the strong tag. Leave Bring outside strong.",
  "Make a bullet list with Wear shoes and Bring ID. Give only ID strong importance.",
  '<ul><li>Wear shoes</li><li>Bring <strong>ID</strong></li></ul>',[T("ul > li","Wear shoes","Bring ID"),T("li strong","ID")]);
page(18,"Give each pier a destination",[6,14],
  "Reusing an id can send several links to the first stop.",
  '<a href="#a">A</a><a href="#b">B</a><h2 id="a">One</h2><h2 id="b">Two</h2>',
  "Check each link separately. Every fragment should match just one id.",
  "Read each link and heading as a pair. The southern pier repeats the northern id.",
  "Keep North and South pointing to #n and #s. Repair the h2 destinations Pier 1 and Pier 2 respectively.",
  '<a href="#n">North</a><a href="#s">South</a><h2 id="n">Pier 1</h2><h2 id="s">Pier 2</h2>',
  [link("n","North"),link("s","South"),T("h2#n","Pier 1"),T("h2#s","Pier 2")],
  '<a href="#n">North</a><a href="#s">South</a>\n<h2 id="n">Pier 1</h2><h2 id="n">Pier 2</h2>');
page(19,"Change the stress",[11,12],
  "Emphasis changes how a phrase reads. A link can sit alongside the emphasised word.",
  '<p>Go <em>now</em> to <a href="#gate">Gate</a></p><h2 id="gate">Entry</h2>',
  "The em closes before the link begins. Only now is stressed.",
  "Put the emphasis and link in the same paragraph. Remember the spaces between words.",
  "Write the paragraph See only Bay. Stress only with em and link Bay to #bay. Add h2 Harbour there.",
  '<p>See <em>only</em> <a href="#bay">Bay</a></p><h2 id="bay">Harbour</h2>',
  [T("p","See only Bay"),T("p em","only"),link("bay","Bay","p "),T("h2#bay","Harbour")]);
page(20,"Island route index",[10,16,18],
  "A route index combines the order of travel with links to stop information.",
  '<ol><li><a href="#w">West</a></li></ol><h2 id="w">West pier</h2>',
  "Put each link inside its own item. Check the spelling at both ends.",
  "Build the destination headings first. Then work backwards to the numbered links.",
  "Under h1 Islands build a single ordered list linking Oak to #oak then Pine to #pine. After it add matching h2 destinations Oak dock and Pine dock in route order.",
  '<h1>Islands</h1>\n<ol><li><a href="#oak">Oak</a></li><li><a href="#pine">Pine</a></li></ol>\n<h2 id="oak">Oak dock</h2><h2 id="pine">Pine dock</h2>',
  [T("h1","Islands"),T("ol > li","Oak","Pine"),link("oak","Oak","ol > li "),link("pine","Pine","ol > li "),T("h2#oak","Oak dock"),T("h2#pine","Pine dock"),O("h1","ol","#oak","#pine"),["count","ol",1,"Make one continuous route."]]);

// 3 · Keyboard navigation and landmarks.
page(24,"Describe the missing badge",[21],
  "An image description should communicate the information a reader would miss.",
  '<img src="gem.svg" alt="Blue jewel">',"The description is available even when the file cannot load.",
  "Add a second attribute beside src. Include the colour in its value.",
  "Keep gem.svg and supply the alternative text Blue diamond.",
  '<img src="gem.svg" alt="Blue diamond">',[picture("Blue diamond")],'<img src="gem.svg">');
page(25,"Hide decorative repetition",[21,24],
  "An empty alt tells a screen reader to skip decoration when nearby words already give the information.",
  '<p><img src="gem.svg" alt=""> Treasure</p>',"Keep the alt attribute present with an empty value.",
  "Place the image next to Prize inside the paragraph. Leave no space between the alt quotes.",
  "Make a paragraph reading Prize with a decorative gem.svg inside it.",
  '<p><img src="gem.svg" alt=""> Prize</p>',[T("p","Prize"),picture(""),H("p img","Place the decoration inside the paragraph.")]);
page(26,"Group site navigation",[14,22],
  "A nav landmark lets readers jump to a group of important links.",
  '<nav><a href="#menu">Meals</a></nav><main id="menu">Soup</main>',"The link belongs in nav. Its destination lives in main.",
  "Give main the id that follows the hash. Put the h1 inside that landmark.",
  "Build a nav containing a Classes link to #list followed by main with id list and h1 Workshops.",
  '<nav><a href="#list">Classes</a></nav><main id="list"><h1>Workshops</h1></main>',
  [link("list","Classes","nav "),T("main#list h1","Workshops"),O("nav","main")]);
page(27,"Restore the main landmark",[22,26],
  "A page header introduces a site. Its main content needs an independent landmark.",
  '<header>Ferries</header><main>Delays</main>',"Close the header before main begins.",
  "Find the closing header tag and move it up one line.",
  "Move main out of the header. Keep Studio as the header text and h1 Classes in main.",
  '<header>Studio</header><main><h1>Classes</h1></main>',
  [T("header","Studio"),T("main h1","Classes"),O("header","main")],'<header>Studio\n<main><h1>Classes</h1></main>\n</header>');
page(28,"Restore the Tab stop",[23],
  "A native button starts in keyboard order. A negative tabindex takes it out of the Tab sequence.",
  '<button type="button">Open</button>',"Try Tab in the preview. A disabled button also drops out of the sequence.",
  "Remove the attribute that changes the button’s position in the Tab sequence.",
  "Repair the Book button so it is reachable with Tab. Keep type button.",
  '<button type="button">Book</button>',[T("button[type=button]","Book"),F("button")],'<button type="button" tabindex="-1">Book</button>');
page(29,"Distinguish two menus",[26],
  "Accessible names let visitors distinguish multiple navigation regions.",
  '<nav aria-label="Tickets">Sales</nav>',"Use aria-label on each nav to name the region independently of its contents.",
  "Finish one nav. Copy it and change the region name, destination and link text together.",
  "Create two nav regions with aria-label values Site and Help. Put a Home link to home.html in Site and FAQ to faq.html in Help. Use bare file names.",
  '<nav aria-label="Site"><a href="home.html">Home</a></nav><nav aria-label="Help"><a href="faq.html">FAQ</a></nav>',
  [["relative","home.html","Home"],["relative","faq.html","FAQ"],T("nav[aria-label=Site] a","Home"),T("nav[aria-label=Help] a","FAQ")]);
page(30,"Workshop shortcut",[26,27,28],
  "A skip link before repeated navigation gives keyboard users a shorter route to the content.",
  '<a href="#story">Skip</a><nav>Index</nav><main id="story">News</main>',"Check the first Tab stop, the link target and the button in reading order.",
  "Put the first link outside nav. Give main and the Tools heading different ids.",
  "Place a Skip link to #work before nav. In nav link Tools to #kit. In main with id work add h1 Workshop, h2 Tools with id kit and a type button named Start. Keep links and button in normal Tab order.",
  '<a href="#work">Skip</a>\n<nav><a href="#kit">Tools</a></nav>\n<main id="work"><h1>Workshop</h1><h2 id="kit">Tools</h2><button type="button">Start</button></main>',
  [link("work","Skip"),link("kit","Tools","nav "),T("main#work h1","Workshop"),T("main h2#kit","Tools"),T("main button[type=button]","Start"),O('a[href="#work"]',"nav","main","#kit","button"),F("a,button")]);

// 4 · Directory and contact details.
page(34,"Reconnect a field label",[31],
  "A label targets an id. A name identifies the submitted value.",
  '<label for="who">Guest</label><input id="who" name="person">',"Keep the submission key when repairing the label.",
  "Compare the label’s for with the input’s id character by character.",
  "Connect Arrival to the input using for. Keep id stop and name port.",
  '<label for="stop">Arrival</label><input id="stop" name="port">',
  [L("input#stop[name=port]","Arrival"),H("label[for=stop]","Use for on the label.")],'<label for="port">Arrival</label><input id="stop" name="port">');
page(35,"Validate an address",[31,33],
  "The browser checks email syntax. Required also blocks an empty value.",
  '<label>Work<input type="email" required></label>',"Try a blank, a name alone and a full email address.",
  "Use two attributes for validation. One checks the format and one prevents a blank.",
  "Create a required email input named reply with visible label Reply.",
  '<label>Reply<input type="email" name="reply" required></label>',
  [L("input[type=email][name=reply][required]","Reply"),V("input[name=reply]",["",false],["sam",false],["sam@bay.org",true])]);
page(36,"Read across a row",[32],
  "A header cell can identify the row it starts.",
  '<table><tr><th scope="row">Bay</th><td>4</td></tr></table>',"Use scope row on the stop. Keep the count in a data cell.",
  "Start with a header cell. Put the count beside it inside the same row.",
  "Make one table row with row header Oak and count 12.",
  '<table><tr><th scope="row">Oak</th><td>12</td></tr></table>',[T("table tr > th[scope=row]","Oak"),T("th + td","12")]);
page(37,"Keep Preview from submitting",[23,33],
  "A button inside a form can submit by default.",
  '<form><button type="button">Help</button><button type="submit">Save</button></form>',"Give the secondary action its own non-submitting type.",
  "Check the first button. What action will the browser choose if you omit its type?",
  "Repair the form so Preview has type button and Send submits. Keep both keyboard accessible.",
  '<form><button type="button">Preview</button><button type="submit">Send</button></form>',
  [T("form button[type=button]","Preview"),submit("Send"),F("button")],'<form><button>Preview</button><button>Send</button></form>');
page(38,"Repair column headers",[32,36],
  "Column headers describe the values below them.",
  '<table><tr><th scope="col">Fee</th></tr><tr><td>8</td></tr></table>',"Use th for the headings and td for the values.",
  "Keep the second row intact. Change both cell types and add a scope in the first row.",
  "Make Hall and Seats column headers with scope. Keep A and 20 in the next row.",
  '<table><tr><th scope="col">Hall</th><th scope="col">Seats</th></tr><tr><td>A</td><td>20</td></tr></table>',
  [T("table th[scope=col]","Hall","Seats"),T("table td","A","20"),["grid","table",["Hall","Seats"],["A","20"]]],
  '<table><tr><td>Hall</td><td>Seats</td></tr>\n<tr><td>A</td><td>20</td></tr></table>');
page(39,"Set a submitted default",[31,34],
  "The value attribute supplies initial text. Only a named field contributes a key to form data.",
  '<form><label>Gate<input name="gate" value="A"></label></form>',"The example sends gate=A before anyone types.",
  "Set the initial city in the input tag. Keep the label and the name separate.",
  "Build a form with a text input labelled City that starts with Durban and submits it under town.",
  '<form><label>City<input name="town" value="Durban"></label></form>',
  [L("form input[name=town]:is([type=text],:not([type]))","City"),D({town:["Durban"]})]);
page(40,"Festival directory",[35,37,38],
  "Put the schedule and the way to ask about it together in main.",
  '<main><h1>Boats</h1><table><tr><th scope="col">Pier</th></tr><tr><td>C</td></tr></table><form><button>Ask</button></form></main>',
  "Read the table across. Then check the label, email type and submit action.",
  "Close the table before the form. Click Email to check that it focuses the address field.",
  "In main add h1 Festival, a table with scoped column headers Event and Room and one row Art and B. Follow it with a form containing a required email field labelled Email named contact and an Ask submit button.",
  '<main><h1>Festival</h1>\n<table><tr><th scope="col">Event</th><th scope="col">Room</th></tr><tr><td>Art</td><td>B</td></tr></table>\n<form><label>Email<input type="email" name="contact" required></label><button>Ask</button></form></main>',
  [T("main h1","Festival"),T("main table th[scope=col]","Event","Room"),["grid","main table",["Event","Room"],["Art","B"]],L("main form input[name=contact][type=email][required]","Email"),submit("Ask"),O("h1","table","form"),F("input,button")]);

// 5 · Exhibit guide.
page(44,"Close a spoiler",[41],
  "A boolean attribute is on whenever it is present.",
  '<details><summary>Hint</summary><p>Look up</p></details>',"Remove open entirely to start collapsed. Expand the preview to check the answer.",
  "Look for a word in the opening tag that is still present even though its value says false.",
  "Start with the Answer disclosure closed. Keep its paragraph Blue.",
  '<details><summary>Answer</summary><p>Blue</p></details>',
  [T("details:not([open]) > summary:first-child","Answer"),T("details p","Blue")],
  '<details open="false"><summary>Answer</summary><p>Blue</p></details>');
page(45,"Define an exhibit term",[42],
  "A definition list connects a term with an explanation.",
  '<dl><dt>Hull</dt><dd>Ship body</dd></dl>',"Place the explanation in dd immediately after dt.",
  "Use one list with two children. The first names the object and the second explains it.",
  "In a definition list define Mast as Tall pole.",
  '<dl><dt>Mast</dt><dd>Tall pole</dd></dl>',[T("dl > dt","Mast"),T("dl > dt + dd","Tall pole")]);
page(46,"Return a caption to its figure",[43],
  "A caption belongs inside the figure it describes.",
  '<figure><p>1900</p><figcaption>Launch year</figcaption></figure>',"The closing figure tag comes after the final caption.",
  "Move one closing tag to the end so the caption belongs to the group.",
  "Put the caption Visitors after paragraph 300 inside the same figure.",
  '<figure><p>300</p><figcaption>Visitors</figcaption></figure>',
  [T("figure p","300"),T("figure > p + figcaption:last-child","Visitors")],'<figure><p>300</p></figure><figcaption>Visitors</figcaption>');
page(47,"Describe and credit an image",[24,43],
  "A caption can give credit while alt describes the image itself.",
  '<figure><img src="gem.svg" alt="Blue jewel"><figcaption>By Ali</figcaption></figure>',"Imagine hearing the description and then the credit. Each adds information.",
  "Put the description on the image and the artist in a separate caption.",
  "Create a figure with gem.svg described as Cut stone and captioned By Jo.",
  '<figure><img src="gem.svg" alt="Cut stone"><figcaption>By Jo</figcaption></figure>',
  [picture("Cut stone"),H("figure img","Group the image with its caption."),T("figure > figcaption","By Jo")]);
page(48,"Open the glossary",[41,45],
  "Disclosure content can contain structured explanations.",
  '<details open><summary>Terms</summary><dl><dt>Fee</dt><dd>Cost</dd></dl></details>',"Keep the summary first so it controls the list below.",
  "Start details expanded. Place the list after summary inside the disclosure.",
  "Make an initially open disclosure named Glossary with a definition list explaining Dock as Landing place.",
  '<details open><summary>Glossary</summary><dl><dt>Dock</dt><dd>Landing place</dd></dl></details>',
  [T("details[open] > summary:first-child","Glossary"),T("details dl dt","Dock"),T("details dt + dd","Landing place")]);
page(49,"Link to a display",[14,43],
  "An entire figure can be a link destination.",
  '<a href="#year">Date</a><figure id="year"><p>2000</p><figcaption>Year</figcaption></figure>',"Put the id on the group so the caption travels with its data.",
  "Put the visits id on the figure. Both the paragraph and the caption belong inside it.",
  "Link Count to #visits. In the destination figure place paragraph 42 and caption Guests.",
  '<a href="#visits">Count</a><figure id="visits"><p>42</p><figcaption>Guests</figcaption></figure>',
  [link("visits","Count"),T("figure#visits p","42"),T("figure#visits > figcaption","Guests")]);
page(50,"Curator’s pocket guide",[44,47,48],
  "Give the object a permanent description and let readers reveal specialist terms.",
  '<main><h1>Ship</h1><figure><p>1850</p><figcaption>Built</figcaption></figure><details><summary>Facts</summary>Oak</details></main>',
  "Check the guide closed, then expand the summary and read the term with its meaning.",
  "Keep the figure and disclosure side by side in the source. Open the disclosure to check the definition.",
  "In main place h1 Gems, a figure with gem.svg (alt Blue stone, caption Sapphire), then a closed disclosure named Terms containing a definition list pairing Facet with Flat face.",
  '<main><h1>Gems</h1>\n<figure><img src="gem.svg" alt="Blue stone"><figcaption>Sapphire</figcaption></figure>\n<details><summary>Terms</summary><dl><dt>Facet</dt><dd>Flat face</dd></dl></details></main>',
  [T("main h1","Gems"),picture("Blue stone"),H("main figure img","Place the gem in a figure inside main."),T("main figure > figcaption","Sapphire"),T("main details:not([open]) > summary:first-child","Terms"),T("details dl dt","Facet"),T("details dt + dd","Flat face"),O("h1","figure","details")]);

// 6 · A voyage archive.
page(54,"Repair a date stamp",[51],
  "Software reads the datetime attribute in year-month-day order.",
  '<time datetime="2028-03-09">9 March</time>',"Pad single-digit months and days with a leading zero.",
  "Check the middle two digits. April is the fourth month.",
  "Keep 7 April visible. Store the date 7 April 2030 for software.",
  '<time datetime="2030-04-07">7 April</time>',[T('time[datetime="2030-04-07"]',"7 April")],'<time datetime="2030-07-04">7 April</time>');
page(55,"Preserve a two-line log",[52],
  "A pre element preserves line breaks in a code example.",
  '<pre><code>open\nread</code></pre>',"Press Enter between commands inside code.",
  "Use one pair of code tags and press Enter between the commands.",
  "In a preformatted code block show dock and unload on separate lines in that order.",
  '<pre><code>dock\nunload</code></pre>',[["lines","pre code","dock\nunload"]]);
page(56,"Escape a heading example",[7,52],
  "Code identifies a snippet. Angle brackets still need escaping.",
  '<code>&lt;p&gt;</code>',"Check that you can read both angle brackets in the preview.",
  "Encode only the angle brackets inside code. Keep the surrounding tags as markup.",
  "Show the literal text <h1> in an inline code element inside a paragraph.",
  '<p><code>&lt;h1&gt;</code></p>',[T("p code","<h1>")]);
page(57,"Separate words from their source",[53],
  "A block quotation holds the quoted words. Cite identifies the title of the work.",
  '<blockquote>All aboard</blockquote><cite>Daily Log</cite>',"Close the quotation before naming its source.",
  "Move the end of the quote to just before the title of the work.",
  "Keep Sail east in a blockquote and put the work title Tide Book in cite after it.",
  '<blockquote>Sail east</blockquote><cite>Tide Book</cite>',
  [T("blockquote","Sail east"),T("cite","Tide Book"),O("blockquote","cite")],'<blockquote>Sail east <cite>Tide Book</cite></blockquote>');
page(58,"Attach a source to a quote",[46,57],
  "A figure can group quoted words with their attribution.",
  '<figure><blockquote>Fog</blockquote><figcaption><cite>Journal</cite></figcaption></figure>',"The citation belongs inside the caption, outside the quote.",
  "Make the quotation and caption children of one figure. Put cite inside the caption.",
  "Build a figure quoting Calm sea in a blockquote. Cite Watch Log inside its caption.",
  '<figure><blockquote>Calm sea</blockquote><figcaption><cite>Watch Log</cite></figcaption></figure>',
  [T("figure blockquote","Calm sea"),T("figure > figcaption cite","Watch Log")]);
page(59,"Store local departure time",[51],
  "A local date and time can share one datetime value with a T separator.",
  '<time datetime="2030-10-02T13:15">1:15 pm</time>',"Use a 24-hour clock after T. For 1 pm through 11 pm, add 12 to the hour.",
  "Build the date first. Append the capital letter separator and the two-digit hour and minutes.",
  "Show 3 pm in time. Store 8 May 2031 at 15:00 using T and minute precision.",
  '<time datetime="2031-05-08T15:00">3 pm</time>',[T('time[datetime="2031-05-08T15:00"]',"3 pm")]);
page(60,"Historical timetable",[36,54,58],
  "A timetable can keep dates readable while a quotation provides historical context.",
  '<table><tr><th scope="row">Built</th><td><time datetime="1900-01-01">New Year</time></td></tr></table>',
  "Put the date inside the data cell. Keep the quotation and source together below the table.",
  "Make the date the second cell’s content. Close the table before starting the figure.",
  "Under h1 Archive build a table row with scoped row header First trip and a time in the data cell reading 2 June for 2 June 1910. Then add a figure quoting We sailed in blockquote and citing Logbook in its caption.",
  '<h1>Archive</h1>\n<table><tr><th scope="row">First trip</th><td><time datetime="1910-06-02">2 June</time></td></tr></table>\n<figure><blockquote>We sailed</blockquote><figcaption><cite>Logbook</cite></figcaption></figure>',
  [T("h1","Archive"),T("table th[scope=row]","First trip"),T('table th + td time[datetime="1910-06-02"]',"2 June"),T("figure blockquote","We sailed"),T("figure > figcaption cite","Logbook"),O("h1","table","figure")]);

// 7 · Multi-stop bookings.
page(64,"Narrow a search highlight",[61],
  "Mark draws attention to a relevant passage, such as a search result.",
  '<p>From <mark>Oak</mark> pier</p>',"Wrap just the matched word.",
  "Move the opening mark closer to the place name.",
  "Keep Next stop Bay and highlight only Bay with mark.",
  '<p>Next stop <mark>Bay</mark></p>',[T("p","Next stop Bay"),T("p mark","Bay")],'<p><mark>Next stop Bay</mark></p>');
page(65,"Repair a nested route",[16,62],
  "A sublist belongs inside the list item it explains.",
  '<ul><li>South<ol><li>Oak</li></ol></li></ul>',"Move the parent’s closing li past the sublist.",
  "The closing tag just before the numbered list finishes North too soon.",
  "Make Bay and Hill numbered stops under the single bullet North.",
  '<ul><li>North<ol><li>Bay</li><li>Hill</li></ol></li></ul>',
  [T("ul > li > ol > li","Bay","Hill"),["own","ul > li","North"]],'<ul><li>North</li><ol><li>Bay</li><li>Hill</li></ol></ul>');
page(66,"Name a travel group",[31,63],
  "A legend gives the group context while a label names an individual field.",
  '<fieldset><legend>Return</legend><label>Stop<input name="end"></label></fieldset>',"Put legend first in fieldset and give the input its own label.",
  "Use legend for the direction. Pier still needs its own label.",
  "Create a fieldset with legend Outbound and a required input labelled Pier named start.",
  '<fieldset><legend>Outbound</legend><label>Pier<input name="start" required></label></fieldset>',
  [T("fieldset > legend:first-child","Outbound"),L("fieldset input[required][name=start]","Pier")]);
page(67,"Separate repeated labels",[34,39,66],
  "Two passengers can use the same label text when group names and submission keys distinguish them.",
  '<fieldset><legend>Adult</legend><label>Name<input name="adult"></label></fieldset>',"Use a different name for each input. Wrapping avoids repeated ids.",
  "Start with two fieldsets inside one form. Check each input’s initial value against its name.",
  "Make a form with two fieldsets, legends Lead then Guest. Each needs a Name input. Submit Jo as lead and Sam as guest by default.",
  '<form><fieldset><legend>Lead</legend><label>Name<input name="lead" value="Jo"></label></fieldset>\n<fieldset><legend>Guest</legend><label>Name<input name="guest" value="Sam"></label></fieldset></form>',
  [T("form fieldset > legend:first-child","Lead","Guest"),L("fieldset:first-of-type input[name=lead]","Name"),L("fieldset:nth-of-type(2) input[name=guest]","Name"),D({lead:["Jo"],guest:["Sam"]})]);
page(68,"Keep a fixed field in the booking",[39],
  "A disabled input is left out of submission. Readonly keeps a text field fixed and included.",
  '<form><label>Gate<input name="gate" value="A" readonly></label></form>',"Look at what the form sends as well as what it shows.",
  "Replace the attribute that removes the field from submission with one that prevents edits.",
  "Make the Route text input read-only and ensure its value R2 submits as route.",
  '<form><label>Route<input name="route" value="R2" readonly></label></form>',
  [L("form input[readonly][name=route]","Route"),D({route:["R2"]}),F("input")],'<form><label>Route<input disabled name="route" value="R2"></label></form>');
page(69,"Link to a booking section",[14,66],
  "A fragment can take readers directly to a group of fields.",
  '<a href="#pay">Fees</a><fieldset id="pay"><legend>Payment</legend></fieldset>',"Identify the group with id and describe its purpose with legend.",
  "Put back on the fieldset and end on the input. The first value identifies the group.",
  "Make an Edit link to #back. Follow it with that fieldset, legend Return and a labelled input Stop named end.",
  '<a href="#back">Edit</a><fieldset id="back"><legend>Return</legend><label>Stop<input name="end"></label></fieldset>',
  [link("back","Edit"),T("fieldset#back > legend:first-child","Return"),L("#back input[name=end]","Stop"),O("a","#back")]);
page(70,"Two-stop reservation",[64,66,68],
  "A booking summary should agree with the values sent by the form.",
  '<p>Start <mark>Oak</mark></p><form><label>From<input name="origin" value="Oak" readonly></label></form>',
  "Check the fixed point of departure, then check that the destination is editable and required.",
  "Keep the arrival field editable and empty. The starting field needs both a value and an editing restriction.",
  "Write a paragraph From Bay marking Bay. Add a form with a Route fieldset. Label a read-only input From sending Bay under start. Add a required empty text input To named end and a Book submit button.",
  '<p>From <mark>Bay</mark></p>\n<form><fieldset><legend>Route</legend><label>From<input readonly name="start" value="Bay"></label><label>To<input required name="end"></label></fieldset><button>Book</button></form>',
  [T("p","From Bay"),T("p mark","Bay"),T("form fieldset > legend:first-child","Route"),L("fieldset input[readonly][name=start]","From"),L("fieldset input[required][name=end]","To"),V("[name=end]",["",false],["Oak",true]),D({start:["Bay"],end:[""]}),submit("Book"),F("input,button")]);

// 8 · Meal choices.
page(74,"Make a single choice",[71],
  "Radio controls share a name when only one may be selected.",
  '<label><input type="radio" name="size" value="s">Small</label>',"Keep distinct values while sharing one name. Click the labels to check the group.",
  "Compare both name attributes. Use the values to distinguish the meals.",
  "Group Rice and Soup under meal. Use values rice and soup and start with Soup selected.",
  '<label>Rice<input type="radio" name="meal" value="rice"></label><label>Soup<input type="radio" name="meal" value="soup" checked></label>',
  [L("input[type=radio][name=meal][value=rice]:not(:checked)","Rice"),L("input[type=radio][name=meal][value=soup]:checked","Soup")],
  '<label>Rice<input type="radio" name="rice" value="rice"></label>\n<label>Soup<input type="radio" name="soup" value="soup" checked></label>');
page(75,"Send both extras",[39,72],
  "Checked boxes can send several values under one name.",
  '<form><label>Jam<input type="checkbox" name="add" value="j" checked></label></form>',"Give each box its own value. Checked boxes contribute in page order.",
  "Repeat one name with two different values. Both boxes should start selected.",
  "Make a form with checked boxes Tea then Cake. Send t then c under extra.",
  '<form><label>Tea<input type="checkbox" checked name="extra" value="t"></label><label>Cake<input type="checkbox" checked name="extra" value="c"></label></form>',
  [L("form input[type=checkbox][name=extra][value=t]:checked","Tea"),L("form input[type=checkbox][name=extra][value=c]:checked","Cake"),D({extra:["t","c"]})]);
page(76,"Require a deliberate selection",[73],
  "A required single select with an empty first value asks the visitor to make a choice.",
  '<label>Time<select required><option value="">Choose</option><option value="am">Morning</option></select></label>',"The prompt’s value must be empty even though its text is visible.",
  "Give the prompt an explicit empty value. Otherwise its text becomes its value.",
  "Label a required select Drink named drink. Start with Choose (empty value), then Water (w).",
  '<label>Drink<select required name="drink"><option value="">Choose</option><option value="w">Water</option></select></label>',
  [L("select[name=drink][required]","Drink"),T("select option","Choose","Water"),["value","select",""],V("select",["",false],["w",true])]);
page(77,"Remove an unwanted default",[72,75],
  "Boolean attributes depend on presence. An unchecked box sends no entry.",
  '<label>Ice<input type="checkbox" name="ice" value="yes"></label>',"Delete checked to opt out initially. Keep value for a future selection.",
  "Inspect the last attribute on the input. Boolean attributes cannot be switched off with a string.",
  "Start the Salt checkbox unchecked. Keep name salt and value yes in the form.",
  '<form><label>Salt<input type="checkbox" name="salt" value="yes"></label></form>',
  [L("form input[type=checkbox][name=salt][value=yes]:not(:checked)","Salt"),F("input"),D({salt:[]})],'<form><label>Salt<input type="checkbox" name="salt" value="yes" checked="false"></label></form>');
page(78,"Send a short menu code",[39,73],
  "An option can show a friendly description and submit a compact code.",
  '<select aria-label="Day"><option value="sa">Saturday</option></select>',"Check which option is selected and which value belongs to it.",
  "Put selected on the option with code s. Keep Salad as its visible text.",
  "In a form label a select Lunch named food. Add Pie (p) then Salad (s). Send s by default.",
  '<form><label>Lunch<select name="food"><option value="p">Pie</option><option value="s" selected>Salad</option></select></label></form>',
  [L("form select[name=food]","Lunch"),T("select option","Pie","Salad"),T("option[value=p]","Pie"),T("option[value=s]","Salad"),D({food:["s"]})]);
page(79,"Group the service times",[66,74],
  "A fieldset explains the question that the radio labels answer.",
  '<fieldset><legend>Day</legend><label>Sun<input type="radio" name="day" value="su"></label></fieldset>',"Read the legend first and check the individual labels after it.",
  "Start with a legend. Omit checked from both inputs so the visitor chooses first.",
  "Make a Service fieldset with two unselected radio options Early and Late named slot with values e and l.",
  '<fieldset><legend>Service</legend><label>Early<input type="radio" name="slot" value="e"></label><label>Late<input type="radio" name="slot" value="l"></label></fieldset>',
  [T("fieldset > legend:first-child","Service"),L("fieldset input[type=radio][name=slot][value=e]:not(:checked)","Early"),L("fieldset input[type=radio][name=slot][value=l]:not(:checked)","Late")]);
page(80,"Meal order slip",[75,77,79],
  "Use one radio group for the main course and independent boxes for extras.",
  '<form><fieldset><legend>Size</legend><label>Small<input type="radio" checked name="size" value="s"></label></fieldset><label>Milk<input type="checkbox" name="add" value="m"></label></form>',
  "Try changing the main dish. The extras should keep their own selections.",
  "Separate meal from extra using name. Read just the selected values to check the order.",
  "Build a form. In a Main fieldset offer meal radios Fish (f) then Veg (v), with Veg selected. Add extra checkboxes Bread (b, checked) and Jam (j, unchecked) and an Order submit button.",
  '<form><fieldset><legend>Main</legend><label>Fish<input type="radio" name="meal" value="f"></label><label>Veg<input type="radio" name="meal" value="v" checked></label></fieldset>\n<label>Bread<input type="checkbox" name="extra" value="b" checked></label><label>Jam<input type="checkbox" name="extra" value="j"></label><button>Order</button></form>',
  [T("form fieldset > legend:first-child","Main"),L("fieldset input[type=radio][name=meal][value=f]","Fish"),L("fieldset input[type=radio][name=meal][value=v]","Veg"),O("[value=f]","[value=v]"),L("form input[type=checkbox][name=extra][value=b]","Bread"),L("form input[type=checkbox][name=extra][value=j]","Jam"),D({meal:["v"],extra:["b"]}),submit("Order"),F("input,button")]);

// 9 · Request constraints and hints.
page(84,"Restore a message draft",[81],
  "Textarea takes its initial value from the text between its tags.",
  '<label>Note<textarea>Call me</textarea></label>',"Spaces and line breaks inside textarea also become part of the draft.",
  "Move the draft out of the opening tag. Watch for spaces around the message.",
  "Repair Notes so its textarea named note starts with Need ramp.",
  '<label>Notes<textarea name="note">Need ramp</textarea></label>',
  [L("textarea[name=note]","Notes"),["value","textarea","Need ramp"]],'<label>Notes<textarea name="note" value="Need ramp"></textarea></label>');
page(85,"Set a passenger limit",[82],
  "The minimum and maximum are both allowed. Required rejects a missing number.",
  '<label>Adults<input type="number" required min="1" max="4"></label>',"Try both endpoints, then try moving one place outside each limit.",
  "Start the allowed range at 1 and end it at 6. Number inputs use whole steps by default.",
  "Label a required number input Seats. Accept only whole numbers from 1 through 6.",
  '<label>Seats<input type="number" min="1" max="6" required></label>',
  [L("input[type=number][required]","Seats"),V("input",["",false],["0",false],["1",true],["1.5",false],["2",true],["6",true],["7",false])]);
page(86,"Repair the step size",[82,85],
  "Step counts intervals starting from min.",
  '<label>Pairs<input type="number" min="2" step="2"></label>',"From a minimum of 2, a step of 2 reaches 4 and then 6.",
  "Subtract the first quantity from the second. Use the difference as the interval.",
  "Keep the Packs number field required. Accept only 3, 6 or 9.",
  '<label>Packs<input type="number" min="3" max="9" step="3" required></label>',
  [L("input[type=number][required]","Packs"),V("input",["0",false],["3",true],["4",false],["6",true],["9",true],["12",false])],
  '<label>Packs<input type="number" required min="3" max="9" step="1"></label>');
page(87,"Reconnect a hint",[34,83],
  "A field’s name and its extra instructions serve different purposes.",
  '<label>Code<input aria-describedby="tip"></label><p id="tip">Six digits</p>',"The description reference takes the id without a leading hash.",
  "Compare the reference with the paragraph id. One has an extra character.",
  "Keep the visible label Phone. Connect its input to the help text Include area code.",
  '<label>Phone<input aria-describedby="area"></label><p id="area">Include area code</p>',
  [L("input","Phone"),["help","input","Include area code"]],'<label>Phone<input aria-describedby="#area"></label><p id="area">Include area code</p>');
page(88,"Budget space for a note",[81,87],
  "Rows controls the visible height. Maxlength limits the number of characters.",
  '<label>Note<textarea rows="2" maxlength="40" aria-describedby="limit"></textarea></label><small id="limit">40 maximum</small>',
  "Use separate attributes and tell people the limit before they type.",
  "Give the help message an id. Reference it alongside the height and character limit on the textarea.",
  "Make an empty four-row textarea labelled Request with a 60 character maximum. Connect the help text 60 characters.",
  '<label>Request<textarea rows="4" maxlength="60" aria-describedby="size"></textarea></label><small id="size">60 characters</small>',
  [L('textarea[rows="4"][maxlength="60"]',"Request"),["value","textarea",""],["help","textarea","60 characters"]]);
page(89,"Offer a flexible stop",[73,83],
  "A datalist suggests completions while letting someone type an unlisted answer.",
  '<label>City<input list="cities"></label><datalist id="cities"><option value="Bath"></datalist>',"The list attribute identifies the datalist. Each option supplies a suggestion.",
  "Place the datalist beside the labelled input. Match its id to the list attribute.",
  "Label an input Pier and connect a datalist suggesting Oak then Pine. Allow other names.",
  '<label>Pier<input list="piers"></label><datalist id="piers"><option value="Oak"><option value="Pine"></datalist>',
  [L("input[list]","Pier"),["suggest","input","Oak","Pine"],V("input",["Bay",true])]);
page(90,"Passenger request desk",[37,85,88],
  "Test one field at a time before checking an entire form.",
  '<form><label>People<input type="number" min="1" max="2" required></label><label>Message<textarea name="msg"></textarea></label><button>Go</button></form>',
  "Try a blank count and both limits. Check that the hint describes the correct control.",
  "Try zero and five at the limits. Keep the character restriction on the message field.",
  "Create a form with a required number field Seats named seats for 1–4 whole seats. Connect help text Up to four. Add a textarea labelled Notes named notes with an 80 character limit and a Send submit button.",
  '<form><label>Seats<input type="number" name="seats" min="1" max="4" required aria-describedby="limit"></label><p id="limit">Up to four</p>\n<label>Notes<textarea name="notes" maxlength="80"></textarea></label><button>Send</button></form>',
  [L("form input[type=number][required][name=seats]","Seats"),V("[name=seats]",["",false],["0",false],["1",true],["2.5",false],["3",true],["4",true],["5",false]),["help","[name=seats]","Up to four"],L('form textarea[name=notes][maxlength="80"]',"Notes"),submit("Send"),F("input,textarea,button")]);

// 10 · Complete a registration page.
page(94,"Repair the table name",[91],
  "Caption gives a table a name that stays associated with it.",
  '<table><caption>Seats</caption><tr><td>8</td></tr></table>',"Place caption immediately inside table before any rows.",
  "Move the table name inside the table and change its element. Leave the row intact.",
  "Replace the separate heading with a table caption Trips. Keep the data cell 12.",
  '<table><caption>Trips</caption><tr><td>12</td></tr></table>',
  [T("table > caption:first-child","Trips"),T("table td","12"),["count","h2",0,"Remove the old heading once the table has a caption."]],'<h2>Trips</h2><table><tr><td>12</td></tr></table>');
page(95,"Read a seat matrix",[36,38,91],
  "Row and column headers explain a number in two directions.",
  '<table><caption>Stock</caption><tr><th scope="col">Food</th><th scope="col">Left</th></tr><tr><th scope="row">Pie</th><td>2</td></tr></table>',
  "The example has two column headers and one row header. The number is a data cell.",
  "Read the cell containing 7 from above and from the left. The headers need different scopes.",
  "Caption a table Seats. Use scoped column headers Route and Free, then scoped row header Pine with a data cell 7.",
  '<table><caption>Seats</caption><tr><th scope="col">Route</th><th scope="col">Free</th></tr><tr><th scope="row">Pine</th><td>7</td></tr></table>',
  [T("table > caption:first-child","Seats"),T("table th[scope=col]","Route","Free"),T("table th[scope=row]","Pine"),T("table td","7"),["grid","table",["Route","Free"],["Pine","7"]]]);
page(96,"Restore the progress scale",[92],
  "The value counts finished steps and max counts all steps.",
  '<label>Survey<progress value="2" max="5"></progress></label>',"Divide 2 by 5 to read 40 percent. Keep the label outside progress.",
  "The smaller number is completed work. The larger number belongs in max.",
  "Fix the progress labelled Booking to show three finished steps out of five.",
  '<label>Booking<progress value="3" max="5"></progress></label>',
  [L("progress","Booking"),["progress","progress",3,5]],'<label>Booking<progress value="5" max="3"></progress></label>');
page(97,"Report an unknown wait",[92,96],
  "Omitting value makes progress indeterminate when the amount completed is unknown.",
  '<label>Loading<progress></progress></label>',"Zero is a known starting point. Leave value off while waiting for a total.",
  "Provide a visible label. Leave out the attribute that would report a known amount.",
  "Create indeterminate progress with visible label Searching.",
  '<label>Searching<progress></progress></label>',[L("progress:not([value])","Searching")]);
page(98,"Test the registration gate",[35,93],
  "The novalidate attribute bypasses built-in form checks at submission.",
  '<form><label>Email<input type="email" required></label><button>Enter</button></form>',"Check the form as well as the input. Try a blank address and a malformed one.",
  "Look in the opening form tag for an instruction that overrides the fields.",
  "Enable browser validation. Keep a required email input labelled Email named email and a Join submit button.",
  '<form><label>Email<input type="email" name="email" required></label><button>Join</button></form>',
  [L("form input[type=email][name=email][required]","Email"),V("input",["",false],["broken",false],["a@b.org",true]),submit("Join")],
  '<form novalidate><label>Email<input type="email" name="email" required></label><button>Join</button></form>');
page(99,"Review keyboard order",[28,37,93],
  "A positive tabindex can move a control ahead of fields that appear before it.",
  '<form><label>Code<input name="code"></label><button>Check</button></form>',"Use natural document order. Press Tab through the preview.",
  "Write controls in the order you want to reach them. Only one button should submit.",
  "Build a form with a Name input named guest, a Preview button of type button, then a Save submit button. Leave all three in normal Tab order.",
  '<form><label>Name<input name="guest"></label><button type="button">Preview</button><button>Save</button></form>',
  [L("form input[name=guest]","Name"),T("form button[type=button]","Preview"),submit("Save"),O("input","button[type=button]","button:is([type=submit],:not([type]))"),F("input,button")]);
page(100,"Accessible registration",[87,95,96,98,99],
  "Make the current step, available places and next action clear before asking for personal details.",
  '<main><h1>Checkout</h1><label>Order<progress value="1" max="2"></progress></label><form><label>Guest<input required></label><button>Next</button></form></main>',
  "Read from the heading to the action. Test the label, help link and required email with the keyboard.",
  "Build three groups below the heading. Check progress, then both rows, then the form’s label and description.",
  "Inside main write h1 Register, progress labelled Step at 2 of 3, then a table captioned Places with scoped column headers Pier and Free and data row Oak and 5. End with a form containing a required email input labelled Email named email, connected help text For tickets and a Join submit button. Keep controls keyboard accessible.",
  '<main><h1>Register</h1>\n<label>Step<progress value="2" max="3"></progress></label>\n<table><caption>Places</caption><tr><th scope="col">Pier</th><th scope="col">Free</th></tr><tr><td>Oak</td><td>5</td></tr></table>\n<form><label>Email<input name="email" type="email" required aria-describedby="tip"></label><small id="tip">For tickets</small><button>Join</button></form></main>',
  [T("main h1","Register"),L("main progress","Step"),["progress","progress",2,3],T("main table > caption:first-child","Places"),T("table th[scope=col]","Pier","Free"),T("table td","Oak","5"),["grid","table",["Pier","Free"],["Oak","5"]],L("main form input[name=email][type=email][required]","Email"),["help","input[name=email]","For tickets"],V("[name=email]",["",false],["bad",false],["jo@bay.org",true]),submit("Join"),O("h1","progress","table","form"),F("input,button")]);

// Festival projects use fresh destinations, data and constraints after each pair of chapters.
const projects=[
  ["Festival departures",
   "Build an English (en) page with tab title Festival and h1 Sailings. Make a bullet list linking East to #east and West to #west. Below the list place the two h2 destinations East pier and West pier, each immediately followed by a paragraph giving its time, 10:00 and 14:00 respectively.",
   '<html lang="en"><head><title>Festival</title></head><body><h1>Sailings</h1>\n<ul><li><a href="#east">East</a></li><li><a href="#west">West</a></li></ul>\n<h2 id="east">East pier</h2><p>10:00</p>\n<h2 id="west">West pier</h2><p>14:00</p></body></html>',
   [["lang","en"],["title","Festival"],T("h1","Sailings"),T("ul > li","East","West"),link("east","East","ul li "),link("west","West","ul li "),T("h2#east","East pier"),T("h2#west","West pier"),T("#east + p","10:00"),T("#west + p","14:00"),O("h1","ul","#east","#west")],
   "Match each href to the destination heading and check the adjacent time."],
  ["Performance enquiries",
   "In nav link Schedule to #shows. In main build that table with scoped column headers Act and Time and data rows Jazz at 11:00 and Choir at 12:00. Add a form with a required email input labelled Reply named reply and a Contact submit button. Keep the link and controls in natural Tab order.",
   '<nav><a href="#shows">Schedule</a></nav><main>\n<table id="shows"><tr><th scope="col">Act</th><th scope="col">Time</th></tr><tr><td>Jazz</td><td>11:00</td></tr><tr><td>Choir</td><td>12:00</td></tr></table>\n<form><label>Reply<input type="email" name="reply" required></label><button>Contact</button></form></main>',
   [link("shows","Schedule","nav "),T("main table#shows th[scope=col]","Act","Time"),T("#shows td","Jazz","11:00","Choir","12:00"),["grid","table#shows",["Act","Time"],["Jazz","11:00"],["Choir","12:00"]],L("main form input[type=email][required][name=reply]","Reply"),V("[name=reply]",["",false],["a",false],["a@b.com",true]),submit("Contact"),F("a,input,button")],
   "Start with the table and link to it. Tab to the address and test its required state."],
  ["Opening day exhibit",
   "Under h1 Treasure show Opening in time with the date 12 September 2032. Add a figure with gem.svg described as Faceted blue gem and captioned Harbour prize. Quote Found at dawn in a blockquote followed by the work title Ship Diary in cite.",
   '<h1>Treasure</h1><time datetime="2032-09-12">Opening</time>\n<figure><img src="gem.svg" alt="Faceted blue gem"><figcaption>Harbour prize</figcaption></figure>\n<blockquote>Found at dawn</blockquote><cite>Ship Diary</cite>',
   [T("h1","Treasure"),T('time[datetime="2032-09-12"]',"Opening"),picture("Faceted blue gem"),H("figure img","Group the gem and its caption."),T("figure > figcaption","Harbour prize"),T("blockquote","Found at dawn"),T("cite","Ship Diary"),O("h1","time","figure","blockquote","cite")],
   "The image description should still make sense without its caption. Keep attribution outside the quotation."],
  ["Ferry lunch booking",
   "In a form add a Lunch fieldset with meal radios Wrap (w) and Bowl (b), selecting Wrap. Add two checked extra boxes Fruit (f) then Juice (j). Label a select Stop named stop with options Pier (p) and Fort (t), selecting Fort. Add a Reserve submit button.",
   '<form><fieldset><legend>Lunch</legend><label>Wrap<input type="radio" name="meal" value="w" checked></label><label>Bowl<input type="radio" name="meal" value="b"></label></fieldset>\n<label>Fruit<input type="checkbox" name="extra" value="f" checked></label><label>Juice<input type="checkbox" name="extra" value="j" checked></label>\n<label>Stop<select name="stop"><option value="p">Pier</option><option value="t" selected>Fort</option></select></label><button>Reserve</button></form>',
   [T("form fieldset > legend:first-child","Lunch"),L("fieldset input[type=radio][name=meal][value=w]","Wrap"),L("fieldset input[type=radio][name=meal][value=b]","Bowl"),L("form input[type=checkbox][name=extra][value=f]","Fruit"),L("form input[type=checkbox][name=extra][value=j]","Juice"),L("form select[name=stop]","Stop"),T("select option[value=p]","Pier"),T("select option[value=t]","Fort"),D({meal:["w"],extra:["f","j"],stop:["t"]}),submit("Reserve"),F("input,select,button")],
   "Check that choosing the other meal leaves both extras intact. Inspect the values of the initial selections."],
  ["Festival registration desk",
   "In main add h1 Check in, progress labelled Booking at 1 of 4 and a table captioned Shuttle with scoped column headers Stop and Time and data row Fort and 16:00. Add a form with a required number field labelled Tickets named qty for whole numbers 1 through 3, connected help text Maximum three, an optional textarea labelled Access named access and a Confirm submit button. Keep controls in natural Tab order.",
   '<main><h1>Check in</h1><label>Booking<progress max="4" value="1"></progress></label>\n<table><caption>Shuttle</caption><tr><th scope="col">Stop</th><th scope="col">Time</th></tr><tr><td>Fort</td><td>16:00</td></tr></table>\n<form><label>Tickets<input type="number" name="qty" required min="1" max="3" aria-describedby="help"></label><p id="help">Maximum three</p>\n<label>Access<textarea name="access"></textarea></label><button>Confirm</button></form></main>',
   [T("main h1","Check in"),L("main progress","Booking"),["progress","progress",1,4],T("main table > caption:first-child","Shuttle"),T("main th[scope=col]","Stop","Time"),T("main table td","Fort","16:00"),["grid","table",["Stop","Time"],["Fort","16:00"]],L("main form input[required][type=number][name=qty]","Tickets"),V("[name=qty]",["",false],["0",false],["1",true],["1.5",false],["2",true],["3",true],["4",false]),["help","[name=qty]","Maximum three"],L("main form textarea[name=access]:not([required])","Access"),submit("Confirm"),F("input,textarea,button"),O("input","textarea","button")],
   "Check the table one row at a time. Try both ticket limits and make sure an empty access note is allowed."],
];
export function htmlCapstone(n){
  const [title,caption,answer,html,why]=projects[n];
  return [{type:"code",l:{lang:"HTML",view:true},start:"",title,caption,answer,spec:{html},why}];
}
