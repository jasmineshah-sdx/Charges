/* SmarterCharges — Individual Performance page: reviewer-level table */

function ReviewerTable({ rows }) {
  const maxRate = 100;
  return (
    <div className="rev-table">
      <div className="rev-head">
        <div className="rev-c rev-c-name">Reviewer</div>
        <div className="rev-c rev-c-num">Reviewed</div>
        <div className="rev-c rev-c-rate">Review Rate</div>
        <div className="rev-c rev-c-num"># AGREED</div>
        <div className="rev-c rev-c-val">VALUE CAPTURED</div>
      </div>
      {rows.map((r, i) =>
      <div className="rev-row" key={i}>
          <div className="rev-c rev-c-name">
            <span className="rev-avatar">{r.initials}</span>
            <span className="rev-name">{r.name}</span>
          </div>
          <div className="rev-c rev-c-num tnum">{fmtInt(r.reviewed)}</div>
          <div className="rev-c rev-c-rate">
            <span className="rev-track"><span className="rev-fill" style={{ width: r.rate / maxRate * 100 + "%" }} /></span>
            <span className="rev-rate-val tnum">{r.rate}%</span>
          </div>
          <div className="rev-c rev-c-num tnum">{fmtInt(r.agreed)}</div>
          <div className="rev-c rev-c-val tnum">${fmtInt(r.value)}k</div>
        </div>
      )}
    </div>);

}

function IndividualPage() {
  const reviewers = [
  { initials: "A", name: "Reviewer A", reviewed: 342, agreed: 298, rate: 87, value: 298 },
  { initials: "B", name: "Reviewer B", reviewed: 256, agreed: 212, rate: 83, value: 212 },
  { initials: "C", name: "Reviewer C", reviewed: 224, agreed: 179, rate: 80, value: 179 },
  { initials: "D", name: "Reviewer D", reviewed: 189, agreed: 142, rate: 75, value: 142 },
  { initials: "E", name: "Reviewer E", reviewed: 145, agreed: 97, rate: 67, value: 97 }];


  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">Individual Performance</h1>
        <p className="page-sub">Per-reviewer productivity, agreement, and value captured.</p>
      </div>

      <FilterBar />

      <SectionHeading>Team Performance</SectionHeading>
      <Group num="" tag="" q="">
        <div className="row">
          <Panel title="Reviewer Performance" subtitle="Volume, agree rate, and value by reviewer" badge="30d">
            <ReviewerTable rows={reviewers} />
          </Panel>
        </div>
      </Group>

      <div className="footnote"><span className="dot" />Figures are illustrative sample data for the Individual Performance concept.</div>
    </div>);

}

window.IndividualPage = IndividualPage;