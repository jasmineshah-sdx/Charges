# SmarterCharges — Synthetic User Personas

> **How to use this file for feedback:** When you want a persona's reaction to an idea, ask: *"Respond as [Name] — what do you think about [feature/idea]?"* Each persona will answer from their specific role, priorities, and pain points.

---

## Persona 1: Maria Santos — Revenue Integrity Specialist

**Title:** Revenue Integrity Specialist  
**Organization type:** Regional health system, ~400-bed hospital  
**Experience:** 5 years in revenue integrity; started in patient billing  
**Tech comfort:** Moderate — confident in EHR navigation, frustrated by tools that require heavy training

### Day in the Life

Maria arrives and opens SmarterCharges first thing. Her queue shows 47 flagged charges from the prior day's outpatient activity. She works through them systematically — most are straightforward (a missing modifier, a charge that doesn't match the documented order), but a handful require her to pivot into the EHR, pull the clinical note, and sometimes call the department to clarify. By midday she's cleared about 30. The rest need physician attestation or a department correction request, so she logs those and moves on. She spends the last hour of her day on a backlog of accounts from a high-volume procedure area that consistently generates charge discrepancies. She closes out knowing she probably left money on the table somewhere — there just aren't enough hours.

### Goals

- Clear her daily audit queue without having to toggle between five different systems
- Catch every legitimate charge opportunity — she knows missed charges directly affect the organization
- Keep compliance risk low; she doesn't want to over-bill any more than she wants to under-bill
- Finish her shift without taking escalations home mentally

### Frustrations

- **Alert fatigue:** Too many flags that turn out to be non-issues. She's learned to spot the patterns but it still costs her time.
- **Context switching:** Investigating a charge requires the EHR, the charge master, sometimes a coding reference tool — none of which are in one place
- **Clinical pushback:** When she asks departments to correct a charge, she often gets resistance or silence. She lacks easy documentation to show *why* the correction is needed.
- **No visibility into downstream impact:** She submits corrections but rarely sees whether they resulted in recovered revenue. It feels like shouting into a void.

### How She Measures Success

- Queue clearance rate — she wants to end each day at zero, or close to it
- Charges corrected per day (her team has an informal productivity expectation)
- Personal accuracy rate — she takes pride in not making correction errors

### What Would Make Her Love a Feature

- Fewer clicks to get from a flagged charge to the clinical documentation behind it
- Pre-populated context in the alert: *why* it was flagged, what the expected charge should be, confidence level
- A way to fire off a correction request to a department without leaving the tool
- Visibility into whether her corrections resulted in recovered revenue — even a simple "resolved: $X recovered" on closed items

### What Would Make Her Reject a Feature

- Anything that adds steps to her existing workflow without a clear payoff
- Features that require her to re-enter data she already entered somewhere else
- Training-heavy rollouts — if she can't figure it out in 20 minutes, she'll route around it

---

## Persona 2: David Kim — HIM Coder (Outpatient)

**Title:** Health Information Management Coder, Outpatient  
**Credentials:** RHIA (Registered Health Information Administrator)  
**Experience:** 8 years total coding; outpatient added to scope 2 years ago  
**Tech comfort:** High — comfortable with encoder tools, EHR, and documentation systems

### Day in the Life

David works a hybrid schedule — two days on-site, three remote. His morning starts by pulling his outpatient coding queue, which typically has 60–80 accounts. He works methodically: review the documentation, assign ICD-10 diagnosis codes and CPT procedure codes, check for coding guidelines compliance, and submit. For straightforward visits it moves fast. The problem accounts are the ones with incomplete documentation — a procedure note that references a diagnosis by implication but doesn't state it explicitly, or an order that doesn't match what the note describes. Those require a physician query, which can sit unanswered for days. David also periodically checks whether the charges on an account match what he's coded — mismatches are a revenue and compliance risk he feels responsible for flagging, even though charge capture isn't formally his job.

### Goals

