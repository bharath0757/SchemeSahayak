import type { MemberCheck } from "./family.ts";
import type { Scheme } from "./schema.ts";

type Action = {
  kind: "check" | "collect" | "visit";
  item?: string;
  office: Scheme["office"];
  nearest: { gap: number; limit: number } | null;
  applications: { member: number; scheme: Scheme }[];
};

// Each application is a distinct member/scheme pair. A shared document is
// reusable only for the same person. Consent forms are application-specific.
export function priorities(checks: MemberCheck[]) {
  const actions = new Map<string, Action>();
  for (const { number, results } of checks) {
    for (const { status, scheme, checklist, entryDistance } of results) {
      if (status !== "Likely eligible") continue;
      const pending = checklist.filter(row => row.state !== "ready");
      function include(key: string, kind: Action["kind"], item?: string) {
        const action: Action = actions.get(key) ?? {
          kind, item, office:scheme.office, nearest:null, applications:[],
        };
        if (action.applications.some(a => a.member === number && a.scheme.id === scheme.id)) return;
        action.applications.push({member:number, scheme});
        if (entryDistance && (!action.nearest || entryDistance.gap < action.nearest.gap))
          action.nearest = entryDistance;
        actions.set(key,action);
      }
      if (!pending.length) include(JSON.stringify(["visit",scheme.office]), "visit");
      for (const { item, state } of pending) {
        include(JSON.stringify([number,item.id,item.label,item.aboveTurnover,state,
          item.id.endsWith("Form") ? scheme.id : null]),
          state === "missing" ? "collect" : "check", item.label);
      }
    }
  }
  return [...actions.values()].sort((a,b) => b.applications.length - a.applications.length ||
    (a.nearest?.gap ?? Infinity) - (b.nearest?.gap ?? Infinity));
}
