import { useEffect, useState } from "react";
import "./GitRepoXLoader.css";

const MIN_MS = 2600; // minimum cinematic display time
const MAX_MS = 2600; // hard cap so visitors are never held up
const EXIT_MS = 750; // must match --grx-exit in the CSS

const STATUS = ["Indexing repository graph", "Mapping architecture", "Scoring code quality", "Systems ready"];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function GitRepoXLoader() {
  const [phase, setPhase] = useState("show"); // show -> exit -> done
  const [step, setStep] = useState(0);
  const reduced = prefersReduced();

  useEffect(() => {
    const start = performance.now();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const min = reduced ? 700 : MIN_MS;
    const loaded = new Promise((res) => {
      if (document.readyState === "complete") res();
      else window.addEventListener("load", res, { once: true });
    });
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const cap = new Promise((res) => setTimeout(res, MAX_MS));

    let exitTimer, doneTimer;
    Promise.race([Promise.all([loaded, fonts]), cap]).then(() => {
      const wait = Math.max(0, min - (performance.now() - start));
      exitTimer = setTimeout(() => {
        setPhase("exit");
        doneTimer = setTimeout(() => {
          document.documentElement.style.overflow = prevOverflow;
          setPhase("done");
        }, EXIT_MS);
      }, wait);
    });

    const ticker = reduced ? null : setInterval(() => setStep((s) => Math.min(s + 1, STATUS.length - 1)), 480);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      clearInterval(ticker);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [reduced]);

  if (phase === "done") return null;

  return (
    <div
      className={`grx-ld ${phase === "exit" ? "grx-ld--exit" : ""} ${reduced ? "grx-ld--reduced" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading GitRepoX"
    >
      <div className="grx-ld__ambient" />
      <div className="grx-ld__grid" />
      <div className="grx-ld__vignette" />

      <div className="grx-ld__particles" aria-hidden="true">
       {Array.from({ length: 14 }).map((_, i) => (
  <span
    key={i}
    style={{
      "--i": i,
      "--duration": `${2.4 + (i % 5) * 0.35}s`,
      "--delay": `${(i % 7) * 0.22}s`,
    }}
  />
))}
      </div>

      <div className="grx-ld__stage">
        <div className="grx-ld__logoWrap">
          <div className="grx-ld__halo" />
          <div className="grx-ld__ring" />
          <div className="grx-ld__logoClip">
            <img className="grx-ld__logo" src="/gitrepox-logoo.png" alt="GitRepoX" width="112" height="112" decoding="async" />
            <div className="grx-ld__scan" />
          </div>
        </div>

        <h1 className="grx-ld__word" aria-label="GitRepoX">
          {"GitRepo".split("").map((c, i) => (
            <span key={i} style={{ "--d": `${0.95 + i * 0.045}s` }} aria-hidden="true">{c}</span>
          ))}
          <span className="grx-ld__x" style={{ "--d": "1.3s" }} aria-hidden="true">X</span>
        </h1>

        <div className="grx-ld__meta">
          <div className="grx-ld__bar"><i /></div>
          <p className="grx-ld__status" key={step}>
            <b>&gt;</b> {STATUS[step]}
          </p>
        </div>
      </div>
    </div>
  );
}