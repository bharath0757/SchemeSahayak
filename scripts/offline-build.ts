import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";

function digest(bytes: Buffer | string) {
  return createHash("sha256").update(bytes).digest();
}

// Build the checks from the actual output graph. A newly split dependency
// must not silently disappear from the offline bundle.
export function offlineBuild() {
  const scripts = new Set<string>();
  let output = "dist";
  const plugin: Plugin = {
    name: "check-offline-dependencies",
    apply: "build",
    configResolved(config) { output = config.build.outDir; },
    generateBundle(_, bundle) {
      function include(name: string) {
        const chunk = bundle[name];
        if (!chunk || chunk.type !== "chunk" || scripts.has(name)) return;
        scripts.add(name);
        for (const child of chunk.imports) include(child);
      }
      for (const chunk of Object.values(bundle)) {
        if (chunk.type === "chunk" && (chunk.isEntry ||
          /^assets\/(te|ActionSheet|VisitPlanner|reader)-/.test(chunk.fileName))) include(chunk.fileName);
      }
      for (const part of ["src/generated/snapshot.json","data/test-profiles/families.json","data/guides.json","data/drafts/ntr-bharosa-oap.json"]) {
        const included = [...scripts].some(name => {
          const chunk = bundle[name];
          return chunk?.type === "chunk" && chunk.moduleIds.some(id => id.replaceAll("\\","/").endsWith(part));
        });
        if (!included) throw Error("Missing offline data: " + part);
      }
    },
  };

  // Bind the page to exactly the revisions that its service worker installs.
  // A failed update can leave files from two releases in one Workbox cache.
  async function stamp<T extends { url: string; revision?: string | null }>(entries: T[]) {
    const names = new Set(entries.map(e => e.url));
    for (const name of [...scripts, "index.html","registerSW.js"]) {
      if (!names.has(name)) throw Error("Missing from precache: " + name);
    }
    for (const prefix of ["te-", "ActionSheet-", "VisitPlanner-", "reader-", "Priorities-",
      "noto-sans-latin-", "noto-sans-telugu-"]) {
      const suffix = prefix.startsWith("noto-") ? ".woff2" : ".js";
      if (![...names].some(n => n.startsWith("assets/"+prefix) && n.endsWith(suffix)))
        throw Error("Missing offline asset: " + prefix);
    }
    const files: [string,string][] = [];
    const manifest = entries.map(entry => {
      if (entry.url === "index.html" || entry.url === "icon.svg" ||
          entry.url.endsWith(".webmanifest")) return entry;
      const hash = digest(readFileSync(join(output,entry.url)));
      const revision = hash.toString("hex");
      files.push([entry.url,revision]);
      return {...entry,revision,integrity:"sha256-"+hash.toString("base64")};
    });
    const path = join(output,"index.html");
    const html = readFileSync(path,"utf8");
    const list = Buffer.from(JSON.stringify(files)).toString("base64");
    // Compute the revision before setting its own attribute.
    const tag = '<meta name="offline-files" content="'+list+'"';
    const template = html.replace("</head>",tag+"></head>");
    if (template === html) throw Error("Missing app head");
    const revision = digest(template).toString("hex");
    const page = template.replace(tag,tag+' data-revision="'+revision+'"');
    writeFileSync(path,page);
    return {manifest:manifest.map(e => e.url === "index.html"
      ? {...e,revision,integrity:"sha256-"+digest(page).toString("base64")} : e),warnings:[]};
  }
  return {plugin,stamp};
}
