// One-based positions. The three opening lessons in each chapter use design.js or web.js.
const workshops=new Map();
const card='<article class="card"><h2>Bay ferry</h2><p>Gate 4</p></article><p class="note">Next sailing</p>';
const notice='<article class="notice"><h2>Boarding</h2><p>Have your ticket ready.</p></article>';
const row='<div class="row"><div>Oak</div><div>Pine</div><div>Bay</div></div>';
const board='<div class="board"><div>Ana</div><div>Bo</div><div>Cal</div><div>Dee</div><div>Em</div><div>Fox</div></div>';
const story='<article class="panel"><h2>Island news</h2><p>Meet our crew at the north pier. The first ferry leaves at sunrise. Bring a jacket for the crossing.</p></article>';
const links='<p class="panel">Track <a href="#oak">OakExpressTicket4471298900FromTheEastPier</a> or <a href="#bay">Bay</a>.</p>';
const actions='<div class="row"><button data-action>Reserve</button><button>Change</button><button>Cancel</button></div>';
const filters='<div class="filters"><button>All routes</button><button>Morning departures</button><button>Accessible</button><button>Return trips</button></div>';
const toolbar='<div class="toolbar"><h2>Departures</h2><button data-action>Filter</button><span class="badge">Live</span></div>';
const pad="padding-top padding-right padding-bottom padding-left";
const corners="border-top-left-radius border-top-right-radius border-bottom-right-radius border-bottom-left-radius";
const border="border-top-width border-right-width border-bottom-width border-left-width border-top-style border-top-color";
const gaps="row-gap column-gap";
const ring="outline-width outline-style outline-color outline-offset";
const grid="display grid-template-columns "+gaps+" columns rows fits";
const C=(selector,properties,when)=>[selector,properties,...(when?[when]:[])];
const big=(s,p)=>C(s,p,"large");
const focus=()=>C("[data-action]",ring,"focus");
const rule=(selector,props)=>selector+" {\n  "+props.split("; ").join(";\n  ")+"\n}";
// The fixture has a 16px body margin on each side. A 500px query
// container therefore changes at a 532px viewport in the two sidebar labs.
function targetSpec(target,checks,breakpoints=[]){
  return {css:{target,checks,breakpoints}};
}
const thresholds={36:[640],39:[600],40:[600,1000],80:[600],85:[532],90:[532],100:[640]};
function lab(n,title,why,requires,fixture,idea,sample,trace,topic,hint,answer,checks,start=""){
  const guide={title,idea,sample,trace};
  const mode=n%10===0?"Mini-project":start?"Debug":n%10===7?"Mixed review":"Write";
  const task={l:{lang:"CSS",view:true,fixture},guide,caption:title,topic,start,answer,
    spec:targetSpec(answer,checks,thresholds[n]),hint,why,application:true,context:["Provided HTML",fixture]};
  workshops.set(n,{mode,guide,task,requires});
}
export function cssFoundation(n){return workshops.get(n)}

// 1 · Selectors, inheritance and type.
lab(4,"Paint one sign",
  "The card passes blue down to its heading and paragraph. The separate note stays outside that rule.",[1,2],card,
 "A dot selects the class named after it.",".ticket { color: green; }","Only elements with class ticket and their inheriting children change.",
 "Make the .card text blue. Keep the outside note unchanged.","Put the dot before card. Look at both lines inside it.",
 ".card { color: blue; }",[C(".card, .card p, .card h2","color"),C(".note","color")]);
lab(5,"Restore inherited colour",
  "The paragraph can inherit green again because it no longer has a competing colour of its own.",[1,4],card,
 "An explicit colour on a child overrides the colour it would inherit.",".ticket { color: navy; }\n.ticket p { color: inherit; }","The paragraph takes its parent’s colour.",
 "Keep .card green and repair the red paragraph so both lines inherit green. Leave .note alone.","Find the declaration aimed directly at the paragraph. Try removing it.",
 ".card { color: green; }",[C(".card, .card p, .card h2","color"),C(".note","color")],
 ".card { color: green; }\n.card p { color: red; }");
lab(6,"Size text for the reader",
  "The note now scales with the root font size. At a 16-pixel root, one and a half times that size gives 24 pixels.",[3,4],card,
 "A rem is one root font size.",".tag { font-size: 2rem; }","Two rem becomes 32px at a 16px root and 64px at a 32px root.",
 "Make .note 1.5 times the root size. It should grow from 24px to 48px when text doubles.","The inspector checks the default and 200% values. A fixed pixel size only matches one.",
 ".note { font-size: 1.5rem; }",[C(".note","font-size"),big(".note","font-size")]);
lab(7,"Separate the sign and its title",
  "The heading uses its own gold colour. The rest of the card keeps the white text supplied by the parent.",[2,4,5],card,
 "A space between selectors targets descendants.",".tag p { color: red; }","Paragraphs under .tag change. Other paragraphs keep their colour.",
 "Give .card a navy background with white text. Make its h2 gold. Keep the note unchanged.","Set the shared colours first. Then select just the nested heading.",
 ".card { background: navy; color: white; }\n.card h2 { color: gold; }",
 [C(".card","background-color color"),C(".card h2, .card p, .note","color")]);
lab(8,"Repair a selector leak",
  "Only paragraphs inside cards gain weight. A new paragraph elsewhere on the page will keep its normal styling.",[3,7],card,
 "A type selector can affect unrelated elements.",".ticket p { font-weight: 700; }","The class limits where this paragraph rule applies.",
 "Make only the paragraph inside .card bold (700). Restore .note to normal weight.","Read the selector from right to left. Which paragraph belongs to the card?",
 ".card p { font-weight: 700; }",[C(".card p, .note","font-weight")],"p { font-weight: 700; }");
lab(9,"Fit a wide sign",
  "The notice can reach 900 pixels on a wide screen. The percentage limit keeps it within a narrower parent.",[4],notice,
 "A maximum limits how far a requested width can grow.",".banner { width: 600px; max-width: 100%; }","The banner shrinks with a narrow parent and stops growing at 600px.",
 "Keep .notice 900px wide when space allows. On smaller screens fit the available width.","Compare the phone and desktop widths. Set a ceiling relative to the parent.",
 ".notice { width: 900px; max-width: 100%; }",[C(".notice","outer-width"),C("body","fits")],".notice { width: 900px; }");
lab(10,"Harbor sign",
  "The sign keeps its contrast as the window narrows. The width limit and the heading size control separate parts of the design.",[6,7,9],notice,
 "A sign needs readable contrast at every width.",".banner { color: white; background: black; max-width: 500px; }\n.banner h2 { font-size: 2rem; }","The sign stops growing while the title follows the reader.",
 "Style .notice navy with white text. Fill the available width up to 640px. Give h2 gold text at 1.5rem and weight 700. The paragraph should be 1rem.","Start with the notice background and width. Add a second rule for the title and check 200% text.",
 ".notice { background: navy; color: white; max-width: 640px; }\n.notice h2 { font-size: 1.5rem; color: gold; font-weight: 700; }",
 [C(".notice","background-color color outer-width"),C("h2","font-size color font-weight"),C("p","font-size color"),big("h2, p","font-size"),C("body","fits")]);

