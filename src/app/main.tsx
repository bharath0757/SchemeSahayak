import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { probe } from "../services/probe";
import "./screen.css";

const messages = {
  loading: "Checking public access…",
  local: "No backend configured. Public access is untested.",
  offline: "Offline. Reconnect to test public access.",
  empty: "No published test row returned.",
  failed: "Could not verify public access. Please retry.",
  passed: "Only the published test row was returned.",
};

function App() {
  const [status, setStatus] = useState<keyof typeof messages>("loading");
  const [attempt, retry] = useState(0);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      active = false;
      setStatus("failed");
    }, 12000);
    void probe().then((result) => {
      if (active) setStatus(result);
      clearTimeout(timer);
    });
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [attempt]);

  return (
    <main>
      <header><strong>SchemeSahayak</strong><span>Volunteer preview</span></header>
      <h1>Can visitors read public data?</h1>
      <p>This preview checks access to a test table. It does not assess eligibility or collect family details.</p>
      <section aria-label="Data API check">
        <h2>Public access test</h2>
        <p role="status">{messages[status]}</p>
        <button disabled={status === "loading"} onClick={() => {
          setStatus("loading");
          retry(attempt + 1);
        }}>Check again</button>
      </section>
      <footer>This is not an official government service.</footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
