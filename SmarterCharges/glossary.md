# SmarterCharges Glossary

---

## SmarterDX Specific Nomenclature

**Account Hold / Chart Hold**
A workflow used to prevent clients from billing charts that ClinOps are currently looking at.

**CRT — Client Review Tool**
The app that clients see to review SmarterDX recommendations.

**ClinOpsSD — Clinical Operations**
The human backbone of SDX; they look at charts and correct what the robots said.

**CVM — Chart View Migration**
New way of distributing workload to ClinOps.

**CVP — Clinical Validation Platform**
Synonymous with CVM. ClinOps review platform.

**DAN — Diagnosis Aware Note**

**Diagnosis Finding**
Also known as: Audit, Case, DiagnosisFinding, Opportunity (in Malarkey), Recommendation, Suggestion (in CRT). What statistical analysis and ClinOps review and is ultimately shown to clients in the CRT.

**Diagnosis Result**
Documentation supporting a Diagnosis Finding, arguing its clinical validity.

**DNB — Do Not Bill**
A variation of Do Not Final Bill; related to holds placed on claims so they are not billed while the customer is reviewing SmarterDX recommendations.

**DXES — Diagnoses**
Plural of diagnosis (DX).

**Malarkey**
App used by ClinOps to review charts and configure new ruples.

**PCSES — Medical Procedures**
Potentially the pluralization of PCS (Patient Care Services), which is the EMR way of saying procedure.