// 2 · Spacing and the box model.
lab(14,"Measure the outside edge",
  "The 220-pixel content area gains ten pixels on each side. The outside width is now 240 pixels before any border.",[11,12],notice,
 "By default a width describes the content.",".tag { width: 100px; padding: 8px; }","The outside is 116px because the padding appears twice.",
 "Make .notice 240px wide on the outside with 10px padding all round and no border.","Subtract both padded edges from the outside measurement.",
 ".notice { width: 220px; padding: 10px; }",[C(".notice","outer-width "+pad)]);
lab(15,"Space the reading edges",
  "Both reading edges have equal space. The smaller block padding leaves less space above and below the text.",[11],notice,
 "Logical spacing follows the writing direction.",".tag { padding-inline: 12px; padding-block: 6px; }","For horizontal text, inline covers left and right. Block covers top and bottom.",
 "Give .notice 20px on both horizontal edges and 8px above and below.","Check all four padding values. The two-value shorthand starts with vertical spacing.",
 ".notice { padding-inline: 20px; padding-block: 8px; }",[C(".notice",pad)]);
lab(16,"Move the gap outside",
  "The card background extends through the inner eight pixels. The larger gap below belongs to the space between cards.",[11,13],card,
 "Padding sits inside a background. Margin separates it from neighbours.",".tag { padding: 4px; margin-bottom: 8px; }","The background ends before the 8px gap.",
 "Keep 8px of padding on every .card edge. Place 20px of margin below the card instead of adding it to the padding.","Inspect padding-bottom and margin-bottom as separate measurements.",
 ".card { padding: 8px; margin-bottom: 20px; }",[C(".card",pad+" margin-bottom")],".card { padding: 8px; padding-bottom: 28px; }");
lab(17,"Frame the sailing time",
  "The time has its own frame and breathing room. The heading stays outside that frame because the selector targets the paragraph.",[7,12,15],card,
 "A border can highlight a single part of a card.",".tag p { border: 1px solid black; padding: 6px; }","The line surrounds only the paragraph.",
 "Give .card p a 2px solid teal border on every side and 8px padding. Leave .note plain.","Use one selector for both declarations. Include a line style for the border.",
 ".card p { border: 2px solid teal; padding: 8px; }",[C(".card p",border+" "+pad),C(".note","border-top-width padding-top")]);
lab(18,"Round every corner",
  "The radius changes the shape of the corners while the border keeps the same thickness along each edge.",[12],notice,
 "Multiple radius values can describe opposite corners.",".tag { border-radius: 8px 0; }","Top left and bottom right are rounded. The other pair stays square.",
 "Keep the teal border. Round all four corners of .notice to 12px.","One radius value applies to every corner.",
 ".notice { border: 2px solid teal; border-radius: 12px; }",[C(".notice",corners+" "+border)],
 ".notice { border: 2px solid teal; border-radius: 12px 0; }");
lab(19,"Allow for a long place name",
  "Allowing the height to follow the text leaves room for a long place name to wrap without losing the padding below it.",[9,14],'<div class="notice">The Old Harbour at North Island</div>',
 "A block with automatic width usually leaves room for padding.",".tag { padding: 16px; }","Without a fixed width the browser can use the remaining space for content.",
 "Repair .notice so the outside fills the available width with 24px padding and no horizontal spill.","The current percentage fills the parent before adding the padding.",
 ".notice { padding: 24px; }",[C(".notice","outer-width "+pad),C("body","fits")],".notice { width: 100%; padding: 24px; }");
lab(20,"Notice card",
  "The two padding values create different vertical and horizontal insets. The margin separates the finished card from the next item.",[15,16,18,19],card,
 "Combine edges and whitespace to group related information.",".ticket { border: 1px solid; border-radius: 4px; padding: 8px; margin-bottom: 6px; }","The shape and inner space stay together when the card grows.",
 "Make .card fill the available width with 12px vertical and 20px horizontal padding, 2px solid navy edges, 10px corners and 16px bottom margin. Keep the note outside.","Inspect the outer width after adding padding and border. Check all four corners.",
 rule(".card","padding: 12px 20px; border: 2px solid navy; border-radius: 10px; margin-bottom: 16px;"),
 [C(".card",pad),C(".card",border),C(".card",corners),C(".card","margin-bottom outer-width"),C("body","fits")]);

// 3 · Cascade and flex layout.
lab(24,"Keep the ticket width",
  "Both sides of padding fit inside 260 pixels. With no border, 228 pixels remain for the content.",[14,21],notice,
 "Border-box counts padding inside the declared width.",".pass { box-sizing: border-box; width: 180px; padding: 8px; }","Content uses the remaining 164px.",
 "Keep width 260px and padding 16px. Use border-box on .notice to fix the overshoot.","Look for the setting that changes what width measures.",
 ".notice { box-sizing: border-box; width: 260px; padding: 16px; }",[C(".notice","box-sizing outer-width "+pad)],".notice { width: 260px; padding: 16px; }");
lab(25,"Trace a winning selector",
  "The paragraph inside the card stays teal despite the later general rule. The class makes the first selector more specific.",[8,22],card,
 "A class plus a type beats the type alone.",".ticket p { color: red; }\np { color: blue; }","The more specific rule keeps the ticket paragraph red.",
 "Repair the cascade. Make .card p teal and .note navy without changing the heading.","The later p rule reaches both paragraphs. Check what still wins inside .card.",
 ".card p { color: teal; }\np { color: navy; }",[C(".card p, .note, h2","color")],
 ".card p { color: red; }\np { color: navy; }");
lab(26,"Pack a horizontal row",
  "The parent creates the row and spaces its children. Adding a fourth child would create one more gap without adding an outer margin.",[23],row,
 "A flex container starts with a horizontal main axis in English.",".group { display: flex; gap: 8px; }","A gap separates neighbours without adding space at the edges.",
 "Make .row a horizontal flex container with 16px gaps.","Apply display to the parent of all three places.",
 ".row { display: flex; gap: 16px; }",[C(".row","display flex-direction "+gaps+" rows")]);
lab(27,"Restore the last declaration",
  "Only the winning gap value reaches the layout. When selectors have equal priority, the later declaration wins.",[22,26],row,
 "Source order resolves equal specificity.",".group { gap: 4px; }\n.group { gap: 20px; }","With the same selector, the last gap wins.",
 "Keep the horizontal flex row but correct the final gap to 12px.","The first rule already gives the right spacing. Check what comes after it.",
 ".row { display: flex; gap: 12px; }",[C(".row","display flex-direction "+gaps)],
 ".row { display: flex; gap: 12px; }\n.row { gap: 2px; }");
lab(28,"Select a direct child",
  "The direct-child selector reaches the paragraph immediately inside the card. A paragraph inside another section would be left alone.",[7,22],'<article class="card"><p>Destination</p><div><p>Via Bay</p></div></article>',
 "The child combinator > travels one level.",".pass > p { color: red; }","A paragraph inside another div is one level too deep.",
 "Make only the direct paragraph of .card purple and bold (700). Leave the nested paragraph unchanged.","Compare the two paragraphs in the inspector. A space alone reaches both.",
 ".card > p { color: purple; font-weight: 700; }",[C(".card > p","color font-weight"),C("div p","color font-weight")]);
