// The striped title bar on every window: three dots, a file name,
// and an optional slot on the left (house button) and right (tabs).
export default function WindowBar({ title, left, right, icon }) {
  return (
    <div className="winbar">
      {left}
      {!left && (
        <span className="winbar-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}
      {icon && <img src={icon} alt="" width="28" height="28" className="winbar-icon" />}
      <span className="winbar-title mono">{title}</span>
      <span className="winbar-right">{right}</span>
    </div>
  );
}
