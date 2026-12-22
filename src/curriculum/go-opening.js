export function goOpening(L){
  L("Announce a dispatch", "Build the first status line for a delivery service.",
    "The fmt package supplies Println. The lab imports it for you.", "Separate values with a comma. Println puts a space between them and ends the line.",
    "fmt.Println(\"Dispatch\", @202@503@)", "Dispatch 202", "Dispatch 503", "The quoted label and numeric response form one readable log entry.",
    "Print Queue and the number 12 as separate arguments.", "«fmt.Println(\"Queue\", 12)»", "Queue 12", "fmt\\.Println")
  L("Route a request", "Store a route once so every log line can use it.",
    "Inside a function the short declaration := creates a local name and infers its type.", "Pass the name without quotes to read the route.",
    "route := \"@/jobs@/health@\"\nfmt.Println(\"GET\", route)", "GET /jobs", "GET /health", "The request method stays fixed. The value of route supplies the path.",
    "Log POST and the supplied route on one line.", "route := \"/mail\"\n«fmt.Println(\"POST\", route)»", "POST /mail", "Println", [["\"/alerts\"", "POST /alerts"]])
  L("Declare a worker limit", "Make the expected type of a configuration setting explicit.",
    "var introduces a named variable. int means a whole number.", "The type follows the name. The equals sign gives the initial value.",
    "var workers int = @8@16@\nfmt.Println(workers, \"workers\")", "8 workers", "16 workers", "The log places the pool size before its unit.",
    "Declare workers as an int with value 6 for the supplied log.", "«var workers int = 6»\nfmt.Println(\"Pool\", workers)", "Pool 6", "var")
  L("Build an endpoint", "Combine a common service prefix with a route name.",
    "Go uses the plus sign to join strings without inserting spaces.", "Keep a slash in the prefix to separate the two path parts.",
    "base := \"/api/\"\nfmt.Println(base + \"@jobs@users@\")", "/api/jobs", "/api/users", "The prefix already ends in a slash. Joining adds just the resource name.",
    "Join the supplied base and tasks into one path.", "base := \"/v2/\"\n«fmt.Println(base + \"tasks\")»", "/v2/tasks", "\\+", [["\"/v1/\"", "/v1/tasks"]])
  L("Advance the request ID", "Each accepted job gets the next sequence number.",
    "Use := once to create the counter.", "A standalone ++ statement increments an existing integer by one.",
    "id := @99@41@\nid++\nfmt.Println(id)", "100", "42", "The first request after 99 gets ID 100.",
    "Increment id once before the log runs.", "id := 18\n«id++»\nfmt.Println(id)", "19", "\\+\\+", [["0", "1"]])
  L("Report queue pressure", "A busy queue needs a status check before accepting work.",
    "A comparison produces true or false.", "The less-than sign excludes the limit itself.",
    "queued := @9@10@\nfmt.Println(queued < 10)", "true", "false", "Nine leaves room. At ten the queue is full.",
    "Report whether queued is strictly below 20.", "queued := 20\n«fmt.Println(queued < 20)»", "false", "<", [["19", "true"]])
  L("Dispatch or defer", "Tell the caller whether a worker can start now.",
    "Go puts the condition directly after if. Braces hold each response.", "Keep else beside the closing brace so Go reads one decision.",
    "free := @0@3@\nif free > 0 {\n  fmt.Println(\"Send\")\n} else {\n  fmt.Println(\"Defer\")\n}", "Defer", "Send", "With no free workers only the fallback log runs.",
    "Print Start for at least two free workers and Hold otherwise.", "free := 2\n«if free >= 2 {\n  fmt.Println(\"Start\")\n} else {\n  fmt.Println(\"Hold\")\n}»", "Start", "if", [["1", "Hold"]])
  L("Drain pending work", "A Go for loop can repeat while a queue has work.",
    "Check the condition before each pass.", "The -- statement removes one job from the count. A false condition ends the loop.",
    "pending := 6\nfor pending > @2@0@ {\n  pending--\n}\nfmt.Println(pending)", "2", "0", "The first loop stops as soon as two jobs remain.",
    "Drain pending down to one using for and --. Leave an empty queue alone.", "pending := 5\n«for pending > 1 {\n  pending--\n}»\nfmt.Println(pending)", "1", "for", [["0", "0"]])
  L("Collect job IDs", "Slices let a dispatcher keep an ordered queue of integers.",
    "The empty brackets before int describe a slice. Braces contain the initial entries.", "len counts the entries currently in the slice.",
    "jobs := []int{11, @12@12, 13@}\nfmt.Println(len(jobs))", "2", "3", "Two job IDs make a queue of length two.",
    "Log the length of the supplied jobs slice.", "jobs := []int{7, 8, 9}\n«fmt.Println(len(jobs))»", "3", "len", [["[]int{}", "0"], ["[]int{1, 2, 3}", "3"]])
  L("Enqueue a retry", "Add a failed job to the back of a retry queue.",
    "append returns the resulting slice. Store it back with =.", "Index zero is the front. The second ID sits at index one.",
    "retry := []int{5}\nretry = append(retry, @17@23@)\nfmt.Println(retry[1])", "17", "23", "Appending preserves the first job and places the retry after it.",
    "Append job 42 and save the returned slice before logging its length.", "jobs := []int{30, 31}\n«jobs = append(jobs, 42)»\nfmt.Println(len(jobs))", "3", "append", [["[]int{}", "1"], ["[]int{9, 8}", "3"]])
  L("Total worker loads", "Use range to visit each worker without tracking an index yourself.",
    "The first range value is the index. The blank identifier discards it.", "The second value holds the load. Add each load with +=.",
    "loads := []int{4, @6@8@}\ntotal := 0\nfor _, load := range loads {\n  total += load\n}\nfmt.Println(total)", "10", "12", "Both loads contribute once to the combined backlog.",
    "Sum every wait time with range. An empty slice should give zero.", "waits := []int{3, 8, 2}\ntotal := 0\n«for _, wait := range waits {\n  total += wait\n}»\nfmt.Println(total)", "13", "range", [["[]int{}", "0"], ["[]int{13}", "13"]])
  L("Look up a route", "A dispatch table links service names to numeric ports.",
    "map[string]int uses text keys and integer values.", "A key in brackets selects one port. A missing key gives the integer zero value.",
    "ports := map[string]int{\"api\": 80, \"db\": 5432}\nfmt.Println(ports[\"@api@db@\"])", "80", "5432", "The api key maps directly to port 80.",
    "Print the port for mail by looking up its key.", "ports := map[string]int{\"mail\": 25}\n«fmt.Println(ports[\"mail\"])»", "25", "ports\\s*\\[", [["map[string]int{\"mail\": 587}", "587"]])
  L("Record a service response", "Store the latest response for each backend.",
    "Use a map entry on the left of = to insert or replace a value.", "Reading the same key returns the updated status.",
    "codes := map[string]int{\"sync\": 202}\ncodes[\"sync\"] = @200@503@\nfmt.Println(codes[\"sync\"])", "200", "503", "The new status replaces the earlier pending code.",
    "Set the cache status to 204, then log its status and the number of services.", "codes := map[string]int{\"cache\": 500}\n«codes[\"cache\"] = 204»\nfmt.Println(codes[\"cache\"], len(codes))", "204 1", "codes\\s*\\[", [["map[string]int{\"api\": 200}", "204 2"], ["map[string]int{\"cache\": 200}", "204 1"]])
  L("Separate missing from zero", "A worker can have zero tasks or be absent from the registry.",
    "A two-value map lookup returns the stored number and a presence flag.", "The second value is true whenever the key exists, even for a zero count.",
    "loads := map[string]int{\"east\": 0}\nn, ok := loads[\"@east@west@\"]\nfmt.Println(n, ok)", "0 true", "0 false", "The east worker is registered and idle. A missing key has the same count but a different flag.",
    "Read the north count and presence flag together and log them in that order.", "loads := map[string]int{\"north\": 4}\n«n, ok := loads[\"north\"]\nfmt.Println(n, ok)»", "4 true", ",\\s*\\w+\\s*:=", [["map[string]int{}", "0 false"]])
  L("Milestone · Dispatch status", "Avoid routing unknown jobs to a default port.",
    "Look up the route once and keep both results.", "An if block can use the presence flag directly.",
    "ports := map[string]int{\"api\": 80}\nport, ok := ports[\"@api@web@\"]\nif ok {\n  fmt.Println(\"Send\", port)\n} else {\n  fmt.Println(\"Missing\")\n}", "Send 80", "Missing", "A registered route supplies a port. A miss takes the fallback branch.",
    "Look up worker in ports. Log Route and its port when present, or Offline when absent.", "ports := map[string]int{\"worker\": 9000}\n«port, ok := ports[\"worker\"]\nif ok {\n  fmt.Println(\"Route\", port)\n} else {\n  fmt.Println(\"Offline\")\n}»", "Route 9000", "if", [["map[string]int{}", "Offline"]])
}
