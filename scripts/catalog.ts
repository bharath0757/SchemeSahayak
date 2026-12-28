import { readdirSync, readFileSync } from "node:fs";
import { catalogSchema, schemeSchema } from "../src/domain/schema.ts";

export const bundledRevision = 3;

export function loadCatalog() {
  const dir = new URL("../data/schemes/", import.meta.url);
  const files = readdirSync(dir).filter(name => name.endsWith(".json")).sort();
  const today = new Date().toISOString().slice(0, 10);
  return catalogSchema.parse(files.map(name => {
    const record = schemeSchema.parse(JSON.parse(readFileSync(new URL(name, dir), "utf8")));
    if (name !== record.id + ".json") throw new Error("Wrong filename: " + name);
    if (record.lastChecked && record.lastChecked > today) throw new Error("Future date: " + name);
    return record;
  }));
}
