import { WORK, SKILLS } from "../data";

export default function Experience() {
  return (
    <div className="stack">
      <ol className="jobs">
        {WORK.map((j) => (
          <li key={j.org + j.role} className={`card job tint-${j.tint}`}>
            <div className="job-head">
              <div>
                <h2 className="h3">{j.role}</h2>
                <p className="job-org">{j.org}</p>
              </div>
              <div className="job-meta mono">
                <span className="chip">{j.dates}</span>
                <span>{j.place}</span>
              </div>
            </div>
            {j.intro && <p className="job-intro">{j.intro}</p>}
            <ul className="bullets">
              {j.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="split">
        <div className="card pat-grid">
          <h2 className="h3">Toolbox</h2>
          <div className="chips">
            {SKILLS.tools.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="card tint-pink">
          <h2 className="h3">Languages</h2>
          <div className="chips">
            {SKILLS.languages.map((t) => (
              <span key={t} className="chip chip--white">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
