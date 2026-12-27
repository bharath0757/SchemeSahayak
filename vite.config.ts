import { offlineBuild } from "./scripts/offline-build";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vite";

const offline = offlineBuild();
const endpoint = process.env.AMPLIFY_BACKEND_URL ?? "";
const key = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY ?? "";
if (Boolean(endpoint) !== Boolean(key)) throw new Error("Incomplete backend configuration");

export default defineConfig({
  define: {
    "import.meta.env.PUBLIC_ENDPOINT": JSON.stringify(endpoint),
    "import.meta.env.PUBLIC_KEY": JSON.stringify(key),
  },
  plugins: [offline.plugin, VitePWA({
    injectRegister: "script",
    registerType: "prompt",
    manifest: {
      name: "SchemeSahayak",
      short_name: "SchemeSahayak",
      theme_color: "#07594b",
      background_color: "#FAFBF8",
      display: "standalone",
      start_url: "/",
      icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
    },
    workbox: {
      // Give hashed assets a revision too. Workbox will use cache: "reload"
      // during install instead of revalidating a stale HTTP cache entry.
      dontCacheBustURLsMatching: /^$/,
      manifestTransforms: [offline.stamp],
      // Never cache requests to the Data API or pages on other origins.
      // The checker, visit planner and print view run offline. An unavailable auth or
      // Data API chunk must not block installation of the whole service worker.
      globPatterns: [
        "**/*.{css,html,svg,woff2,woff,webmanifest}",
        "registerSW.js",
        "assets/index-*.js",
        "assets/ActionSheet-*.js",
        "assets/VisitPlanner-*.js",
        "assets/te-*.js",
        "assets/reader-*.js",
        "assets/Priorities-*.js",
        "assets/jsQR-*.js",
      ],
      navigateFallback: "index.html",
      navigateFallbackAllowlist: [/^\/(?:index\.html)?(?:\?.*)?$/],
      clientsClaim: true,
      skipWaiting: false,
    },
  }), {
    name: "restrict-connections",
    transformIndexHtml(html, context) {
      const origin = endpoint ? new URL(endpoint).origin : "";
      const styles = context.server ? " 'unsafe-inline'" : "";
      return html.replace("BACKEND_ORIGIN", origin).replace("DEV_STYLE", styles);
    },
  }],
});
