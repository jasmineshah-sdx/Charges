/* SmarterCharges — v2 UI: section heading, All-Time KPI strip, segmented filter bar, chart panels */

const { useState: useState2 } = React;

/* ---------- Section heading ---------- */
function SectionHeading({ children, className = "", sub }) {
  return (
    <div className={`section-h-wrap ${className}`}>
      <h2 className={`section-h ${className}`}>{children}</h2>
      {sub && <p className="section-sub" style={{ fontSize: "14px" }}>{sub}</p>}
    </div>);
}

/* ---------- All-Time KPI strip ---------- */
function KpiCard({ label, value, delta, sub }) {
  return (
    <div className="kpi-card">
      <div className="lbl">{label}</div>
      <div className="val tnum">{value}</div>
      {(delta !== undefined || sub) &&
      <div className="sub">
          {delta !== undefined && <Delta value={delta} suffix="" />}
          {sub && <span>{sub}</span>}
        </div>
      }
    </div>);

}
function KpiStrip({ children }) {
  return <div className="kpi-strip">{children}</div>;
}

/* ---------- Segmented control ---------- */
function Segmented({ options, value, onChange }) {
  return (
    <div className="segmented">
      {options.map((o) =>
      <button key={o} className={value === o ? "on" : ""} onClick={() => onChange(o)}>{o}</button>
      )}
    </div>);

}

/* ---------- Review team filter (dropdown + chips, display) ---------- */
function TeamFilter() {
  return (
    <div className="teamfilter">
      <span className="sel">Selected<Icon.chev width="12" height="12" /></span>
      <span className="chips"><span className="chip">CDS</span><span className="chip">CODING</span></span>
    </div>);

}

/* ---------- Dropdown filter ---------- */
function Dropdown({ label, options, value }) {
  const [open, setOpen] = useState2(false);
  const [val, setVal] = useState2(value || options[0]);
  return (
    <div className="filter">
      <span className="flabel">{label}</span>
      <div className={`dropdown${open ? " open" : ""}`}>
        <button type="button" className="dd-trigger" onClick={() => setOpen((o) => !o)}>
          <span className="dd-val">{val}</span>
          <span className="dd-chev"><Icon.chev width="14" height="14" /></span>
        </button>
        {open &&
        <React.Fragment>
            <div className="dd-backdrop" onClick={() => setOpen(false)} />
            <div className="dd-menu">
              {options.map((o) =>
            <button type="button" key={o} className={`dd-opt${o === val ? " on" : ""}`}
            onClick={() => {setVal(o);setOpen(false);}}>
                  {o}
                  {o === val && <Icon.arrow width="12" height="12" style={{ transform: "none" }} />}
                </button>
            )}
            </div>
          </React.Fragment>
        }
      </div>
    </div>);

}

/* ---------- Filter bar (top of page, dropdowns) ---------- */
function FilterBar({ showDateType = false }) {
  return (
    <div className="filterbar-top">
      <div className="filterbar-row">
        <Dropdown label="Specialty" options={["E&M", "All Specialties", "Cardiology", "Orthopedics", "Emergency Medicine", "Radiology", "General Surgery", "Gastroenterology"]} value="E&M" />
        <Dropdown label="Use Case" options={["IP E&M", "All Use Cases", "Charge Capture", "Clinical Documentation", "Coding Integrity", "Medical Necessity"]} value="IP E&M" />
        <Dropdown label="Date Field" options={["Service Date", "Review Date"]} value="Service Date" />
        <Dropdown label="Lookback Period" options={["3 Months", "6 Months", "12 Months", "18 Months", "24 Months"]} value="6 Months" />
        {showDateType &&
        <Dropdown label="Date Type" options={["Finalized Date", "Discharge Date"]} />
        }
      </div>
    </div>);

}

/* ---------- Inline stat row ---------- */
function StatRow({ items }) {
  return (
    <div className="stat-row">
      {items.map((s, i) =>
      <div className="stat" key={i}>
          <div className="slbl">{s.label}</div>
          <div className="sval tnum" style={{ color: "var(--ink)" }}>{s.value}</div>
        </div>
      )}
    </div>);

}

/* ---------- Chart panel ---------- */
function Panel({ title, subtitle, period, badge, legend, legendBottom, headRight, stats, children }) {
  const legendEl = legend &&
  <div className={`panel-legend${legendBottom ? " bottom" : ""}`}>
      {legend.map((l, i) =>
    <span className="lg" key={i}><span className="dot" style={{ background: l.color }} />{l.label}</span>
    )}
    </div>;
  const showHead = title || (!legendBottom && legendEl) || headRight || badge;
  return (
    <div className="panel">
      {showHead &&
      <div className="panel-head">
        <div className="panel-head-text">
          <h3 className="panel-title">{title}{period && <span className="panel-period"> ({period})</span>}</h3>
          {subtitle && <p className="panel-sub">{subtitle}</p>}
        </div>
        {!legendBottom && legendEl}
        {badge && <span className="panel-badge">{badge}</span>}
        {headRight}
      </div>
      }
      {stats && <StatRow items={stats} />}
      {children}
      {legendBottom && legendEl}
    </div>);

}

Object.assign(window, { SectionHeading, KpiCard, KpiStrip, Segmented, TeamFilter, FilterBar, StatRow, Panel });