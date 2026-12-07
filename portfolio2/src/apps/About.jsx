import { useEffect, useRef, useState } from "react";
import { ABOUT, PROFILE } from "../data";
import MiniSophia from "../components/MiniSophia";

// Vertical timeline: each stop pops in as it scrolls into view.
function Timeline() {
  const listRef = useRef(null);
  useEffect(() => {
    const items = listRef.current?.querySelectorAll(".tl-item") ?? [];
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.25 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="card timeline-card pat-dots-soft" aria-labelledby="tl-h">
      <h2 id="tl-h" className="h3">
        How I got here
      </h2>
      <ol className="timeline" ref={listRef}>
        {ABOUT.timeline.map((t, i) => (
          <li
            key={t.when + t.title}
            className={`tl-item${t.accent ? " tl-item--accent" : ""}${t.now ? " tl-item--now" : ""}`}
            style={{ "--i": i }}
          >
            <span className="tl-dot" aria-hidden="true">
              {t.accent ? "♡" : ""}
            </span>
            <span className="tl-when mono">{t.when}</span>
            <div className="tl-body">
              <h3 className="tl-title">{t.title}</h3>
              <p>{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function EmailCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // older browsers: select the text so it can be copied by hand
      const r = document.createRange();
      const el = document.getElementById("email-text");
      if (el) {
        r.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="email-copy">
      <span className="mono email-copy-label">email me at</span>
      <span id="email-text" className="email-copy-text mono">
        {PROFILE.email}
      </span>
      <button type="button" className="btn btn--small email-copy-btn" onClick={copy} aria-live="polite">
        {copied ? "copied! ♡" : "copy"}
      </button>
    </div>
  );
}

export default function About() {
  return (
    <div className="stack">
      <div className="about-top">
        <figure className="polaroid polaroid--small">
          <img src="/images/meet/celebrate-arms-up.jpg" alt="Sophia celebrating at a powerlifting meet" width="600" height="800" />
          <figcaption>that's me!</figcaption>
          <span className="tape" aria-hidden="true" />
        </figure>
        <Timeline />
      </div>

      <div className="card facts pat-dots-soft">
        <h2 className="h3">Fun facts</h2>
        <ol className="facts-list">
          {ABOUT.facts.map((f, i) => (
            <li key={f}>
              <span className="facts-n mono">{String(i + 1).padStart(2, "0")}</span>
              {f}
            </li>
          ))}
        </ol>
      </div>

      <section className="connect-big" aria-labelledby="connect-h">
        <MiniSophia pose="wave" className="connect-big-me" />
        <div>
          <h2 id="connect-h" className="connect-big-h">
            let's connect ♡
          </h2>
          <p className="connect-big-p">{PROFILE.lookingFor}</p>
          <EmailCopy />
          <div className="connect-big-btns">
            <a className="btn" href={`mailto:${PROFILE.email}`}>
              ✉ send an email
            </a>
            <a className="btn btn--alt" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              in · LinkedIn
            </a>
            <a className="btn btn--alt" href={PROFILE.resume} target="_blank" rel="noreferrer">
              ↓ résumé
            </a>
            {PROFILE.github && (
              <a className="btn btn--alt" href={PROFILE.github} target="_blank" rel="noreferrer">
                ⌘ GitHub
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
