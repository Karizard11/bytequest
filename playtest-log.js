// Optional playtest log. Off by default. When a facilitator turns it on in
// Settings, the game records which screen is open, which buttons are pressed
// and the feedback the game shows. It never records typed code or text, never
// leaves the device and can be exported as CSV or cleared at any time.

const KEY = "bytequest-playtest-log"
const ON = "bytequest-playtest-on"
const LIMIT = 3000
let rows = [], enabled = false, started = false, lastView = "", lastFeedback = ""

function load() {
  try {
    enabled = localStorage.getItem(ON) === "1"
    rows = JSON.parse(localStorage.getItem(KEY) || "[]")
    if (!Array.isArray(rows)) rows = []
  } catch { rows = [] }
}
function store() {
  try { localStorage.setItem(KEY, JSON.stringify(rows.slice(-LIMIT))) } catch {}
}
const short = text => String(text || "").replace(/\s+/g, " ").trim().slice(0, 140)

export function logEvent(type, detail = "") {
  if (!enabled) return
  rows.push({ t: new Date().toISOString(), type, view: lastView, detail: short(detail) })
  if (rows.length > LIMIT) rows = rows.slice(-LIMIT)
  store()
}

function watch() {
  if (started) return
  started = true
  // Screen changes: the document title names the course, lesson and stage.
  const titleCheck = () => {
    if (document.title !== lastView) {
      lastView = document.title
      logEvent("view", lastView)
    }
  }
  new MutationObserver(titleCheck).observe(document.querySelector("title") || document.head, { childList: true, subtree: true, characterData: true })
  titleCheck()
  // Button presses, by visible label only. Editor keystrokes are never read.
  document.addEventListener("click", event => {
    const el = event.target.closest?.("button, a, summary, [role=button]")
    if (!el || el.closest(".cm-editor")) return
    logEvent("press", el.getAttribute("aria-label") || el.innerText || el.title)
  }, true)
  // Feedback the game announces, such as "Try again" or "Prediction missed".
  new MutationObserver(records => {
    for (const r of records) {
      const host = (r.target.nodeType === 1 ? r.target : r.target.parentElement)?.closest?.("[role=status], [aria-live], .runState, .verdict")
      if (!host || host.closest(".cm-editor")) continue
      const text = short(host.innerText)
      if (text && text !== lastFeedback) {
        lastFeedback = text
        // The screen announcer names the course, lesson and stage.
        if (/ · (Lesson|Practice|Level) \d+/.test(text)) {
          lastView = text
          logEvent("view", text)
        } else logEvent("feedback", text)
      }
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true })
}

export function startPlaytestLog() {
  load()
  if (enabled) watch()
}

function csv() {
  const cell = v => '"' + String(v).replace(/"/g, '""') + '"'
  return ["time,event,screen,detail", ...rows.map(r => [r.t, r.type, r.view, r.detail].map(cell).join(","))].join("\r\n")
}

export function addPlaytestPanel(host) {
  load()
  const panel = document.createElement("section")
  panel.className = "moveProgress playtestPanel"
  const render = () => {
    panel.innerHTML = `<h3>Playtest log</h3>
      <p>For a teacher or parent watching someone learn. When it’s on, ByteQuest notes each screen, button press and feedback message so you can see where a learner got stuck. It never records typed code, stays on this device and is only shared if you export it.</p>
      <div class="moveActions">
        <button class="subtle" data-play="toggle" aria-pressed="${enabled}">${enabled ? "Turn off" : "Turn on"}</button>
        <button class="subtle" data-play="export" ${rows.length ? "" : "disabled"}>Export CSV (${rows.length} events)</button>
        <button class="subtle" data-play="clear" ${rows.length ? "" : "disabled"}>Clear log</button>
      </div>`
  }
  panel.onclick = event => {
    const action = event.target.closest("[data-play]")?.dataset.play
    if (!action) return
    if (action === "toggle") {
      enabled = !enabled
      try { localStorage.setItem(ON, enabled ? "1" : "0") } catch {}
      if (enabled) { watch(); logEvent("session", "Playtest log turned on") }
    }
    if (action === "export") {
      const link = document.createElement("a")
      link.download = "ByteQuest-playtest-" + new Date().toISOString().slice(0, 16).replace(":", "") + ".csv"
      link.href = URL.createObjectURL(new Blob([csv()], { type: "text/csv" }))
      panel.append(link); link.click(); link.remove()
      setTimeout(() => URL.revokeObjectURL(link.href), 60000)
    }
    if (action === "clear") {
      rows = []
      store()
    }
    render()
  }
  render()
  host.append(panel)
  return panel
}
