import { z } from "zod";

const publishedOnly = z.tuple([z.strictObject({ id: z.literal("public-check") })]);

export function checkRows(rows: unknown) {
  if (Array.isArray(rows) && rows.length === 0) return "empty";
  return publishedOnly.safeParse(rows).success ? "passed" : "failed";
}

export async function probe() {
  if (!navigator.onLine) return "offline";
  const endpoint = import.meta.env.PUBLIC_ENDPOINT;
  const key = import.meta.env.PUBLIC_KEY;
  if (!endpoint || !key) return "local";
  try {
    const { createClient } = await import("@aws-amplifygen3/backend-client-js");
    const client = createClient(endpoint, key);
    // No filter. The server must hide the draft without help from the UI.
    const { data, error } = await client.from("access_probe").select("id");
    return error ? "failed" : checkRows(data);
  } catch {
    return "failed";
  }
}
