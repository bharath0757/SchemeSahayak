import { useEffect, useRef, useState } from "react";
import { decodeSheet } from "../../domain/continuation";
import type { Scheme } from "../../domain/schema";
import { locale, translate, useMessages } from "../../i18n/language";

function Camera({ finish, denied }: { finish: (s: string) => void; denied: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const t = useMessages();
  const callbacks = useRef({finish,denied});
  useEffect(() => { callbacks.current = {finish,denied}; });
  useEffect(() => {
    const el = video.current!;
    let active = true;
    let timer = 0;
    let stream: MediaStream | undefined;
    function stop() {
      active = false;
      clearTimeout(timer);
      stream?.getTracks().forEach(track => track.stop());
      el.srcObject = null;
    }
    function fail() {
      if (!active) return;
      stop();
      callbacks.current.denied();
    }
    function background() { if (document.hidden) fail(); }
    async function start() {
      const {decodeFrame} = await import("./reader");
      if (!active) return;
      stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});
      if (!active) return stop();
      el.srcObject = stream;
      await el.play();
      function scan() {
        if (!active) return;
        try {
          const data = decodeFrame(el);
          if (data !== null) {
            stop();
            callbacks.current.finish(data);
          } else timer = window.setTimeout(scan,350);
        } catch { fail(); }
      }
      scan();
    }
    void start().catch(fail);
    document.addEventListener("visibilitychange",background);
    return () => { stop(); document.removeEventListener("visibilitychange",background); };
  }, []);
  return <><p role="status">{t.continueAim}</p>
    <video ref={video} muted playsInline aria-label={t.continueAim} /></>;
}

export function ContinueVisit({ schemes, checked, clear, start }: {
  schemes: Scheme[]; checked: boolean; clear: () => void; start: () => void;
}) {
  const t = useMessages();
  const [raw,setRaw] = useState("");
  const [mode,setMode] = useState<"ready"|"camera"|"image"|"denied"|"bad">("ready");
  const file = useRef<HTMLInputElement>(null);
  const restored = raw ? decodeSheet(raw, schemes) : null;
  function finish(code: string | null) {
    if (!code || !decodeSheet(code, schemes)) {
      setMode("bad");
      return;
    }
    setRaw(code);
    setMode("ready");
    document.querySelector("main")?.focus();
    window.scrollTo(0,0);
  }
  async function read(image: File) {
    setMode("image");
    try {
      const {readImage} = await import("./reader");
      finish(await readImage(image));
    } catch { setMode("bad"); }
  }
  if (!restored) return <div className="scanner">
    <p>{t.continueIntro}</p>
    <p className="caution">{t.continuePrivacy}</p>
    {mode === "camera" ? <>
      <Camera finish={finish} denied={() => setMode("denied")} />
      <button onClick={() => setMode("ready")}>{t.continueStop}</button>
    </> : <>
      <button className="primary" disabled={mode==="image"} onClick={() => setMode("camera")}>{t.continueCamera}</button>
      <button disabled={mode==="image"} onClick={() => file.current?.click()}>{t.continueImage}</button>
      <input type="file" hidden ref={file} accept="image/png,image/jpeg" aria-label={t.continueImage}
        onChange={event => {
          const image = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          if (image) void read(image);
        }} />
      {mode==="image" && <p role="status">{t.wait}</p>}
      {mode==="denied" && <p role="alert">{t.continueDenied}</p>}
      {(mode==="bad" || raw) && <p role="alert">{t.continueBad}</p>}
    </>}
  </div>;
  return <div className="scanner">
    <h2>{t.continueRestored}</h2>
    <p>{t.continueNote}</p>
    <p role="status" className="caution">{checked ? t.continueChecked : t.continueLocal}</p>
    {restored.members.map(member => {
      const applications = restored.applications.filter(a => a.number === member);
      return <section key={member}>
        <h2>{t.member} {member}</h2>
        {!applications.length && <p>{t.continueEmpty}</p>}
        {applications.map(({scheme,version,changed,documents}) => <div key={scheme.id}>
          <h3>{scheme.names[locale(t)]}</h3>
          <p className={changed ? "caution" : ""}>{changed ? t.continueChanged : t.continueSame}
            {" · v"}{version}{changed && " → v"+scheme.version}</p>
          {documents.length ? <fieldset><legend>{t.continuePending}</legend>
            {documents.map(d => <label key={d.id}><input type="checkbox" autoComplete="off" />{translate(t,d.label)}</label>)}
          </fieldset> : <p>{t.continueDone}</p>}
        </div>)}
      </section>;
    })}
    <button className="primary" onClick={start}>{t.continueNew}</button>
    <button onClick={() => setRaw("")}>{t.continueAgain}</button>
    <button onClick={clear}>{t.next}</button>
  </div>;
}
