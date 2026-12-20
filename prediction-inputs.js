// Format only the text the learner reads. The runner still gets the exact
// original fixtures, including blank lines, indentation and typed values.
function fields(value, path, indent = "") {
  if (!value || typeof value !== "object") return indent + path + " = " + JSON.stringify(value)
  const list = Array.isArray(value)
  const entries = Object.entries(value)
  if (!entries.length) return indent + path + (list ? " = []" : " = {}")
  return entries.map(([key, v]) => {
    const child = list ? path + "[" + key + "]" : path ? path + "." + key : key
    return fields(v, child, indent)
  }).join("\n")
}
function files(folder) {
  return Object.entries(folder).map(([name, text]) => {
    const lines = text.endsWith("\n") ? text.slice(0, -1) : text
    const note = !text ? " (empty)" : !text.endsWith("\n") ? " (no final newline)" : ""
    return "• " + name + note + "\n" + lines.split("\n").map(s => "    " + s).join("\n")
  }).join("\n")
}
function workspace({files: folder, env, ...settings}) {
  const blocks = ["Files\n" + files(folder)]
  if (env) blocks.push("Environment variables\n" + fields(env, "", "  "))
  if (Object.keys(settings).length) blocks.push("Other inputs\n" + fields(settings, "", "  "))
  return blocks.join("\n\n") + "\n"
}

// Inline objects can be executable code (e.g. a JS function call or Python
// dictionary). Keep the expression and every quoted character intact.
function spaceObject(line) {
  if (!line.includes('{"')) return line
  let depth = 0
  return line.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\{|\}|[:,]/g, (s, i) => {
    if (s === "{") depth++
    if (s === "}") {
      depth--
      return i && !/[\s{]/.test(line[i-1]) ? " }" : s
    }
    if (depth && s.length === 1 && !/[\s}]/.test(line[i+1])) return s + " "
    return s
  })
}
function readableLine(id, line) {
  if (!line.includes('{"')) return line
  const data = line.match(/^(?:Inputs |For x = |x = )?([{\[].*)$/)
  if (data) {
    let obj
    try { obj = JSON.parse(data[1]) } catch { return spaceObject(line) }
    if (id === "studio2" || id === "studio13") return workspace(obj)
    if (id === "studio4") return files(obj) + "\n"
    if (id === "qa") return spaceObject(line)
    if (id === "back" && Array.isArray(obj)) return obj.map((r,i) => "Request " + (i+1) + "\n" + fields(r,"","  ")).join("\n")
    return "Values in x\n" + fields(obj, "x", "  ") + "\n"
  }
  const request = line.match(/^((?:GET|POST|PUT|PATCH|DELETE) \S+) (\{.*\})$/)
  if (request) {
    try { return request[1] + "\n" + fields(JSON.parse(request[2]), "body", "  ") }
    catch { return spaceObject(line) }
  }
  return spaceObject(line)
}
export function readablePrediction(id, source) {
  if (!/\{"[\w.-]+":/.test(source)) return source
  return source.split("\n").map(line => readableLine(id, line)).join("\n")
}
