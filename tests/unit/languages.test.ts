import { expect, test } from "vitest";
import { loadCatalog } from "../../scripts/catalog.ts";
import samples from "../../data/test-profiles/families.json";
import { en } from "../../src/i18n/en";
import { te } from "../../src/i18n/te";
import { translate } from "../../src/i18n/language";

const placeholders = (s: string) => s.match(/\{\w+\}/g)?.sort() ?? [];
const telugu = /[\u0C00-\u0C7F]/;

function compare(source: object, target: object) {
  for (const [key, value] of Object.entries(source)) {
    const draft: unknown = Reflect.get(target, key);
    if (typeof value === "string") {
      expect(draft, key).toBeTypeOf("string");
      expect(draft, key).toMatch(telugu);
      expect(placeholders(String(draft)), key).toEqual(placeholders(value));
    } else {
      expect(draft, key).toBeTypeOf("object");
      compare(value, draft as object);
    }
  }
}

test("every English message has Telugu text and matching placeholders", () => {
  compare(en, te);
});

test("all sample and scheme text, including cutoff reasons, has approved Telugu", () => {
  const text = samples.flatMap(s => [s.name, s.hint]);
  for (const s of loadCatalog()) {
    expect(te.catalog[s.names.en]).toEqual(s.names.te);
    text.push(s.names.en, ...s.steps, ...s.documents.map(d => d.label));
    for (const rule of [...s.rules, ...s.exclusions]) {
      text.push(rule.reason);
      if (rule.field === "age" && rule.confirmAtMax) text.push(rule.confirmAtMax);
    }
  }
  for (const key of text) expect(te.catalog[key], key).toMatch(telugu);
  expect(translate(te, "Changed rule")).toBe(te.translationPending + " — Changed rule");
});
