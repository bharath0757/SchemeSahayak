import { readFileSync, writeFileSync } from "node:fs";
import { bundledRevision, loadCatalog } from "./catalog.ts";
import { fingerprint, plan, publication } from "./catalog-release.ts";

const schemes = loadCatalog();
if (process.argv[2] === "--fingerprint") {
  console.log(fingerprint(schemes));
} else {
  if (!/^\d{14}_[a-z0-9_]+\.sql$/.test(plan.migration)) throw Error("Invalid migration name");
  const file = new URL("../migrations/" + plan.migration, import.meta.url);
  const template = readFileSync(file, "utf8");
  if (template.split("\n").some(line => line.trim() && !line.trim().startsWith("--")))
    throw Error("Refusing to overwrite SQL. Create a new pending migration first.");
  writeFileSync(file, publication(schemes, bundledRevision));
  console.log("Prepared", plan.migration);
}
