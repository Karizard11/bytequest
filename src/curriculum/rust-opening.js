export function rustOpening(L){
  L("Wake the rover", "Mission control needs a boot signal before the rover moves.",
    "println! is a Rust macro. The exclamation mark belongs to its name.", "Quotes mark the text to send. Finish the call with a semicolon.",
    "println!(\"Rover @online@parked@\");", "Rover online", "Rover parked", "The radio sends the words inside the quotes on one line.",
    "Send the line Rover scanning with println!.", "«println!(\"Rover scanning\");»", "Rover scanning", "println!")
  L("Bind a call sign", "Keep a fixed identity for the whole mission.",
    "let binds a name to a value. Rust keeps that binding immutable by default.", "The braces mark a slot. Rust fills it with the value after the comma.",
    "let tag = \"@Nova@Sol@\";\nprintln!(\"Unit {}\", tag);", "Unit Nova", "Unit Sol", "The unit label stays fixed while the call sign fills the slot.",
    "Print Probe followed by a space and the stored tag using a format slot.", "let tag = \"Io\";\n«println!(\"Probe {}\", tag);»", "Probe Io", "println!", [["\"Pax\"", "Probe Pax"]])
  L("Type a sensor byte", "A sensor sends one byte per sample. Choose a type that describes its range.",
    "The colon introduces a type. A u8 holds whole numbers from 0 to 255.", "Supply an unquoted integer. Try 256 to see the range check.",
    "let raw: u8 = @255@0@;\nprintln!(\"{}\", raw);", "255", "0", "The largest byte fits exactly. The next larger number needs more space.",
    "Declare raw as a u8 holding 128 for the supplied display.", "«let raw: u8 = 128;»\nprintln!(\"ADC {}\", raw);", "ADC 128", ":\\s*u8")
  L("Track a moving wheel", "Each wheel pulse changes the distance counter.",
    "let mut allows the stored number to change after its first assignment.", "The += update adds pulses to the previous count.",
    "let mut ticks = 8;\nticks += @3@6@;\nprintln!(\"{}\", ticks);", "11", "14", "Eight existing pulses plus three new ones give eleven.",
    "Add five pulses to the mutable counter before printing it.", "let mut ticks = 14;\n«ticks += 5;»\nprintln!(\"{}\", ticks);", "19", "\\+=", [["0", "5"]])
  L("Protect the battery reserve", "An unsigned battery reading must never drop below zero.",
    "A comparison with >= includes the exact amount needed.", "An if expression chooses the subtraction only when the charge covers it. Both branches return a number.",
    "let charge: u8 = @6@2@;\nlet left = if charge >= 4 { charge - 4 } else { 0 };\nprintln!(\"{}\", left);", "2", "0", "Six covers the four-unit scan. A reading below four takes the zero branch.",
    "Subtract a cost of seven only when it fits. Display zero otherwise.", "let charge: u8 = 9;\nlet left = «if charge >= 7 { charge - 7 } else { 0 }»;\nprintln!(\"{}\", left);", "2", "if", [["3", "0"]])
  L("Cap a motor command", "Limit wheel speed even if a controller requests more power.",
    "Use a signed i32 for whole numbers that may include reverse speeds.", "The min method keeps the smaller of the request and the speed ceiling.",
    "let speed: i32 = @64@18@;\nprintln!(\"{}\", speed.min(40));", "40", "18", "The ceiling cuts 64 to 40 and leaves smaller commands alone.",
    "Use min to cap speed at 25 and display the result.", "let speed: i32 = 32;\n«println!(\"{}\", speed.min(25));»", "25", "\\.min", [["12", "12"]])
  L("Read a tilt magnitude", "An alarm cares how far the rover tilts in either direction.",
    "A minus sign marks a negative reading on the left slope.", "The abs method returns distance from zero for these small angles.",
    "let tilt: i32 = @-12@5@;\nprintln!(\"{}\", tilt.abs());", "12", "5", "A tilt of minus twelve is twelve degrees from level.",
    "Display the absolute value of the signed slope reading.", "let slope: i32 = -7;\n«println!(\"{}\", slope.abs());»", "7", "\\.abs", [["11", "11"]])
  L("Test a safe corridor", "The rover may enter a tunnel only within a marked range.",
    "The lower comparison rejects positions before the entrance.", "The && operator requires both comparisons to hold at once.",
    "let x = @10@11@;\nprintln!(\"{}\", x >= 2 && x <= 10);", "true", "false", "Ten is still inside the tunnel. Eleven crosses the upper bound.",
    "Report whether x is between 4 and 8 inclusive using both bounds.", "let x = 4;\n«println!(\"{}\", x >= 4 && x <= 8);»", "true", "&&", [["9", "false"]])
  L("Decode a fault number", "Mission control sends numeric codes. Every unknown code needs a safe response.",
    "match compares the code against patterns in order.", "An arrow leads to a result. The final underscore catches every other value.",
    "let code = @0@7@;\nlet mode = match code { 0 => \"Drive\", _ => \"Halt\" };\nprintln!(\"{}\", mode);", "Drive", "Halt", "Only the zero pattern allows movement. Seven reaches the fallback.",
    "Match code 1 to Dock and all other values to Stop.", "let code = 1;\nlet mode = «match code { 1 => \"Dock\", _ => \"Stop\" }»;\nprintln!(\"{}\", mode);", "Dock", "match", [["2", "Stop"], ["3", "Stop"]])
  L("Count a scan range", "Scan a precise number of positions without stepping past the final mark.",
    "A range written with two dots excludes its upper endpoint.", "The for loop assigns each position to i. Add it to the mutable checksum.",
    "let mut sum = 0;\nfor i in 1..@4@5@ {\n  sum += i;\n}\nprintln!(\"{}\", sum);", "6", "10", "The first scan adds one, two and three. Four is outside the range.",
    "Accumulate positions from 2 up to but excluding limit.", "let limit = 6;\nlet mut sum = 0;\n«for i in 2..limit {\n  sum += i;\n}»\nprintln!(\"{}\", sum);", "14", "for", [["1","0"],["2","0"], ["5", "9"]])
  L("Store a sweep", "Hold a fixed set of sensor samples together in an array.",
    "Square brackets group readings in order. The first index is zero.", "A second pair of brackets selects one position.",
    "let scan = [14, 25, 36];\nprintln!(\"{}\", scan[@0@2@]);", "14", "36", "Index zero reads the first sensor. Index two reads the third.",
    "Display the second reading by index.", "let scan = [9, 18, 27];\n«println!(\"{}\", scan[1]);»", "18", "scan\\s*\\[", [["[2, 8, 5]", "8"], ["[0, 18, 2]", "18"]])
  L("Guard an array index", "A missing sensor should trigger a fallback instead of an out-of-bounds access.",
    "len counts samples. A usize index cannot be negative.", "Test that the index is smaller than the length before reading the array.",
    "let scan = [7, 8];\nlet i: usize = @1@2@;\nprintln!(\"{}\", if i < scan.len() { scan[i] } else { -1 });", "8", "-1", "Two entries have indices zero and one. The fallback marks a missing sample.",
    "Show scan[i] when in range and zero when the sensor is missing.", "let scan = [11, 13];\nlet i: usize = 1;\n«println!(\"{}\", if i < scan.len() { scan[i] } else { 0 });»", "13", "\\.len", [["[8]", "0"]])
  L("Record an optional signal", "A radio packet can contain a real zero or carry no reading at all.",
    "Option represents a possible value. Some wraps a reading and None means absent.", "unwrap_or supplies a fallback only for the absent case.",
    "let signal = @Some(0)@None@;\nprintln!(\"{}\", signal.unwrap_or(-1));", "0", "-1", "Some preserves the measured zero. The sentinel minus one means no packet.",
    "Read packet with unwrap_or and use 99 when absent.", "let packet = Some(12);\n«println!(\"{}\", packet.unwrap_or(99));»", "12", "unwrap_or", [["None", "99"], ["Some(99)", "99"]])
  L("Drain the command stack", "A variable-length vector can run out of commands.",
    "vec! makes a vector. Use mut because pop removes the last command.", "pop returns an Option. Fall back to a stop code when empty.",
    "let mut commands = vec![@2, 7@4@];\nprintln!(\"{}\", commands.pop().unwrap_or(0));", "7", "4", "Seven was pushed last, so it leaves first.",
    "Remove the last command and display it. Use zero for an empty vector.", "let mut commands = vec![5, 3];\n«println!(\"{}\", commands.pop().unwrap_or(0));»", "3", "\\.pop", [["vec![]", "0"]])
  L("Milestone · Fail-safe landing", "Combine packet handling and fault decoding into a landing decision.",
    "Only a confirmed clearance code permits descent.", "Turn missing data into a stop code before matching the result.",
    "let clearance = @Some(1)@None@;\nlet code = clearance.unwrap_or(0);\nprintln!(\"{}\", match code { 1 => \"Land\", _ => \"Hold\" });", "Land", "Hold", "A missing message becomes zero and reaches the Hold arm.",
    "Read the optional signal with zero as fallback. Match 2 to Dock and everything else to Wait.", "let signal = Some(2);\n«let code = signal.unwrap_or(0);\nprintln!(\"{}\", match code { 2 => \"Dock\", _ => \"Wait\" });»", "Dock", "match", [["None", "Wait"]])
}