lab(29,"Stack the ticket stops",
  "The stops now run down the page. The gap follows the new direction without a separate margin on every stop.",[23,26],row,
 "Changing flex-direction moves the main axis.",".list { display: flex; flex-direction: column; }","The items run from top to bottom in source order.",
 "Stack .row vertically in source order with 10px gaps.","Change the axis on the parent and leave each item in place.",
 ".row { display: flex; flex-direction: column; gap: 10px; }",[C(".row","display flex-direction rows "+gaps)]);
lab(30,"Ticket row",
  "Each item includes its padding within its declared width. The row adds space only between neighbouring tickets.",[24,26,28],row,
 "Give each ticket enough room for the label and padding.",".list { display: flex; gap: 6px; }\n.list > div { box-sizing: border-box; width: 72px; }","The outer widths and two gaps must fit the phone.",
 "Create a horizontal .row flex layout with 12px gaps. Give each direct div border-box sizing, a 96px outside width, 10px padding and navy text. Fit one line.","Three tickets take 288px. Count two gaps before checking the phone.",
 ".row { display: flex; gap: 12px; }\n.row > div { box-sizing: border-box; width: 96px; padding: 10px; color: navy; }",
 [C(".row","display flex-direction rows "+gaps),C(".row > div","box-sizing outer-width"),C(".row > div",pad),C(".row > div","color"),C("body","fits")]);

// 4 · Grid and breakpoints.
lab(34,"Centre one message",
  "The message sits in the middle of the available height as well as the available width. The height makes the vertical change visible.",[31],'<div class="row"><div>Gate open</div></div>',
 "Grid can centre a child on both axes.",".stage { display: grid; place-items: center; height: 90px; }","Place-items sets vertical and horizontal alignment.",
 "Use grid on .row. Make it 140px tall and centre its child on both axes.","Check both align-items and justify-items.",
 ".row { display: grid; height: 140px; place-items: center; }",[C(".row","display height align-items justify-items")]);
lab(35,"Let tracks shrink",
  "The grid divides the available space after subtracting the gaps. A zero minimum lets a track shrink even when its content is long.",[32],board,
 "Minmax gives a track a lower and upper size.",".tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }","Each column can shrink below its contents’ preferred size.",
 "Repair .board to show three equal grid columns at every width with 12px gaps.","Replace the fixed tracks with shares of the remaining space.",
 ".board { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }",[C(".board",grid)],
 ".board { display: grid; grid-template-columns: 220px 220px 220px; gap: 12px; }");
lab(36,"Switch at a breakpoint",
  "The narrow layout stacks the stops. At 640 pixels the direction changes while the original spacing still applies.",[29,32],row,
 "A media query applies rules only when its condition is true.",".list { display: flex; flex-direction: column; }\n@media (min-width: 600px) { .list { flex-direction: row; } }","The phone starts stacked. At 600px the row takes over.",
 "Make .row a flex column on phones and horizontal from 640px. Use 8px gaps throughout.","Keep shared properties outside the query. Switch the direction inside it.",
 ".row { display: flex; flex-direction: column; gap: 8px; }\n@media (min-width: 640px) { .row { flex-direction: row; } }",[C(".row","display flex-direction rows "+gaps)]);
lab(37,"Keep the team together",
  "The first track reserves room for a label. The second takes the remaining width after the gap.",[32,35],board,
 "A fixed first column can sit next to a flexible one.",".tiles { display: grid; grid-template-columns: 100px 1fr; }","The second column takes the unused space.",
 "Lay out .board as a grid with a 120px first column, a second filling the rest and 8px gaps.","Check both track widths as the viewport grows.",
 ".board { display: grid; grid-template-columns: 120px 1fr; gap: 8px; }",[C(".board",grid)]);
lab(38,"Separate row and column gaps",
  "The larger first value separates rows vertically. The smaller second value keeps the columns close together.",[32,35],board,
 "Two gap values set row space first.",".tiles { gap: 8px 20px; }","Rows are 8px apart. Columns are 20px apart.",
 "Use two equal grid columns in .board. Leave 20px between rows and 10px between columns.","Inspect row-gap separately from column-gap.",
 ".board { display: grid; grid-template-columns: 1fr 1fr; gap: 20px 10px; }",[C(".board",grid)]);
lab(39,"Reverse a broken breakpoint",
  "The simplest layout now works at small widths. More columns appear only when the minimum width is reached.",[32,36],board,
 "Min-width begins at a threshold. Max-width ends there.", "@media (min-width: 800px) { .tiles { gap: 20px; } }","The larger gap applies only on wider screens.",
 "Repair .board to show one column until 600px, then two equal columns. Keep the 16px gaps.","Compare the phone and tablet. The existing condition changes the wrong side of the threshold.",
 ".board { display: grid; gap: 16px; grid-template-columns: 1fr; }\n@media (min-width: 600px) { .board { grid-template-columns: 1fr 1fr; } }",[C(".board",grid)],
 ".board { display: grid; gap: 16px; grid-template-columns: 1fr; }\n@media (max-width: 600px) { .board { grid-template-columns: 1fr 1fr; } }");
const responsiveGrid=".board { display: grid; grid-template-columns: 1fr; gap: 12px; }\n@media (min-width: 600px) { .board { grid-template-columns: 1fr 1fr; } }\n@media (min-width: 1000px) { .board { grid-template-columns: repeat(3, 1fr); } }";
lab(40,"Responsive crew grid",
  "Resize across each threshold. The columns change while the order of crew names in the document stays the same.",[35,36,38,39],board,
 "Start with the narrow layout. Layer wider rules in increasing order.",".tiles { display: grid; gap: 6px; }\n@media (min-width: 700px) { .tiles { grid-template-columns: repeat(2, 1fr); } }","The wider rule only changes the tracks.",
 "Build a .board grid with one column on phone, two equal columns from 600px and three from 1000px. Use 12px gaps. Style each div navy with white text and 12px padding.","Write the base rule, then both breakpoints. Make sure the last one can win on desktop.",
 responsiveGrid+"\n.board > div { background: navy; color: white; padding: 12px; }",
 [C(".board",grid),C(".board > div","background-color"),C(".board > div","color"),C(".board > div",pad),C("body","fits")]);



// 5 · Reading rhythm.
lab(44,"Limit the reading measure",
  "A limit measured in ch tracks the width of a zero in the current font. A line of ordinary words can hold more or fewer than 36 letters.",[43,9],story,
 "The ch unit tracks the width of the zero glyph.",".story { max-width: 50ch; }","A smaller viewport can still shrink the column.",
 "Limit .panel to 36ch. Let the column shrink on phones and grow with the reader’s font.","Use a maximum instead of a fixed pixel width.",
 ".panel { max-width: 36ch; }",[C(".panel","outer-width max-width"),big(".panel","outer-width"),C("body","fits")]);
