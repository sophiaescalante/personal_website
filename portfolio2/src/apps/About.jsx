import { ABOUT, PROFILE } from "../data";
import MiniSophia from "../components/MiniSophia";

export default function About() {
  return (
    <div className="stack">
      <div className="about-top">
        <figure className="polaroid polaroid--small">
          <img src="/images/meet/celebrate-arms-up.jpg" alt="Sophia celebrating at a powerlifting meet" width="600" height="800" />
          <figcaption>that's me!</figcaption>
          <span className="tape" aria-hidden="true" />
        </figure>
        <div className="card story">
          {ABOUT.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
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
          <div className="connect-big-btns">
            <a className="btn" href={`mailto:${PROFILE.email}`}>
              ✉ {PROFILE.email}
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
