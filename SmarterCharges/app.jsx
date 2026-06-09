/* SmarterCharges — app shell: sidebar, topbar, date filter, routing, tweaks */

const { useState } = React;

/* ---------- Date filter (shared across pages) ---------- */
function DateFilter() {
  const d = window.SC_DATA;
  const [sel, setSel] = useState("month");
  const opts = [
    { id: "month", label: "Current Month" },
    { id: "quarter", label: "Quarter" },
    { id: "ytd", label: "YTD" },
    { id: "custom", label: "Custom" },
  ];
  const rangeText = sel === "month" ? d.range
    : sel === "quarter" ? "Apr 1 – Jun 30, 2026"
    : sel === "ytd" ? "Jan 1 – Jun 30, 2026"
    : "Select dates…";
  return (
    <div className="filterbar">
      <div className="seg">
        {opts.map((o) => (
          <button key={o.id} className={sel === o.id ? "on" : ""} onClick={() => setSel(o.id)}>{o.label}</button>
        ))}
      </div>
      <div className="daterange">
        <span className="cal"><Icon.cal /></span>
        <span className="tnum">{rangeText}</span>
        <span className="chev"><Icon.chev /></span>
      </div>
    </div>
  );
}
window.DateFilter = DateFilter;

/* ---------- Sidebar ---------- */
function Sidebar({ page, setPage }) {
  const items = [
    { id: "impact", label: "Impact", icon: Icon.impact },
    { id: "opportunity", label: "Opportunity", icon: Icon.opportunity },
  ];
  const soon = [
    { id: "team", label: "Team Performance", icon: Icon.team },
    { id: "individual", label: "Individual Performance", icon: Icon.person },
  ];
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14l4-4 4 3 7-8"/><path d="M4 20h16"/></svg>
        </div>
        <div>
          <div className="brand-name">SmarterCharges</div>
        </div>
      </div>

      <nav className="nav">
        {items.map((it) => (
          <button key={it.id} className={`nav-item${page === it.id ? " active" : ""}`} onClick={() => setPage(it.id)}>
            <it.icon />{it.label}
          </button>
        ))}
        <div style={{ height: 14 }} />
        {soon.map((it) => (
          <button key={it.id} className={`nav-item soon-item${page === it.id ? " active" : ""}`} onClick={() => setPage(it.id)}>
            <span className="ni-row"><it.icon />{it.label}</span>
            <span className="soon">Future iteration</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-foot">
        <div className="avatar">RH</div>
        <div>
          <div className="foot-name">Riverside Health</div>
          <div className="foot-org">Revenue Integrity</div>
        </div>
      </div>
    </aside>
  );
}

/* ---------- App ---------- */
function ComingSoonPage({ title, sub }) {
  return (
    <div className="coming-soon">
      <span className="cs-tag">Future iteration</span>
      <h1 className="cs-title">{title}</h1>
      <p className="cs-sub">{sub}</p>
    </div>
  );
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#4A5159",
  "sidebarTheme": "navy",
  "density": "regular",
  "showDrill": true
}/*EDITMODE-END*/;

const LIGHT_SIDEBAR = {
  "--sidebar-bg": "#FFFFFF",
  "--sidebar-bg-2": "#F4F6FA",
  "--sidebar-fg": "#0F1B2E",
  "--sidebar-fg-dim": "#69788F",
  "--sidebar-active-bg": "color-mix(in srgb, var(--accent) 9%, #fff)",
  "--sidebar-border": "#E7ECF3",
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [page, setPage] = useState("impact");

  const crumb = { impact: "Impact", opportunity: "Opportunity", team: "Team Performance", individual: "Individual Performance" }[page];

  const appStyle = { "--accent": t.accent };
  if (t.sidebarTheme === "light") Object.assign(appStyle, LIGHT_SIDEBAR);

  return (
    <div className="app" data-density={t.density} style={appStyle} data-show-drill={t.showDrill}>
      <Sidebar page={page} setPage={setPage} />
      <div className="main">
        <div className="topbar">
          <span className="crumb"><b>SmarterCharges Metrics</b></span>
          <span className="topbar-spacer" />
          <span className="help-chip"><Icon.info width="17" height="17" />Concept &middot; sample data &mdash; not real</span>
        </div>
        <div className="content">
          {page === "impact" && <ImpactPage />}
          {page === "opportunity" && <OpportunityPage />}
          {page === "team" && <TeamPage />}
          {page === "individual" && <IndividualPage />}
        </div>
      </div>

      <TweaksPanel>
        <TweakSection label="Tone" />
        <TweakColor label="Primary gray" value={t.accent}
          options={["#4A5159", "#2E3338", "#6A7079", "#15171A"]}
          onChange={(v) => setTweak("accent", v)} />
        <TweakSection label="Layout" />
        <TweakRadio label="Sidebar" value={t.sidebarTheme} options={["navy", "light"]}
          onChange={(v) => setTweak("sidebarTheme", v)} />
        <TweakRadio label="Density" value={t.density} options={["compact", "regular", "comfortable"]}
          onChange={(v) => setTweak("density", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
