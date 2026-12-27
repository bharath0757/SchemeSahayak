import { draftSchema } from "../src/domain/pension.ts";
import { readFileSync } from "node:fs";
import { guideBook, instructions, matchesGuide } from "../src/domain/guides.ts";
import { en } from "../src/i18n/en.ts";
import { te } from "../src/i18n/te.ts";
import { loadCatalog } from "./catalog.ts";

const catalog = loadCatalog();
for (const scheme of catalog) console.log(scheme.id, scheme.status, scheme.version);
console.log("Validated schemes:", catalog.length);

const book = guideBook.parse(JSON.parse(readFileSync(new URL("../data/guides.json", import.meta.url), "utf8")));
if (Object.keys(book.records).length !== catalog.length) throw new Error("Guide count mismatch");
for (const scheme of catalog) {
  const guide = book.records[scheme.id];
  if (!matchesGuide(scheme, guide)) throw new Error("Update guide for " + scheme.id);
  for (const { text } of instructions(guide)) {
    if (!en.guidance[text]?.trim() || !/[\u0C00-\u0C7F]/.test(te.guidance[text] ?? "")) {
      throw new Error("Missing guide translation for " + text);
    }
  }
}
const today = new Date().toISOString().slice(0, 10);
for (const citation of Object.values(book.sources)) {
  if (citation.lastChecked > today) throw new Error("Future guide review date");
}
console.log("Validated guides:", catalog.length, "Source records:", Object.keys(book.sources).length);

const pension = draftSchema.parse(JSON.parse(readFileSync(
  new URL("../data/drafts/ntr-bharosa-oap.json",import.meta.url),"utf8")));
if (pension.lastChecked > today || Object.values(pension.sources).some(s => s.lastChecked > today))
  throw Error("Future pension review date");
if (catalog.some(s=>s.id===pension.id)) throw Error("Unapproved draft in published catalog");
console.log("Validated local pension draft:",pension.id, pension.status);
