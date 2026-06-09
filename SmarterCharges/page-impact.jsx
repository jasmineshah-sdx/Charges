/* SmarterCharges — Impact page (v2: All-Time strip · filters · By-Month panels) */

function ImpactPage() {
  const d = window.SC_DATA;
  const M = d.months;

  const revTotal = d.sum(d.netRevenue);
  const revQTD = d.netRevenue.slice(-3).reduce((s, v) => s + v, 0);
  const agreedTotal = d.sum(d.agreedTotal);
  const reviewableTotal = d.sum(d.reviewableRecs);
  const reviewedTotal = d.sum(d.reviewedRecs);
  const overallAgree = agreedTotal / reviewedTotal * 100;
  const perAgreeAll = revTotal * 1e6 / agreedTotal;

  const periodLegend = [
  { label: "Current Period", color: "var(--accent-blue)" },
  { label: "Previous Periods", color: "var(--accent)" }];


  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">Impact <span className="dim"></span></h1>
        <p className="page-sub">Revenue captured, findings agreed, and program performance for the selected period.</p>
      </div>

      <FilterBar />

      {/* ---- All Time ---- */}
      <SectionHeading>All Time</SectionHeading>
      <KpiStrip>
        <KpiCard label="Estimated Total Net Revenue" value="$20,657.90" />
        <KpiCard label="Est. Net Revenue per Agree" value="$143.46" />
        <KpiCard label="Total Agreed Recommendations" value="144" />
      </KpiStrip>

      {/* ---- By Month ---- */}
      <SectionHeading className="tight">Revenue Impact (6M)</SectionHeading>

      <Group num="" tag="" q="Estimated revenue generated from accepted recommendations.">
        <div className="row cols-3">
          <Panel title="Revenue Impact" period=""
          stats={[
          { label: "Current Period", value: "$100K" },
          { label: "QTD", value: "$270K" },
          { label: "Per Agree", value: fmtMoney0(d.last(d.revPerAgree)) }]
          }>
            <LabeledBars months={M} data={d.netRevenue} fmt={(v) => "$" + v.toFixed(1) + "M"} highlightLast />
          </Panel>

          <Panel title="Net Revenue per Accepted Recc." period=""
          legendBottom
          legend={[{ label: "$ per agreed rec", color: "var(--accent-blue)" }]}
          stats={[
          { label: "Current Period", value: "$100K" },
          { label: "Agrees", value: "7" },
          { label: "Per Agree", value: "$14.29" }]
          }>
            <LabeledLine months={M} data={d.revPerAgree} color="var(--accent-blue)" fmt={(v) => "$" + fmtInt(v)} />
          </Panel>

          <Panel title="Highest Value Code Families" period="">
            <RankedBars
            items={[
            { label: "Subsequent Visit", value: 245 },
            { label: "Initial Visit", value: 201 },
            { label: "Procedures", value: 164 },
            { label: "Consults", value: 130 }]
            }
            fmt={(v) => "$" + v + "k"} />
          </Panel>
        </div>
      </Group>

      <SectionHeading className="tight">Conversion & Effectiveness (6M)</SectionHeading>

      <Group num="" tag="" q="Share of reviewed recommendations accepted and acted on.">
        <div className="row cols-2">
          <Panel title="Accepted Recommendations" period=""
          stats={[
          { label: "Total Reccs. Accepted", value: fmtInt(d.last(d.reviewedRecs)) },
          { label: "Accept Rate", value: "78.9%", color: "var(--green)" },
          { label: "MoM Change", value: "+2%" }]
          }>
            <LabeledLine months={M} data={d.agreeRate} band={[70, 85]} fmt={(v) => Math.round(v) + "%"} />
          </Panel>

          <Panel title="Most Commonly Accepted Codes" period="">
            <RankedBars
            items={[
            { label: "99214", value: 10 },
            { label: "99213", value: 6 },
            { label: "99215", value: 4 },
            { label: "99223", value: 2 }]
            }
            fmt={(v) => fmtInt(v)} />
          </Panel>
        </div>
      </Group>

      <SectionHeading className="tight">Coverage & Throughput (6M)</SectionHeading>

      <Group num="" tag="" q="Volume of recommendations surfaced and reviewed.">
        <div className="row cols-2">
          <Panel title="Recommendations Sent" period=""
          stats={[
          { label: "Total", value: fmtInt(reviewableTotal) },
          { label: "Overall Send Rate", value: "10%" }]
          }>
            <LabeledBars months={M} data={d.reviewableRecs} fmt={(v) => fmtInt(v)} highlightLast />
          </Panel>

          <Panel title={<>Reviewed Recommendations<br />(Excl. Duplicates)</>} period=""
          legend={[{ label: "Review Rate", color: "var(--green)" }]}
          stats={[
          { label: "Total", value: fmtInt(reviewedTotal) },
          { label: "Review Rate", value: "10%" },
          { label: "MoM Change", value: "+3%" }]
          }>
            <BarsWithLine months={M} bars={d.reviewedRecs} line={d.reviewRateMonthly} fmt={(v) => fmtInt(v)} highlightLast />
          </Panel>
        </div>
      </Group>

      <div className="footnote"><span className="dot" />Figures are illustrative sample data. Net revenue is estimated, net of expected write-offs and payer denials. The latest period (shaded) may be partial.</div>
    </div>);

}

window.ImpactPage = ImpactPage;