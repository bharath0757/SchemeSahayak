import { loadCatalog } from "./catalog.ts";

const catalog = loadCatalog();
for (const scheme of catalog) console.log(scheme.id, scheme.status, scheme.version);
console.log("Validated schemes:", catalog.length);
