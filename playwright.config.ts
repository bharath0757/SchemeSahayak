import { defineConfig } from "@playwright/test";

const url = process.env.PREVIEW_URL;
export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL: url ?? "http://127.0.0.1:4173" },
  webServer: url ? undefined : {
    command: "npm run preview -- --host 127.0.0.1 --strictPort",
    port: 4173,
  },
});
