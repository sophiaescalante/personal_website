import Lifting from "./Lifting";
import Travel from "./Travel";
import Fun from "./Fun";

// Hobbies holds everything fun now: lifting first, then music, travel, food, play.
export default function Hobbies({ tab, theme, setTheme }) {
  if (tab === "lifting" || tab === "travel") {
    return (
      <div className="tabpanel" key={tab}>
        {tab === "lifting" ? <Lifting /> : <Travel />}
      </div>
    );
  }
  return <Fun tab={tab} theme={theme} setTheme={setTheme} />;
}
