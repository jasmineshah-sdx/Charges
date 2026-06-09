/* SmarterCharges — Opportunity page (v2: All-Time strip · filters · By-Month panels) */

function OpportunityPage() {
  const d = window.SC_DATA;
  const M = d.months;

  const bt = d.backlogTrend;
  const wowBacklog = (bt[bt.length - 1] - bt[bt.length - 8]) / bt[bt.length - 8] * 100;
  const backlogWarn = wowBacklog > 10;

  const reviewNow = d.last(d.reviewRateMonthly);
  const reviewStatus = reviewNow >= 85 ? "var(--green)" : reviewNow >= 80 ? "var(--amber)" : "var(--red)";

  const closedTotalNow = d.last(d.closedTotal);
  const closedValNow = d.last(d.closedValAgreed) + d.last(d.closedValReject) + d.last(d.closedValExpired);
  const agreedValShare = d.last(d.closedValAgreed) / closedValNow * 100;
  const closedPeriodTotal = d.sum(d.closedTotal);

  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">Opportunity <span className="dim"></span></h1>
        <p className="page-sub">Backlog status, where findings are stalling, and where action is needed.</p>
      </div>

      <FilterBar />

      {/* ---- All Time ---- */}
      <SectionHeading sub={
      <>
          What's left on the table and why?  Unrealized value measures closed, in review, and backlog recommendations.
          <span className="section-note" style={{ fontSize: "13px" }}>
Note: Unrealized value does not take into account any potential rejected or duplicate recommendations.</span>
        </>}>Total Unrealized Value</SectionHeading>
      <KpiStrip>
        <KpiCard label="Closed Recommendations" value="10,907" />
        <KpiCard label="Pending Recommendations" value="600" />
        <KpiCard label="Est. Unrealized Value" value={fmtMoneyM(d.last(d.backlogValueTrend))} />
      </KpiStrip>

      {/* ---- By Month ---- */}
      <Group num="" tag="" q="">
        <div className="row">
          <Panel title="Unrealized Value Over Time" period=""
          legendBottom
          legend={[
          { label: "Pending (In-review)", color: "var(--ink)" },
          { label: "Closed (missed)", color: "var(--ink-4)" }]
          }
          headRight={
          <div className="head-metrics">
              <div className="hm"><span className="hm-lbl">Average Monthly Unrealized Value</span><span className="hm-val tnum">$XK</span></div>
            </div>
          }>
            <StackedArea labels={M}
            fmt={(v) => "$" + v + "k"}
            height={240}
            series={[
            { name: "Closed (missed)", data: [200, 175, 150, 125, 95, 70], color: "var(--ink-4)" },
            { name: "Pending (actionable)", data: [300, 285, 270, 245, 215, 210], color: "var(--ink)" }]
            } />
          </Panel>
        </div>
      </Group>

      <SectionHeading className="tight" sub="How many recommendations went unactioned and what were they worth?">Closed Recommendations</SectionHeading>

      <Group num="" tag="" q="">
        <div className="row">
          <Panel title="" period="">
            <div className="split-chart-kpis horizontal">
              <div className="stat"><div className="slbl">Monthly average closed recommendations</div><div className="sval tnum">1,818</div></div>
              <div className="stat"><div className="slbl">Close rate</div><div className="sval tnum">73.9%</div></div>
              <div className="stat"><div className="slbl">Average monthly value of closed recommendations</div><div className="sval tnum">$XK</div></div>
            </div>
          </Panel>
        </div>
      </Group>

      <SectionHeading className="tight">Pending Recommendations</SectionHeading>

      <Group num="" tag="" q="What's awaiting action and how much is it worth?">
        <div className="row cols-2">
          <Panel title="Count & Est. Value of In-Review Recommendations" period=""
          stats={[
          { label: "In Review Recs", value: "300" },
          { label: "Estimated Value", value: "$6480" },
          { label: "MoM change", value: "-4.2%" }]
          }>
            <LabeledBars months={M} data={[1180, 1330, 1210, 1360, 1230, 1300]} fmt={(v) => ({ 1180: "$A", 1330: "$B", 1210: "$C", 1360: "$D", 1230: "$E", 1300: "$F" })[v] || "$A"} color="var(--accent)" />
          </Panel>

          <Panel title="Estimated $ Value of Current backlog (snapshot)" period=""
          legendBottom
          legend={[
          { label: "Backlog $", color: "var(--accent)" },
          { label: "Review rate", color: "var(--accent-blue)" }]
          }
          stats={[
          { label: "Total backlog", value: "300" },
          { label: "Est $ Value", value: "$400K" }]
          }>
            <BarsWithLine months={M}
            bars={[560, 520, 490, 455, 425, 400]}
            line={[66, 69, 70, 72, 73, 74]}
            fmt={(v) => ({ 560: "$X", 520: "$Y", 490: "$Z", 455: "$P", 425: "$Q", 400: "$R" })[v] || "$X"}
            lineFmt={(v) => ({ 66: "A%", 69: "B%", 70: "C%", 72: "D%", 73: "E%", 74: "F%" })[v] || "A%"}
            color="var(--accent)" lineColor="var(--accent-blue)" />
          </Panel>
        </div>
      </Group>

      <div className="footnote"><span className="dot" />Figures are illustrative sample data. Backlog and in-review counts are point-in-time snapshots; closed metrics aggregate the selected period.</div>
    </div>);

}

window.OpportunityPage = OpportunityPage;