import { gunzipSync, strFromU8 } from "fflate";

export function decodeBytes(encoded) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(encoded);
  const source = atob(encoded),
    bytes = new Uint8Array(source.length);
  for (let i = 0; i < bytes.length; i++) bytes[i] = source.charCodeAt(i);
  return bytes;
}

// Expand worker source on first use. Keep the same PACK interface for every runner.
export function installSources(pack) {
  for (const node of document.querySelectorAll("script[data-source]")) {
    const name = node.dataset.source;
    Object.defineProperty(pack, name, {
      configurable: true,
      get() {
        const source = strFromU8(gunzipSync(decodeBytes(node.textContent)));
        node.remove();
        Object.defineProperty(pack, name, { value: source });
        return source;
      },
    });
  }
}

// The standalone browser edition embeds all data. Desktop builds read only
// fixed, local packs from the installation, never a path supplied by a lesson.
export function readLab(group) {
  if (!["core", "science", "ml", "solar", "studio", "PHP", "Ruby"].includes(group)) throw Error("Unknown lab");
  if(window.QUEST_CHUNKS){
    return Promise.all(window.QUEST_CHUNKS[group].map(async path=>{
      const res=await fetch(path);
      if(!res.ok)throw Error("Cannot load "+group+" lab");
      return res.arrayBuffer();
    })).then(parts=>new Blob(parts).text()).then(JSON.parse);
  }
  if (!window.QUEST_LABS) {
    const nodes = document.querySelectorAll('script[data-lab="' + group + '"]');
    if (!nodes.length) throw Error("Missing offline lab data for " + group);
    return Object.fromEntries([...nodes].map((node) => [node.dataset.file, node.textContent]));
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = window.QUEST_LABS + group + ".js";
    script.onload = script.onerror = () => {
      const data = script.labData;
      script.remove();
      if (data) resolve(data);
      else
        reject(Error("Cannot open the local " + group + " lab. Keep the extracted game folder together."));
    };
    document.head.append(script);
  });
}