lab(45,"Set a type scale",
  "At a 16-pixel root the paragraph uses 20-pixel type and a 32-pixel line height. The heading uses its own larger scale.",[6,43],story,
 "Unitless line height multiplies the element’s own font size.",".story { font-size: 1.25rem; line-height: 1.5; }","At the default size, 20px text has a 30px line.",
 "Make the paragraph 1.25rem with line height 1.6. Keep h2 at 1.75rem.","The paragraph should grow from 20px with 32px lines to 40px with 64px lines.",
 ".panel p { font-size: 1.25rem; line-height: 1.6; }\n.panel h2 { font-size: 1.75rem; }",
 [C("p","font-size line-height"),C("h2","font-size"),big("p","font-size line-height"),big("h2","font-size")]);
lab(46,"Repair crowded lines",
  "A unitless multiplier adjusts the space between lines as the font changes. At 16 pixels it gives a 26-pixel line height.",[43,45],story,
 "Fixed line heights can cause enlarged text to overlap.",".story { line-height: 1.75; }","The ratio stays constant when text grows.",
 "Keep paragraph text at 1rem with a line height of 1.625 at both text sizes.","The default view already looks right. The 200% line height should be 52px.",
 "p { font-size: 1rem; line-height: 1.625; }",[C("p","font-size line-height"),big("p","font-size line-height")],
 "p { font-size: 1rem; line-height: 26px; }");
lab(47,"Align independent lines",
  "Only the heading moves to the centre. The paragraph keeps a consistent starting edge for each new line.",[25,41],story,
 "Alignment can be inherited and then overridden.",".story { text-align: center; }\n.story p { text-align: left; }","The child declaration wins for paragraph text.",
 "Centre the heading in .panel and keep the paragraph left aligned.","Use a selector that stops the heading style from spreading.",
 ".panel h2 { text-align: center; }",[C("h2, p","text-align")],".panel { text-align: center; }");
lab(48,"Scale the tracking",
  "The space between letters grows with the heading. A 24-pixel heading adds 1.2 pixels of spacing per letter.",[42,45],story,
 "An em in letter-spacing uses the current text size.",".title { font-size: 20px; letter-spacing: .1em; }","The gap between letters is 2px.",
 "Give h2 a 1.5rem size and spacing equal to 5% of its own size. Leave paragraph spacing unchanged.","Write the fraction of the heading size in em.",
 "h2 { font-size: 1.5rem; letter-spacing: .05em; }",[C("h2","font-size letter-spacing"),big("h2","letter-spacing"),C("p","letter-spacing")]);
lab(49,"Centre a reading column",
  "The two automatic margins share the unused width. The column is centred while its text still begins on the left.",[13,44],story,
 "Automatic horizontal margins share spare space.",".story { max-width: 480px; margin-inline: auto; }","The text stays left aligned inside a centred box.",
 "Centre .panel itself with a 520px maximum width and left-aligned text.","Compare the left and right margins on desktop. Text alignment only moves the letters.",
 ".panel { max-width: 520px; margin-inline: auto; text-align: left; }",
 [C(".panel","outer-width margin-left margin-right text-align")],".panel { max-width: 520px; text-align: center; }");
lab(50,"Reading panel",
  "The width limit keeps lines readable on wide windows. On a phone the panel can shrink and the type still follows the reader’s settings.",[44,46,48,49],story,
 "Check text size, line spacing and column width together.",".story { max-width: 40ch; margin-inline: auto; line-height: 1.4; }","Text stays centred as a block while the paragraph reflows.",
 "Centre .panel up to 42ch wide. Make h2 navy at 1.5rem. Use 1rem paragraph text with 1.6 line height and left alignment. Keep it readable at 200%.","Set the column first. Test the two font sizes before adjusting line spacing.",
 ".panel { max-width: 42ch; margin-inline: auto; }\nh2 { color: navy; font-size: 1.5rem; }\np { font-size: 1rem; line-height: 1.6; text-align: left; }",
 [C(".panel","outer-width margin-left margin-right"),C("h2","color font-size"),C("p","font-size line-height text-align"),big("h2","font-size"),big("p","font-size line-height"),big(".panel","fits")]);

// 6 · Links and wrapping.
lab(54,"Keep the original spelling",
  "Uppercase is a display choice. Removing the rule reveals the original spelling without editing the HTML.",[51],card,
 "Transform changes presentation while preserving the HTML.",".tag { text-transform: lowercase; }","The source can retain mixed case.",
 "Show .card h2 in uppercase and keep both paragraph lines in their original case.","Target the heading rather than the whole article.",
 ".card h2 { text-transform: uppercase; }",[C("h2, p","text-transform")],".card { text-transform: uppercase; }");
lab(55,"Identify links without colour",
  "The underline gives a second clue that the text is a link. The offset leaves a little room below the letters.",[52],links,
 "An underline gives a link a second visual cue.","a { text-decoration: underline; text-underline-offset: 2px; }","Offset moves the line away from the letters.",
 "Make both links navy and underlined with a 4px underline offset.","The anchor needs a decoration line and a separate offset.",
 "a { color: navy; text-decoration: underline; text-underline-offset: 4px; }",[C("a","color text-decoration-line text-underline-offset")]);
lab(56,"Wrap a long identifier",
  "A long identifier can now break across lines when it runs out of space. The underlying link still points to the same address.",[53],links,
 "Overflow-wrap lets the browser split an unusually long word.",".code { overflow-wrap: anywhere; }","Breaks appear only when needed.",
 "Let links wrap normally and split long tokens with anywhere on a narrow screen.","The existing white-space setting forbids breaks. Remove that obstacle first.",
 "a { overflow-wrap: anywhere; }",[C("a","white-space overflow-wrap"),C(".panel","fits"),big(".panel","fits")],
 "a { white-space: nowrap; overflow-wrap: anywhere; }");
lab(57,"Scope a link style",
  "The selector gives links in the panel a distinct weight and colour. Links elsewhere keep their existing appearance.",[25,55],'<p class="panel"><a href="#b">Bay</a></p><a href="#help">Help</a>',
 "A descendant rule can leave unrelated links alone.",".notice a { font-weight: 700; }","Only links in a notice become bold.",
 "Make the .panel link teal and bold (700). Leave Help unchanged.","Start from the panel class and move down to its anchor.",
 ".panel a { color: teal; font-weight: 700; }",[C("a","color font-weight")]);
lab(58,"Distinguish the active stop",
  "The double line follows the current-page attribute. Moving that attribute to another link moves the visual cue too.",[55],'<a href="#a">Oak</a> · <a href="#b" aria-current="page">Bay</a>',
 "An attribute selector can identify the current page.",'a[aria-current="page"] { font-weight: 700; }',"The state travels with the markup when a different link becomes current.",
 "Keep both links underlined. Give the current page a double underline and the other a solid one.","Target the link whose aria-current value is page.",
 'a[aria-current="page"] { text-decoration-style: double; }',[C("a","text-decoration-line text-decoration-style")]);
lab(59,"Preserve manifest lines",
  "Deliberate line breaks and spaces survive. A long line can still wrap to fit a narrow panel.",[53,56],'<p class="panel">Oak   10:30\nBay   11:00</p>',
 "Pre-wrap preserves typed spaces and newlines while allowing new breaks.",".note { white-space: pre-wrap; }","Three spaces in the source remain three spaces in the preview.",
 "Keep the manifest spacing and line breaks in .panel but allow wrapping.","Compare the difference between pre and pre-wrap.",
 ".panel { white-space: pre-wrap; }",[C(".panel","white-space")],".panel { white-space: pre; }");
