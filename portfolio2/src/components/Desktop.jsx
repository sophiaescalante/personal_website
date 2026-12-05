import { APPS, PROFILE } from "../data";
import Typewriter from "./Typewriter";
import Connect from "./Connect";
import WindowBar from "./WindowBar";

export default function Desktop() {
  return (
    <main className="desktop">
      <section className="win hello-win">
        <WindowBar title="hello.txt" />
        <div className="hello-body">
          <figure className="polaroid">
            <img src={PROFILE.photo} alt="Sophia smiling on a beach at sunset" width="600" height="800" />
            <figcaption>{PROFILE.photoCaption}</figcaption>
            <span className="tape" aria-hidden="true" />
          </figure>
          <div className="hello-text">
            <p className="kicker mono">✦ welcome to my corner of the internet ✦</p>
            <h1 className="hello-h1">
              Hi, I'm <span className="hl">{PROFILE.shortName}</span>
            </h1>
            <p className="hello-role">
              I'm a <Typewriter words={PROFILE.roles} />
            </p>
            <p className="hello-blurb">{PROFILE.blurb}</p>
            <p className="mono hello-hint">↓ open an app to look around</p>
          </div>
        </div>
      </section>

      <nav className="icons" aria-label="Apps">
        {APPS.map((a, i) => (
          <a key={a.id} href={`#/${a.id}`} className="appicon" style={{ "--i": i }}>
            <img className="appicon-tile" src={a.icon} alt="" width="112" height="112" />
            <span className="appicon-label mono">{a.name}</span>
          </a>
        ))}
      </nav>

      <Connect variant="pill" />
    </main>
  );
}
