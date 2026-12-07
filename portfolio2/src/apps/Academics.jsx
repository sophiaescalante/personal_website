import { PROJECTS, HACKATHONS, CASE_STUDIES, SCHOOL, CAMPUS } from "../data";

const isGitHub = (url) => url.includes("github.com");

function Projects() {
  return (
    <div className="stack">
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
                {isGitHub(p.link) ? "⌘ on GitHub →" : "take a look →"}
              </a>
            )}
          </article>
        ))}

        <article className="card project hack-card pat-checker-pink" style={{ "--rot": "0.4deg" }}>
          <div className="hack-inner">
            <p className="kicker mono">⚡ HACKATHONS</p>
            <ul className="hack-list">
              {HACKATHONS.map((h) => (
                <li key={h.name}>
                  <div className="hack-head">
                    <h3 className="h4">{h.name}</h3>
                    <span className="chip chip--small mono">{h.year}</span>
                  </div>
                  <p className="hack-event mono">{h.event}</p>
                  <p className="muted">{h.description}</p>
                  {h.link && (
                    <a className="hack-link mono" href={h.link} target="_blank" rel="noreferrer">
                      {h.linkLabel} →
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

      <section className="card case-card tint-lilac" aria-labelledby="cases-h">
        <h2 id="cases-h" className="h3">
          Case studies
        </h2>
        {CASE_STUDIES.length === 0 ? (
          <p className="muted">Brand case work, coming soon ✦</p>
        ) : (
          <ul className="case-list">
            {CASE_STUDIES.map((c) => (
              <li key={c.brand} className="case">
                <h3 className="h4">{c.brand}</h3>
                <p>
                  <span className="case-label mono">problem</span> {c.problem}
                </p>
                <p>
                  <span className="case-label mono">my rec</span> {c.rec}
                </p>
                {c.link && (
                  <a className="hack-link mono" href={c.link} target="_blank" rel="noreferrer">
                    read it →
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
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

      <div className="card">
        <h2 className="h3">Classes I've loved</h2>
        <div className="fav-grid">
          {SCHOOL.favorites.map((c, i) => (
            <div key={c.name} className={`fav tint-${["pink", "butter", "mint", "sky"][i % 4]}`}>
              <span className="fav-emoji" aria-hidden="true">
                {c.emoji}
              </span>
              <span className="fav-name">{c.name}</span>
              {c.also && (
                <span className="fav-also">
                  {c.also.map((a) => (
                    <span key={a} className="chip chip--small chip--white">
                      + {a}
                    </span>
                  ))}
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="kicker mono fav-more">ALSO TOOK</p>
        <div className="chips">
          {SCHOOL.coursework.map((c) => (
            <span key={c} className="chip chip--small">
              {c}
            </span>
          ))}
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
        {SCHOOL.research && (
          <div className="card tint-butter">
            <p className="kicker mono">🔬 RESEARCH</p>
            <h2 className="h3">{SCHOOL.research.role}</h2>
            <p className="job-org">{SCHOOL.research.place}</p>
            <p className="muted">{SCHOOL.research.note}</p>
          </div>
        )}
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
        <article key={c.role + c.org} className={`card tint-${c.tint}`}>
          <p className="kicker mono">{c.dates}</p>
          <h2 className="h3">{c.role}</h2>
          <p className="job-org">{c.org}</p>
          {c.steps && (
            <ol className="steps mono" aria-label="My roles over time">
              {c.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          )}
          <p className="muted">{c.blurb}</p>
          {c.link && (
            <a className="hack-link mono" href={c.link} target="_blank" rel="noreferrer">
              {c.linkLabel ?? "learn more"} →
            </a>
          )}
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
