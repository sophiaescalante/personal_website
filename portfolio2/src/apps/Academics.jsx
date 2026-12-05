import { PROJECTS, SCHOOL, CAMPUS } from "../data";

function Projects() {
  return (
    <div className="grid-2">
      {PROJECTS.map((p, i) => (
        <article key={p.name} className="card project" style={{ "--rot": `${[-0.6, 0.5, 0.4, -0.5][i % 4]}deg` }}>
          <div className="project-top">
            <span className={`status mono status--${p.status}`}>{p.status === "done" ? "✓ shipped" : "⚙ building"}</span>
          </div>
          <h2 className="h3">{p.name}</h2>
          <p className="project-tag">{p.tagline}</p>
          <p className="muted">{p.description}</p>
          <div className="chips">
            {p.tags.map((t) => (
              <span key={t} className="chip chip--small">
                {t}
              </span>
            ))}
          </div>
          {p.link && (
            <a className="btn btn--small" href={p.link} target="_blank" rel="noreferrer">
              take a look →
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

function Classes() {
  return (
    <div className="stack">
      <div className="card school pat-gingham-soft">
        <div className="school-seal" aria-hidden="true">
          🎓
        </div>
        <div>
          <h2 className="h3">{SCHOOL.school}</h2>
          <p className="job-org">{SCHOOL.degree}</p>
          <p className="muted">{SCHOOL.minor}</p>
          <span className="chip mono">{SCHOOL.dates}</span>
        </div>
      </div>
      <div className="split">
        <div className="card notebook">
          <h2 className="h3">This semester</h2>
          <ul className="checklist">
            {SCHOOL.thisSemester.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2 className="h3">Coursework I've loved</h2>
          <div className="chips">
            {SCHOOL.coursework.map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="card postcard-big tint-sky">
        <span className="stamp stamp--pink" aria-hidden="true">
          🏰
        </span>
        <p className="kicker mono">STUDY ABROAD</p>
        <h2 className="h3">{SCHOOL.abroad.school}</h2>
        <p className="job-org">{SCHOOL.abroad.dates}</p>
        <p className="muted">{SCHOOL.abroad.note}</p>
      </div>
    </div>
  );
}

function Campus() {
  return (
    <div className="grid-3">
      {CAMPUS.map((c) => (
        <article key={c.org} className={`card tint-${c.tint}`}>
          <p className="kicker mono">{c.dates}</p>
          <h2 className="h3">{c.role}</h2>
          <p className="job-org">{c.org}</p>
          <p className="muted">{c.blurb}</p>
        </article>
      ))}
    </div>
  );
}

export default function Academics({ tab }) {
  return (
    <div className="tabpanel" key={tab}>
      {tab === "projects" && <Projects />}
      {tab === "classes" && <Classes />}
      {tab === "campus" && <Campus />}
    </div>
  );
}
