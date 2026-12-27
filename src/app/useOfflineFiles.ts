import { useCallback, useEffect, useRef, useState } from "react";
import { verifyOffline } from "../services/offline";

export function useOfflineFiles() {
  const [ready, setReady] = useState<boolean>();
  const [waiting,setWaiting] = useState(false);
  const [attempt,setAttempt] = useState(0);
  const pending = useRef(false);
  const retry = useCallback(() => {
    pending.current = true;
    setAttempt(n => n+1);
  },[]);
  useEffect(() => {
    const worker = navigator.serviceWorker;
    if (!worker || !window.caches) {
      setReady(false);
      return;
    }
    let active = true;
    let current: AbortController | undefined;
    let timeout: number;
    let registration: ServiceWorkerRegistration | undefined;
    let installing: ServiceWorker | null = null;
    const repair = pending.current;
    let allowRepair = repair;
    pending.current = false;

    function check() {
      if (!active) return;
      clearTimeout(timeout);
      current?.abort();
      const request = new AbortController();
      current = request;
      setReady(undefined);
      timeout = window.setTimeout(() => {
        request.abort();
        setReady(false);
      },12000);
      if (!worker.controller) return;
      const repairNow = allowRepair;
      allowRepair = false;
      void verifyOffline(repairNow,request.signal).catch(() => false).then(ok => {
        if (!active || request.signal.aborted) return;
        clearTimeout(timeout);
        setReady(ok);
      });
    }
    function changed() {
      if (!active) return;
      setWaiting(!!registration?.waiting || (installing?.state === "installed" && !!worker.controller));
      if (installing?.state === "redundant" && !worker.controller) setReady(false);
    }
    function updateFound() {
      installing?.removeEventListener("statechange",changed);
      installing = registration?.installing ?? null;
      installing?.addEventListener("statechange",changed);
      changed();
    }
    function observe(reg: ServiceWorkerRegistration | undefined) {
      if (!active || !reg) return;
      registration?.removeEventListener("updatefound",updateFound);
      registration = reg;
      registration.addEventListener("updatefound",updateFound);
      updateFound();
    }
    function visible() { if (!document.hidden) check(); }
    check();
    void worker.getRegistration().then(observe).catch(() => {});
    void worker.ready.then(observe).catch(() => {});
    if (repair && navigator.onLine) {
      void worker.getRegistration().then(async reg => {
        if (!reg) return worker.register("/sw.js",{scope:"/"});
        await reg.update();
        return reg;
      }).then(observe).catch(() => {
          if (active && !worker.controller) setReady(false);
        });
    }
    worker.addEventListener("controllerchange",check);
    window.addEventListener("vite:preloadError",check);
    window.addEventListener("online",check);
    window.addEventListener("offline",check);
    window.addEventListener("pageshow",check);
    document.addEventListener("visibilitychange",visible);
    return () => {
      active = false;
      clearTimeout(timeout);
      current?.abort();
      registration?.removeEventListener("updatefound",updateFound);
      installing?.removeEventListener("statechange",changed);
      worker.removeEventListener("controllerchange",check);
      window.removeEventListener("vite:preloadError",check);
      window.removeEventListener("online",check);
      window.removeEventListener("offline",check);
      window.removeEventListener("pageshow",check);
      document.removeEventListener("visibilitychange",visible);
    };
  },[attempt]);
  return { ready, waiting, retry };
}