lab(60,"Manifest links",
  "A visitor can identify links without relying on colour and can read a long ticket code without widening the entire page.",[45,55,56],links,
 "Long references should remain legible and clickable.",".list a { color: purple; text-decoration: underline; overflow-wrap: anywhere; }","When a link wraps, the underline continues onto the next line.",
 "Set .panel to 1.5 line height. Give its links navy text, solid underlines offset by 3px and anywhere wrapping. Keep them inside the panel at 200%.","Try the phone view first. Keep normal white-space so long references can break.",
 ".panel { line-height: 1.5; }\na { color: navy; text-decoration: underline solid; text-underline-offset: 3px; overflow-wrap: anywhere; }",
 [C(".panel","line-height fits"),C("a","color text-decoration-line"),C("a","text-decoration-style text-underline-offset"),C("a","overflow-wrap"),big(".panel","line-height fits")]);

// 7 · Overflow and variable content.
const status='<section class="panel"><h2>Service notice</h2><p>Passengers for the northern islands should proceed directly to the temporary boarding area beside the old harbour office.</p></section>';
const log='<div class="panel"><div class="map">North pier → Harbour → South breakwater → West landing</div></div>';
lab(64,"Scroll the map locally",
  "The map keeps its useful width. On a small screen the visitor can scroll just the map area while the rest of the page stays put.",[61,62],log,
 "Some wide content must stay intact. Confine scrolling to its wrapper.",".frame { overflow-x: auto; }","A scrollbar is available only when the child needs extra room.",
 "Keep .map 680px wide. Make .panel scroll horizontally as needed without widening the page.","Set overflow on the map’s parent. Look at body in the inspector.",
 ".map { width: 680px; }\n.panel { overflow-x: auto; }",[C(".map","outer-width"),C(".panel","overflow-x"),C("body","fits")],
 ".map { width: 680px; }\n.panel { overflow-x: hidden; }");
lab(65,"Choose fluid type limits",
  "The heading follows the viewport between two limits. A very narrow screen cannot shrink it below 20 pixels, and a wide screen cannot push it above 32.",[6,62],story,
 "Clamp combines a minimum, a preferred value and a maximum. One vw is 1% of viewport width.","h2 { font-size: clamp(18px, 4vw, 36px); }","The size grows with the screen until it reaches the upper limit.",
 "Make h2 follow 3vw with a minimum of 20px and maximum of 32px.","At tablet width the preferred size is 23.04px. The other screens should hit the two limits.",
 "h2 { font-size: clamp(20px, 3vw, 32px); }",[C("h2","font-size")]);
lab(66,"Release a clipped warning",
  "The warning still has a minimum height. Extra lines can now push its lower edge down instead of disappearing.",[46,61,63],status,
 "A minimum height leaves room for additional lines.",".alert { min-height: 80px; }","A short message reserves 80px. A longer one grows.",
 "Give .panel a minimum height of 96px. Let it grow to fit all text and leave overflow visible.","Remove the fixed height and the rule hiding the last lines.",
 ".panel { min-height: 96px; }",[C(".panel","min-height outer-height overflow-y fits"),big(".panel","outer-height fits")],
 ".panel { height: 96px; overflow: hidden; }");
lab(67,"Combine two width limits",
  "The notice uses four fifths of its parent until it reaches 560 pixels. The extra space is shared between both sides.",[24,49,62],notice,
 "Use a percentage for the preferred size and a maximum for the ceiling.",".item { width: 90%; max-width: 600px; }","The percentage depends on the parent’s available width.",
 "Make .notice 80% of its parent up to 560px, centred with equal horizontal margins.","Check the phone percentage and desktop ceiling separately.",
 ".notice { width: 80%; max-width: 560px; margin-inline: auto; }",[C(".notice","outer-width margin-left margin-right")]);
lab(68,"Keep a square marker",
  "The marker’s height follows its width. Changing the root font size grows or shrinks both dimensions together.",[62],'<div class="badge">A</div>',
 "Aspect-ratio can derive a missing height from a width.",".marker { width: 80px; aspect-ratio: 2 / 1; }","An 80px width produces 40px height.",
 "Give .badge a 1 to 1 aspect ratio and a width of 4rem. Keep it square when text doubles.","Leave height automatic so the ratio can determine it.",
 ".badge { width: 4rem; aspect-ratio: 1; }",[C(".badge","aspect-ratio outer-width outer-height"),big(".badge","outer-height")]);
lab(69,"Keep translated text visible",
  "A long translated word can break inside the panel. Visitors can still read every letter without scrolling sideways.",[56,66],'<div class="panel">PassagierinformationszentrumNordhafen</div>',
 "Give long unbroken words a way to use another line.",".message { max-width: 240px; overflow-wrap: anywhere; }","The whole word remains in the document flow.",
 "Keep .panel at most 200px wide. Replace clipping with anywhere wrapping and visible overflow.","A hidden overflow can disguise a broken layout. Inspect the panel at 200%.",
 ".panel { max-width: 200px; overflow-wrap: anywhere; }",[C(".panel","outer-width overflow-wrap overflow-x fits"),big(".panel","fits")],
 ".panel { max-width: 200px; overflow: hidden; white-space: nowrap; }");
lab(70,"Expandable status panel",
  "Short messages keep a consistent minimum size. A longer message can add lines and increase the panel height.",[24,49,65,66],status,
 "A status panel should adapt to both text length and available space.",".alert { max-width: 520px; min-height: 64px; padding: 12px; }","A minimum protects short notices while longer messages can expand.",
 "Centre a border-box .panel up to 540px wide. Give it a 120px minimum height, 16px padding and visible overflow. Set h2 to 3vw clamped between 18px and 30px. Keep all text visible.","Check width and height separately. Leave the height free to grow at 200%.",
 rule(".panel","box-sizing: border-box; max-width: 540px; margin-inline: auto; min-height: 120px; padding: 16px;")+"\nh2 { font-size: clamp(18px, 3vw, 30px); }",
 [C(".panel","box-sizing outer-width margin-left margin-right"),C(".panel","min-height outer-height overflow-y fits"),C(".panel",pad),C("h2","font-size"),big(".panel","outer-height fits")]);

// 8 · Keyboard interaction.
const focusRule="button:focus-visible { outline: 3px solid navy; outline-offset: 3px; }";
lab(74,"Fade only the background",
  "Only the blue background is translucent. The text remains fully opaque because its parent has no overall opacity reduction.",[71],notice,
 "Opacity affects the entire element. Alpha in a background colour only changes that paint.",".tag { background: rgb(0 0 0 / 20%); }","The words stay opaque over translucent black.",
 "Use a 25% opaque blue background on .notice. Keep the text and container fully opaque.","Move transparency into the colour. Blue uses red 0, green 0 and blue 255.",
 ".notice { background: rgb(0 0 255 / 25%); }",[C(".notice","background-color opacity"),C("p","opacity")],
 ".notice { background: blue; opacity: .25; }");
