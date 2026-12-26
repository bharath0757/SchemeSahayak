export const configured = Boolean(import.meta.env.PUBLIC_ENDPOINT && import.meta.env.PUBLIC_KEY);

// Public refreshes and volunteer sessions must never share an authenticated client.
export async function openClient() {
  if (!configured) throw new Error("Backend is not configured");
  const { createClient } = await import("@aws-amplifygen3/backend-client-js");
  return createClient(import.meta.env.PUBLIC_ENDPOINT, import.meta.env.PUBLIC_KEY, {
    auth: { authMode: "token", sessionStore: "memory" },
  });
}
