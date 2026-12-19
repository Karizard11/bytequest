// Short definitions are only displayed when the current brief uses the term.
const glossary=[
 [/\bJVM\b/i,'JVM','The Java Virtual Machine runs compiled Java programs. You can install it separately or include it with an application.'],
 [/garbage collect/i,'Garbage collector','A part of a runtime that finds memory a program no longer needs and makes it available for reuse.'],
 [/buffer|non-owning view/i,'Buffer and view','A buffer stores data such as image bytes. A view lets you read some of that storage without making another copy. The storage must stay valid while you use the view.'],
 [/compil|build step|rebuild/i,'Build step','Work that turns source files into a ready-to-run program. A compiler can translate code and catch some mistakes during this step.'],
 [/native/i,'Native code','Code compiled for a specific machine platform. A native component can work directly with compatible libraries on that platform.'],
 [/runtime|interpreter/i,'Runtime','The software that runs a program. An interpreter is one kind of tool for executing code.'],
 [/embedded|hook|callback/i,'Hook or callback','A place where an application runs a function you provide. For example, a game can call your scoring function when a player picks up a coin.'],
 [/browser|client.side/i,'Client and server','The client is the visitor’s device or browser. The server handles requests and can enforce shared rules even if a visitor changes their local display.'],
 [/aggregat|group by|sum|totals|database/i,'Aggregation','Combine many records into a smaller summary. Adding all ticket amounts for each route produces one total per route.'],
 [/component|state/i,'Component and state','A component is a reusable part of an application. State is the information it remembers, such as a selected seat.'],
 [/goroutine|simultaneous|concurrent|bounded parallel/i,'Concurrency','Several tasks can make progress over the same period. A limit on active tasks keeps a slow dependency from consuming every resource.'],
 [/event loop|async|waits on/i,'Event loop','A mechanism for picking up ready work such as a completed network reply. A long calculation on that same thread can delay everything waiting behind it.'],
 [/worker|separate process/i,'Worker','A separate place to run a task so that the main program can keep responding. A queue can hold jobs until a worker is ready.'],
 [/type check|typed|typescript/i,'Type check','A check that a value has the expected kind, such as a number. Checking the source before release is different from checking a real response when it arrives.'],
 [/model|meter|orientation/i,'Model', 'In 3D work a model describes an object’s shape. In solar analysis a model uses equations and assumptions to estimate output.'],
 [/mesh|3D|scene|render a model/i,'Scene','The objects, lights and camera in a 3D view. A mesh describes a shape using points joined into faces.'],
 [/\bRails\b/i,'Rails','A framework that supplies common tools and conventions for building a web application with Ruby.'],
 [/\.NET/i,'.NET','A platform with a runtime and reusable libraries, often used with C#.'],
 [/notebook|pandas|scikit-learn|numpy/i,'Notebook','A workspace where you run code in small sections and inspect each result beside the instructions.'],
 [/binary|binaries/i,'Binary','A built program for a target platform. A Linux desktop binary generally needs a different build to run on macOS.'],
 [/JSON/i,'JSON','A text format for swapping structured data. A record can have a seat number, a name and more fields.']
]
export function termsFor(text){
 const hits=glossary.filter(([rule])=>rule.test(text))
 if(!hits.length)return ''
 return '<details class="fitTerms"><summary>Explain the terms</summary>'+hits.map(([,k,v])=>'<p><b>'+k+'</b> · '+v+'</p>').join('')+'</details>'
}
