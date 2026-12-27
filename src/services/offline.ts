import { z } from "zod";

// This page's manifest, never a filename list obtained from a different release.
const revision = z.string().regex(/^[0-9a-f]{64}$/);
const path = z.string().regex(/^(?:assets\/[A-Za-z0-9_.-]+\.(?:js|css|woff2?|svg)|registerSW\.js|village\.svg)$/);
const list = z.array(z.tuple([path,revision])).min(1).max(128);
type File = [string,string];

function expectedFiles(): File[] {
  const tag = document.querySelector<HTMLMetaElement>('meta[name="offline-files"]');
  if (!tag || tag.content.length > 32768) throw Error();
  const data: unknown = JSON.parse(atob(tag.content));
  return [["index.html",revision.parse(tag.dataset.revision)],...list.parse(data)];
}

function key([file,hash]: File) {
  return new URL("/"+file+"?__WB_REVISION__="+hash,location.origin).href;
}

async function correct([file,hash]: File, response?: Response) {
  if (!response || response.status !== 200) return false;
  let bytes = await response.arrayBuffer();
  if (file === "index.html") {
    const html = new TextDecoder().decode(bytes);
    const attr = ' data-revision="'+hash+'"';
    if (!html.includes(attr)) return false;
    bytes = new TextEncoder().encode(html.replace(attr,"")).buffer;
  }
  const sum = await crypto.subtle.digest("SHA-256",bytes);
  return Array.from(new Uint8Array(sum), b => b.toString(16).padStart(2,"0")).join("") === hash;
}

async function missing(cache: Cache, files: File[]) {
  const checked = await Promise.all(files.map(async file =>
    await correct(file,await cache.match(key(file))) ? null : file));
  return checked.filter(file => file !== null);
}

// Repairs are explicit, same-origin and limited to the static build manifest.
// The query bypasses Workbox's precache route. A newer file or an HTML fallback
// cannot replace this version. Do not delete a working cache to fix a single file.
export async function verifyOffline(repair: boolean, signal: AbortSignal) {
  if (!navigator.serviceWorker?.controller || !window.caches) return false;
  const name = (await caches.keys()).find(n => n.startsWith("workbox-precache") && n.endsWith(location.origin+"/"));
  if (!name) return false;
  const cache = await caches.open(name);
  const files = expectedFiles();
  const absent = await missing(cache,files);
  if (!absent.length) return true;
  if (!repair || !navigator.onLine) return false;
  for (const file of absent) {
    const response = await fetch("/"+file[0]+"?offline-repair=1", {
      cache:"no-store",credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",signal,
    });
    if (!await correct(file,response.clone()) || signal.aborted) return false;
    await cache.put(key(file),response);
  }
  return (await missing(cache,files)).length === 0;
}
