import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { blank, catalog, type Family } from "./catalog";
import { Home } from "./Home";
import { Check } from "./Check";
import "./screen.css";

function App() {
  const [family, setFamily] = useState<Family>();
  const [offline, setOffline] = useState(!navigator.onLine);
  useEffect(() => {
    const connection = () => setOffline(!navigator.onLine);
    const clear = () => setFamily(undefined);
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
    setFamily(next);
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
        SchemeSahayak
      </div>
      {family ? <button onClick={() => navigate()}>Next family</button> : <span className="private">Private on this device</span>}
    </div></header>
    <main className="wrap" tabIndex={-1}>
      {offline && <p role="status">Offline. You can keep checking here. Source links need internet.</p>}
      {!catalog.success || !catalog.data.length
        ? <div role="alert"><h1>Schemes unavailable</h1><p>Reload to try again. No results can be shown.</p></div>
        : family ? <Check initial={family} schemes={catalog.data} />
        : <Home size={catalog.data.length} start={sample => navigate(sample ?? blank)} />}
    </main>
    <footer className="wrap"><span>Answers stay in memory. Next family clears them.</span>
      <span>This is not an official government service.</span></footer>
  </>;
}

createRoot(document.getElementById("root")!).render(<App />);
