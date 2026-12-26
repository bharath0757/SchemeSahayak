import { mkdirSync, writeFileSync } from "node:fs";
import { loadCatalog } from "./catalog.ts";

const schemes = loadCatalog();
const directory = new URL("../src/generated/", import.meta.url);
mkdirSync(directory, { recursive: true });
// Increase revision with each reviewed release, including bundled changes.
const snapshot = { revision: 2, schemes };
writeFileSync(new URL("snapshot.json", directory), JSON.stringify(snapshot));
console.log("Bundled", schemes.length, "schemes");
