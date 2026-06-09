/* SmarterCharges — chart primitives (hand-built SVG, responsive via viewBox).
   Colors reference CSS custom properties through inline style so tweaks flow through. */

let __uid = 0;
const uid = (p) => `${p}-${++__uid}`;

const C = {
  accent: "var(--accent)",
  blue: "var(--accent-blue)",
  teal: "var(--accent-teal)",
  green: "var(--green)",
  red: "var(--red)",
  amber: "var(--amber)",
  grid: "#E7ECF3",
  axis: "#98A6BB",
};

function niceMax(v, pad = 1.12) {
  const t = v * pad;
  const mag = Math.pow(10, Math.floor(Math.log10(t)));
  return Math.ceil(t / mag) * mag;
}

/* ---------- Sparkline: smooth area + line, end dot ---------- */
function Sparkline({ data, color = C.accent, h = 48, w = 240, dir = "up" }) {
  const min = Math.min(...data), max = Math.max(...data);
  const span = max - min || 1;
  const pad = 5;
  const x = (i) => pad + (i / (data.length - 1)) * (w - pad * 2);
  const y = (v) => pad + (1 - (v - min) / span) * (h - pad * 2);
  const pts = data.map((v, i) => [x(i), y(v)]);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = `${line} L ${x(data.length - 1).toFixed(1)} ${h - pad} L ${pad} ${h - pad} Z`;
  const gid = uid("sg");
  const stroke = dir === "down" ? C.red : color;
  return (
    <div className="chart spark">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ height: h }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: stroke, stopOpacity: 0.18 }} />
            <stop offset="1" style={{ stopColor: stroke, stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        <path d={area} style={{ fill: `url(#${gid})` }} />
        <path d={line} fill="none" style={{ stroke }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={x(data.length - 1)} cy={y(data[data.length - 1])} r="3.2" style={{ fill: stroke }} stroke="#fff" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

/* ---------- Line chart with optional reference band + reference line ---------- */
function LineChart({ data, months, color = C.accent, band, refLine, height = 132, fmt = (v) => v }) {
  const w = 380, h = height, padL = 8, padR = 8, padT = 14, padB = 22;
  const lo = Math.min(...data, ...(band ? [band[0]] : []), ...(refLine ? [refLine] : []));
  const hi = Math.max(...data, ...(band ? [band[1]] : []), ...(refLine ? [refLine] : []));
  const min = lo - (hi - lo) * 0.18, max = hi + (hi - lo) * 0.18;
  const span = max - min || 1;
  const x = (i) => padL + (i / (data.length - 1)) * (w - padL - padR);
  const y = (v) => padT + (1 - (v - min) / span) * (h - padT - padB);
  const line = data.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
  const gid = uid("lg");
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: color, stopOpacity: 0.16 }} />
            <stop offset="1" style={{ stopColor: color, stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        {band && (
          <g>
            <rect x={padL} y={y(band[1])} width={w - padL - padR} height={Math.max(0, y(band[0]) - y(band[1]))}
              style={{ fill: C.green, fillOpacity: 0.1 }} rx="2" />
            <line x1={padL} x2={w - padR} y1={y(band[1])} y2={y(band[1])} style={{ stroke: C.green, strokeOpacity: 0.45 }} strokeDasharray="3 3" strokeWidth="1" />
            <line x1={padL} x2={w - padR} y1={y(band[0])} y2={y(band[0])} style={{ stroke: C.green, strokeOpacity: 0.45 }} strokeDasharray="3 3" strokeWidth="1" />
          </g>
        )}
        {refLine != null && (
          <g>
            <line x1={padL} x2={w - padR} y1={y(refLine)} y2={y(refLine)} style={{ stroke: C.amber, strokeOpacity: 0.7 }} strokeDasharray="5 4" strokeWidth="1.4" />
            <text x={w - padR} y={y(refLine) - 5} textAnchor="end" style={{ fontSize: 9.5, fontWeight: 700, fill: C.amber }}>{fmt(refLine)} target</text>
          </g>
        )}
        <path d={`${line} L ${x(data.length - 1)} ${h - padB} L ${padL} ${h - padB} Z`} style={{ fill: `url(#${gid})` }} />
        <path d={line} fill="none" style={{ stroke: color }} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r={i === data.length - 1 ? 3.6 : 2.4}
            style={{ fill: i === data.length - 1 ? color : "#fff", stroke: color }} strokeWidth="1.6" />
        ))}
        {months.map((m, i) => (
          <text key={i} x={x(i)} y={h - 6} textAnchor="middle" className="axis-tick">{m}</text>
        ))}
      </svg>
    </div>
  );
}

