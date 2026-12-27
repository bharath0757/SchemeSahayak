import { useOfflineFiles } from "./useOfflineFiles";
import { LanguageProvider, LanguageSwitch, useMessages } from "../i18n/language";
import "@fontsource/noto-sans-telugu/telugu-400.css";
import { Reports } from "../features/rule-reports/Reports";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { hasCurrentGuide } from "../features/guides/Guide";
import { examples, blank, type Family } from "./catalog";
import { SchemeRules } from "./SchemeRules";
import { Home } from "./Home";
import { Check } from "./Check";
import { bundled, readCache, refresh, type Release } from "../services/catalog";
import "./screen.css";

function App() {
  const t = useMessages();
  const [session, reset] = useState(0);
  const [rules, setRules] = useState(false);
  const [family, setFamily] = useState<{ input: Family; catalog: Release }>();
  const [checked, setChecked] = useState(false);
  const [catalog, setCatalog] = useState(bundled);
  const files = useOfflineFiles();
  const [cacheRead, setCacheRead] = useState(false);
  const current = family?.catalog ?? catalog;
  const complete = examples.success && current.schemes.length > 0 && current.schemes.every(hasCurrentGuide);
  const installed = cacheRead && complete && files.ready === true;
  useEffect(() => {
    let active = true;
    void readCache().then(async local => {
      if (!active) return;
      setCatalog(local);
      setCacheRead(true);
      // Let the first interactive screen settle before loading the optional SDK.
      if ("requestIdleCallback" in window) {
        await new Promise<void>(resolve => window.requestIdleCallback(() => resolve(), { timeout: 1000 }));
      }
      if (!active) return;
      const latest = await refresh(local, () => { if (active) setChecked(true); });
      if (active) setCatalog(latest);
    });
    return () => { active = false; };
  }, []);
  const [offline, setOffline] = useState(!navigator.onLine);
  useEffect(() => {
    const connection = () => setOffline(!navigator.onLine);
    const clear = () => { setFamily(undefined); reset(n => n + 1); };
    window.addEventListener("online", connection);
    window.addEventListener("offline", connection);
    window.addEventListener("pagehide", clear);
    return () => {
      window.removeEventListener("online", connection);
      window.removeEventListener("offline", connection);
      window.removeEventListener("pagehide", clear);
    };
  }, []);
  function navigate(next?: Family) {
    setRules(false);
    setFamily(next ? { input: next, catalog } : undefined);
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus();
  }
  return <>
    <header><div className="wrap bar">
      <div className="brand">
        <svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect width="36" height="36" rx="11" fill="#07594b"/>
          <path d="M8 17L18 8L28 17M11 17V27H25V17" stroke="white" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round"/>
          <path d="M14 19L17 22L23 15" stroke="#f7c75b" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
        {t.brand}
      </div>
      <LanguageSwitch />
      {family ? <button onClick={() => navigate()}>{t.next}</button> : null}
    </div></header>
    <main className="wrap" tabIndex={-1}>
      {offline && <p className="connection" role="status">{t.offline}</p>}
      {!catalog.schemes.length
        ? <div role="alert"><h1>{t.unavailable}</h1><p>{t.reload}</p></div>
        : rules ? <SchemeRules release={catalog} downloaded={catalog !== bundled} back={() => navigate()} />
        : family ? <Check initial={family.input} schemes={family.catalog.schemes} />
        : <>
            <Home checked={checked && !offline} key={session} schemes={catalog.schemes} rules={() => {
              setRules(true);
              window.scrollTo(0, 0);
              document.querySelector("main")?.focus();
            }} start={sample => navigate(sample ?? blank)} />
            <Reports schemes={catalog.schemes} offline={offline} />
          </>}
    </main>
    <footer className="wrap">
      <div className="offline-status">
        <div aria-live="polite" aria-atomic="true">
          <span className={installed ? "offline-ready" : ""}>
            {!cacheRead || files.ready === undefined ? t.loadingStatus : !files.ready ? t.waitingOffline :
              installed ? t.readyOffline : t.offlineMismatch}
          </span>
          {" · "}{current === bundled ? t.bundled : t.updated} · v{current.revision}
          {files.waiting && <p>{t.updateWaiting}</p>}
        </div>
        <p>{t.offlineScope}</p>
        {files.ready === false && !offline &&
          <button onClick={files.retry}>{t.repairFiles}</button>}
      </div>
      <span>{t.memory}</span>
      {(family || rules) && <span>{t.independent}</span>}</footer>
  </>;
}

createRoot(document.getElementById("root")!).render(<LanguageProvider><App /></LanguageProvider>);
