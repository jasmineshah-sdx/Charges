/* SmarterCharges — sample dataset (realistic figures for a mid-size health system)
   Period: Jan–Jun 2026, current month = June. All numbers are illustrative. */
(function () {
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  // ---- Impact · Coverage & Throughput ----
  const reviewableRecs   = [3980, 4120, 4310, 4475, 4660, 4912]; // client-reviewable surfaced
  const reviewedRecs     = [3010, 3180, 3290, 3415, 3520, 3688]; // reviewed, excl. duplicates

  // ---- Impact · Conversion & Effectiveness ----
  const agreeRate        = [72.4, 74.1, 75.8, 76.9, 77.6, 78.9]; // %
  const agreedNetNew     = [1490, 1610, 1705, 1810, 1905, 2018];
  const agreedReplace    = [ 690,  742,  788,  812,  848,  894];
  const agreedTotal      = agreedNetNew.map((v, i) => v + agreedReplace[i]);

  // ---- Impact · Value & Impact ----
  const netRevenue       = [3.41, 3.78, 4.05, 4.33, 4.58, 4.92]; // $M
  const revPerAgree      = [1564, 1592, 1624, 1651, 1668, 1690]; // $ per agreed rec

  // ---- Opportunity · Workload Management ----
  // 30-day daily-ish snapshots (12 points)
  const backlogTrend     = [5180, 5240, 5310, 5290, 5380, 5460, 5540, 5610, 5705, 5790, 5905, 6042];
  const backlogValueTrend= [8.1, 8.3, 8.4, 8.4, 8.6, 8.7, 8.9, 9.0, 9.2, 9.3, 9.5, 9.68]; // $M
  const inReviewTrend    = [1080, 1110, 1095, 1160, 1190, 1175, 1210, 1250, 1235, 1270, 1255, 1284];
  const reviewRate       = [71.2, 72.6, 73.4, 74.0, 74.8, 75.1, 75.6, 76.0, 75.4, 75.8, 75.2, 75.6]; // %

  // monthly snapshots (6M) for By-Month panels
  const backlogMonthly      = [5050, 5180, 5360, 5560, 5780, 6042];
  const backlogValueMonthly = [8.00, 8.25, 8.55, 8.90, 9.30, 9.68]; // $M
  const inReviewMonthly     = [1120, 1158, 1192, 1232, 1260, 1284];
  const reviewRateMonthly   = [73.0, 73.9, 74.6, 75.1, 75.4, 75.6]; // %

  // ---- Opportunity · Client Action Loop ----
  const closedAgreed     = [1820, 1905, 1988, 2042, 2110, 2210];
  const closedRejected   = [ 540,  560,  588,  601,  624,  648];
  const closedExpired    = [ 320,  338,  352,  360,  372,  388];
  const closedTotal      = closedAgreed.map((v,i)=>v+closedRejected[i]+closedExpired[i]);

  const closedValAgreed  = [3.62, 3.78, 3.95, 4.06, 4.21, 4.42]; // $M
  const closedValReject  = [0.78, 0.81, 0.86, 0.88, 0.92, 0.95];
  const closedValExpired = [0.31, 0.33, 0.35, 0.36, 0.38, 0.40];

  const last = (a) => a[a.length - 1];
  const prev = (a) => a[a.length - 2];
  const pct  = (a) => ((last(a) - prev(a)) / prev(a)) * 100;
  const sum  = (a) => a.reduce((s, v) => s + v, 0);
  const avg  = (a) => sum(a) / a.length;

  window.SC_DATA = {
    months: MONTHS,
    currentMonth: "Jun 2026",
    range: "Jun 1 – Jun 30, 2026",
    reviewableRecs, reviewedRecs,
    agreeRate, agreedNetNew, agreedReplace, agreedTotal,
    netRevenue, revPerAgree,
    backlogTrend, backlogValueTrend, inReviewTrend, reviewRate,
    backlogMonthly, backlogValueMonthly, inReviewMonthly, reviewRateMonthly,
    closedAgreed, closedRejected, closedExpired, closedTotal,
    closedValAgreed, closedValReject, closedValExpired,
    last, prev, pct, sum, avg,
  };
})();