/* ---------- Stacked column chart (two series) ---------- */
function StackedBars({ months, a, b, colorA = C.accent, colorB, height = 150 }) {
  colorB = colorB || "color-mix(in srgb, var(--accent) 38%, #fff)";
  const w = 380, h = height, padT = 10, padB = 22;
  const totals = a.map((v, i) => v + b[i]);
  const max = niceMax(Math.max(...totals));
  const n = months.length;
  const bw = (w / n) * 0.52;
  const x = (i) => (i + 0.5) * (w / n);
  const y = (v) => padT + (1 - v / max) * (h - padT - padB);
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${h}`}>
        {[0.5, 1].map((f, k) => (
          <line key={k} x1="0" x2={w} y1={padT + (1 - f) * (h - padT - padB)} y2={padT + (1 - f) * (h - padT - padB)} style={{ stroke: C.grid }} strokeWidth="1" />
        ))}
        {months.map((m, i) => {
          const aTop = y(a[i]); const bTop = y(a[i] + b[i]); const base = y(0);
          const isLast = i === n - 1;
          return (
            <g key={i} style={{ opacity: isLast ? 1 : 0.82 }}>
              <rect x={x(i) - bw / 2} y={aTop} width={bw} height={base - aTop} style={{ fill: colorA }} rx="2.5" />
              <rect x={x(i) - bw / 2} y={bTop} width={bw} height={aTop - bTop} style={{ fill: colorB }} rx="2.5" />
              <text x={x(i)} y={h - 6} textAnchor="middle" className="axis-tick">{m}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ---------- Simple column trend (single series, $ values) ---------- */
function ColumnTrend({ months, data, color = C.accent, height = 140, fmt = (v) => v }) {
  const w = 380, h = height, padT = 18, padB = 22;
  const max = niceMax(Math.max(...data));
  const n = months.length;
  const bw = (w / n) * 0.5;
  const x = (i) => (i + 0.5) * (w / n);
  const y = (v) => padT + (1 - v / max) * (h - padT - padB);
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${h}`}>
        {months.map((m, i) => {
          const isLast = i === n - 1;
          return (
            <g key={i}>
              <rect x={x(i) - bw / 2} y={y(data[i])} width={bw} height={y(0) - y(data[i])}
                style={{ fill: isLast ? color : "color-mix(in srgb, var(--accent) 30%, #fff)" }} rx="3" />
              {isLast && <text x={x(i)} y={y(data[i]) - 6} textAnchor="middle" style={{ fontSize: 11, fontWeight: 800, fill: "var(--ink)" }}>{fmt(data[i])}</text>}
              <text x={x(i)} y={h - 6} textAnchor="middle" className="axis-tick">{m}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ---------- Combo: bars (volume) + line (per-unit value), dual axis ---------- */
function ComboChart({ months, bars, line, barColor, lineColor = C.blue, height = 160, fmtLine = (v) => v }) {
  barColor = barColor || "color-mix(in srgb, var(--accent) 34%, #fff)";
  const w = 400, h = height, padT = 16, padB = 24;
  const bMax = niceMax(Math.max(...bars));
  const lMin = Math.min(...line) * 0.96, lMax = Math.max(...line) * 1.04;
  const lSpan = lMax - lMin || 1;
  const n = months.length;
  const bw = (w / n) * 0.46;
  const x = (i) => (i + 0.5) * (w / n);
  const yB = (v) => padT + (1 - v / bMax) * (h - padT - padB);
  const yL = (v) => padT + (1 - (v - lMin) / lSpan) * (h - padT - padB);
  const path = line.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + yL(v).toFixed(1)).join(" ");
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${h}`}>
        {months.map((m, i) => (
          <g key={i}>
            <rect x={x(i) - bw / 2} y={yB(bars[i])} width={bw} height={yB(0) - yB(bars[i])} style={{ fill: barColor }} rx="2.5" />
            <text x={x(i)} y={h - 6} textAnchor="middle" className="axis-tick">{m}</text>
          </g>
        ))}
        <path d={path} fill="none" style={{ stroke: lineColor }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        {line.map((v, i) => (
          <circle key={i} cx={x(i)} cy={yL(v)} r={i === n - 1 ? 3.6 : 2.4} style={{ fill: i === n - 1 ? lineColor : "#fff", stroke: lineColor }} strokeWidth="1.6" />
        ))}
        <text x={x(n - 1)} y={yL(line[n - 1]) - 8} textAnchor="end" style={{ fontSize: 10.5, fontWeight: 800, fill: lineColor }}>{fmtLine(line[n - 1])}</text>
      </svg>
    </div>
  );
}

/* ---------- Outcome stacked columns (3 segments) + 100% composition bar ---------- */
function OutcomeBars({ months, agreed, rejected, expired, height = 150 }) {
  const cA = C.green, cR = C.red, cE = C.amber;
  const w = 380, h = height, padT = 10, padB = 22;
  const totals = months.map((_, i) => agreed[i] + rejected[i] + expired[i]);
  const max = niceMax(Math.max(...totals));
  const n = months.length;
  const bw = (w / n) * 0.5;
  const x = (i) => (i + 0.5) * (w / n);
  const y = (v) => padT + (1 - v / max) * (h - padT - padB);
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${h}`}>
        {months.map((m, i) => {
          const base = y(0);
          const yA = y(agreed[i]);
          const yR = y(agreed[i] + rejected[i]);
          const yE = y(agreed[i] + rejected[i] + expired[i]);
          return (
            <g key={i}>
              <rect x={x(i) - bw / 2} y={yA} width={bw} height={base - yA} style={{ fill: cA }} rx="2.5" />
              <rect x={x(i) - bw / 2} y={yR} width={bw} height={yA - yR} style={{ fill: cR }} />
              <rect x={x(i) - bw / 2} y={yE} width={bw} height={yR - yE} style={{ fill: cE }} rx="2.5" />
              <text x={x(i)} y={h - 6} textAnchor="middle" className="axis-tick">{m}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ---------- 100% composition bar (horizontal) ---------- */
function CompositionBar({ segments, height = 30 }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  let acc = 0;
  return (
    <div className="chart">
      <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" style={{ height }}>
        {segments.map((s, i) => {
          const wpct = (s.value / total) * 100;
          const xpos = acc; acc += wpct;
          return <rect key={i} x={xpos} y="0" width={wpct} height={height} style={{ fill: s.color }} />;
        })}
      </svg>
    </div>
  );
}

/* ---------- Value stacked columns + ratio line (agreed % of total $) ---------- */
function ValueRatioChart({ months, agreed, rejected, expired, height = 158, fmtRatio = (v) => v + "%" }) {
  const cA = C.green, cR = "color-mix(in srgb, var(--red) 55%, #fff)", cE = "color-mix(in srgb, var(--amber) 55%, #fff)";
  const w = 400, h = height, padT = 16, padB = 24;
  const totals = months.map((_, i) => agreed[i] + rejected[i] + expired[i]);
  const max = niceMax(Math.max(...totals));
  const ratio = months.map((_, i) => (agreed[i] / totals[i]) * 100);
  const rMin = Math.min(...ratio) * 0.9, rMax = 100;
  const rSpan = rMax - rMin || 1;
  const n = months.length;
  const bw = (w / n) * 0.46;
  const x = (i) => (i + 0.5) * (w / n);
  const y = (v) => padT + (1 - v / max) * (h - padT - padB);
  const yR = (v) => padT + (1 - (v - rMin) / rSpan) * (h - padT - padB);
  const path = ratio.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + yR(v).toFixed(1)).join(" ");
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${h}`}>
        {months.map((m, i) => {
          const base = y(0), yA = y(agreed[i]), yRj = y(agreed[i] + rejected[i]), yE = y(totals[i]);
          return (
            <g key={i}>
              <rect x={x(i) - bw / 2} y={yA} width={bw} height={base - yA} style={{ fill: cA }} rx="2.5" />
              <rect x={x(i) - bw / 2} y={yRj} width={bw} height={yA - yRj} style={{ fill: cR }} />
              <rect x={x(i) - bw / 2} y={yE} width={bw} height={yRj - yE} style={{ fill: cE }} rx="2.5" />
              <text x={x(i)} y={h - 6} textAnchor="middle" className="axis-tick">{m}</text>
            </g>
          );
        })}
        <path d={path} fill="none" style={{ stroke: "var(--ink)" }} strokeWidth="2.2" strokeDasharray="1 0" strokeLinecap="round" strokeLinejoin="round" />
        {ratio.map((v, i) => (
          <circle key={i} cx={x(i)} cy={yR(v)} r={i === n - 1 ? 3.4 : 2.2} style={{ fill: i === n - 1 ? "var(--ink)" : "#fff", stroke: "var(--ink)" }} strokeWidth="1.5" />
        ))}
        <text x={x(n - 1)} y={yR(ratio[n - 1]) - 8} textAnchor="end" style={{ fontSize: 10.5, fontWeight: 800, fill: "var(--ink)" }}>{fmtRatio(Math.round(ratio[n - 1]))} agreed</text>
      </svg>
    </div>
  );
}

Object.assign(window, {
  Sparkline, LineChart, StackedBars, ColumnTrend, ComboChart,
  OutcomeBars, CompositionBar, ValueRatioChart, CHART_C: C,
});