lab(75,"Reveal keyboard focus",
  "Press Tab to reach the button. The gap between the outline and the edge helps the focus ring stand out without moving nearby content.",[72],actions,
 "The focus-visible state lets keyboard users see which control will respond.","button:focus-visible { outline: 2px solid teal; outline-offset: 2px; }","Tab to a button in the preview. The ring sits outside the box.",
 "Give buttons a 3px solid navy outline with a 3px offset on keyboard focus. Keep the normal state unchanged.","Use a state selector on button. Compare the Focus rows with the resting outline.",
 focusRule,[C("button","outline-style"),focus()]);
lab(76,"Repair a reversed action row",
  "The first visible action is again the first one reached by Tab. The row follows the order in the document.",[26,73],actions,
 "Visual reversal can disagree with keyboard navigation.",".actions { display: flex; flex-direction: row; }","The first button in the source appears first on the left.",
 "Restore .row to a horizontal flex row in source order. Keep 8px gaps.","Check the direction and leave order at its default.",
 ".row { display: flex; gap: 8px; }",[C(".row","display flex-direction "+gaps),C("button","order")],
 ".row { display: flex; flex-direction: row-reverse; gap: 8px; }");
lab(77,"Restore the first action",
  "The first button now keeps its natural position among its neighbours. Moving focus through the row no longer jumps back across it.",[28,76],actions,
 "Order can rearrange individual flex items without moving them in the document.","button:first-child { order: 0; }","Equal order values preserve the source sequence.",
 "Keep .row flex with 10px gaps. Restore all buttons to order 0 so Reserve appears first.","Inspect the first button. A child can override the apparent sequence even in a normal row.",
 ".row { display: flex; gap: 10px; }",[C(".row","display flex-direction "+gaps),C("button","order")],
 ".row { display: flex; gap: 10px; }\nbutton:first-child { order: 2; }");
lab(78,"Grow the tap area",
  "The clickable area includes the padding. A short label still gets a button at least 48 pixels high.",[24,63],actions,
 "Minimum height lets a control grow when text wraps.","button { min-height: 40px; padding-inline: 8px; }","The minimum leaves room for larger text.",
 "Make every button at least 48px tall with 14px left and right padding. Let it grow with the text.","Target the controls themselves. Check the outside height at 200%.",
 "button { min-height: 48px; padding-inline: 14px; }",[C("button","min-height padding-left padding-right"),big("button","outer-height")]);
lab(79,"Separate focus from rest",
  "A keyboard user gets a dashed ring when the button needs visible focus. Moving away removes that cue from the old button.",[72,75],actions,
 "A permanent outline cannot indicate which button has focus.","button:focus-visible { outline: 2px dotted navy; }","Only the active control gains the dotted outline.",
 "Move the 4px dashed teal outline with 2px offset to keyboard focus. Restore the ordinary resting state.","Change the selector without changing the ring.",
 "button:focus-visible { outline: 4px dashed teal; outline-offset: 2px; }",[C("button","outline-style"),focus()],
 "button { outline: 4px dashed teal; outline-offset: 2px; }");
const actionLayout=".row { display: flex; flex-direction: column; gap: 12px; }\n@media (min-width: 600px) { .row { flex-direction: row; } }";
lab(80,"Keyboard action row",
  "The actions stack on a phone and share a row when space allows. The same control order works for keyboard users in both layouts.",[36,75,76,78],actions,
 "The same keyboard sequence should work across layouts.",".tools { display: flex; gap: 8px; }\nbutton:focus-visible { outline: 2px solid black; }","Use Tab to follow the focus ring from one action to the next.",
 "Build a flex .row with 12px gaps. Stack in source order until 600px and use a horizontal row above it. Give buttons a 48px minimum height and a 3px solid navy keyboard focus ring offset by 3px only while focused.","Test the stack first. Then check the focus ring and Tab sequence in the wider layout.",
 actionLayout+"\nbutton { min-height: 48px; }\n"+focusRule,
 [C(".row","display flex-direction "+gaps),C("button","min-height order"),C("button","outline-style"),focus(),C("body","fits")]);

// 9 · Flexible filters.
const filterLayout=".filters { display: flex; flex-wrap: wrap; gap: 12px; }";
const sidebar='<aside class="panel">'+filters+'</aside>';
lab(84,"Give filters a starting width",
  "Each filter starts the layout calculation at 150 pixels. Filters can move onto a new line and share the free space there.",[81,82],filters,
 "Flex-basis sets the starting size before free space is shared.","button { flex: 1 1 120px; }","Each button can grow and shrink from 120px.",
 "Keep the wrapping flex .filters and 12px gaps. Give buttons equal grow and shrink factors of 1 and a 150px basis.","Check the shorthand’s third value. Watch the last row stretch.",
 filterLayout+"\nbutton { flex: 1 1 150px; }",[C(".filters","display flex-wrap "+gaps),C("button","flex-grow flex-shrink flex-basis")],filterLayout+"\nbutton { flex: 0 1 150px; }");
lab(85,"Respond to the panel",
  "The same filters can fit a narrow sidebar and a wide main area on the same screen because the decision uses the panel width.",[36,81],sidebar,
 "A container query reads the space around a component instead of the viewport.",".wrap { container-type: inline-size; }\n@container (min-width: 400px) { .list { gap: 20px; } }","A narrow sidebar can keep small gaps even on a wide screen.",
 "Make .panel an inline-size container capped at 600px. Use a flex column for .filters, switching to a row when the panel reaches 500px.","The container belongs on the parent. Put the child selector inside @container.",
 ".panel { container-type: inline-size; max-width: 600px; }\n.filters { display: flex; flex-direction: column; }\n@container (min-width: 500px) { .filters { flex-direction: row; } }",
 [C(".panel","container-type outer-width"),C(".filters","display flex-direction")]);
lab(86,"Save a long filter label",
  "A button can now shrink below its longest word. Allowing the word itself to wrap keeps the entire label readable.",[56,84],'<div class="filters"><button>All</button><button>PassengerAccessibilityRequirementsForBoarding</button></div>',
 "Automatic minimum sizes can hold a flex item open.","button { min-width: 0; overflow-wrap: anywhere; }","The item can shrink and its words can split when necessary.",
 "Keep .filters flex with a 10px gap. Give buttons a zero minimum width and anywhere wrapping. Make the content fit at both text sizes.","Check whether the text inside each button fits as well as the whole row.",
 ".filters { display: flex; gap: 10px; }\nbutton { min-width: 0; overflow-wrap: anywhere; }",
 [C(".filters","display fits "+gaps),C("button","min-width overflow-wrap fits"),big("button","fits"),big(".filters","fits")],
 ".filters { display: flex; gap: 10px; }\nbutton { white-space: nowrap; }");
lab(87,"Let the last filter grow",
  "The final filter uses spare room on its own line. Earlier filters keep their original sizes.",[83,84],filters,
 "Only items with a positive grow factor claim spare space.","button:last-child { flex-grow: 1; }","The last item uses space left by its siblings.",
 "Create wrapping flex .filters with 12px gaps. Leave every button at its default growth except the last, which grows by 1.","Select the last child rather than every button.",
 filterLayout+"\nbutton:last-child { flex-grow: 1; }",[C(".filters","display flex-wrap "+gaps),C("button","flex-grow")]);
