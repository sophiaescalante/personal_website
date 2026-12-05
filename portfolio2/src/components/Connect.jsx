import { PROFILE } from "../data";

// "let's connect ♡": a pill on the desktop, a strip at the end of every app,
// and the big card on the About page.
export default function Connect({ variant = "strip" }) {
  const links = [
    { label: "email", href: `mailto:${PROFILE.email}` },
    { label: "linkedin", href: PROFILE.linkedin, ext: true },
    PROFILE.github && { label: "github", href: PROFILE.github, ext: true },
    { label: "résumé", href: PROFILE.resume, ext: true },
  ].filter(Boolean);
  return (
    <div className={`connect connect--${variant}`}>
      <span className="connect-title">let's connect ♡</span>
      <span className="connect-links">
        {links.map((l) => (
          <a key={l.label} href={l.href} className="mono" {...(l.ext ? { target: "_blank", rel: "noreferrer" } : {})}>
            {l.label}
          </a>
        ))}
      </span>
    </div>
  );
}
