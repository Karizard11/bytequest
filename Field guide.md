# ByteQuest · Choosing a language or tool

Start with what people need to do, where the code will run and what the team already maintains. Choose the simplest approach that meets those needs. Measure real workloads before assuming speed is the deciding factor.

In ByteQuest, open **Courses → Which language?** to compare two tools. Open **Challenges** to make the decisions before reading the worked examples below. Each correct decision earns 10 XP once.

## Field guide

### Python · Language

**Explore messy data**

**Strength** — Short scripts and libraries such as pandas let you inspect, clean and plot records as you learn what they contain.

**Limitation** — A loop that handles every item in Python can become slow on large inputs. Measure it first, then try a library operation that processes a whole column at once.

**In practice** — A solar analyst gets different spreadsheets from each installer. A Python script standardizes the column names before comparing sites.

Try **Python → 27. Split and join**. How would you separate a row of readings into fields before checking them?

[Read the Python documentation](https://docs.python.org/3/tutorial/appetite.html)

### JavaScript · Language

**React to a browser event**

**Strength** — A browser can run a short script that reads a form, changes the page or reacts to a click. You can start without a build step.

**Limitation** — Unexpected values can slip through until a user triggers a particular action. Convert form text to numbers deliberately and test empty inputs.

**In practice** — A booking form recalculates the total as a family changes the number of tickets. The server checks the price again when the order arrives.

Try **Frontend → 19. DOM · Numeric preview**. What happens when a visitor clears the number field?

[Read the JavaScript documentation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)

### HTML · Markup language

**Describe the meaning of a page**

**Strength** — Headings, links, forms and buttons tell browsers and assistive tools what each part of a page does. Many controls already work with a keyboard.

**Limitation** — Markup alone cannot compute a changing fare or query a booking database. Keep the structure in HTML and use code for those operations.

**In practice** — A museum opens ticket sales with a labeled form and a real submit button. Visitors can send the form even when scripts fail to load.

Try **HTML → 10. Labels and fields**. Which label belongs to which input, and how can a visitor tell?

[Read the HTML documentation](https://developer.mozilla.org/en-US/docs/Web/HTML)

### CSS · Style sheet language

**Adapt a layout to the screen**

**Strength** — One set of rules can change spacing, layout and contrast across many pages. Grid and Flexbox let the browser place items using the available space.

**Limitation** — Several rules can target the same item. A more specific rule can hide a later change. Inspect the winning style before adding another override.

**In practice** — A transit board wraps route cards on small phones while the HTML and the route data stay the same.

Try **CSS → 25. Wrap flex items**. Which rule lets an extra card move to a new row?

[Read the CSS documentation](https://developer.mozilla.org/en-US/docs/Web/CSS)

### SQL · Query language

**Ask a database a question**

**Strength** — Describe the rows you want and how to group them. The database can filter and summarize stored records before sending a small result to the app.

**Limitation** — Joining two tables can repeat rows and inflate totals. Check what one result row represents and test a customer with several bookings.

**In practice** — A ticket office asks for one total per route. The database returns a short report instead of shipping every sale to a browser.

Try **SQL → 9. Group by category**. What should each result row represent? Which field defines the group?

[Read the SQL documentation](https://www.postgresql.org/docs/current/tutorial-agg.html)

### TypeScript · Language

**Keep a shared data format consistent**

**Strength** — TypeScript checks how values are used before the code runs. A renamed field can point developers to the screens that still use its old name.

**Limitation** — Type declarations disappear when the code becomes JavaScript. A server can still send invalid data. Check unfamiliar values where they enter the app.

**In practice** — Three teams share a passenger record. A checked type helps them update the interface together when a field becomes optional.

Try **TypeScript → 20. Validate unknown inputs**. What check turns an unknown response into a value you can use?

[Read the TypeScript documentation](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)

### C# · Language

**Extend a .NET application**

**Strength** — C# offers checked types, reusable classes and access to .NET libraries. A team can share existing rules between a desktop tool and a service.

**Limitation** — For a host that only accepts native C++ modules, a C# component would need a compatible runtime and a bridge. Check what the host supports.

**In practice** — A workshop maintains a .NET stock system. A new desktop scanner can reuse its C# rules for accepting a batch.

Try **C# → 11. Write a static method**. Which rule would you put in a method shared by two screens?

[Read the C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview)

### C++ · Language

**Work inside a native game engine**

**Strength** — C++ can work directly with Unreal engine classes and native libraries. It gives you control over when data is allocated and copied.

**Limitation** — Object lifetimes require care. Keeping a pointer after its object is gone can crash a game. Prefer engine ownership rules and standard containers.

**In practice** — A game team adds a moving platform to its existing Unreal module. The frame update uses engine objects already available in C++.

Try **C++ → 9. Range-based for**. Which values must you visit on every update? What could you compute only once?

[Read the C++ documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-with-cplusplus-in-unreal-engine)

### Java · Language

**Extend a JVM service**

**Strength** — Java code can use established libraries on the Java Virtual Machine, or JVM. Checked method signatures help a team change a large service in smaller pieces.

**Limitation** — A JVM application needs a compatible runtime, bundled or installed. For a tiny utility launched thousands of times, measure startup and memory as well as calculation time.

**In practice** — A rail company already runs a Java pricing service. Adding a new fare rule there keeps it beside the other rules and their tests.

Try **Java → 20. Tiered pricing**. Where does one fare tier end and the next begin? Try the exact boundary.

[Read the Java documentation](https://dev.java/learn/getting-started/)

### Rust · Language

**Control memory in a native component**

**Strength** — Ownership rules check many invalid uses of memory before the program runs. A function can borrow a large buffer without taking it away from its owner.

**Limitation** — Shared data can take more planning. A design that gives several parts permission to change the same value may need to be reorganized before the compiler accepts it.

**In practice** — A camera app passes a large picture to a decoder. Borrowing lets the decoder read the bytes while the caller keeps the picture for later.

Try **Rust → 17. Borrow without taking**. Which name owns the original data? Which function only needs to read it?

[Read the Rust documentation](https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html)

### Go · Language

**Coordinate network services**

**Strength** — Lightweight tasks called goroutines let a service wait on many operations. A simple Go program can often ship as a single executable for a specific platform.

**Limitation** — Concurrent tasks need limits and a way to stop. Starting work for every request without a bound can exhaust resources if a partner service slows down.

**In practice** — A shipping dashboard requests arrivals from several ports. A Go service limits how many requests run together and sets deadlines for late replies.

Try **Go → 30. Project · Dispatch queue**. Which queued requests should wait once the available capacity is full?

[Read the Go documentation](https://go.dev/doc/effective_go)

### Lua · Language

**Give a game editable rules**

**Strength** — A host application can embed a small Lua interpreter and expose a few functions. Designers can adjust rewards without rebuilding the engine.

**Limitation** — A script only has the tools its host makes available. If the game exposes a score but no renderer, Lua cannot add a rendering feature through that interface.

**In practice** — A designer updates the reward for a rare item. The engine sends the pickup event and the Lua script looks up the points.

Try **Lua → 29. Look up an event reward**. What should happen when the engine sends an item that has no entry?

[Read the Lua documentation](https://www.lua.org/about.html)

### Ruby · Language

**Change product rules quickly**

**Strength** — Ruby blocks and collections can express a filter or transformation in a few lines. A team using Rails can place a new rule beside its existing web application.

**Limitation** — A missing method or unexpected field can surface only when that path runs. Exercise unusual records and empty collections in tests.

**In practice** — A membership site changes its loyalty rules each month. A Ruby method filters eligible purchases and sums their points.

Try **Ruby → 29. Combine a filter and a sum**. What happens to the total if no purchase qualifies?

[Read the Ruby documentation](https://www.ruby-lang.org/en/about/)

### PHP · Language

**Handle a web form on the server**

**Strength** — PHP can read a request, validate its fields and produce HTML or JSON. It fits sites already served by a PHP host.

**Limitation** — In a typical request-based setup a local variable disappears when the response ends. Store bookings in a database and use a separate worker for lengthy jobs.

**In practice** — An event site sends a form to a PHP handler. It checks the seat count, writes the booking and sends a confirmation.

Try **PHP → 30. Project · Event registration**. Which missing or blank fields should prevent a successful response?

[Read the PHP documentation](https://www.php.net/manual/en/install.general.php)

### React · JavaScript library

**Keep related screens in sync**

**Strength** — Components describe the interface for the current data. Two views can share a single selected passenger instead of copying that value into each control.

**Limitation** — A component tree and its dependencies add work for a mostly static page. Start with HTML and a small script when only one button changes.

**In practice** — A seat picker updates the selected seat, the price and a summary together whenever a passenger changes seats.

Try **React → 7. Remember state**. Which value should be remembered and which could be calculated from it?

[Read the React documentation](https://react.dev/learn/thinking-in-react)

### Node.js · JavaScript runtime

**Connect services while waiting for data**

**Strength** — Node.js can handle other requests while one waits for a file or a network response. A JavaScript team can reuse validation code from its web app.

**Limitation** — Long calculations on the main event loop delay other requests. Move heavy work into a worker or separate process and keep the request handler short.

**In practice** — A dispatch service fetches arrivals and dock availability at the same time, then combines the two replies.

Try **Node.js → 25. Concurrent work**. Which operations can start together and which need a previous result?

[Read the Node.js documentation](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)

### Three.js · JavaScript library

**Show an interactive 3D scene**

**Strength** — Three.js provides scenes, cameras and meshes for real-time graphics in a browser. Visitors can explore a model without installing a 3D editor.

**Limitation** — Large textures and complex shapes can strain a phone. Test on the weakest target device and simplify the model when needed.

**In practice** — A furniture shop lets customers rotate a chair on its product page. The shop prepares lighter versions of the chair for phones.

Try **Three.js → 9. Polygonal globe**. How much detail can you remove while keeping the shape recognizable?

[Read the Three.js documentation](https://threejs.org/manual/pages/creating-a-scene)

### Blender Python · Python API

**Create many editable 3D assets**

**Strength** — Blender exposes scene and object tools to Python. A script can place repeated objects consistently and leave an editable scene for an artist.

**Limitation** — Scripts depend on Blender and its data model. A customer’s browser needs an exported asset and a viewer to explore it directly.

**In practice** — A studio places hundreds of posts along a pier. Changing the spacing in a script rebuilds the layout before export.

Try **Blender Python → 22. Repeated posts**. Which part is repeated and which coordinate changes each time?

[Read the Blender Python documentation](https://docs.blender.org/api/current/)

### pvlib · Python library

**Model solar production**

**Strength** — pvlib supplies calculations for sunlight and solar equipment. An analyst can compare assumptions about panel orientation and weather using the same model.

**Limitation** — A modeled value is an estimate. A wrong time zone, mismatched units or poor weather data can produce a convincing but misleading result. Compare estimates with readings.

**In practice** — A solar team tries two panel directions and compares their modeled output with a meter log from the site.

Try **Solar Energy · pvlib → 18. Azimuth sensitivity**. Which site and weather inputs should stay fixed when comparing two directions?

[Read the pvlib documentation](https://pvlib-python.readthedocs.io/en/stable/)

## Worked project decisions

These are fictional briefs modeled on real development work. Each answer depends on the stated constraints. Other approaches may work if those constraints change.

### Clean a fleet report · Data

**First job** — A dispatcher sends you three spreadsheets. The headings vary by depot. An analyst already uses pandas and needs to inspect the bad rows today.

**Python** — Read the files into tables and normalize the headings with the analyst. Record the cleanup steps so the next import is repeatable.

Other approaches

- **SQL** — A database could combine clean tables, but loading three inconsistent spreadsheet formats still needs an import step.
- **Go** — A compiled importer could be useful later. Right now the analyst would have to request another build for each new format.

**Changed requirement** — The clean rows now live in one database. Every morning the office wants just one total per depot. Only those totals should cross the network.

**SQL** — Group by depot where the rows are stored. The network carries one small result per depot.

Other approaches

- **Python** — Downloading the full table to group it in Python moves precisely the data the office wants to keep on the server.
- **JavaScript** — A browser chart can display the final totals. Grouping raw sales in the browser sends all those rows to each visitor.

### Live ticket prices · Web

**First job** — An existing page needs one new interaction. Update the estimate as the visitor types, even while offline. The team wants no extra library or build step.

**JavaScript** — Listen for changes and recalculate in the browser. The local estimate can update without a network round trip.

Other approaches

- **PHP** — A server handler can verify the final price, but the live estimate has to keep working without a connection.
- **React** — A component could handle this, but the page would gain a dependency for a single field.

**Changed requirement** — The estimate works. The existing server runs PHP. Which tool should calculate the official price from the submitted quantity and the current price list?

**PHP** — Recalculate in the server handler using the stored price. The browser estimate is only a convenience for the visitor.

Other approaches

- **JavaScript** — The visitor can edit a browser value. The server still needs to calculate the amount it will accept.
- **CSS** — Styles can emphasize a price. They cannot look up the official price list on the server.

### Museum sign-up · Web

**First job** — Visitors must be able to read the event description, label a name field and submit a form using a keyboard with scripts disabled.

**HTML** — A genuine label, input and submit button provide meaning and built-in behavior. Try the form with Tab and Enter.

Other approaches

- **React** — Depending on client-side rendering would leave visitors with scripts disabled waiting for content. Start with the document itself.
- **CSS** — A styled rectangle may look clickable. Styling alone gives it no form submission behavior.

**Changed requirement** — The form works. Its controls now spill off narrow screens. Fix the layout while preserving the same control names and reading order.

**CSS** — Let the controls wrap at narrow widths. A visual adjustment can leave the document order intact.

Other approaches

- **HTML** — Duplicating the form for each screen width creates two sets of fields to maintain.
- **JavaScript** — A resize handler could move elements, but a layout rule covers the available width without extra event code.

### Route cards · Web

**First job** — A list of route cards is already readable in the right order. Fit as many as possible across each screen without measuring it in a script.

**CSS** — Use wrapping or a flexible grid. The browser can calculate the available space as the window changes.

Other approaches

- **JavaScript** — Measuring each card on resize adds work and is exactly the script the brief rules out.
- **HTML** — The document defines the cards. Adding hard-coded line breaks assumes one screen width.

**Changed requirement** — On the same page, riders now need to filter the cards by words they type. The data is already in the browser and no framework is installed.

**JavaScript** — Read the query on each input event and compare it with the card text. Keep layout in the style sheet.

Other approaches

- **CSS** — A selector can react to an existing class but cannot generally perform an arbitrary typed substring search over card text.
- **Node.js** — Sending each keystroke to a service adds network delay for data the device already holds.

### Find a double count · Data

**First job** — A database report counts one booking twice when two passengers share it. You have permission to edit the query, and the dashboard must receive one row per booking.

**SQL** — Check the relationship between bookings and passengers. Aggregate the passenger rows by booking before joining the result.

Other approaches

- **React** — Hiding repeated cards would mask a faulty result. Other clients would still receive duplicate bookings.
- **Python** — Deduplicating after a download still violates the one-row-per-booking requirement at the database boundary.

**Changed requirement** — The report is correct. Now an analyst wants to combine the exported results with an irregular weather file and explore a forecast using scikit-learn.

**Python** — Use Python to reconcile dates and feed the cleaned table to the requested library. Keep the booking aggregation in SQL.

Other approaches

- **SQL** — The query is useful for extracting the records. It does not run this analyst’s Python model on its own.
- **HTML** — An HTML table could publish the results once the analyst has computed them.

### Changing a shared record · Web

**First job** — Four teams use the same passenger record. They want a build to flag every typed screen still reading a field that has just been renamed.

**TypeScript** — Share a record type and run a type check during the build. Old property names become errors before a visitor loads the page.

Other approaches

- **JavaScript** — Plain unchecked JavaScript may read a missing field as undefined. Tests would have to exercise each affected screen.
- **React** — Components organize the views but do not by themselves enforce field names across a project.

**Changed requirement** — A partner sends a record from outside the project. The receiving code is TypeScript. What protects the app when the partner sends a string instead of a number?

**TypeScript** — Use a runtime check in the receiving function before treating the unknown value as a number. A type annotation alone would disappear during compilation.

Other approaches

- **CSS** — Hiding a broken number still leaves a bad value in the calculation.
- **SQL** — A database constraint could reject a later write. This screen needs to check the value before it reaches storage.

### Warehouse scanner · Services

**First job** — A warehouse wants its new desktop scanner to call a tested .NET inventory library directly. The current support team maintains C#.

**C#** — Reference the existing library in the new .NET program. The scanner and the inventory system can use the same acceptance rules.

Other approaches

- **Java** — A JVM client would need another integration boundary to call the existing .NET code.
- **C++** — A native rewrite would duplicate the tested rules or require an interop layer the team would have to maintain.

**Changed requirement** — The scanner saves readings. The office now wants one count per day from six million stored records. Only the counts should leave the database.

**SQL** — Group the stored records by date. The scanner can display the small summary without fetching millions of rows.

Other approaches

- **C#** — Looping over all rows in the desktop client would transfer every reading. Call a grouped database query instead.
- **Ruby** — A reporting script on a separate computer would face the same data transfer problem if it pulled the full table.

### A moving platform · Games

**First job** — An Unreal game needs a custom platform component. It must live inside the existing native engine module and use its C++ interfaces directly.

**C++** — Implement the component beside the existing engine code. Profile the update and follow engine rules for object lifetimes.

Other approaches

- **Lua** — Lua could control a rule if the game exposed it, but this project has no scripting interface for the new component.
- **C#** — The project would need a compatible integration layer before C# could implement the native interface.

**Changed requirement** — The engine team has finished the component. It exposes an embedded Lua hook for scoring. Designers need to change a reward between playtests without rebuilding the component.

**Lua** — Keep motion in the engine. A short script can update the score through the hook the team already provided.

Other approaches

- **C++** — Changing the compiled component for every reward tweak would force the rebuild the designers want to avoid.
- **Three.js** — A browser scene library has no connection to the reward hook in this game.

### Rail fares · Services

**First job** — A station needs a new fare tier. A tested Java service on the JVM already handles ticket changes, receipts and cancellations. Keep the fare rule in one place.

**Java** — Add the tier in the existing service. Its callers now agree on the rule and the old tests can cover the new boundary.

Other approaches

- **Go** — A second pricing service would add network and deployment work for one new condition.
- **JavaScript** — A browser-only rule would leave cancellations and other service callers using a different price.

**Changed requirement** — A field laptop with no JVM needs a separate file-checking command. The support team already distributes self-contained Go tools for this operating system. No new runtime installation is allowed.

**Go** — Build the small checker with the same release process as the other tools. Test the binary on the target architecture.

Other approaches

- **Java** — Bundling a runtime is possible, but it creates an additional packaging path for this small utility.
- **PHP** — A PHP command would require an interpreter that the field machines do not already have.

### Camera thumbnails · Systems

**First job** — A new native image reader must let a decoder inspect a large buffer while the caller keeps it. The team wants the compiler to check ordinary borrowing rules without a garbage collector.

**Rust** — A shared reference lets the decoder read bytes without taking ownership. The compiler checks that the reference stays valid in safe Rust.

Other approaches

- **C++** — A view can avoid a copy, but its lifetime would rely more heavily on the caller and review. The brief asks for compiler-enforced borrowing.
- **Python** — Python is convenient for testing image ideas, but the target calls for a native component with ownership checks.

**Changed requirement** — The reader is working. An analyst needs a one-day experiment comparing image sizes in a notebook using existing NumPy tools. The model changes every hour.

**Python** — Use the notebook to explore measurements quickly. Keep the native decoder for the application that needs it.

Other approaches

- **Rust** — A compiled analysis tool is possible. Rebuilding it repeatedly would bypass the analyst’s existing notebook workflow.
- **SQL** — Querying stored metadata helps with summaries, but this experiment needs the analyst’s NumPy operations on image arrays.

### Port arrival service · Services

**First job** — A new collector must wait on several slow ports at once. The team has a Go deployment pipeline and wants a single binary with bounded parallel work.

**Go** — Use a limited pool of goroutines and give each request a deadline. A delayed port should not create endless new tasks.

Other approaches

- **Node.js** — Node can coordinate these requests too. It would introduce a new packaging path when the team already ships Go binaries.
- **SQL** — A query can analyze saved arrivals. A collector still needs to contact the external services and handle timeouts.

**Changed requirement** — A partner now asks for a small adapter inside its existing Node.js process. It must call the partner’s JavaScript package directly without a separate service.

**Node.js** — Import the package and await its calls inside the existing process. Keep expensive calculations off the event loop.

Other approaches

- **Go** — A Go adapter would cross a process or language boundary for a library already available inside the host.
- **Java** — Starting a JVM would introduce another runtime and a bridge for this small adapter.

### Collectible items · Games

**First job** — A shipped game reads its quest rules through an embedded Lua interpreter. Designers want to add a reward without changing the engine.

**Lua** — Add a table entry and use the existing pickup callback. Define a fallback for items without a reward.

Other approaches

- **C++** — Modifying the native engine would add a build and distribution step for a data change.
- **Ruby** — Ruby could express the rule, but the shipped game cannot load a Ruby script.

**Changed requirement** — A new collectible needs a visual effect the scripting interface cannot create. The engine and all native rendering extensions in this project use C++.

**C++** — Implement the missing engine capability, then offer designers a narrow hook that triggers it.

Other approaches

- **Lua** — Changing the script cannot make an unavailable drawing operation appear. The host must expose that capability first.
- **CSS** — A style sheet controls web presentation. The native game renders through its own engine.

### Membership rewards · Services

**First job** — A Rails team wants to change how loyalty points are calculated. The rule must run inside the existing app and use its tests. The inputs are a few dozen purchases.

**Ruby** — A filter and a sum can express the rule in the existing codebase. Add tests for empty histories and refunds.

Other approaches

- **Rust** — A native extension would need a new build and integration path. No current measurement justifies that cost for a small list.
- **JavaScript** — A browser calculation could show an estimate but would leave the Rails application without an official rule.

**Changed requirement** — The team now needs totals for every member across years of purchases. The database should return one row per member to the Rails app.

**SQL** — Group purchases by member in the database. Ruby can still format the report without loading every purchase object.

Other approaches

- **Ruby** — Loading years of individual purchases into the application would consume memory before the first total appears.
- **React** — Rendering a table helps readers after the aggregation. It does not reduce the data sent from storage.

### Festival registrations · Web

**First job** — A community site runs on a PHP host. Visitors submit a form and expect a confirmation page. No additional server process is available.

**PHP** — Validate the submitted fields and build the response in the existing handler. Save accepted registrations outside the request.

Other approaches

- **Node.js** — A separate JavaScript server would require another process that the host does not offer.
- **HTML** — The form can collect the fields. It cannot carry out the server’s acceptance rule on its own.

**Changed requirement** — Visitors want to see the estimated fee as they type, before sending the form. It must work without another trip to the server.

**JavaScript** — Calculate an estimate in the page. Keep the server check for the official amount.

Other approaches

- **PHP** — A PHP handler would need another request to see each edit. Keep it for submission.
- **SQL** — The browser already has the fee rule for its estimate. A database query on every keystroke would add a network dependency.

### Seat selector · Web

**First job** — A booking panel already uses React. Changing a seat must update the map, fare and boarding summary together. They currently disagree.

**React** — Give the panels one shared selected seat. Derive their displays from it rather than maintaining three separate copies.

Other approaches

- **JavaScript** — Three separate handlers could update each element manually, but one missed update would recreate the current bug.
- **CSS** — A color change can indicate selection. It does not calculate the fare or decide which seat belongs to a passenger.

**Changed requirement** — The public information page only needs a heading, opening times and one link. The page must work without a client script and has no changing state.

**HTML** — Write the information as a document. Visitors can follow the link with no client-side setup.

Other approaches

- **React** — Generating HTML with React is possible, but adding that build and runtime workflow buys little for one static document.
- **Node.js** — A server could generate the page. Its content can already be delivered as a static file.

### Waiting for replies · Services

**First job** — A JavaScript team maintains a server that reads a file and waits on two independent network calls. Use its current runtime and keep serving other visitors while it waits.

**Node.js** — Start independent operations without blocking the event loop. Handle a failed reply and set a deadline for each remote call.

Other approaches

- **React** — React can display results on a screen, but the waiting and file access belong in the service.
- **Go** — Go can coordinate the work too. Migrating a working service would conflict with keeping the current runtime.

**Changed requirement** — A separate team has an existing Python image-processing job. Running a long calculation in the request handler freezes other replies. Which choice reuses the tested job and keeps the handler responsive?

**Python** — Send the work to a separate Python worker and return a job identifier. The separation keeps the request path available.

Other approaches

- **Node.js** — Running the calculation synchronously in the handler still blocks other replies. A Node worker could help but would require porting the existing job.
- **JavaScript** — Moving the heavy job to each visitor’s browser would burden their devices and lose the tested Python workflow.

### Furniture showroom · 3D

**First job** — Shoppers must rotate a chair directly on a web page. The model is ready, and the product site already uses JavaScript.

**Three.js** — Load a web-friendly model and use a scene and camera to present it. Test smooth rotation on a phone.

Other approaches

- **Blender Python** — A Blender script could build the chair, but it cannot run directly on the shopper’s page.
- **CSS** — Rotating a flat product photo cannot reveal the back of the actual model.

**Changed requirement** — The artist needs an editable source scene with 40 variations of the chair. The studio stores its master assets in Blender.

**Blender Python** — Script the repeated changes in Blender. Artists can inspect and edit the generated objects before exporting a smaller web model.

Other approaches

- **Three.js** — An interactive viewer can display variants. It does not directly edit the studio’s native Blender scene.
- **HTML** — A list of product variants describes the catalogue. It cannot generate meshes in the studio’s scene.

### Build a pier · 3D

**First job** — An artist needs 120 evenly spaced posts in an editable Blender file. The spacing may change after review.

**Blender Python** — Generate the posts from a count and spacing value in Blender. Rerun on a clean collection when the layout changes.

Other approaches

- **Three.js** — The browser can draw repeated posts, but the artist needs native objects in an editable Blender file.
- **C++** — A compiled extension could build geometry but adds a build process for a task covered by the scripting API.

**Changed requirement** — The scene is approved. Residents want to explore the pier from a link on their phones. They cannot install an editor.

**Three.js** — Export a simplified model and present it in the browser. Test mesh detail and texture sizes on a phone.

Other approaches

- **Blender Python** — Sending the original project would require compatible desktop software and likely carry unnecessary detail.
- **HTML** — A document can host the scene and provide an accessible description. It does not supply interactive 3D rendering by itself.

### Solar site comparison · Data

**First job** — A team wants estimated output for two panel directions using the same site, equipment and weather. They need a model that understands sunlight on a tilted surface.

**pvlib** — Use the same weather and timestamps for both simulations. Change only orientation, then compare estimates with actual measurements.

Other approaches

- **SQL** — A query can summarize past measurements, but a new orientation needs a physical model and inputs.
- **Three.js** — An accurate-looking model can show panel angles. Appearance alone says nothing about electricity produced.

**Changed requirement** — The equipment is installed. You need the actual daily energy totals from metered interval energy in one database. Exclude estimated production.

**SQL** — Group the measured interval energy by site and local date. Check for missing or repeated readings before trusting the total.

Other approaches

- **pvlib** — A simulation estimates what might have happened. It cannot replace the required meter records.
- **Blender Python** — A scene helps check placement but does not calculate a report from the recorded readings.