lab(88,"Balance two gap sizes",
  "The larger vertical gap separates wrapped lines. The smaller horizontal gap keeps related buttons close together.",[38,81,82],filters,
 "Rows and columns in a wrapping flex layout can have different gaps.",".tools { display: flex; flex-wrap: wrap; gap: 6px 14px; }","A second row reveals the vertical gap.",
 "Let .filters wrap horizontally as flex items with 16px between rows and 8px between columns.","Read row-gap and column-gap separately. The first value sets row spacing.",
 ".filters { display: flex; flex-wrap: wrap; gap: 16px 8px; }",[C(".filters","display flex-direction flex-wrap "+gaps)],
 ".filters { display: flex; flex-wrap: wrap; gap: 8px 16px; }");
lab(89,"Cap a lone filter",
  "A single filter can grow to fill spare room only up to the maximum. It stays a manageable size on a mostly empty row.",[62,84],filters,
 "A maximum can stop a growing item from stretching across the whole row.","button { flex: 1 1 120px; max-width: 180px; }","A single button on the last line cannot exceed 180px.",
 "Use wrapping flex .filters with 12px gaps. Set button growth and shrink to 1, basis to 180px and maximum width to 240px.","Inspect the widest view. A basis alone does not cap growth.",
 filterLayout+"\nbutton { flex: 1 1 180px; max-width: 240px; }",[C(".filters","display flex-wrap "+gaps),C("button","flex-grow flex-shrink flex-basis max-width")]);
lab(90,"Adaptive filters",
  "The panel decides when the layout changes. Buttons can wrap within that layout even when their labels grow.",[78,84,85,88],sidebar,
 "Design the controls around their immediate container.",".wrap { container-type: inline-size; }\n@container (min-width: 420px) { button { flex-basis: 160px; } }","A local threshold can change how many controls fit on a line.",
 "Make .panel an inline-size container capped at 680px. Use wrapping horizontal flex .filters with 12px gaps. Buttons need min-height 48px, grow and shrink 1 and basis 100%, switching to 140px when the panel reaches 500px.","Build the narrow stack first. The container query only needs to change the basis.",
 ".panel { container-type: inline-size; max-width: 680px; }\n"+filterLayout+"\nbutton { min-height: 48px; flex: 1 1 100%; }\n@container (min-width: 500px) { button { flex-basis: 140px; } }",
 [C(".panel","outer-width container-type"),C(".filters","display flex-direction flex-wrap "+gaps),C("button","min-height flex-grow flex-shrink"),C("button","flex-basis"),C(".filters","rows fits")]);

// 10 · Workshop toolbar.
lab(94,"Align mixed controls",
  "The badge, button and heading have different heights. Their centres still line up across the toolbar.",[83,91],toolbar,
 "Align-items places unlike children along the cross axis.",".tools { display: flex; align-items: center; }","A button and a heading can share a centre line without matching heights.",
 "Keep the horizontal flex .toolbar and 16px gaps. Centre the children on the cross axis.","Change the setting that stretches the items vertically.",
 ".toolbar { display: flex; gap: 16px; align-items: center; }",[C(".toolbar","display flex-direction align-items "+gaps)],
 ".toolbar { display: flex; gap: 16px; align-items: stretch; }");
lab(95,"Contain a floating badge",
  "Moving the card now moves its badge too. The positioned card supplies the origin for the badge offsets.",[92],'<article class="card"><h2>Night ferry</h2><span class="badge">New</span></article>',
 "An absolutely positioned child uses its nearest positioned ancestor.",".tile { position: relative; }\n.tag { position: absolute; top: 4px; right: 4px; }","The tag follows its tile instead of the whole page.",
 "Make .card relative with 16px padding. Position .badge absolutely, 8px from the top and 12px from the right, at z-index 1.","The containing block and the badge need different position values.",
 ".card { position: relative; padding: 16px; }\n.badge { position: absolute; top: 8px; right: 12px; z-index: 1; }",
 [C(".card","position "+pad),C(".badge","position top right z-index")]);
lab(96,"Respect reduced motion",
  "The colour can still change when reduced motion is requested. The time spent animating that change is removed.",[36,75],actions,
 "A media query can honour a request to reduce animation.","button { transition: color .3s; }\n@media (prefers-reduced-motion: reduce) { button { transition-duration: 0s; } }","The same change happens immediately when the reader requests less motion.",
 "Keep a 200ms background-color transition on buttons under normal settings and remove its duration for reduced motion.","Use a preference query after the ordinary rule. Inspect both preference rows.",
 "button { transition: background-color 200ms; }\n@media (prefers-reduced-motion: reduce) { button { transition-duration: 0s; } }",
 [C("button","transition-duration","reduce"),C("button","transition-property transition-duration","no-preference")],
 "button { transition: background-color 200ms; }");
lab(97,"Reserve space for the status",
  "The automatic margin takes the remaining space before the badge. Other controls stay together at the start.",[82,94],toolbar,
 "An automatic margin on one item can claim the remaining flex space.",".tag { margin-inline-start: auto; }","The preceding controls stay grouped.",
 "Build a horizontal flex .toolbar with centred items and 8px gaps. Push .badge to the far right with its left margin.","Apply the automatic margin to the final item. Check its desktop margin.",
 ".toolbar { display: flex; align-items: center; gap: 8px; }\n.badge { margin-left: auto; }",
 [C(".toolbar","display flex-direction align-items "+gaps),C(".badge","margin-left")]);
lab(98,"Keep the toolbar in view",
  "The toolbar sticks at the top while its container scrolls past. Its background keeps the content underneath from showing through.",[92,95],toolbar,
 "Sticky positioning needs an inset to start sticking.",".tools { position: sticky; top: 4px; z-index: 1; }","The inset controls where the toolbar stops as the document scrolls.",
 "Make .toolbar sticky at the top edge (0px) with a white background and z-index 2.","Fixed positioning removes the toolbar from normal flow. Switch positioning modes.",
 ".toolbar { position: sticky; top: 0; background: white; z-index: 2; }",[C(".toolbar","position top background-color z-index")],
 ".toolbar { position: fixed; top: 0; background: white; z-index: 2; }");
lab(99,"Protect a second toolbar line",
  "A narrow window can move a control to another line without clipping it. The gap keeps the two lines apart.",[81,94],toolbar,
 "Wrapping prevents controls from colliding as text grows.",".tools { display: flex; flex-wrap: wrap; gap: 8px; }","Items that no longer fit move to a new line.",
 "Repair the flex .toolbar with wrap, centre alignment and 12px gaps. It should fit even at 200% text size.","Allow a second row before reducing type size.",
 ".toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }",
 [C(".toolbar","display flex-wrap align-items fits "+gaps),big(".toolbar","fits")],
 ".toolbar { display: flex; flex-wrap: nowrap; align-items: center; gap: 12px; }");
