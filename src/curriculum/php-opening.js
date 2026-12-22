export function phpOpening(L){
  L("Render the event heading", "A PHP server can send HTML as its response. Inspect the markup it produces here.",
    "echo sends quoted text. End each instruction with a semicolon. The lab supplies the opening PHP tag.", "The h1 tags describe a heading. Change the words between them to rename the event.",
    "echo \"<h1>@Code Jam@Art Night@</h1>\";", "<h1>Code Jam</h1>", "<h1>Art Night</h1>", "The response includes both tags so a browser can display the event title.",
    "Send the heading Music Fest wrapped in h1 tags using echo.", "«echo \"<h1>Music Fest</h1>\";»", "<h1>Music Fest</h1>", "echo")
  L("Personalise the invitation", "Insert a trusted guest name into a message.",
    "A dollar sign starts a PHP variable. The equals sign stores its value.", "Double quotes let PHP insert a variable into a string.",
    "$guest = \"@Ada@Kai@\";\necho \"Welcome $guest\";", "Welcome Ada", "Welcome Kai", "The invitation uses the stored name in place of the variable.",
    "Echo Guest and the supplied name separated by a space.", "$guest = \"Maya\";\n«echo \"Guest $guest\";»", "Guest Maya", "echo", [["\"Jo\"", "Guest Jo"]])
  L("Join a ticket prefix", "A registration code must preserve its leading zeros.",
    "Store the numeric-looking code as quoted text.", "The dot operator joins strings without changing the characters.",
    "$code = \"@007@042@\";\necho \"VIP-\" . $code;", "VIP-007", "VIP-042", "The zeros remain because the code stays text.",
    "Join REG- and the supplied code with a dot.", "$code = \"009\";\n«echo \"REG-\" . $code;»", "REG-009", "\\.", [["\"011\"", "REG-011"]])
  L("Read submitted fields", "The server receives related form fields together. Use a local sample here.",
    "An associative array links a text key to a value using =>.", "Brackets after the variable read the field with that key.",
    "$form = [\"name\" => \"Ada\", \"day\" => \"Sat\"];\necho $form[\"@name@day@\"];", "Ada", "Sat", "The name field contains Ada. The day field contains Sat.",
    "Read and echo the event field from the form array.", "$form = [\"event\" => \"Expo\"];\n«echo $form[\"event\"];»", "Expo", "\\[", [["[\"event\" => \"Jazz\"]", "Jazz"]])
  L("Supply a missing field", "Optional fields can be absent from a request.",
    "The sample contains a city but no country.", "The ?? operator chooses a default for a missing or null value.",
    "$form = [\"city\" => \"Lima\"];\necho $form[\"@city@country@\"] ?? \"Unknown\";", "Lima", "Unknown", "An existing city wins over the default. The absent country uses it.",
    "Echo the name field with Guest as its default.", "$form = [];\n«echo $form[\"name\"] ?? \"Guest\";»", "Guest", "\\?\\?", [["[\"name\" => \"Li\"]", "Li"]])
  L("Clean a form entry", "Pasted names may carry unwanted outer spaces.",
    "trim removes whitespace from both ends of a string.", "Interior spaces stay in place between words.",
    "$name = \"  @Bo Lee@Ana@  \";\necho trim($name);", "Bo Lee", "Ana", "The cleaned name keeps the space between Bo and Lee.",
    "Trim the city before sending its value.", "$city = \" Cape Town \";\n«echo trim($city);»", "Cape Town", "trim", [["\" Oslo \"", "Oslo"]])
  L("Reject a blank registration", "Treat a space-only name as an empty submission.",
    "Strict equality uses three equals signs to compare both value and type.", "An if block handles an empty name after trimming. The else block accepts the rest.",
    "$name = \"@   @Jo@\";\nif (trim($name) === \"\") {\n  echo \"Missing\";\n} else {\n  echo \"Saved\";\n}", "Missing", "Saved", "Trimming the spaces leaves an empty string. Jo passes the check.",
    "Echo Required for a blank trimmed city and Valid otherwise.", "$city = \"Rome\";\n«if (trim($city) === \"\") {\n  echo \"Required\";\n} else {\n  echo \"Valid\";\n}»", "Valid", "if", [["\"  \"", "Required"]])
  L("Validate a party size", "Accept a group only when it fits the venue.",
    "Use >= and <= to include both limits.", "The && operator requires both comparisons. The question mark and colon choose the response.",
    "$size = @4@0@;\necho ($size >= 1 && $size <= 4) ? \"Book\" : \"Reject\";", "Book", "Reject", "Four fits the venue exactly. Zero fails the lower bound.",
    "Echo Yes for sizes 1 through 6 and No otherwise. Use both bounds.", "$size = 6;\n«echo ($size >= 1 && $size <= 6) ? \"Yes\" : \"No\";»", "Yes", "&&", [["7", "No"]])
  L("Check a contact address", "Reject a malformed email address before accepting a form.",
    "filter_var applies a chosen validation rule to the supplied text.", "FILTER_VALIDATE_EMAIL checks address syntax. It cannot verify delivery.",
    "$mail = \"jo＠@example.org@invalid@\";\necho filter_var($mail, FILTER_VALIDATE_EMAIL) ? \"Valid\" : \"Retry\";", "Valid", "Retry", "The first address has a valid domain shape. The second lacks a dotted domain.",
    "Use filter_var to check the address. Echo Pass when valid and Fail otherwise.", "$mail = \"help＠example.org\";\n«echo filter_var($mail, FILTER_VALIDATE_EMAIL) ? \"Pass\" : \"Fail\";»", "Pass", "filter_var", [["\"bad\"", "Fail"], ["\"bad!\"", "Fail"]])
  L("Escape guest text", "Visitor text belongs in the page as text even when it contains markup characters.",
    "htmlspecialchars encodes characters with special meaning in HTML.", "An ampersand becomes an entity that the browser displays as a single character.",
    "$name = \"@A & B@Sam@\";\necho htmlspecialchars($name);", "A &amp; B", "Sam", "The response carries an encoded ampersand between the two names.",
    "Use htmlspecialchars to escape the supplied name in HTML and echo the result.", "$name = \"<Jo>\";\n«echo htmlspecialchars($name);»", "&lt;Jo&gt;", "htmlspecialchars", [["\"A & B\"", "A &amp; B"], ["'<Jo>'", "&lt;Jo&gt;"]])
  L("Count selected sessions", "A registration may include several workshops.",
    "An indexed array stores a list of choices.", "count returns the number of entries including repeated ones.",
    "$sessions = [\"Art\", @\"Web\"@\"Web\", \"Film\"@];\necho count($sessions);", "2", "3", "Adding Film brings the registration to three sessions.",
    "Echo how many days the guest selected.", "$days = [\"Tue\", \"Fri\"];\n«echo count($days);»", "2", "count", [["[]", "0"], ["[\"Sat\", \"Sun\"]", "2"]])
  L("Check the guest list", "Only registered ticket codes may enter the event.",
    "in_array searches the list for the requested value.", "The third argument true requires the same type as well as the same value.",
    "$codes = [\"07\", \"12\"];\necho in_array(@\"07\"@7@, $codes, true) ? \"Enter\" : \"Stop\";", "Enter", "Stop", "The text code matches exactly. An integer seven fails the strict check.",
    "Look for the text code 42 with strict checking. Echo Found or Missing.", "$codes = [\"42\"];\n«echo in_array(\"42\", $codes, true) ? \"Found\" : \"Missing\";»", "Found", "in_array", [["[42]", "Missing"]])
  L("Send a JSON response", "An app expects structured data from its registration endpoint.",
    "A named array gives the response a field and a value.", "json_encode turns the array into JSON text for the client.",
    "$reply = [\"status\" => \"@saved@pending@\"];\necho json_encode($reply);", "{\"status\":\"saved\"}", "{\"status\":\"pending\"}", "JSON uses a colon between the key and its text value.",
    "Encode the seats field alone as JSON and echo it.", "$reply = [\"seats\" => 3];\n«echo json_encode($reply[\"seats\"]);»", "3", "json_encode", [["[\"seats\" => 0]", "0"], ["[\"seats\" => 3, \"id\" => 5]", "3"]])
  L("Preserve a Boolean flag", "Clients need a real Boolean to decide whether to show a confirmation.",
    "A comparison produces true or false without quotes.", "Put that result in the array before encoding it.",
    "$seats = @2@0@;\necho json_encode([\"open\" => $seats > 0]);", "{\"open\":true}", "{\"open\":false}", "Two seats allow registration. Zero closes it. JSON preserves the Boolean type.",
    "Send JSON with a full flag that is true exactly when seats is integer zero.", "$seats = 0;\n«echo json_encode([\"full\" => $seats === 0]);»", "{\"full\":true}", "json_encode", [["4", "{\"full\":false}"]])
  L("Milestone · Registration endpoint", "Turn an optional form field into a validated JSON response.",
    "Read a field with a fallback and trim outer spaces.", "A strict comparison detects an empty value before JSON encoding.",
    "$form = [\"name\" => \"@Jo@  @\"];\n$name = trim($form[\"name\"] ?? \"\");\necho json_encode([\"blank\" => $name === \"\"]);", "{\"blank\":false}", "{\"blank\":true}", "Jo survives trimming. The space-only value becomes blank.",
    "Read city with an empty default. Trim it and send JSON with missing true only for a blank city.", "$form = [\"city\" => \"Pune\"];\n«$city = trim($form[\"city\"] ?? \"\");\necho json_encode([\"missing\" => $city === \"\"]);»", "{\"missing\":false}", "json_encode", [["[]", "{\"missing\":true}"]])
}
