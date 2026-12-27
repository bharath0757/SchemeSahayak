import { useEffect, useState } from "react";

// A worker can remain active even after a browser evicts one of its files.
async function cached() {
  const names = await caches.keys();
  const name = names.find(key => key.startsWith("workbox-precache") && key.endsWith(location.origin + "/"));
  if (!name) return false;
  const keys = (await (await caches.open(name)).keys()).map(r => new URL(r.url).pathname);
  const entry = document.querySelector<HTMLScriptElement>('script[type="module"][src]');
  return !!entry && keys.includes(new URL(entry.src).pathname) && keys.includes("/index.html") &&
    ["index-", "ActionSheet-", "VisitPlanner-"].every(prefix =>
      keys.some(k => k.startsWith("/assets/" + prefix) && k.endsWith(".css"))) &&
    ["reader-", "Priorities-", "te-", "ActionSheet-", "VisitPlanner-"].every(prefix =>
      keys.some(k => k.startsWith("/assets/" + prefix) && k.endsWith(".js"))) &&
    ["noto-sans-latin-", "noto-sans-telugu-"].every(prefix =>
      keys.some(k => k.startsWith("/assets/" + prefix) && k.endsWith(".woff2")));
}

export function useOfflineFiles() {
  const [ready, setReady] = useState<boolean>();
  useEffect(() => {
    let current = true;
    const update = (ok: boolean) => { if (current) setReady(ok); };
    const timeout = window.setTimeout(() => update(false), 12000);
    function check() {
      if (!navigator.serviceWorker || !window.caches) return update(false);
      void navigator.serviceWorker.ready.then(cached).then(ok => {
        clearTimeout(timeout);
        update(ok);
      }).catch(() => update(false));
    }
    check();
    window.addEventListener("offline", check);
    window.addEventListener("pageshow", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      current = false;
      clearTimeout(timeout);
      window.removeEventListener("offline", check);
      window.removeEventListener("pageshow", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
  return ready;
}
