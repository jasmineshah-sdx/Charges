# PRD: SmarterCharges Analytics MVP

## Objective

- Deliver first iteration of customer-facing analytics dashboard for SmarterCharges

## Analytics Dashboard Overview

#### Set-up Process

*This process is cross-product and defined by the DA team.*

1. Align on key metrics & definitions internally (first pass created by Charges DA team, alignment with PM)
2. Develop required metrics in semantic layer (Charges DA team)
3. Build out pages and visualizations in Omni (DX DA team)
4. Gather feedback from internal stakeholders (Design, CS, Sales, PM, Executives) and iterate
5. Product Dashboard goes live with customers

#### Dashboard Layout

*Each customer-facing analytics dashboard for every product, should have product analytics that fall into the following sections:*

| Section | Description* (from Prebill) |
| --- | --- |
| Impact | What did we win? Where did it come from? |
| Opportunities | What’s left on the table? Why? |
| Team | How is work getting done in my team?
How are individuals on my team performing? |
| Insights | How am I doing?  |

# Scope

## Target Audience

<aside>
👥

**Target audience**: Executives, Managers

</aside>

The expected end user of the customer-facing analytics dashboard is a Charge Executive or team manager.

A Charge Capture Specialist Team Manager oversees a team responsible for reviewing and validating billable services in hospital inpatient and outpatient settings, ensuring accurate CPT/HCPCS code capture to maximize revenue recovery. This manager balances operational efficiency with financial performance, distributing charge recommendation workload across specialists while monitoring team accuracy and throughput. They use a customer-facing analytics dashboard to track aggregate team performance, identify high-value unworked recommendations to prioritize, assess capacity against incoming volume, and demonstrate the tangible revenue impact their team delivers to hospital leadership. The dashboard enables them to make data-driven decisions about resource allocation, spot bottlenecks in their workflow, and quantify the ROI of both their team and the SmarterCharges tool.

## Overview

| Section | Status | Description |
| --- | --- | --- |
| Impact | Ready for Review | What can Charges provide |
| Opportunities | Ready for Review | What can Charges provide? |
| Team | Out of Scope  | How is my team doing? Aggregate metrics |
| Individual | Out of Scope | How is my operational performance? |

## Impact Metrics

This section captures - **what did we win, and where did it come from?** Three main stories we are trying to tell are: 

1. **Coverage & Throughput** - How many recommendations are we generating, and how much of it is meaningfully evaluated? 
2. **Conversion & Effectiveness** - How often do surfaced findings turn into agreed charges, and how often do those charges result in collected revenue?
3. **Value & Impact** - How much net new revenue are we generating, and how meaningful are the individual findings we're surfacing?

For a given period of time selected i.e. batch, date of review:

[Charges Metrics](PRD%20SmarterCharges%20Analytics%20MVP/Charges%20Metrics%20360245f779a5804eb33fdf8102e761c9.csv)

### Out of Scope for MVP

1. **Documentation Dependency & Evidence Quality** - How often are findings well-supported by clinical documentation, and how much friction does documentation introduce into the review process? ***not currently collecting data to report on this*** 

## Opportunity

This section captures -  **what’s left on the table, and why?** Two main stories we are trying to tell are:

1. **Workload Management-  How effectively is the team converting incoming findings into reviewed, sent outcomes?**
2. **Client Action Loop- How effectively are sent findings translating into agreed charges, and where is the client stalling?**

For a given period of time selected i.e. batch, date of review:

[Charges Metrics ](PRD%20SmarterCharges%20Analytics%20MVP/Charges%20Metrics%20360245f779a5803bae99ee99b42004cc.csv)

### Out of Scope for MVP

- # of closed recommendations by rejection reason-we don’t currently capture this data
- Overall Review Metrics
- Individual Review Metrics

## Top Level Filters

- Customer
- Use case/Specialty
- Facility (if relevant)
- Date of Review (does this align with batch? are customers aware of relationship between date of review & batch?)
    - Batch (is this what end users  see?)
- CPT_HCPCS_Code and family

## **Design Guidelines**

Visual design should follow the guidelines set forth by Justin Ranton in the [Detailed Design System Visual Guidelines for External Tools](https://www.notion.so/Detailed-Design-System-Visual-Guidelines-for-External-Tools-35f245f779a581c1886ada425a8c96af?pvs=21). 

***Feedback***

PM will own gathering feedback on the analytics dashboard from necessary internal stakeholders (CS, Design, Execs, etc) before push to production.

## Semantic Layer

For Charges, w

Semantic Layer

1. make sure metrics are captured in semantic layer
2. review code one more time
3. data analysts build models
4. data pulled with and without semantic layer are the same

# Acceptance Criteria

- semantic layer has been built out in Omni
- 

# Project Kick-off (5/20)

TBD

# Competing Charges DA Priorities (Review on 5/19)

- enabling scalable customer estimates
    - do we anticipate that we will need to support additional customer estimates in the next month?
        - Mclaren
    - is creating more scalable estimates use case dependent? are we in a place where we think we should be thinking about scale
- pipeline alerting
- given that we will also need to create the semantic layer from scratch, can we reduce scope even further?

[Project Timeline](PRD%20SmarterCharges%20Analytics%20MVP/Project%20Timeline%20360245f779a580b5943ddfa4f6b4ad7a.csv)

## Open Questions

- who owns data visualization? if we have suggestions, who should we provide them to?
    - do you want me to add suggestions for visualizations?
- can we reduce scope but still develop semantic layer end to end?
- which metrics?
- Do we want to show agree rate?
    - trying to get away from this overall, but customers want this
    - currently socializing Estimated total revenue, and Estimated total revenue/agree
- $/inpatient discharge-how DX usually reports internally, not being presented to customers
    - Charges also reporting this, need a way to report in a standardized way (estimated total revenue/# of inpatient discharges)
- send rate (we know how many outpatients customers have, we don’t have a good way to know which ones are use case specific patients)
- What should Insights section cover (mentioned on Prebill page)?

# Artifacts

- https://www.figma.com/design/iKSyZFFxk3NZF97dMZroJQ/Charges-Metrics-Wireframes?node-id=0-1&p=f&m=dev
    - suggestions, not informative of final design
- Metrics Definitions (Original Document)
    - [Charges Customer-Facing Metrics](https://www.notion.so/Charges-Customer-Facing-Metrics-295245f779a58079a477cf9e21525413?pvs=21)
- Pre-bill Customer-Facing Analytics (for Reference)
    - [Team ](https://www.notion.so/Team-326245f779a580849ac6c0d1f33670a6?pvs=21)