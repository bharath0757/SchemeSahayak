import { useEffect, useRef, useState } from "react";
import type { Messages } from "../../i18n/en";

function localVoice() {
  try {
    return window.speechSynthesis?.getVoices().find(voice =>
      voice.localService === true && /^te(?:[-_]|$)/i.test(voice.lang));
  } catch {
    return undefined;
  }
}

export function ReadAloud({ lines, t }: { lines: string[]; t: Messages }) {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"idle" | "reading" | "failed">("idle");
  const active = useRef<SpeechSynthesisUtterance | null>(null);

  function stop() {
    if (!active.current) return;
    active.current = null;
    window.speechSynthesis.cancel();
  }

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance) return;
    function refresh() {
      stop();
      setState("idle");
      setEnabled(!!localVoice());
    }
    refresh();
    synth.addEventListener("voiceschanged", refresh);
    window.addEventListener("pagehide", stop);
    return () => {
      synth.removeEventListener("voiceschanged", refresh);
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, []);

  function read(index: number) {
    const line = lines[index];
    if (line === undefined) {
      setState("idle");
      return;
    }
    // Never use the default synthesizer when the local voice disappears.
    const voice = localVoice();
    if (!voice) {
      setEnabled(false);
      return;
    }
    try {
      const utterance = new SpeechSynthesisUtterance(line);
      utterance.lang = voice.lang;
      utterance.voice = voice;
      utterance.onend = () => {
        if (active.current !== utterance) return;
        active.current = null;
        read(index + 1);
      };
      utterance.onerror = () => {
        if (active.current !== utterance) return;
        active.current = null;
        setState("failed");
      };
      setState("reading");
      active.current = utterance;
      window.speechSynthesis.speak(utterance);
    } catch {
      active.current = null;
      setState("failed");
    }
  }

  if (!enabled) return null;
  return <>
    <button onClick={() => {
      if (state === "reading") {
        stop();
        setState("idle");
      } else read(0);
    }}>{state === "reading" ? t.stopSpeaking : t.speak}</button>
    {state === "failed" && <span role="alert">{t.speechFailed}</span>}
  </>;
}
