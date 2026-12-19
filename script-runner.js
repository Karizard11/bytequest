import { decodeBytes, readLab } from "./lab-assets";
import { gunzipSync } from "fflate";
const compiled = {};
let url;
async function load(name) {
  const { wasm } = await readLab(name);
  const bytes = gunzipSync(decodeBytes(wasm));
  return { bytes, module: await WebAssembly.compile(bytes) };
}
export function scriptsJob(lang, code, spec) {
  let worker,
    finish,
    closed = false;
  const result = new Promise((resolve) => {
    const timeout = setTimeout(
      () => finish({ error: "Time limit reached. Check where your loop stops." }),
      18000,
    );
    finish = (data) => {
      closed = true;
      clearTimeout(timeout);
      worker?.terminate();
      resolve(data);
    };
    if (!code.trim() || code.length > 16000)
      return finish({ error: "Write between 1 and 16,000 characters." });
    compiled[lang] ??= load(lang).catch((e) => {
      delete compiled[lang];
      throw e;
    });
    compiled[lang]
      .then(({ module, bytes }) => {
        if (closed) return;
        url ??= URL.createObjectURL(new Blob([PACK.scripts], { type: "text/javascript" }));
        worker = new Worker(url);
        worker.onerror = (e) => finish({ error: e.message || "The script stopped. Check your code." });
        worker.onmessage = (e) => finish(e.data);
        try {
          worker.postMessage({ module, lang, code, spec });
        } catch {
          worker.postMessage({ module: bytes, lang, code, spec });
        }
      })
      .catch((e) => finish({ error: String(e) }));
  });
  return { result, cancel: () => finish({ canceled: true }) };
}
