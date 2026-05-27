# PRD: SmarterCharges Analytics Dashboard (MVP)

## Documents this PRD references:

- Metrics Definitions (Original Document)
    - [Charges Customer-Facing Metrics](https://www.notion.so/Charges-Customer-Facing-Metrics-295245f779a58079a477cf9e21525413?pvs=21)
- Pre-bill Customer-Facing Analytics (for Reference)
    - [Teams ](https://www.notion.so/Teams-326245f779a580849ac6c0d1f33670a6?pvs=21)

## Objective

- Deliver the first iteration of a customer-facing analytics dashboard for SmarterCharges

## Charges Dashboard Overview

*Each customer-facing analytics dashboard for every product should include product analytics organized into the following sections:*

| Section | Target Audience | Description (aligned with Prebill) | Status |
| --- | --- | --- | --- |
| Impact | Executives, Managers | What did we win? Where did it come from? | Ready for Review |
| Opportunities | Executives, Managers | What’s left on the table? Why? What can I do about it?  | Ready for Review |
| Team | Managers | How is work getting done in my team?
How are individuals on my team performing? | Out of Scope for MVP |
| Individual Insights | Reviewers | How am I doing?  | Out of Scope for MVP |

#### General Dashboard Set-Up Process

*This process is cross-product and defined by the DA team.*

1. Align on key metrics & definitions internally (first pass created by Charges DA team, alignment with PM)
2. Develop required metrics in semantic layer (Charges DA team)
3. Build out pages and visualizations in Omni (DX DA team)
4. Gather feedback from internal stakeholders (Design, CS, Sales, PM, Executives) and iterate
5. Product Dashboard goes live with customers

# Product Narrative

Goal:  It sounds like the goal is to have a talk track that we can train CSMs on for 'this is how you present the metrics to clients and tell the Charges story', and part of the leadership review is us telling this narrative to Jacob and Josh and getting their buy-in before it gets approved to go out.

## SmarterDX platform Narrative

*This is out of scope for MVP.*

Key Questions answered: (to align with Jordy/Aya)

- how much estimated revenue is SmarterDX recovering/proactively saving for their customers?
- how are SmarterDX pre-bill products reducing post-bill/downstream work in the revenue cycle?

## Charges Narrative

*This should largely be aligned with Pre-bill.*

Key Questions answered:

- how effective is the Charges product in helping customers reduce charge leakage and recuperate more revenue?
- north star metric with sub metrics across impact, opportunity, team and individual reviewers
- 

# Scope

## Impact Metrics

<aside>
👥

**Target audience**: Executives, Managers

</aside>

This section captures - **what did we win, and where did it come from?** Three main stories we are trying to tell are: 

1. **Coverage & Throughput** - How many recommendations are we generating, and how much of it is meaningfully evaluated? 
2. **Conversion & Effectiveness** - How often do surfaced findings turn into agreed charges, and how often do those charges result in collected revenue?
3. **Value & Impact** - How much net new revenue are we generating, and how meaningful are the individual findings we're surfacing?

[Charges Metrics](PRD%20SmarterCharges%20Analytics%20Dashboard%20(MVP)/Charges%20Metrics%20360245f779a5804eb33fdf8102e761c9.csv)

## Opportunity

<aside>
👥

**Target audience**: Executives, Managers

</aside>

This section captures -  **what’s left on the table, and why?** Two main stories we are trying to tell are:

**Workload Management-**  How effectively is the team converting incoming findings into reviewed, sent outcomes?

[Charges Metrics ](PRD%20SmarterCharges%20Analytics%20Dashboard%20(MVP)/Charges%20Metrics%20360245f779a5803bae99ee99b42004cc.csv)

## Out of Scope for MVP

- Team Performance Metrics
- Individual Insights Metrics
- # of closed recommendations by rejection reason-t***his data is being captured and is starting to be explored; so far reason=duplicate is the only reason that has been implemented.***
- Future Iterations:
    - **Client Action Loop**- How effectively are sent findings translating into agreed charges, and where is the client stalling?
- Filter: User
    - Filter by user(s) who have applied statuses
    - Description: Multi-select. Total recommendations will not apply for users. If multiple users have applied statuses to an opportunity, select the most recent user.

# Top Level Filters

| Filter  | Description | Notes |
| --- | --- | --- |
| **Customer** | Filter by Customer Name. | Single-Select. |
| **Specialty** | Filter by specialty associated with the finding. | Multi-select. |
| **Use Case** | Filter by the specific service line we’re predicting codes for (e.g. IP EM or OP GI) | Multi-select.
~~Should come from internal model tag that we’re implementing.~~ |
| **Service Date** | Filter by opportunities with service date within a specific time period. | Range select. Filter is based on recommendation service date, not action date (e.g. agree can be outside of the time period but would be included if it applies to an opportunity within the service period). |
| **Facility** | The specific hospital facility associated with the finding. | Multi-select. |
| **CPT/HCPCS family** | The specific CPT/HCPCS family | Multi-select |
| **Date of Last Review** | Filter by date of Last Review | Range Select. |

# **Design Guidelines**

Visual design should follow the guidelines set forth by Justin Ranton in the [Detailed Design System Visual Guidelines for External Tools](https://www.notion.so/Detailed-Design-System-Visual-Guidelines-for-External-Tools-35f245f779a581c1886ada425a8c96af?pvs=21). 

***Feedback***

PM will own gathering feedback on the analytics dashboard from necessary internal stakeholders (CS, Design, Execs, etc) before push to production.

# Acceptance Criteria

### Semantic Layer

- All Impact and Opportunity metrics defined in the PRD are built and validated in the semantic layer in Omni
- Metrics pulled with and without the semantic layer return identical values
- Semantic layer definitions match the agreed metric definitions document (Charges Customer-Facing Metrics)
- All metrics are filterable by the top-level filters defined in the PRD
- Semantic layer has been reviewed and signed off by the Charges DA team prior to dashboard build

### Technical Requirements

- Data should be updated at least daily, and the last updated at time should be displayed.

# Success Metrics

- Dashboard goes live by aligned on launch date with all Impact and Opportunity metrics defined in this PRD fully functional
- All metrics validated against source data with zero material discrepancies prior to go-live
- Executive sign-off obtained before customer release
- Live customers actively accessing the dashboard within 2 weeks of go-live

# Artifacts

- https://www.figma.com/design/iKSyZFFxk3NZF97dMZroJQ/Charges-Metrics-Wireframes?node-id=0-1&p=f&m=dev
    - suggestions, not informative of final design
- Metrics Definitions (Original Document)
    - [Charges Customer-Facing Metrics](https://www.notion.so/Charges-Customer-Facing-Metrics-295245f779a58079a477cf9e21525413?pvs=21)
- Pre-bill Customer-Facing Analytics (for Reference)
    - [Teams ](https://www.notion.so/Teams-326245f779a580849ac6c0d1f33670a6?pvs=21)

# Project Kick-Off 5/20

## Agenda

- review/align on MVP scope
    - review open questions
- align on roles/responsibilities across teams
- align on project timeline

## Open Questions

- who owns data visualization? if we have suggestions, who should we provide them to?
- are there metrics/capabilities in Omni to understand who accessed dashboard and how they interacted with it?

## Team Alignment

|  | Responsible | Accountable | Consultant | Informed |
| --- | --- | --- | --- | --- |
| product requirements & narrative | Charges PM, Courtney | Charges PM | Aya | Leadership  |
| metrics definitions | Charges DA team, Courtney | Charges DA team | Charges PM | — |
| semantic layer build | Charges DA team, Courtney | Charges DA team | — | Charges PM, Aya |
| Gather Internal Feedback | Charges PM | Charges PM | CS, Sales | Charges DA team, Courtney |
| Leadership Review | Charges PM | Charges PM | — | — |
| build in Omni | Charges DA team | Charges DA team | Sam | Charges PM |
| Go-Live/Customer Alignment | Charges PM | Charges PM | — | Leadership |

## Risks & Dependencies

- Semantic Layer is being built from scratch for Charges (as opposed to using what had been built previously)—> more development time
- Accelerating feedback loops with stakeholders and integrating feedback into build will require involved coordination across teams

[Proposed Project Timeline](PRD%20SmarterCharges%20Analytics%20Dashboard%20(MVP)/Proposed%20Project%20Timeline%20360245f779a580b5943ddfa4f6b4ad7a.csv)

## Requirements for Go-Live

- [ ]  Feedback from CS, Sales (who else?)
- [ ]  Internal QA
- [ ]  Executive Approval

## Analytics Dashboard Narrative

*What decision or action does this dashboard enable?*

*Persona: Executive or Manager*