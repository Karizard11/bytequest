import {framePage} from "./src/web/frame.cjs";
import {cssLab} from "./css-lab";
import { scriptsJob } from "./script-runner";
import { scienceJob } from "./science/controller";
import { modelJob } from "./viewer";
// Reuse immutable program URLs, but isolate each submission in a fresh worker.
const urls = new Map();
function lessonWorkerUrl(lang,spec) {
  const mode = spec?.port ? "js" : spec?.ops ? "operations" : lang === "Git" ? "git" : ["Rust", "Go", "Lua"].includes(lang)
    ? "islandLanguages"
    : lang === "SQL"
      ? "sql"
      : lang === "TypeScript"
        ? "ts"
        : lang === "Python"
          ? "sk"
          : "js";
  if (!urls.has(mode)) {
    const source =
      mode === "operations" || mode === "git" || mode === "sql" || mode === "islandLanguages"
        ? [PACK[mode]]
        : mode === "js"
          ? [PACK.sandbox]
          : [PACK[mode], "\n;\n", PACK.sandbox];
    // Signal only after the runtime has installed its message handler.
    source.push("\n;self.postMessage(null);");
    urls.set(mode, URL.createObjectURL(new Blob(source, { type: "text/javascript" })));
  }
  return urls.get(mode);
}
export function executeLesson(host, lesson, code, spec) {
  if(lesson.lang==="CSS" && spec?.css)return cssLab(host,lesson,code,spec,executeLesson);
  if (lesson.lang === "PHP" || lesson.lang === "Ruby") {
    host.replaceChildren();
    return scriptsJob(lesson.lang, code, spec);
  }
  if (lesson.model) return modelJob(host, lesson, code, spec);
  if (lesson.science) return scienceJob(lesson, code, spec);
  const { lang, fixture, view } = lesson;
  let worker,
    frame,
    timer,
    finish,
    onTitle,
    settled = false;
  host.replaceChildren();
  const receive = (e) => {
    if (frame && frame.contentWindow === e.source && typeof e.data?.titleUpdate === "string")
      onTitle?.(e.data.titleUpdate);
    if (frame && frame.contentWindow === e.source && typeof e.data?.error === "string") finish(e.data);
  };
  const result = new Promise((resolve) => {
    finish = (data) => {
      if (lang !== "React" || data.canceled) window.removeEventListener("message", receive);
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker?.terminate();
      resolve(data);
    };
    const executionLimit = () =>
      setTimeout(
        () => {
          frame?.remove();
          finish({ error: "Time limit reached. Check that each loop can stop." });
        },
        lang === "TypeScript" ? 10000 : 4500,
      );
    if (!code.trim()) return finish({ error: "Write some code in the editor first." });
    if (code.length > 16000) return finish({ error: "Keep this exercise below 16,000 characters." });
    if (view) {
      timer = executionLimit();
      const data = JSON.stringify({ lang, code, fixture, spec }).replace(/</g, "\\u003c");
      frame = document.createElement("iframe");
      frame.title = "Your page";
      if(spec?.cssProbe){
        frame.style.cssText="width:"+spec.width+"px;max-width:none;height:280px;border:none;margin:0";
      }
      frame.sandbox = "allow-scripts";
      window.addEventListener("message", receive);
      frame.srcdoc = framePage(
        "<!doctype html><meta charset=\"utf-8\"><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'"+(spec?.browserLab?.module?" blob:":"")+"; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'\"><style>body{font:16px/1.45 system-ui;margin:16px;color:#15213a;background:#fff}h1,h2,h3,p{margin:0 0 10px}button,input{font:inherit;padding:5px 10px;margin:3px;border:1px solid #a4abc8;border-radius:5px}button{background:#e9edff;cursor:pointer}button:hover{background:#ccd5ff}td,th{padding:5px;border:1px solid #ddd}span{background:#e6edff} .box{background:#eff3fb}</style><body><script>window.PAYLOAD=" +
        data +
        ";\n" +
        ((lang === "React" ? PACK.jsx + ";" : "") + (spec?.studioFrame?.engine==="plotly"?PACK.plotly+";\n":"") + (spec?.studioFrame?PACK.studioFrame+";":"") + PACK.frame).replace(/<\/script/gi, "<\\/script") +
        "<\/script>");
      host.append(frame);
      void frame.offsetWidth;
    } else {
      try {
        worker = new Worker(lessonWorkerUrl(lang,spec));
      } catch (error) {
        return finish({ error: error.message });
      }
      timer = setTimeout(
        () => finish({ error: "The code runner took too long to start. Try running again." }),
        15000,
      );
      worker.onerror = (e) => finish({ error: e.message || "The code runner stopped unexpectedly." });
      worker.onmessage = () => {
        if (settled) return;
        clearTimeout(timer);
        worker.onmessage = (e) => finish(e.data);
        timer = executionLimit();
        try {
          worker.postMessage({
            code,
            lang,
            spec,
            poly: lesson.poly,
            toolbox: lesson.toolbox,
            reference: spec === lesson.practice ? lesson.trial : lesson.answer,
            requires: spec === lesson.test ? lesson.requires : null,
          });
        } catch (error) {
          finish({ error: error.message });
        }
      };
    }
  });
  return {
    result,
    set onTitle(fn) {
      onTitle = fn;
    },
    cancel: () => {
      frame?.remove();
      finish({ error: "Canceled", canceled: true });
    },
  };
}
