# SmarterCharges Product Manager Onboarding

**Welcome to the SmarterCharges Team!**

This onboarding guide is designed for a Product Manager joining the Charges team with the goal of scaling impact across 3-10 customers over the next 2-4 weeks.

---

## Overview

**Mission**: Transform charge capture for health systems by leveraging AI to identify missed revenue opportunities and improve charge integrity.

**Your Focus**: Scale SmarterCharges from pilot/early customers to 3-10 active implementations while building product-market fit and refining the roadmap.

**Key Success Metrics**:
- Customer satisfaction and adoption rates
- Revenue impact per customer
- Model precision and recall
- Time-to-value for new implementations

---

## Week 1: Product Foundations & Team (Days 1-5)

### Goals
- Understand the SmarterCharges value proposition and theory of the case
- Meet core team members across functions
- Understand the customer landscape and scaling challenge
- Get access to all necessary systems and tools

### IT & Systems Setup

**Essential Access** (coordinate with IT via #it-help-smarterdx):
- [ ] Email / Google Drive
- [ ] Google Calendar / Google Meet
- [ ] Slack channels:
  - [ ] #team-charges (main channel)
  - [ ] #team-charges-tech
  - [ ] #team-charges-implementation
  - [ ] #team-charges-annotations
  - [ ] #team-charges-releases
  - [ ] #gtm-charges
- [ ] Notion (product documentation)
- [ ] Zoom Account
- [ ] Teams Account
- [ ] Paycomm (payroll)
- [ ] Ramp (expenses)
- [ ] Fireflies (meeting recordings)
- [ ] Snowflake (data warehouse)
- [ ] Hex (analytics)
- [ ] Product access (demo/staging environments)

### Core Reading & Viewing

**Product Fundamentals**:
1. **Charges Theory of the Case.png** - Review the value chain from client perception → scalable identification → meaningful presentation → actionable findings → revenue capture
2. **SmarterCharges User Guide.pdf** - Understand core features:
   - AI-powered charge recommendations
   - Evidence panel with supporting documentation
   - Workflow management (New → In Review → Accepted/Rejected)
   - Specialty filtering and queue management
3. **Charges Onsite 2026.pdf** - Sales and value proposition materials

**Strategic Context**:
- [ ] Acronym Guide (healthcare/RCM terminology)
- [ ] PHI guidelines and compliance
- [ ] Charges vis-à-vis SmarterDx (how Charges fits with Prebill product)
- [ ] [WIP] Charges - PRFAQ
- [ ] Charges Pre-Development Readout (60%)
- [ ] SmarterCharges Pricing Strategy - August 2025
- [ ] Expected Reimbursement Considerations for Charges Product

**Video Training**:
- [ ] Charges Training for Integration Team (Block 1 of 2)
- [ ] SmarterDx Orientation - "How we get from data to revenue"
- [ ] CRT product walkthrough recording
- [ ] Carson Onboarding: Charges recording

### Customer Landscape

**Review**:
- [ ] **Charges Customer Tracker.xlsx** - Understand current customers, pipeline, implementation status
- [ ] Sample pilot agreements:
  - UCLA PILOT AGREEMENT CHARGES
  - Duke PILOT AGREEMENT CHARGES
  - Novant PILOT AGREEMENT CHARGES
  - Montefiore PILOT AGREEMENT CHARGES
  - MHS PILOT AGREEMENT CHARGES

**Current Customers** (as of your review):
- UCLA
- Duke
- Novant
- Montefiore
- Memorial Health System (MHS)
- FMOLHS, MMC, WPH (integration change requests in progress)

**Scaling Question**: What are the common patterns and unique requirements across these 3-10 customers?

### Key Meetings to Schedule

**Week 1 Priority** (30-45 min intro calls):
- [ ] Lisa Sanchez (Charge Integrity Specialist) - Domain expert
- [ ] Mahya Hemmat (Data Science) - Model development
- [ ] Greg Scott (Engineering Manager) - Technical architecture
- [ ] Jacob Schiftan (VP of Product) - Product strategy
- [ ] Caesar Wirichaga (User Experience) - UX/UI and user research
- [ ] Oliver Wang (Data Science) - Model implementation
- [ ] Andrew Goh (Data Analytics) - Success metrics
- [ ] Tom Smith (Implementation) - Customer onboarding

**Recurring Meetings** (ask Barry to add you):
- [ ] Charge Squad Weekly
- [ ] Charges Retro
- [ ] Charges Tech Standup

### Hands-On Activities

1. **Product Demo**: Request staging/demo access and walk through:
   - Login and navigation
   - Reviewing a charge recommendation
   - Understanding the evidence panel
   - Filtering by specialty, status, date
   - Marking recommendations (Accept, Reject, In Review)

2. **Customer Research**: Pick one pilot customer (e.g., UCLA or Duke) and review:
   - Pilot agreement
   - Implementation timeline
   - Specialty focus areas
   - Success metrics

### Key Questions to Explore

**Product Questions**:
- What is the core value proposition? (Answer: AI identifies missed charge opportunities, provides evidence, captures revenue)
- How does this differ from Prebill? (Pre-adjudication charge capture vs. pre-bill coding review)
- What are the key features users love? What are pain points?

**Customer Questions**:
- What are the common implementation patterns?
- What specialties are seeing the most traction?
- What are the biggest barriers to value realization?

**Team Questions**:
- Who owns what? (DS = model, Eng = platform, Implementation = onboarding, CS = ongoing success)
- How do customer requests flow into the roadmap?

---

## Week 2: User Workflows & Domain Knowledge (Days 6-10)

### Goals
- Deeply understand the Jobs-to-be-Done for charge integrity teams
- Learn medical coding fundamentals (CPT, E/M, modifiers)
- Map the end-to-end user workflow
- Understand how SmarterCharges fits into the RCM process

### Core Reading & Viewing

**User Research & JTBD**:
- [ ] **Charges Jobs to Be Done Figma** - User personas, workflows, pain points
- [ ] **Charge Integrity Specialist Case Study.docx** - Real-world workflows
- [ ] **Charges Pilot Client Go-Live Workflow.docx** - Implementation lifecycle

**Domain Knowledge**:
- [ ] **Duke/Critical_Care_Documentation_Guidelines.docx** - Specialty guidelines
- [ ] **Duke/Tip Sheet for ED Critical Care.docx**
- [ ] **Duke/Tip sheet_Modifiers.docx**
- [ ] **MCL_GI_coding_guidelines.docx** - GI specialty coding
- [ ] **St. Bernards - EM ER Facility Mapping 2025.xlsx** - E/M level mapping

### Key Meetings to Schedule

**Week 2 Priority**:
- [ ] Brittany Bradd (Charge Integrity Specialist) - Workflow deep-dive
- [ ] Nick Larsen (Implementation) - Customer onboarding process
- [ ] Sandhya Advani (Customer Success) - Post-implementation success
- [ ] Jaron Douglas (Product Marketing) - Positioning and messaging
- [ ] Jenna Klockenbrink (Director of Product for New Products) - Product strategy

### Domain Knowledge Deep-Dive

**Understand Charge Capture Fundamentals**:

1. **What is Charge Capture?**
   - Process of documenting and billing for services provided
   - Occurs pre-adjudication (before claim submission to payer)
   - Critical for revenue cycle management (RCM)

2. **Who Are the Users?**
   - **Charge Integrity Analysts**: Review recommendations, validate against documentation
   - **Revenue Cycle Leaders**: Oversee teams, track metrics
   - **Coding Teams**: May collaborate on complex cases
   - Inpatient vs. Outpatient teams (different volume/accuracy constraints)

3. **Key Medical Coding Concepts**:
   - **CPT Codes**: Current Procedural Terminology (e.g., 99232 for hospital visit E/M)
   - **E/M Codes**: Evaluation and Management (levels 1-5 based on complexity, time, decision-making)
   - **Modifiers**: Additional code context (e.g., -25 for significant, separately identifiable E/M)
   - **Global Periods**: Post-operative periods where certain charges are bundled
   - **Specialties**: GI, Cardiology (Cath Lab), Critical Care, POCUS, Surgery, etc.

4. **Revenue Cycle Context**:
   - **Pre-adjudication**: Where SmarterCharges operates (before claim submission)
   - **Adjudication**: Payer reviews and pays/denies claim
   - **Post-adjudication**: Denials management (potential future trigger)

### Hands-On Activities

1. **Shadow a Charge Integrity Specialist**:
   - Watch Lisa or Brittany review cases in the product
   - Understand their decision-making process
   - Learn what "good evidence" looks like

2. **Walk Through Customer Workflows**:
   - Review UCLA or Duke implementation
   - Map out: Data ingestion → Model runs → Recommendations surface → User reviews → Charges captured → Revenue impact

3. **Product Feature Deep-Dive**:
   - Evidence panel rationale (AI-generated summary)
   - Supporting evidence with highlighted text
   - E/M level adjustments
   - Global period detection
   - Status workflow (New → In Review → Accepted/Disagree/Duplicate)

### Key Questions to Explore

**User Workflow**:
- [ ] Where does charges fall in the RCM process? (Pre-adjudication)
- [ ] Are Outpatient vs Inpatient teams different? (Volume, accuracy, throughput constraints)
- [ ] What triggers the workflow? (Daily queue refresh, specialty focus, high-value opportunities)
- [ ] How do users validate recommendations? (Review evidence, check chargemaster, verify in EHR)
- [ ] What happens after acceptance? (Manual entry into charge capture system - no auto-billing yet)

**User Personas**:
- [ ] Is the main user the Charge Analyst? (Yes, primary persona)
- [ ] What handoffs exist? (Queries to physicians, escalations to coding team, collaboration with RCM leaders)
- [ ] Do you have access to the hospital's chargemaster? (Implementation-dependent)

**Customer-Specific**:
- [ ] How do customer workflows differ? (Specialty focus, team size, review cadence, accuracy vs. throughput)
- [ ] What customizations are most common? (Specialty filters, risk thresholds, reporting)

---

## Week 3: Data Science, Engineering & Analytics (Days 11-15)

### Goals
- Understand the DS model architecture and how it generates recommendations
- Learn the data engineering pipeline and systems
- Define success metrics and how to track them
- Understand technical constraints and opportunities

### Core Reading & Viewing

**Data Science**:
- [ ] **Spotlight for Facility Charges** - DS modeling approach
- [ ] **Spotlight for capturing E/M coding** - E/M-specific model
- [ ] **PRD: Centralized Annotation Environment** - How training data is created
- [ ] **Charges Domain Expansion Strategy** - How to scale to new specialties

**Technical Architecture**:
- [ ] Snowflake access and data schema
- [ ] Hex notebooks for analytics
- [ ] 837 data specifications (claims data format)

### Key Meetings to Schedule

**Week 3 Priority**:
- [ ] Ashton Omdahl (Data Science) - Model performance
- [ ] Michael Bradshaw (Data Science) - Model development
- [ ] Joseph Daws (Machine Learning Engineer) - ML infrastructure
- [ ] Daniel Fontenot (Data Engineer) - Data pipeline
- [ ] Evan Welsh (Data Engineering) - ETL and data availability
- [ ] Kristin Wallace (Data Engineering) - Data quality
- [ ] Ben Kimball (Data Analytics) - Reporting and dashboards
- [ ] Courtney Epstein (Data Analytics Manager) - Analytics strategy

### Data Science Deep-Dive

**How Does the Model Work?**

1. **Spotlight Model Adaptation**:
   - Originally built for Prebill (coding review)
   - Adapted for Charges (missed charge identification)
   - Reviews 100% of records in seconds
   - Identifies opportunities with supporting evidence

2. **Model Inputs**:
   - Clinical documentation (progress notes, H&Ps, procedure notes)
   - Existing charges (from 837 data or EHR)
   - Chargemaster (facility-specific pricing)
   - Specialty and provider data

3. **Model Outputs**:
   - Recommended CPT code
   - Confidence score
   - Supporting evidence (highlighted text from notes)
   - AI-generated rationale summary

4. **Training Data**:
   - Annotations from Charge Integrity Specialists
   - Feedback loop: User accepts/rejects → Model improves
   - Centralized annotation environment for consistent labeling

**Specialty Expansion**:
- How do we ramp up on new specialties? (Annotation → Model training → Validation → Deployment)
- Current focus areas: E/M, GI, Cath Lab, POCUS, Critical Care, Surgery

### Engineering & Systems

**Architecture Components**:
1. **Data Ingestion**: Client data → Snowflake
2. **Model Inference**: Nightly batch runs
3. **Application**: Web UI for users
4. **Integrations**: EHR links, charge capture systems (future)

**Data Sources**:
- [ ] 837 data (claims/charges)
- [ ] Clinical notes (HL7, FHIR)
- [ ] Chargemaster files
- [ ] Provider/specialty mappings

**Key Engineering Contacts**:
- Greg Scott (EM), Charles Peters (FE), Chase Garner (FE), Jonah Kim (BE)

### Success Metrics & Analytics

**Primary Metrics**:
1. **Model Performance**:
   - Precision: % of recommendations that are correct
   - Recall: % of missed charges we identify
   - Acceptance rate: % users accept recommendations

2. **Revenue Impact**:
   - Estimated revenue per recommendation
   - Total revenue captured per customer
   - ROI vs. subscription cost

3. **User Engagement**:
   - Daily active users
   - Time per case review
   - Queue completion rate
   - Time in each status (New → Accepted/Rejected)

4. **Operational**:
   - Queue size and aging
   - Recommendations hidden after 14 days (New) or 21 days (In Review)
   - Duplicate detection (auto-marked when charge added to patient record)

**Analytics Tools**:
- Hex notebooks for ad-hoc analysis
- Customer dashboards (in-product or external)
- Weekly/monthly reporting

### Hands-On Activities

1. **Review Model Performance**:
   - Analyze precision/recall by specialty
   - Review edge cases and false positives
   - Understand model limitations

2. **Explore Data Pipeline**:
   - Walk through Snowflake schema
   - Review sample 837 data
   - Understand data latency and refresh cycles

3. **Build Sample Analysis**:
   - Pick one customer (e.g., UCLA)
   - Analyze acceptance rates by specialty
   - Calculate estimated revenue impact
   - Identify opportunities for improvement

### Key Questions to Explore

**Data Science**:
- [ ] How has the Spotlight model been adapted for Charges? (Trained on charge-specific annotations)
- [ ] How do you handle different charge amounts by type? (Chargemaster lookup per facility)
- [ ] Are we focused on 837 data as main source? (Yes, plus clinical notes)
- [ ] What do we do about edge cases? (Annotation → Model retraining → Validation)

**Systems**:
- [ ] What systems do we integrate with? (EHR for notes, charge capture systems - manual today)
- [ ] Map of data sources used on client side? (837, ADT, clinical notes, chargemaster)
- [ ] Data latency and refresh frequency? (Daily batch runs)

**Metrics**:
- [ ] What is "good" precision/recall? (Target: >70% precision, >50% recall - varies by specialty)
- [ ] How do we track real revenue impact? (Requires client follow-up on accepted charges)
- [ ] What are leading indicators of customer success? (Acceptance rate, daily engagement, queue aging)

---

## Week 4: Customer Success & Scaling Strategy (Days 16-20)

### Goals
- Understand the end-to-end implementation lifecycle
- Learn from customer-specific use cases and wins
- Define the roadmap for scaling to 3-10 customers
- Begin contributing: scope tickets, attend customer calls, identify opportunities

### Core Reading & Viewing

**Implementation & Customer Success**:
- [ ] **Charges Pilot Client Go-Live Workflow.docx** - Step-by-step implementation process
- [ ] **Charges - Product Development Phase Checklist.xlsx** - Development lifecycle
- [ ] **[SPADE] Charges-to-Pilot.docx** - Pilot transition framework
- [ ] **SmarterCharges Comments Feature Guide.docx** - Feature rollout example

**Customer-Specific Materials**:
- [ ] UCLA implementation kick-off presentation
- [ ] UCLA ASAP Scoring System (prioritization framework)
- [ ] Duke pilot agreement and specialty focus
- [ ] St. Bernards Charges Discussion presentation

**Specialty Deep-Dives**:
- [ ] **2025 GI CPT Code Review.xlsx** - GI use cases
- [ ] **2025 Cath Lab CPT Review.xlsx** - Cardiology use cases
- [ ] **Hernia Repair.xlsx** - Surgical use cases
- [ ] **POCUS CPT Review.xlsx** - Point-of-care ultrasound
- [ ] **Intro to Cardiac Cath Lab procedures - Notes by Gemini.docx**

### Key Meetings to Schedule

**Week 4 Priority**:
- [ ] Melanie Huffman (CS Ops) - Customer operations
- [ ] Hayley Kenslea (Product Marketing) - Market positioning
- [ ] Drew Haffey, Patrice Tandifor, Sam Wilkinson (team members - various functions)

**Customer Meetings** (shadow/attend):
- [ ] Join a customer QBR or implementation sync
- [ ] Shadow a sales pitch call
- [ ] Attend a technical validation session

### Implementation Lifecycle

**Typical Timeline** (Pilot to Production):

1. **Pre-Sales & Contracting** (Weeks 1-4):
   - Discovery call (pain points, goals, specialty focus)
   - Demo and pitch
   - Pilot agreement signed (UCLA, Duke, Novant examples)

2. **Data Integration** (Weeks 1-6):
   - Technical kick-off
   - Data source identification (837, notes, chargemaster)
   - Snowflake setup and data ingestion
   - Data validation and quality checks

3. **Model Training & Validation** (Weeks 4-8):
   - Specialty prioritization (e.g., GI, Cath Lab, E/M)
   - Annotation environment setup
   - Model training on customer data
   - Precision/recall validation with customer SMEs

4. **Pilot Launch** (Weeks 8-12):
   - User training (Charge Integrity Specialists)
   - Staged rollout (1-2 specialties first)
   - Daily queue monitoring
   - Feedback loops and model tuning

5. **Expansion & Scale** (Months 3-6):
   - Add specialties
   - Increase user adoption
   - Measure revenue impact
   - Move from pilot to production contract

### Customer-Specific Use Cases

**UCLA**:
- Focus: Multi-specialty expansion
- Key feature: ASAP scoring system for prioritization
- Specialty mix: E/M, GI, Surgery
- Success metric: Revenue per encounter

**Duke**:
- Focus: Critical care and ED
- Unique need: Resident provider mapping (NUCC taxonomy codes)
- Documentation guidelines: ED critical care tip sheets
- Success metric: Capture rate for high-acuity E/M

**Novant**:
- Focus: Inpatient charge integrity
- Pilot agreement: Multi-facility rollout
- Success metric: System-wide revenue impact

**St. Bernards**:
- Focus: EM/ER facility charge mapping
- Unique need: Facility vs. professional charge coordination

### Specialty Expansion Strategy

**Current Specialties**:
- **E/M (Evaluation & Management)**: Highest volume, broad applicability
- **GI (Gastroenterology)**: High-value procedures, clear documentation
- **Cath Lab (Cardiology)**: Diagnostic, interventional, therapeutic procedures
- **POCUS (Point-of-Care Ultrasound)**: Growing specialty, often missed
- **Critical Care**: High-complexity, high-reimbursement
- **Surgery**: Hernia repair, other procedures

**Expansion Process**:
1. Identify high-value specialty (customer demand + revenue potential)
2. Gather coding guidelines and CPT references
3. Create annotation environment for training data
4. Train model on specialty-specific patterns
5. Validate with clinical SMEs (Lisa, Brittany)
6. Pilot with 1-2 customers
7. Refine and scale

**Roadmap Considerations**:
- Which specialties have most customer demand?
- Which have highest revenue impact?
- Which can leverage existing model infrastructure?
- What's the annotation effort required?

### Scaling to 3-10 Customers: Key Considerations

**Operational Readiness**:
- [ ] Can we onboard customers in parallel? (Implementation team capacity)
- [ ] What's the average time-to-value? (8-12 weeks pilot to launch)
- [ ] What blockers slow implementations? (Data quality, annotation capacity, model validation)

**Product Gaps**:
- [ ] What features do customers request most? (Review customer change requests)
- [ ] What's missing from pilot agreements? (Auto-billing integration, advanced reporting, multi-facility support)
- [ ] Where do users struggle? (Complex cases, edge cases, global period logic)

**Go-to-Market**:
- [ ] What's the sales pitch for customers 6-10? (Case studies, ROI data, specialty breadth)
- [ ] How do we position vs. competitors? (AI-powered, clinician-built, evidence-based)
- [ ] What's the pricing model? (Subscription, per-encounter, revenue-share)

**Team Scaling**:
- [ ] Do we need more Charge Integrity Specialists? (Annotation capacity)
- [ ] Data science capacity for new specialties?
- [ ] Implementation team for parallel onboarding?

### Hands-On Activities

1. **Customer Deep-Dive**:
   - Pick one customer (e.g., UCLA or Duke)
   - Review their full journey: pilot agreement → implementation → go-live → results
   - Document lessons learned

2. **Roadmap Prioritization**:
   - Review customer change requests from FMOLHS, MMC, WPH
   - Categorize by theme (specialty expansion, workflow improvements, integrations, reporting)
   - Draft a prioritization framework (customer impact + effort + strategic value)

3. **Scope Your First Tickets**:
   - Identify a small improvement from customer feedback
   - Write a user story and acceptance criteria
   - Review with engineering in Charges Tech Standup

4. **Attend Customer Meetings**:
   - Shadow a customer QBR or implementation sync
   - Take notes on pain points, feature requests, wins
   - Follow up with action items

### Key Questions to Explore

**Implementation**:
- [ ] What are common implementation blockers? (Data quality, chargemaster access, user training)
- [ ] How long does each phase take? (Data integration: 4-6 weeks, Model training: 2-4 weeks, Pilot: 4-8 weeks)
- [ ] Who owns client relationships? (Sales → Implementation → Customer Success)

**Customer Success**:
- [ ] How do we measure success? (Revenue impact, acceptance rate, user satisfaction, expansion to new specialties)
- [ ] What triggers expansion from pilot to production? (Proven ROI, user adoption, executive buy-in)
- [ ] How do we handle edge cases and exceptions? (Escalation to Lisa/Brittany, model retraining)

**Product Roadmap**:
- [ ] What's the 6-month roadmap? (Specialty expansion, workflow improvements, integrations)
- [ ] What are must-haves for scaling to 10 customers? (Multi-facility support, advanced analytics, auto-billing)
- [ ] What features differentiate us? (AI rationale, evidence panel, specialty breadth)

---

## Key Resources & Contacts

### Team Directory

**Product**:
- Jacob Schiftan (VP of Product)
- Jenna Klockenbrink (Director of Product for New Products)
- Barry [Last Name] (Product Manager - your peer/manager)

**Clinical Ops / Domain Experts**:
- Lisa Sanchez (Charge Integrity Specialist)
- Brittany Bradd (Charge Integrity Specialist)

**Data Science**:
- Mahya Hemmat
- Oliver Wang
- Ashton Omdahl
- Michael Bradshaw

**Machine Learning**:
- Joseph Daws

**Engineering**:
- Greg Scott (Engineering Manager)
- Charles Peters (Software Engineer - Frontend)
- Chase Garner (Software Engineer - Frontend)
- Jonah Kim (Software Engineer - Backend)

**Data Engineering**:
- Daniel Fontenot
- Evan Welsh
- Kristin Wallace

**Data Analytics**:
- Andrew Goh
- Ben Kimball
- Courtney Epstein (Manager)

**Implementation**:
- Tom Smith
- Nick Larsen

**Customer Success**:
- Sandhya Advani
- Melanie Huffman (CS Ops)

**Product Marketing**:
- Jaron Douglas
- Hayley Kenslea

**User Experience**:
- Caesar Wirichaga

### Key Slack Channels

- **#team-charges**: Main team channel
- **#team-charges-tech**: Engineering discussions
- **#team-charges-implementation**: Customer onboarding
- **#team-charges-annotations**: Annotation/training data
- **#team-charges-releases**: Release notes and updates
- **#gtm-charges**: Go-to-market discussions

### Important Links

- **Product**: SmarterCharges app (get access from IT)
- **Documentation**: Notion workspace (06 Product: SmarterCharges)
- **Analytics**: Hex notebooks, Snowflake
- **Design**: Figma (Charges Jobs to Be Done)
- **Recordings**: Fireflies for meeting recordings

### Recurring Meetings

- **Charge Squad Weekly**: Full team sync
- **Charges Retro**: Sprint retrospective
- **Charges Tech Standup**: Engineering standup
- **Customer QBRs**: Quarterly business reviews with customers

---

## Success Checklist: End of Week 4

By the end of your first 4 weeks, you should be able to:

**Product Knowledge**:
- [ ] Explain the SmarterCharges value proposition to a new customer
- [ ] Walk through the product UI and key workflows
- [ ] Describe how the AI model generates recommendations
- [ ] Explain key medical coding concepts (CPT, E/M, modifiers)

**Customer Understanding**:
- [ ] Name 5+ current customers and their specialty focus
- [ ] Describe the typical implementation timeline
- [ ] Identify common customer pain points and requests
- [ ] Explain how we measure customer success

**Team Collaboration**:
- [ ] Know who to ask for DS questions, engineering questions, customer questions
- [ ] Have met 1:1 with all key stakeholders
- [ ] Attend all recurring team meetings
- [ ] Start contributing in standups and retros

**Hands-On Contribution**:
- [ ] Scoped and written 2-3 tickets for the backlog
- [ ] Attended at least one customer call
- [ ] Reviewed customer feedback and prioritized requests
- [ ] Drafted initial ideas for 3-10 customer scaling roadmap

**Strategic Thinking**:
- [ ] Identified 3 product gaps for scaling
- [ ] Prioritized 2-3 specialty expansion opportunities
- [ ] Proposed 1-2 operational improvements
- [ ] Outlined initial 6-month roadmap themes

---

## Ongoing Development

**Month 2+**:
- Lead customer calls and demos
- Own a roadmap theme (e.g., specialty expansion, workflow improvements)
- Drive sprint planning and backlog refinement
- Build relationships with customers 6-10 in pipeline
- Partner with Product Marketing on case studies and sales materials
- Present at team retros and all-hands meetings

**Continuous Learning**:
- Shadow Charge Integrity Specialists regularly
- Review new customer contracts and change requests
- Stay current on healthcare/RCM industry trends
- Deepen specialty knowledge (attend webinars, read coding guidelines)
- Collaborate with Data Science on model improvements

---

## Questions or Support?

- **Technical issues**: #it-help-smarterdx
- **Product questions**: Jacob Schiftan, Jenna Klockenbrink, Barry
- **Customer questions**: Tom Smith (Implementation), Sandhya Advani (CS)
- **Domain questions**: Lisa Sanchez, Brittany Bradd
- **General support**: support@smarterdx.com

**Welcome to SmarterCharges! We're excited to have you on the team. Let's transform charge capture together.**