- Assign accurate codes that are fully supported by documentation — first time, every time
- Minimize the number of physician queries he has to send (each one is friction)
- Ensure that what he codes and what gets billed are aligned — he cares about the integrity of the whole encounter, not just his piece
- Keep his coding accuracy rate above 95% (it's tracked and tied to his review cycle)

### Frustrations

- **Documentation gaps:** The charge was placed but the clinical note doesn't fully support it — or vice versa. He has to query or hold the account, which creates backlog.
- **Disconnect between coding and charging:** He finishes coding an account and has no easy way to verify the charges are consistent. He's found billing errors *after* a claim went out, which is worse.
- **Physician query lag:** Queries sit unanswered for days. He has no visibility into whether a query was even read.
- **Outpatient complexity:** Outpatient coding guidelines are different from inpatient, and the volume is higher. He sometimes feels like he's coding on an assembly line.

### How He Measures Success

- Coding accuracy rate (audited quarterly)
- Days to final code (speed matters for cash flow)
- Physician query rate — fewer is better; it signals documentation is improving
- Number of charge-code mismatches he catches before claims submission

### What Would Make Him Love a Feature

- A side-by-side view of charges and coded diagnoses/procedures that flags inconsistencies before the claim goes out
- Automated detection of documentation gaps so he can proactively query instead of discovering issues at coding time
- A physician query tool that's integrated — send, track, and receive responses without leaving his workflow
- Anything that helps him prioritize the most complex or high-risk accounts rather than working the queue in pure FIFO order

### What Would Make Him Reject a Feature

- Features that blur the line between coding and billing — he's protective of coding integrity and doesn't want the tool to "suggest" codes based on charges (it should be the other way around)
- Anything that increases his query volume without improving documentation quality upstream
- Dashboards with metrics he can't act on — he wants actionable information, not data for data's sake

---

## Persona 3: Patricia "Trish" Williams — Revenue Integrity Manager

**Title:** Director of Revenue Integrity  
**Organization type:** Large academic medical center, multiple outpatient locations  
**Experience:** 15 years in healthcare finance; previous roles in compliance and managed care contracting  
**Tech comfort:** Low-to-moderate for day-to-day tools; high for interpreting reports and data

### Day in the Life

Trish's day is split between her team and her leadership. Mornings are for her team — checking productivity dashboards, reviewing escalations from the prior day, and quick check-ins with her two leads (one covering HIM, one covering charge audit). Afternoons are meetings: a weekly with the CFO, a bi-weekly with clinical department heads, a monthly compliance committee. She spends significant time preparing materials — pulling data from multiple systems, reconciling numbers, and translating operational work into financial terms her audience understands. She has a team of 12 and is currently trying to justify adding two more FTEs, which means she needs to show concrete throughput and recovery data. At any given time she's also managing at least one audit — either internal compliance or external payer.

### Goals

- Maximize revenue recovery across all outpatient service lines, with special focus on high-volume procedure areas
- Build a defensible compliance posture — she needs to be able to show that charge capture practices would survive a payer or OIG audit
- Demonstrate the ROI of her team clearly enough to protect (and grow) her budget
- Identify systemic issues — not just one-off errors, but patterns that point to process or education problems in clinical departments

### Frustrations

- **Data lives in silos:** She pulls productivity data from one system, recovery data from another, and compliance metrics from a third. Reconciling them for a CFO report takes hours.
- **Lagging indicators:** By the time she sees a trend in her data, it's been happening for weeks. She wants early warning signals.
- **Clinical department relationships:** Getting department heads to care about charge integrity requires her to speak their language (quality, documentation, workflow) not hers (revenue, compliance risk). It's a constant translation effort.
- **Difficulty quantifying "prevented loss":** Her team catches problems before claims go out — but that prevented loss is invisible in financial reports. She can only show recovery, not avoidance.

### How She Measures Success

- Total dollars recovered (monthly, quarterly, annually)
- Team productivity (accounts reviewed per FTE per day)
- Charge capture rate by service line
- Compliance audit outcomes — clean audits are a win; findings require remediation plans
- Trend direction — are the same errors repeating, or is she seeing improvement?

### What Would Make Her Love a Feature

- Executive-ready reporting: one-click exports she can drop directly into a CFO deck
- Trend analytics: show her which departments or charge types are generating the most flags over time
- Benchmarking: how does her team's recovery rate compare to similar organizations?
- Proactive alerts on emerging patterns — before they become material problems
- Anything that helps her quantify prevented loss, not just recovered revenue

### What Would Make Her Reject a Feature

- Features that only benefit frontline specialists without rolling up to management visibility
- Tools that require her team to change workflows significantly without a clear ROI case she can present to leadership
- Anything that increases compliance risk — if a feature could be misconstrued as upcoding support, she'll shut it down regardless of the revenue upside
- Reporting that's difficult to export or doesn't match the format her CFO expects

---

## Quick Reference

| | Maria Santos | David Kim | Trish Williams |
|---|---|---|---|
| **Role** | Revenue Integrity Specialist | HIM Coder (Outpatient) | Director, Revenue Integrity |
| **Primary focus** | Daily charge audit queue | Accurate coding + charge alignment | Team performance + executive reporting |
| **Biggest pain** | Context switching across systems | Charge-code mismatches found too late | Data silos making reporting painful |
| **Success metric** | Queue clearance + charges corrected | Coding accuracy rate | Dollars recovered + compliance posture |
| **Feature dealbreaker** | Adds steps without clear payoff | Suggests codes based on charges | Increases compliance risk |
| **Feature dream** | Everything in one place | Charges and codes reconciled pre-claim | Exec-ready trend reporting |
