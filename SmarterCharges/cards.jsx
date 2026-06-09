/* SmarterCharges — shared UI: icons, deltas, card scaffolding, group headers */

/* ---------- Inline icons (stroke, 1.6) ---------- */
const Icon = {
  overview: (p) => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>,
  impact: (p) => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 17l5-5 4 3 7-8" /><path d="M21 7v5h-5" /></svg>,
  opportunity: (p) => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8v4l2.5 2.5" /></svg>,
  team: (p) => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 5.5a3 3 0 0 1 0 5.5M21 20a6 6 0 0 0-4-5.7" /></svg>,
  person: (p) => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>,
  arrow: (p) => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  up: (p) => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 15l6-6 6 6" /></svg>,
  down: (p) => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6" /></svg>,
  cal: (p) => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4.5" width="18" height="16" rx="2.5" /><path d="M3 9h18M8 2.5v4M16 2.5v4" /></svg>,
  chev: (p) => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6" /></svg>,
  warn: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3.5 22 19H2L12 3.5Z" /><path d="M12 10v4M12 17h.01" /></svg>,
  info: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.5h.01" /></svg>,
  funnel: (p) => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z" /></svg>
};

/* ---------- formatting ---------- */
const fmtInt = (n) => Math.round(n).toLocaleString("en-US");
const fmtMoneyM = (m) => "$" + m.toFixed(2) + "M";
const fmtMoney0 = (n) => "$" + Math.round(n).toLocaleString("en-US");
const fmtPct = (n, d = 1) => n.toFixed(d) + "%";

/* ---------- Delta pill ---------- */
function Delta({ value, suffix = "vs. prior", kind, invert = false }) {
  const up = value > 0;
  let cls = "flat";
  if (kind) cls = kind;else
  if (Math.abs(value) < 0.05) cls = "flat";else
  cls = invert ? up ? "down" : "up" : up ? "up" : "down";
  const arrow = value > 0 ? <Icon.up /> : value < 0 ? <Icon.down /> : null;
  return (
    <span className="delta-wrap" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span className={`delta ${cls}`}>{arrow}{Math.abs(value).toFixed(1)}%</span>
      <span className="delta-cap">{suffix}</span>
    </span>);

}

/* ---------- Drill-down link ---------- */
function Drill({ label = "View details" }) {
  return <button className="drill" type="button">{label}<Icon.arrow /></button>;
}

/* ---------- Card shell ---------- */
function Card({ title, note, noteTagged, right, children, className = "", linkedTab }) {
  return (
    <div className={`card ${className}`}>
      {linkedTab && <span className="linked-tab">{linkedTab}</span>}
      <div className="card-head">
        <div>
          <h3 className="card-title">{title}</h3>
          {note && <span className={`card-note${noteTagged ? " tagged" : ""}`}>{note}</span>}
        </div>
        {right}
      </div>
      {children}
    </div>);

}

/* ---------- Group header + funnel connector ---------- */
function Group({ num, tag, q, children }) {
  return (
    <section className="group">
      <div className="group-head">
        {num && <span className="group-num">{num}</span>}
        {tag && <span className="group-tag">{tag}</span>}
        {q && <span className="group-q" style={{ textAlign: "left" }}>{q}</span>}
      </div>
      {children}
    </section>);

}

function Funnel({ label }) {
  return (
    <div className="funnel">
      <div className="stem" />
      <span className="funnel-label"><Icon.funnel />{label}</span>
    </div>);

}

Object.assign(window, {
  Icon, Delta, Drill, Card, Group, Funnel,
  fmtInt, fmtMoneyM, fmtMoney0, fmtPct
});