import { beforeEach, expect, test, vi } from "vitest";
import { readFileSync } from "node:fs";
import { bundled } from "../../src/services/catalog";
import { authenticate, reportSchema } from "../../src/services/reports";

const probe = vi.hoisted(() => ({
  login: vi.fn(), signup: vi.fn(), logout: vi.fn(), insert: vi.fn(), select: vi.fn(),
}));
vi.mock("../../src/services/client", () => ({
  configured: true,
  openClient: async () => ({
    auth: { signIn: { email: probe.login }, signUp: { email: probe.signup }, signOut: probe.logout },
    from: (table: string) => {
      expect(table).toBe("rule_reports");
      return { insert: probe.insert, select: probe.select };
    },
  }),
}));

const login = { email: "volunteer@example.invalid", password: "synthetic fixture only" };
const report = { scheme_id: "apy", rule_key: "age", issue: "unclear" };
beforeEach(() => {
  vi.resetAllMocks();
  probe.login.mockResolvedValue({ data: { session: {} } });
  probe.signup.mockResolvedValue({ data: { session: {} } });
  probe.insert.mockReturnValue({ select: probe.select });
  probe.select.mockResolvedValue({ data: [report] });
});

test("report contains only fixed choices and sign-out ends the session", async () => {
  const session = await authenticate(login, false);
  expect(await session.list()).toEqual([report]);
  expect(await session.submit(report)).toEqual(report);
  expect(probe.insert).toHaveBeenCalledWith(report);
  await session.close();
  expect(probe.logout).toHaveBeenCalledOnce();
});

test("rejects family details, forged ownership and unexpected choices before writes", async () => {
  const session = await authenticate(login, true);
  for (const extra of [{ age: 44 }, { owner_id: "other" }, { body: "details" },
    { scheme_id: "other" }, { rule_key: "annualTurnover" }, { issue: "message" }]) {
    await expect(session.submit({ ...report, ...extra })).rejects.toThrow();
  }
  expect(probe.insert).not.toHaveBeenCalled();
});

test("no session, failed writes and malformed replies never appear successful", async () => {
  probe.login.mockResolvedValueOnce({ data: { session: null } });
  await expect(authenticate(login, false)).rejects.toThrow();
  await expect(authenticate({ ...login, password: "short" }, true)).rejects.toThrow();
  const session = await authenticate(login, false);
  for (const response of [{ error: {} }, { data: [] }, { data: [{ ...report, issue: "outdated" }] }]) {
    probe.select.mockResolvedValueOnce(response);
    await expect(session.submit(report)).rejects.toThrow();
  }
});

test("database allowlist covers all shipped rule pairs", () => {
  const sql = readFileSync("migrations/20261226090000_expand_report_rules.sql", "utf8");
  for (const s of bundled.schemes) {
    const line = sql.split("\n").find(l => l.includes("scheme_id = '" + s.id + "'"));
    for (const r of [...s.rules, ...s.exclusions]) {
      expect(line).toContain("'" + r.field + "'");
      expect(reportSchema.safeParse({ ...report, scheme_id: s.id, rule_key: r.field }).success).toBe(true);
    }
  }
});
