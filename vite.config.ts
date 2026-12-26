import { defineConfig } from "vite";

const endpoint = process.env.AMPLIFY_BACKEND_URL ?? "";
const key = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY ?? "";
if (Boolean(endpoint) !== Boolean(key)) throw new Error("Incomplete backend configuration");

export default defineConfig({
  define: {
    "import.meta.env.PUBLIC_ENDPOINT": JSON.stringify(endpoint),
    "import.meta.env.PUBLIC_KEY": JSON.stringify(key),
  },
  plugins: [{
    name: "restrict-connections",
    transformIndexHtml(html, context) {
      const origin = endpoint ? new URL(endpoint).origin : "";
      const styles = context.server ? " 'unsafe-inline'" : "";
      return html.replace("BACKEND_ORIGIN", origin).replace("DEV_STYLE", styles);
    },
  }],
});
