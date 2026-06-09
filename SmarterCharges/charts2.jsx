/* SmarterCharges — labeled chart primitives (v2, matching the reference dashboard).
   Value labels on bars/points, current period highlighted, inline-stat panel style. */

function _ticks(max, n = 4) {
  const step = max / n;
  const out = [];
  for (let i = 0; i <= n; i++) out.push(Math.round(step * i));
  return out;
}

/* ---------- Ranked horizontal bars (label · bar · value) ---------- */
function RankedBars({ items, fmt = (v) => v, color = "var(--accent-blue)", highlightTop = true }) {
  const max = Math.max(...items.map((it) => it.value));
  return (
    <div className="ranked">
      {items.map((it, i) => {
        const pct = max ? (it.value / max) * 100 : 0;
        const fill = highlightTop && i === 0 ? color : "var(--accent)";
        return (
          <div className="ranked-row" key={i}>
            <span className="ranked-label">{it.label}</span>
            <span className="ranked-track"><span className="ranked-fill" style={{ width: pct + "%", background: fill }} /></span>
            <span className="ranked-val tnum">{fmt(it.value)}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Labeled column chart (single series); last column highlighted ---------- */
function LabeledBars({ months, data, fmt = (v) => v, color = "var(--accent)", highColor = "var(--accent-blue)", highlightLast = false, height = 232, showValues = true }) {
  const w = 560,padT = 38,padB = 28,padL = 12,padR = 12;
  const max = niceMax(Math.max(...data));
  const n = months.length;
  const slot = (w - padL - padR) / n;
  const bw = Math.min(56, slot * 0.5);
  const x = (i) => padL + slot * (i + 0.5);
  const y = (v) => padT + (1 - v / max) * (height - padT - padB);
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${height}`}>
        {[0, 0.5, 1].map((f, k) => {
          const yy = padT + (1 - f) * (height - padT - padB);
          return <line key={k} x1={padL} x2={w - padR} y1={yy} y2={yy} style={{ stroke: "var(--card-border)" }} strokeWidth="1" />;
        })}
        {months.map((m, i) => {
          const isLast = highlightLast && i === n - 1;
          const top = y(data[i]);
          return (
            <g key={i}>
              <rect x={x(i) - bw / 2} y={top} width={bw} height={y(0) - top} rx="4" style={{ ...{ fill: isLast ? highColor : color }, fill: "rgb(74, 81, 89)" }} />
              {showValues && <text x={x(i)} y={top - 9} textAnchor="middle" className="val-label">{fmt(data[i])}</text>}
              <text x={x(i)} y={height - 8} textAnchor="middle" className="axis-tick">{m}</text>
            </g>);

        })}
      </svg>
    </div>);

}

/* ---------- Combo: labeled columns + overlaid line on a secondary (%) axis ---------- */
function BarsWithLine({ months, bars, line, fmt = (v) => v, lineFmt = (v) => Math.round(v) + "%",
  color = "var(--accent)", highColor = "var(--accent-blue)", lineColor = "var(--green)",
  highlightLast = false, height = 232 }) {
  const w = 560,padT = 38,padB = 28,padL = 12,padR = 12;
  const barMax = niceMax(Math.max(...bars));
  const n = months.length;
  const slot = (w - padL - padR) / n;
  const bw = Math.min(56, slot * 0.5);
  const x = (i) => padL + slot * (i + 0.5);
  const yBar = (v) => padT + (1 - v / barMax) * (height - padT - padB);
  // secondary axis for the line, padded so it floats above the bars
  const lLo = Math.min(...line),lHi = Math.max(...line);
  const lMin = lLo - (lHi - lLo) * 0.9 - 0.5,lMax = lHi + (lHi - lLo) * 0.4 + 0.5;
  const lSpan = lMax - lMin || 1;
  const yLine = (v) => padT + (1 - (v - lMin) / lSpan) * (height - padT - padB);
  const path = line.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + yLine(v).toFixed(1)).join(" ");
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${height}`}>
        {[0, 0.5, 1].map((f, k) => {
          const yy = padT + (1 - f) * (height - padT - padB);
          return <line key={k} x1={padL} x2={w - padR} y1={yy} y2={yy} style={{ stroke: "var(--card-border)" }} strokeWidth="1" />;
        })}
        {months.map((m, i) => {
          const isLast = highlightLast && i === n - 1;
          const top = yBar(bars[i]);
          return (
            <g key={i}>
              <rect x={x(i) - bw / 2} y={top} width={bw} height={yBar(0) - top} rx="4" style={{ fill: isLast ? highColor : color }} />
              <text x={x(i)} y={top - 9} textAnchor="middle" className="val-label">{fmt(bars[i])}</text>
              <text x={x(i)} y={height - 8} textAnchor="middle" className="axis-tick">{m}</text>
            </g>);

        })}
        <path d={path} fill="none" style={{ stroke: lineColor }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        {line.map((v, i) =>
        <g key={i}>
            <circle cx={x(i)} cy={yLine(v)} r={i === n - 1 ? 4 : 2.8} style={{ fill: i === n - 1 ? lineColor : "#fff", stroke: lineColor }} strokeWidth="1.7" />
            <text x={x(i)} y={yLine(v) - 11} textAnchor="middle" className="pt-label" style={{ fill: lineColor }}>{lineFmt(v)}</text>
          </g>
        )}
      </svg>
    </div>);

}

/* ---------- Stacked area chart (n series stacked bottom-up) + y-ticks + x labels ---------- */
function StackedArea({ labels, series, fmt = (v) => v, height = 300, yDivs = 3 }) {
  const w = 560, padT = 18, padB = 30, padR = 16, padL = 48;
  const n = labels.length;
  const tops = labels.map((_, i) => series.reduce((s, ser) => s + ser.data[i], 0));
  const max = niceMax(Math.max(...tops), 1.08);
  const x = (i) => padL + (i / (n - 1)) * (w - padL - padR);
  const y = (v) => padT + (1 - v / max) * (height - padT - padB);
  const tickVals = _ticks(max, yDivs);
  let lower = labels.map(() => 0);
  const areas = series.map((ser) => {
    const low = lower.slice();
    const up = labels.map((_, i) => low[i] + ser.data[i]);
    lower = up;
    let d = up.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
    for (let i = n - 1; i >= 0; i--) d += " L" + x(i).toFixed(1) + " " + y(low[i]).toFixed(1);
    return { d: d + " Z", color: ser.color };
  });
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${height}`}>
        {tickVals.map((tv, k) =>
        <g key={k}>
            <line x1={padL} x2={w - padR} y1={y(tv)} y2={y(tv)} style={{ stroke: "var(--card-border)" }} strokeWidth="1" />
            <text x={padL - 8} y={y(tv) + 3} textAnchor="end" className="axis-y">{fmt(tv)}</text>
          </g>
        )}
        {areas.map((a, i) => <path key={i} d={a.d} style={{ fill: a.color }} />)}
        {labels.map((m, i) => <text key={i} x={x(i)} y={height - 9} textAnchor="middle" className="axis-tick">{m}</text>)}
      </svg>
    </div>);

}

/* ---------- Labeled line chart (single series) + optional band / reference line / y-ticks ---------- */
function LabeledLine({ months, data, fmt = (v) => v, color = "var(--accent)", height = 232, band, refLine, yTicks = false, area = true }) {
  const w = 560,padT = 34,padB = 28,padR = 14;
  const padL = yTicks ? 40 : 14;
  const lo = Math.min(...data, ...(band || []), ...(refLine != null ? [refLine] : []));
  const hi = Math.max(...data, ...(band || []), ...(refLine != null ? [refLine] : []));
  const min = lo - (hi - lo) * 0.28,max = hi + (hi - lo) * 0.28;
  const span = max - min || 1;
  const n = months.length;
  const x = (i) => padL + i / (n - 1) * (w - padL - padR);
  const y = (v) => padT + (1 - (v - min) / span) * (height - padT - padB);
  const line = data.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
  const gid = uid("ll");
  const tickVals = yTicks ? _ticks(niceMax(hi), 4) : [];
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${height}`}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: color, stopOpacity: 0.16 }} />
            <stop offset="1" style={{ stopColor: color, stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        {yTicks && tickVals.map((tv, k) =>
        <g key={k}>
            <line x1={padL} x2={w - padR} y1={y(tv)} y2={y(tv)} style={{ stroke: "var(--card-border)" }} strokeWidth="1" />
            <text x={padL - 8} y={y(tv) + 3} textAnchor="end" className="axis-y">{fmt(tv)}</text>
          </g>
        )}
        {band &&
        <g>
            <rect x={padL} y={y(band[1])} width={w - padL - padR} height={Math.max(0, y(band[0]) - y(band[1]))} style={{ fill: "var(--green)", fillOpacity: 0.1 }} rx="2" />
            <line x1={padL} x2={w - padR} y1={y(band[1])} y2={y(band[1])} style={{ stroke: "var(--green)", strokeOpacity: 0.4 }} strokeDasharray="3 3" strokeWidth="1" />
            <line x1={padL} x2={w - padR} y1={y(band[0])} y2={y(band[0])} style={{ stroke: "var(--green)", strokeOpacity: 0.4 }} strokeDasharray="3 3" strokeWidth="1" />
          </g>
        }
        {refLine != null &&
        <g>
            <line x1={padL} x2={w - padR} y1={y(refLine)} y2={y(refLine)} style={{ stroke: "var(--amber)", strokeOpacity: 0.75 }} strokeDasharray="5 4" strokeWidth="1.4" />
            <text x={w - padR} y={y(refLine) - 6} textAnchor="end" style={{ fontSize: 10, fontWeight: 700, fill: "var(--amber)" }}>{fmt(refLine)} target</text>
          </g>
        }
        {area && <path d={`${line} L ${x(n - 1)} ${height - padB} L ${padL} ${height - padB} Z`} style={{ fill: `url(#${gid})` }} />}
        <path d={line} fill="none" style={{ stroke: color }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((v, i) =>
        <g key={i}>
            <circle cx={x(i)} cy={y(v)} r={i === n - 1 ? 4 : 2.8} style={{ fill: i === n - 1 ? color : "#fff", stroke: color }} strokeWidth="1.7" />
            <text x={x(i)} y={y(v) - 11} textAnchor="middle" className="pt-label">{fmt(v)}</text>
          </g>
        )}
        {months.map((m, i) => <text key={i} x={x(i)} y={height - 8} textAnchor="middle" className="axis-tick">{m}</text>)}
      </svg>
    </div>);

}

/* ---------- Multi-line chart with y-axis + labeled points ---------- */
function MultiLine({ months, series, fmt = (v) => v, height = 256, yTicks = true }) {
  const w = 560,padT = 26,padB = 28,padR = 16,padL = 40;
  const allVals = series.flatMap((s) => s.data);
  const hi = Math.max(...allVals);
  const max = niceMax(hi, 1.05);
  const n = months.length;
  const x = (i) => padL + i / (n - 1) * (w - padL - padR);
  const y = (v) => padT + (1 - v / max) * (height - padT - padB);
  const tickVals = _ticks(max, 4);
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${height}`}>
        {yTicks && tickVals.map((tv, k) =>
        <g key={k}>
            <line x1={padL} x2={w - padR} y1={y(tv)} y2={y(tv)} style={{ stroke: "var(--card-border)" }} strokeWidth="1" />
            <text x={padL - 8} y={y(tv) + 3} textAnchor="end" className="axis-y">{fmt(tv)}</text>
          </g>
        )}
        {series.map((s, si) => {
          const line = s.data.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
          return (
            <g key={si}>
              <path d={line} fill="none" style={{ stroke: s.color }} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              {s.data.map((v, i) =>
              <g key={i}>
                  <circle cx={x(i)} cy={y(v)} r={i === n - 1 ? 3.8 : 2.6} style={{ fill: i === n - 1 ? s.color : "#fff", stroke: s.color }} strokeWidth="1.6" />
                  <text x={x(i)} y={y(v) - 10} textAnchor="middle" className="pt-label">{fmt(v)}</text>
                </g>
              )}
            </g>);

        })}
        {months.map((m, i) => <text key={i} x={x(i)} y={height - 8} textAnchor="middle" className="axis-tick">{m}</text>)}
      </svg>
    </div>);

}

/* ---------- Labeled stacked columns (n series) + total label on top ---------- */
function LabeledStackedBars({ months, series, fmt = (v) => v, height = 232 }) {
  const w = 560,padT = 38,padB = 28,padL = 12,padR = 12;
  const n = months.length;
  const totals = months.map((_, i) => series.reduce((s, ser) => s + ser.data[i], 0));
  const max = niceMax(Math.max(...totals));
  const slot = (w - padL - padR) / n;
  const bw = Math.min(56, slot * 0.5);
  const x = (i) => padL + slot * (i + 0.5);
  const y = (v) => padT + (1 - v / max) * (height - padT - padB);
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${height}`}>
        {[0, 0.5, 1].map((f, k) => {
          const yy = padT + (1 - f) * (height - padT - padB);
          return <line key={k} x1={padL} x2={w - padR} y1={yy} y2={yy} style={{ stroke: "var(--card-border)" }} strokeWidth="1" />;
        })}
        {months.map((m, i) => {
          let accBottom = 0;
          const total = totals[i];
          return (
            <g key={i}>
              {series.map((ser, si) => {
                const v = ser.data[i];
                const yTop = y(accBottom + v);
                const yBot = y(accBottom);
                accBottom += v;
                const isTop = si === series.length - 1;
                return <rect key={si} x={x(i) - bw / 2} y={yTop} width={bw} height={Math.max(0, yBot - yTop)} rx={isTop ? 4 : 0} style={{ fill: ser.color }} />;
              })}
              <text x={x(i)} y={y(total) - 9} textAnchor="middle" className="val-label">{fmt(total)}</text>
              <text x={x(i)} y={height - 8} textAnchor="middle" className="axis-tick">{m}</text>
            </g>);

        })}
      </svg>
    </div>);

}

Object.assign(window, { LabeledBars, BarsWithLine, RankedBars, StackedArea, LabeledLine, MultiLine, LabeledStackedBars, GroupedStackedBars, MiniBars, GroupedBars, OutcomeComposition });

/* ---------- Minimal bar chart: bars + month labels only, no numbers/axis ---------- */
function MiniBars({ months, data, color = "var(--accent)", height = 150 }) {
  const w = 220, padT = 16, padB = 26, padL = 8, padR = 8;
  const max = niceMax(Math.max(...data));
  const n = months.length;
  const slot = (w - padL - padR) / n;
  const bw = Math.min(24, slot * 0.56);
  const x = (i) => padL + slot * (i + 0.5);
  const y = (v) => padT + (1 - v / max) * (height - padT - padB);
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${height}`}>
        {months.map((m, i) => (
          <g key={i}>
            <rect x={x(i) - bw / 2} y={y(data[i])} width={bw} height={Math.max(0, y(0) - y(data[i]))} rx="3" style={{ fill: color }} />
            <text x={x(i)} y={height - 8} textAnchor="middle" className="axis-tick">{m}</text>
          </g>
        ))}
      </svg>
    </div>);
}

/* ---------- Grouped bars: per slot, a stacked bar + a solo bar side-by-side ---------- */
function GroupedStackedBars({ months, stackSeries, soloSeries, fmt = (v) => v, height = 196 }) {
  const w = 560, padT = 34, padB = 28, padL = 14, padR = 14;
  const n = months.length;
  const totalsStack = months.map((_, i) => stackSeries.reduce((s, ser) => s + ser.data[i], 0));
  const totalsSolo = months.map((_, i) => soloSeries.data[i]);
  const max = niceMax(Math.max(...totalsStack, ...totalsSolo));
  const slot = (w - padL - padR) / n;
  const bw = Math.min(30, slot * 0.30);
  const gap = Math.max(5, bw * 0.34);
  const cx = (i) => padL + slot * (i + 0.5);
  const y = (v) => padT + (1 - v / max) * (height - padT - padB);
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${height}`}>
        {[0, 0.5, 1].map((f, k) => {
          const yy = padT + (1 - f) * (height - padT - padB);
          return <line key={k} x1={padL} x2={w - padR} y1={yy} y2={yy} style={{ stroke: "var(--card-border)" }} strokeWidth="1" />;
        })}
        {months.map((m, i) => {
          const xA = cx(i) - gap / 2 - bw;
          const xB = cx(i) + gap / 2;
          let accBottom = 0;
          const stackTop = totalsStack[i];
          const soloTop = totalsSolo[i];
          return (
            <g key={i}>
              {stackSeries.map((ser, si) => {
                const v = ser.data[i];
                const yTop = y(accBottom + v);
                const yBot = y(accBottom);
                accBottom += v;
                const isTop = si === stackSeries.length - 1;
                return <rect key={si} x={xA} y={yTop} width={bw} height={Math.max(0, yBot - yTop)} rx={isTop ? 4 : 0} style={{ fill: ser.color }} />;
              })}
              <text x={xA + bw / 2} y={y(stackTop) - 8} textAnchor="middle" className="val-label">{fmt(stackTop)}</text>
              <rect x={xB} y={y(soloTop)} width={bw} height={Math.max(0, y(0) - y(soloTop))} rx="4" style={{ fill: soloSeries.color }} />
              <text x={xB + bw / 2} y={y(soloTop) - 8} textAnchor="middle" className="val-label">{fmt(soloTop)}</text>
              <text x={cx(i)} y={height - 8} textAnchor="middle" className="axis-tick">{m}</text>
            </g>);
        })}
      </svg>
    </div>);
}

