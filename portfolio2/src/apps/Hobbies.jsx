import Lifting from "./Lifting";
import Travel from "./Travel";

export default function Hobbies({ tab }) {
  return (
    <div className="tabpanel" key={tab}>
      {tab === "lifting" ? <Lifting /> : <Travel />}
    </div>
  );
}
