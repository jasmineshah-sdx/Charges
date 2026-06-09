/* SmarterCharges — Team Performance page: Review Activity (Trends + Breakdowns) */

function TeamPage() {
  const weeks = ["Oct 21", "Oct 28", "Nov 4", "Nov 11", "Nov 18", "Nov 25", "Dec 2", "Dec 9"];
  const sent = [305, 332, 318, 356, 372, 358, 389, 405];
  const reviewed = [193, 221, 228, 270, 282, 272, 320, 357];
  const reviewRate = [63, 67, 72, 76, 75, 82, 86, 88];

  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">Team Performance</h1>
        <p className="page-sub">How is the work getting done by your team? Volume, review rates, and outcomes across the reviewer team.</p>
      </div>

      <FilterBar />

      <SectionHeading>Trends</SectionHeading>
      <Group num="" tag="" q="">
        <div className="row cols-2">
          <Panel title="Sent vs Reviewed" subtitle="Weekly recommendation volume" badge="8 weeks"
          legendBottom
          legend={[
          { label: "Sent", color: "var(--ink)" },
          { label: "Reviewed", color: "var(--ink-4)" }]
          }>
            <GroupedBars labels={weeks}
            seriesA={{ name: "Sent", data: sent, color: "var(--ink)" }}
            seriesB={{ name: "Reviewed", data: reviewed, color: "var(--ink-4)" }} />
          </Panel>

          <Panel title="Review Rate Trend" subtitle="% of sent recommendations reviewed" badge="8 weeks">
            <LineChart data={reviewRate} months={weeks} height={236}
            fmt={(v) => Math.round(v) + "%"} />
          </Panel>
        </div>
      </Group>

      <SectionHeading className="tight">Breakdowns</SectionHeading>
      <Group num="" tag="" q="">
        <div className="row cols-2">
          <Panel title="Volume by Use Case" subtitle="Recommendations reviewed" badge="30d">
            <RankedBars
              items={[
              { label: "IP PB", value: 1420 },
              { label: "HB OP CCL", value: 1164 },
              { label: "HB OP GI", value: 966 },
              { label: "HB OP TR", value: 767 }]
              }
              fmt={(v) => fmtInt(v)} />
          </Panel>

          <Panel title="Outcome by Code Family" subtitle="Agree / Reject / Pending distribution" badge="30d"
          legendBottom
          legend={[
          { label: "Agreed", color: "var(--ink)" },
          { label: "Rejected", color: "#6B7686" },
          { label: "Pending", color: "#C8D0DA" }]
          }>
            <OutcomeComposition
              colors={{ agreed: "var(--ink)", rejected: "#6B7686", pending: "#C8D0DA" }}
              rows={[
              { label: "Subsequent Visit", agreed: 68, rejected: 22, pending: 10 },
              { label: "Initial Visit", agreed: 72, rejected: 18, pending: 10 },
              { label: "Procedures", agreed: 58, rejected: 28, pending: 14 },
              { label: "Consults", agreed: 64, rejected: 24, pending: 12 }]
              } />
          </Panel>
        </div>
      </Group>

      <div className="footnote"><span className="dot" />Figures are illustrative sample data for the Team Performance concept.</div>
    </div>);

}

window.TeamPage = TeamPage;