const tools=".toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 16px; }";
const workshopPage=`<main>
  <form class="toolbar">
    <h1>Trips</h1>
    <label>Seats <input type="number" name="seats" min="1" max="6" value="1"></label>
    <button type="reset" data-action>Reset</button>
    <span class="badge">Live</span>
  </form>
  <div class="board">
    <section><h2>Bay</h2><p>09:00 · East pier</p>
      <details><summary>Boarding</summary>Use gate A.</details>
    </section>
    <section><h2>Oak</h2><p>11:00 · West pier</p>
      <details><summary>Boarding</summary>Use gate B.</details>
    </section>
  </div>
</main>`
lab(100,"Workshop toolbar",
  "Change --ink in one place and both route headings and the badge follow. Try opening each boarding note, then change the seat count and use Reset.",[40,75,94,97,99],workshopPage,
 "Style a travel page that adapts to different widths. A traveller should be able to read both departures, change a seat count and open the boarding details using the keyboard.",".tools { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }\n.tag { border-radius: 10px; }","Test the keyboard action after the layout works at every size.",
 "Build a responsive departure board with a wrapping toolbar, keyboard focus and a shared theme colour.","Start with the narrow layout. Then test the two columns at the breakpoint and Tab to Reset to see the focus ring.",
 "body { --ink: navy; }\n"+tools+
 "\n.badge { background: var(--ink); color: white; border-radius: 12px; }\nh2 { color: var(--ink); }\n"+
 ".board { display: grid; grid-template-columns: 1fr; gap: 12px; }\n@media (min-width: 640px) { .board { grid-template-columns: 1fr 1fr; } }\n"+focusRule,
 [C(".toolbar","display flex-direction flex-wrap align-items justify-content "+gaps),C(".toolbar",pad),C(".badge","color background-color "+corners),C("button","outline-style"),focus(),big(".toolbar","fits"),
  C("body","defines-ink"),C(".board",grid),C("h2","color"),C("h2","color","theme"),C(".badge","background-color","theme"),big(".board","fits")]);
const finalPage=workshops.get(100)
finalPage.revision="tripPage1"
finalPage.task.requirements=[
 "Use a wrapping horizontal flex .toolbar with centred items, space-between, 12px gaps and 16px padding. Make .badge navy with white text and 12px corners. Add a keyboard-only 3px solid navy button outline offset 3px. Fit double text.",
 "On body, define --ink as navy. Use var(--ink) for the badge background and both h2 text colours. The check changes --ink to test both connections.",
 "Give .board a grid with 12px gaps. Show one column below 640px and two equal columns from 640px.",
 "Try Reset and both boarding summaries using the keyboard. Use 200% text to check the layout."
]

// Each pair of chapters ends with an independent island noticeboard brief.
const bulletin='<article class="notice"><h2>Extra evening ferry from East Landing</h2><p>Tickets at the harbour office.</p></article>';
const notices='<section class="board"><article>Weather</article><article>Ferry times</article><article>Lost property</article><article>Visitor centre</article></section>';
const archive='<p class="panel">Read the <a href="#map">EmergencyBoardingRouteAndAlternativeLandingMap</a> before leaving.</p>';
const menu='<div class="row"><button data-action>Save</button><button>Print</button><button>Close</button></div>';
const filterBoard='<section class="toolbar"><label>Show <select><option>All</option><option>Ferries</option></select></label><span class="badge">Today</span></section>'+notices.replace("<article>Ferry","<article class=\"ferry\">Ferry");
const projects=[
 ["Late sailing notice",bulletin,
  "Make .notice navy with white text, 16px padding, a 3px solid gold border and 8px corners. Use a 1.5rem heading. Fit the longer heading on a phone.",
  rule(".notice","background: navy; color: white; padding: 16px; border: 3px solid gold; border-radius: 8px;")+"\nh2 { font-size: 1.5rem; }",
  [C(".notice","background-color color "+pad),C(".notice",border),C(".notice",corners),C("h2","color font-size"),big("h2","font-size"),C("body","fits")],
  "Check the outer edges after adding padding. Let the heading occupy more than one line."],
 ["Responsive bulletin grid",notices,
  "Make .board a grid with 16px gaps. Show one column on phones, two equal columns from 600px and four from 1000px. Give each article 14px padding and white backgrounds.",
  ".board { display: grid; grid-template-columns: 1fr; gap: 16px; }\n@media (min-width: 600px) { .board { grid-template-columns: repeat(2, 1fr); } }\n@media (min-width: 1000px) { .board { grid-template-columns: repeat(4, 1fr); } }\narticle { background: white; padding: 14px; }",
  [C(".board",grid),C("article",pad),C("article","background-color"),C("body","fits")],
  "Build the narrow version first. Use the track measurements to find a missing breakpoint."],
 ["Emergency route link",archive,
  "Centre .panel up to 38ch wide with 1.75 line height. Give its link purple text, bold weight 700, a double underline offset 4px and anywhere wrapping. Keep the reference readable at 200%.",
  ".panel { max-width: 38ch; margin-inline: auto; line-height: 1.75; }\na { color: purple; font-weight: 700; text-decoration: underline double; text-underline-offset: 4px; overflow-wrap: anywhere; }",
  [C(".panel","outer-width margin-left margin-right line-height"),C("a","color font-weight overflow-wrap"),C("a","text-decoration-line text-decoration-style text-underline-offset"),big(".panel","fits line-height")],
  "The line under the link should distinguish it even if the visitor cannot see the colour."],
 ["Notice actions",menu,
  "Use flex on .row. Stack buttons on a phone and switch to a horizontal row from 700px with 16px gaps throughout. Keep source order, a 44px minimum button height and a 4px solid teal keyboard focus ring offset by 2px on buttons only while focused.",
  ".row { display: flex; flex-direction: column; gap: 16px; }\n@media (min-width: 700px) { .row { flex-direction: row; } }\nbutton { min-height: 44px; }\nbutton:focus-visible { outline: 4px solid teal; outline-offset: 2px; }",
  [C(".row","display flex-direction "+gaps),C("button","min-height order outline-style"),focus(),C("body","fits")],
  "Press Tab through all three actions. Their order should agree with the keyboard path."],
 ["Live notice filter",filterBoard,
  "Make .toolbar a wrapping horizontal flex row with centred items, space-between and 16px gaps. Give .badge a navy background and white text. Build .board as a grid with 12px gaps, one column on phone and two equal columns from 600px. Keep all notices visible at first. When Ferries is selected, hide every article except .ferry using display. Fit double text.",
  ".toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }\n.badge { background: navy; color: white; }\n.board { display: grid; grid-template-columns: 1fr; gap: 12px; }\n@media (min-width: 600px) { .board { grid-template-columns: 1fr 1fr; } }\nbody:has(option:last-child:checked) article:not(.ferry) { display: none; }",
  [C(".toolbar","display flex-direction flex-wrap align-items justify-content "+gaps),C(".badge","color background-color"),C(".board",grid),C("article","display"),C("article","display","filter"),big(".toolbar","fits"),big(".board","fits")],
  "Use body:has(option:last-child:checked) to match the page when the last option is selected. Follow it with article:not(.ferry) to target other notices. Set display to none for those articles."],
];
export function cssCapstone(n){
  const [title,fixture,caption,answer,checks,why]=projects[n];
  return [{type:"code",title,caption,l:{lang:"CSS",view:true,fixture},answer,start:"",spec:targetSpec(answer,checks,[[],[600,1000],[],[700],[600]][n]),why}];
}