**QCRE — Quality Check Ruple Evaluation**
Process that runs triggers and generates diagnosis findings. See [Quality Check Ruple Evaluation Step Function](https://www.notion.so/Quality-Check-Ruple-Evaluation-Step-Function-c01c789936ca4706a03c9a60ee89ad5e?pvs=21).

**Ruple**
A rule used in a Malarkey trigger. A colloquial way of saying "rule" — not a tuple of rules as commonly thought.

**Snapshot (Initial and ClinOps)**
Clinical data that caused a trigger is saved. The ClinOps-snapshotted data is shared with the client.

**Trigger**
A collection of Ruples and predicates that, depending on a threshold, create findings in Malarkey. Note: this term is overloaded — it is also used to refer to diagnosis codes, procedure codes, etc., predicted by AI models.

**Upstream**
Processes, problems, and/or products that exist "upstream" relative to Prebill in the real-world Revenue Cycle (e.g., Prior Authorization).

**Downstream**
Processes, problems, and/or products that exist "downstream" relative to Prebill in the real-world Revenue Cycle (e.g., Denials).

> For additional definitions pertaining to report case types (e.g. SDxAdd, SDxRemove), see the [internal reporting glossary on GitHub](https://github.com/smarterdx/internal_reporting/blob/68d8e68a1c4169852599896833d00a35cc45e26d/dw_all/reports/pages/SDx_resources/glossary.md?plain=1#L28).

---

## SmarterPrebill Terminology

> The following definitions and product overview are sourced from the **SmarterPrebill (Prebill) product**.

### How Prebill Works

We process encounters received from a client in batches every day and run them through QCRE. We process each encounter against all of our triggers to produce recommendations. Each recommendation includes evidence for why we believe the recommendation is clinically valid and information about whether there is impact towards revenue or quality. For each encounter in which we find recommendations, we place an account hold to ensure our clients do not bill before we review the encounter.

For each encounter, our clinical staff (ClinOps) reviews every recommendation and determines whether it is clinically valid or not. For valid recommendations, ClinOps will review the suggested evidence or create new evidence based on the patient's EMR data and select which evidence to snapshot. Snapshots are a subset of evidence that we want to send to our clients in order to present a succinct argument that the recommendation is clinically valid.

After sending recommendations to clients, they then review them and can accept or reject our recommendations.

---

### Account Hold
*Other names: chart hold*

An account hold prevents a client from continuing to process or bill for an encounter while we are still working on it. There are two methods:

- **Eager** — assumes all accounts for encounters sent to us should be held; we are responsible for telling clients when to release an account.
- **Minimal** — requires us to explicitly tell a client which accounts to both hold and release.

The ChartHold table tracks what indicators (held, released) we have sent to a client. Currently, account hold information is sent by uploading files to S3 for clients to process.

---

### Client
*Other names: hospital, system, site*

A client is one of the hospital systems currently running our service or in the retrospective stage. Clients are keyed by their DynamoDB ID string. Key fields include:
- **Active** — determines whether certain processes run for that client and whether they appear in API responses.
- **IncludeInQueue** — determines if a client's encounters are actively reviewed by ClinOps.

---

### EHR Data
*Other names: patient's chart, clinical data, EMR data*

Our standardized data model view over clinical and billing data that clients send us in data extracts. Used primarily for running triggers in QCRE and for displaying evidence.

**Visit**

| Table | Description |
|-------|-------------|
| visit | Information regarding the encounter, including patient information |

**Observations**

| Table | Description |
|-------|-------------|
| bmp | Basic Metabolic Panel |
| cbc | Complete Blood Count |
| vital | Collection of min/max pairs for key vitals at a specific time |
| flow | Data recorded for patients over time (vitals, pain levels, symptom changes) |
| lab | Lab values for a patient (e.g., glucose, cortisol) |
| order | Meds ordered for a patient (e.g., med_acetaminophen_iv) |

**Notes**

| Table | Description |
|-------|-------------|
| cdi_query | Documentation request query notes |
| imaging | Imaging notes (e.g., imaging_cardiac, imaging_ct_biopsy) |
| note | Catch-all for all other notes |

**Coding**

| Table | Description |
|-------|-------------|
| dx | Already-coded diagnoses for a patient |
| pc | Already-coded procedures for a patient |
| icd_diagnosis | All ICD codes for diagnoses |
| icd_procedure | All ICD codes for procedures |

---

### Encounter
*Other names: visit, chart*

An encounter refers to a hospital's billing encounter with a particular patient that may represent multiple visits. Encounters are assigned unique IDs called VisitId. An encounter can be **active** (the hospital sends us a billing ID in their daily data extract) or **inactive** (the hospital ceases sending it to us).

---

### Evidence
*Other names: charts/tables*

A subset of a patient's EMR data that presents information on why we are making a particular recommendation. Because a patient's full EMR data can be large, we show ClinOps only the portions relevant to the ruples for the trigger that created the recommendation. All evidence is stored as a JSON object on the TriggerInfo field. Evidence can also be manually created by ClinOps staff via evidence-on-the-fly, stored on the AdditionalEvidence field.

---

### Recommendation
*Other names: trigger, finding, suggestion, case, audit*

The result of a trigger whose ruples have met their conditions for a particular encounter. It is the base unit of work for a client reviewer.

A recommendation moves through the following `review_status` lifecycle:

1. Starts in `STAGED` after being created by QCRE.
2. Passes through ML / robot filters which may:
   - Move it to `SDX_TRIGGER_REJECTED` (dies here).
   - Move it to `FLAGGED`, bypassing initial ClinOps review and moving to second ClinOps review.
   - Leave it in `STAGED` for standard ClinOps review.
3. Some recommendations bypass ClinOps review entirely via the Review Bypass.
4. ClinOps review may:
   - Move it to `FLAGGED` then `PENDING` to be sent to the client.
   - Move it to `SDX_TRIGGER_REJECTED` (if in `STAGED`).
   - Move it to `SDX_FLAG_REJECTED` (if in `FLAGGED`, undergoing secondary review).
5. If set to `PENDING`, further filters may:
   - Move it to `IGNORE` (blocked from the client), accompanied by an `internal_status_override` and a `status_override_reason` (e.g., "No MS impact", "Send throttling").
   - Leave it in `PENDING` for client review.
6. Client review may move it to:
   - `AGREED` (terminal)
   - `REJECTED` (terminal)
   - Interim states indicating deeper review: `QUERY_SENT`, `INTERNAL_TRANSFER`, `DOCUMENTATION_UPDATED`

---

### Review
*Other names: assignment*

A particular instance of ClinOps staff reviewing an encounter and determining whether attached recommendations are valid. There are three types:

- **First review** — review of an encounter with all STAGED or REJECTED recommendations.
- **Second review** — review of an encounter with all FLAGGED or REJECTED recommendations.
- **Restage review** — occurs at most once if the first or second reviewer rejects all recommendations; a new first reviewer is assigned.

Note: Many people can review a chart but only up to 4 will be documented as reviewers (usually 2). The only way to gather all reviewers of an encounter is to query for all unique `LastUpdatedBy` values across all versions of all recommendations for that encounter.

---

### Snapshot
*Other names: clinical evidence*

A subset of evidence selected by ClinOps to narrow down the scope of a patient's EMR data, producing a succinct view of why we believe a particular recommendation is clinically valid. This is what client users see when browsing a "case" in CRT. A snapshot is a JSON object containing a list of IDs pointing to particular pieces of evidence, preserved at the time the snapshot was taken — re-running QCRE will not change the display of evidence to the end user.

---

### Trigger *(Prebill definition)*
*See also: Trigger in SmarterDX Specific Nomenclature above*

A collection of weights attached to ruples. A trigger can contain a single ruple, a sequence of ruples, or a timeframe of ruples. It is run by processing each ruple against conditions in Elasticsearch and summing the weights of all ruples whose conditions are met for a particular encounter. When the combined weights exceed a threshold, the trigger is valid and a recommendation is produced with evidence drawn from all EMR data used by the ruples.

---

## Industry Terminology

**ADT — Admit / Discharge / Transfer**
A category of HL7 messages used by various registration systems in hospitals.

**APR — All Patient Refined**
A classification system used to adjust for severity of illness and risk of mortality. Assigns each patient a severity level based on factors such as age, disease diagnosis, and comorbid conditions.

**APR DRG — All Patient Refined Diagnosis Related Groups**
A patient classification scheme that relates the type of patients a hospital treats to costs incurred. Goes further than the basic DRG system by incorporating age, severity of illness, and comorbidities to help hospitals more accurately predict resource needs and estimate costs.

**APR SOI — All Patient Refined Severity of Illness**
The severity-of-illness sub-score within the APR-DRG system.

**BMP — Basic Metabolic Panel**
One of the critical pieces of data exposed in the Client Review Tool.

**CBC — Complete Blood Count**
One of the critical pieces of data exposed in the Client Review Tool.

**CC — Comorbid Condition**
A secondary diagnosis that, when present alongside a primary diagnosis, affects DRG assignment and reimbursement.

**CDI — Clinical Documentation Integrity / Improvement**
The team and process responsible for correcting medical documentation. CDI specialists query physicians to close documentation gaps before coding, supporting accurate DRG assignment and appropriate reimbursement.

**CDS — Clinical Documentation Specialist**
A person working on the CDI team.

**CDS — Clinical Decision Support**
Also used to refer to the program run by Centers for Medicare and Medicaid Services. (Note: same acronym as Clinical Documentation Specialist — context determines meaning.)

**CED — Clinical Entity Detection**

**CMS — Centers for Medicare & Medicaid Services**
The federal agency that administers Medicare and Medicaid programs and sets reimbursement rules.

**CPT — Current Procedural Terminology**
Standardized 5-digit codes maintained by the American Medical Association (AMA) used by hospitals and payers to identify services and procedures performed for patients.

**Discharge**
The formal release of a patient from inpatient care. Discharge triggers the closing of the inpatient account and starts the billing clock — charges must be finalized and submitted to the payer after this point.

**Discharge Date**
The calendar date the patient left inpatient care. Critical for billing because it determines the end of the billable episode, affects length-of-stay calculations, and is used to assign the correct MS-DRG.

**DNFB — Discharged, Not Final Billed**
The time a chart has spent post-discharge without being billed. A key revenue cycle KPI — high DNFB indicates a backlog risk.

**DNB — Do Not Bill**
A hold status placed on a claim to prevent it from being submitted to a payer.

**DRG — Diagnosis Related Group**
A system to categorize patients with similar diagnoses. The hospital is reimbursed based on DRG weight × negotiated rate.

**DTM Team — Discharge and Transfer Management**
Manages the logistical and administrative process around patient discharge, including ensuring correct discharge status codes are captured (e.g., discharged to home vs. SNF vs. expired). Discharge status affects DRG payment and post-acute transfer payment rules.

**DX — Diagnosis / Diagnoses**

**Elixhauser**
A comorbidity measurement system used in risk adjustment and outcomes research, based on a set of ICD diagnosis codes grouped into clinically meaningful categories.

**E/M Codes — Evaluation and Management Codes**
A subset of CPT codes (99202–99499) covering medical service and professional charges — the billable cognitive work of a clinician.

**EMR / EHR — Electronic Medical Record / Electronic Health Record**
The software used by hospitals to track all clinical and billing data.

**Flowsheets**
(Also "flows") Data recorded for patients over time, including vitals, patient progress such as pain levels, and changes in symptoms.

**Grouper**
Software that organizes claims data into clinically coherent episodes, usually linked by diagnosis, and assigns the appropriate DRG.

**HAR — Hospital Account Record**
The financial record created for a patient's visit or encounter, tracking all charges, payments, adjustments, and balances associated with a specific stay or outpatient visit. One patient (MRN) can have many HARs over their lifetime.

**HCC — Hierarchical Condition Category**
A risk-adjustment model used primarily in Medicare Advantage that groups ICD diagnosis codes into clinically meaningful categories. Higher HCC scores indicate sicker patients and result in higher capitation payments to health plans — making accurate coding critical for appropriate risk capture.

**HCPCS — Healthcare Common Procedure Coding System**
Codes in two levels: Level I covers CPT codes for medical services; Level II covers medical products (drugs, prostheses) and services (radiology, anesthesia). Level II is maintained by CMS; Level I (CPT) is maintained by the AMA.

**ICD — International Classification of Diseases**
Standardized alphanumeric codes (currently ICD-10) that describe diagnoses and procedures. Principal diagnosis, secondary diagnoses, and procedure codes drive DRG assignment and ultimately determine reimbursement.

**Location**
The physical unit, department, or facility where a patient received care (e.g., ICU, Med/Surg floor, specific hospital campus). Used in charge capture to ensure the correct cost center and fee schedule are applied.

**MAR — Medication Administration Record**
Records when a patient actually received a medication (distinct from what was ordered).

**MCC — Major Comorbid Condition**
A secondary diagnosis with a high severity impact on DRG assignment, resulting in a higher-weighted (and higher-reimbursed) DRG.

**MEAT — Monitoring, Evaluation, Assessment, and Treatment**
A framework for documenting chronic conditions and ensuring proper HCC coding.

**MRN — Medical Record Number**
A unique identifier assigned to a patient by the health system that stays with them permanently. It links all of a patient's clinical history across visits, regardless of how many HARs they accumulate.

**MS-DRG — Medicare Severity Diagnosis Related Group**
CMS's classification system that groups inpatient hospital cases into clinically similar categories with similar resource use. With few exceptions, determined by primary diagnosis, most severe secondary diagnosis category, and primary procedure in the same category as the primary diagnosis. Medicare pays a fixed rate per MS-DRG, so DRG assignment directly determines reimbursement for the episode.

**OBX — Observation/Result Segment**
A segment type in HL7 v2 messaging used to transmit lab results and other observations.

**PBAW — Patient Billing Account Workflows**

**PDx — Primary Diagnosis**
The condition determined to be chiefly responsible for the patient's hospital admission.

**POA — Present on Admission**
An indicator attached to each diagnosis code flagging whether a condition existed before the patient was admitted (POA = Yes) or developed during the stay (POA = No). CMS uses POA indicators to identify hospital-acquired conditions (HACs), which can reduce reimbursement if a preventable complication develops after admission.

**PPc — Primary Procedure**

**PSI — Patient Safety Indicator**
Standardized measures developed by AHRQ to assess and identify potentially preventable complications and adverse events experienced by patients during their hospital stay.

**ROM — Risk of Mortality**
A sub-score in the APR-DRG system rating the likelihood that a patient will die during the hospital stay.

**SDx — Secondary Diagnosis**
Diagnoses other than the primary that affect DRG assignment or reflect the patient's overall complexity.

**SOI — Severity of Illness**
One of 4 levels used to select the multiplier for reimbursement of a primary diagnosis.

**SPcAdd — Secondary Procedure**

**UB-04**
A standardized medical billing form used by institutional healthcare providers (hospitals, SNFs, etc.) to bill insurance companies including Medicare, Medicaid, and private payers. Specifically designed for institutional billing, as distinct from professional billing which uses the CMS-1500 form.

**Vitals**
A subset of flowsheet data that includes blood pressure, heart rate, temperature, and oxygen saturation.
