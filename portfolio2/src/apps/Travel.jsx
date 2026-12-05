import { useMemo, useState } from "react";
import { TRAVEL } from "../data";
import MiniSophia from "../components/MiniSophia";

function daysUntil(iso) {
  const d = new Date(iso + "T00:00:00");
  return Math.ceil((d - new Date()) / 86400000);
}

export default function Travel() {
  const [pin, setPin] = useState("edi");
  const p = TRAVEL.pins.find((x) => x.id === pin) || TRAVEL.pins[0];
  const days = useMemo(() => daysUntil(TRAVEL.edinburghDate), []);
  return (
    <div className="stack stack--lg">
      <div className="split split--2-1">
        <div className="map" role="group" aria-label="Map of places">
          <span className="land land-1" />
          <span className="land land-2" />
          <span className="land land-3" />
          <svg className="map-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M24 38 C 38 10, 52 8, 63 20" fill="none" stroke="#3a2219" strokeWidth="0.6" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
          </svg>
          {TRAVEL.pins.map((x) => (
            <button
              key={x.id}
              type="button"
              className={`pin ${x.id === pin ? "pin--on" : ""}`}
              style={{ left: `${x.x}%`, top: `${x.y}%` }}
              onClick={() => setPin(x.id)}
              aria-label={x.name}
              aria-pressed={x.id === pin}
            />
          ))}
          <span className="map-hint mono">tap a pin ✈</span>
        </div>
        <div className="stack">
          <div className="postcard postcard--detail" aria-live="polite">
            <span className="stamp stamp--pink" aria-hidden="true">
              ✈
            </span>
            <p className="kicker mono">{p.tag}</p>
            <p className="h3">{p.name}</p>
            <p className="muted">{p.note}</p>
            <span className="postcard-lines" aria-hidden="true" />
          </div>
          <div className="countdown pat-gingham-pink">
            <div className="countdown-in">
              <p className="mono small">NEXT STOP: EDINBURGH</p>
              <p className="countdown-n">{days > 0 ? `${days} days` : "I'm here!"}</p>
              <p className="small">{days > 0 ? "until spring '27 abroad" : "say hi if you're in Edinburgh"}</p>
            </div>
            <MiniSophia pose="travel" className="countdown-me" />
          </div>
        </div>
      </div>

      <div>
        <h2 className="h2">Postcards</h2>
        <div className="postcards">
          {TRAVEL.postcards.map((c, i) => (
            <div key={c.place + i} className="postcard" style={{ "--rot": `${[-1, 1, -0.6, 1.2][i % 4]}deg` }}>
              <span className={`stamp stamp--${c.stamp}`} aria-hidden="true" />
              <p className="h4">{c.place}</p>
              <p className="muted small">{c.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="h2">Other things I'm into</h2>
        <div className="chips">
          {TRAVEL.otherHobbies.map((h) => (
            <span key={h} className="chip chip--big">
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