/* ---------- Two simple bars side-by-side per slot (e.g. Sent vs Reviewed) ---------- */
function GroupedBars({ labels, seriesA, seriesB, height = 220 }) {
  const w = 560, padT = 18, padB = 30, padL = 14, padR = 14;
  const n = labels.length;
  const max = niceMax(Math.max(...seriesA.data, ...seriesB.data));
  const slot = (w - padL - padR) / n;
  const bw = Math.min(20, slot * 0.30);
  const gap = Math.max(3, bw * 0.22);
  const cx = (i) => padL + slot * (i + 0.5);
  const y = (v) => padT + (1 - v / max) * (height - padT - padB);
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${height}`}>
        {[0, 0.5, 1].map((f, k) => {
          const yy = padT + (1 - f) * (height - padT - padB);
          return <line key={k} x1={padL} x2={w - padR} y1={yy} y2={yy} style={{ stroke: "var(--card-border)" }} strokeWidth="1" />;
        })}
        {labels.map((m, i) => {
          const xA = cx(i) - gap / 2 - bw;
          const xB = cx(i) + gap / 2;
          return (
            <g key={i}>
              <rect x={xA} y={y(seriesA.data[i])} width={bw} height={Math.max(0, y(0) - y(seriesA.data[i]))} rx="3" style={{ fill: seriesA.color }} />
              <rect x={xB} y={y(seriesB.data[i])} width={bw} height={Math.max(0, y(0) - y(seriesB.data[i]))} rx="3" style={{ fill: seriesB.color }} />
              <text x={cx(i)} y={height - 9} textAnchor="middle" className="axis-tick">{m}</text>
            </g>);
        })}
      </svg>
    </div>);
}

/* ---------- Labeled 100% composition bars (Agreed / Rejected / Pending) ---------- */
function OutcomeComposition({ rows, colors }) {
  return (
    <div className="outcome-comp">
      {rows.map((r, i) => {
        const total = r.agreed + r.rejected + r.pending;
        const seg = [
        { v: r.agreed, c: colors.agreed },
        { v: r.rejected, c: colors.rejected },
        { v: r.pending, c: colors.pending }];
        return (
          <div className="oc-row" key={i}>
            <div className="oc-label">{r.label}</div>
            <div className="oc-bar">
              {seg.map((s, j) => {
                const pct = total ? (s.v / total) * 100 : 0;
                return (
                  <div key={j} className="oc-seg" style={{ width: pct + "%", background: s.c }}>
                    {j < 2 && pct >= 12 && <span className="oc-pct">{Math.round(pct)}%</span>}
                  </div>);
              })}
            </div>
          </div>);
      })}
    </div>);
}