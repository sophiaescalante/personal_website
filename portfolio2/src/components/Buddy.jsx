import { useEffect, useRef, useState } from "react";
import MiniSophia from "./MiniSophia";

// Mini Sophia hangs out in the corner. On the desktop she waves; inside an app
// your scroll drives her lift (setup → pull → lockout → press → overhead).
// Click her and she hops and says something.
const SAYS = {
  home: ["hola!! :)", "open an app!", "¿qué tal?"],
  experience: ["clocking in!", "hire me? ♡"],
  academics: ["study break?", "go big red!"],
  about: ["hi, it's me!", "nice to meet u"],
  hobbies: ["light weight!", "chalk up!", "wanderlust ✈"],
  fun: ["yum!!", "turn it up ♪", "you got this ♡"],
};

export default function Buddy({ route }) {
  const [t, setT] = useState(0);
  const [hop, setHop] = useState(0);
  const [msg, setMsg] = useState(null);
  const n = useRef(0);
  const timer = useRef(null);

  useEffect(() => {
    if (route === "home") return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setT(max > 40 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [route]);

  useEffect(() => {
    const lines = SAYS[route] || SAYS.home;
    setMsg(lines[0]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 2600);
    return () => clearTimeout(timer.current);
  }, [route]);

  const poke = () => {
    const lines = SAYS[route] || SAYS.home;
    n.current += 1;
    setMsg(lines[n.current % lines.length]);
    setHop((h) => h + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 2200);
  };

  const home = route === "home";
  return (
    <div className={`buddy ${home ? "buddy--home" : ""}`}>
      {msg && (
        <span className="buddy-says" key={msg + hop}>
          {msg}
        </span>
      )}
      <button type="button" className="buddy-btn" onClick={poke} aria-label="Say hi to mini Sophia">
        <span key={hop} className={hop ? "buddy-hop" : ""}>
          <MiniSophia pose={home ? "wave" : "lift"} t={t} className="buddy-svg" />
        </span>
      </button>
    </div>
  );
}
