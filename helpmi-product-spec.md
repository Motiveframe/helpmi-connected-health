# HelpMI — Interactive Digital Health Ecosystem

## 1. Product Objective

Build a polished, fully interactive responsive web application that demonstrates the complete HelpMI product vision from the perspective of the three primary participants in the healthcare ecosystem:

1. **Patient**
2. **Doctor / Clinic / Hospital**
3. **Diagnostic Centre**

The experience should demonstrate how healthcare information moves between these participants while the **patient remains at the centre and controls access to their health record**.

This is not intended to be a static portfolio case study.

It should behave like a real product prototype where actions completed by one persona affect what the other personas see.

Example:

**Patient books consultation → grants doctor access → doctor reviews history → doctor creates prescription/test request → diagnostic centre receives test request → diagnostic centre uploads result → result appears in patient record → doctor can review result → patient receives next-step recommendation.**

That connected workflow is the core of the product.

---

# 2. Core Product Idea

HelpMI addresses a simple healthcare problem:

> A patient should not have to reconstruct their medical history every time they meet a new doctor, diagnostic centre, or healthcare provider.

Instead, the patient's healthcare information travels with the patient.

The ecosystem should demonstrate:

**Patient**
↓
Owns health identity and records

**Doctor / Hospital / Clinic**
↓
Receives patient-authorised access

**Diagnostic Centre**
↓
Adds verified diagnostic information

All three contribute to one longitudinal patient record.

---

# 3. Portfolio Experience

The public website should have two layers.

## Layer 1 — Product Story

A polished landing page explaining:

### Hero

**HelpMI**

**Your health record. Your care network. Connected.**

Supporting copy:

> A patient-centred digital health ecosystem connecting medical records, doctors, diagnostics, emergency care and remote healthcare workflows.

Primary CTA:

**Explore the Product**

Secondary CTA:

**Launch Interactive Demo**

---

## Layer 2 — Interactive Product Demo

When the visitor launches the demo, show three persona cards.

### Patient

**Aarav Mehta**

32 years old
Pune

CTA:

**Enter as Patient**

### Doctor

**Dr. Maya Shah**

Internal Medicine
Sunrise Multispeciality Clinic

CTA:

**Enter as Doctor**

### Diagnostics

**Precision Diagnostics**

Pune

CTA:

**Enter as Diagnostic Centre**

Add a persistent:

**Switch Role**

control.

This is extremely important for a portfolio demonstration.

The visitor should be able to perform an action as Aarav, switch to Dr. Maya, see the consequence, then switch to Precision Diagnostics.

---

# 4. Shared Demo Scenario

Use one carefully designed fictional patient journey throughout the application.

## Patient

**Aarav Mehta**

Age: 32

Blood group: B+

Known condition:
Mild hypertension

Allergy:
Penicillin

Emergency contact:
Priya Mehta

Existing records:

- Previous prescription
- Annual health check
- Blood test
- Previous consultation
- Medication history

Current issue:

Aarav has been experiencing:

**fatigue + occasional dizziness**

He books a consultation with Dr. Maya Shah.

This single scenario should drive the entire demo.

---

# 5. Patient Experience

## Patient Dashboard

Show a clean dashboard with:

### Health Snapshot

- Blood group
- Allergies
- Current medications
- Known conditions
- Last consultation
- Upcoming appointment

### Quick Actions

**Book Doctor**

**Upload Medical Record**

**View Reports**

**Share Health Record**

**Emergency Help**

### Recent Activity

Examples:

- Blood report added
- Dr. Maya viewed your health record
- Prescription uploaded
- Diagnostic test requested
- Appointment confirmed

---

# 6. Patient Health Timeline

Create a longitudinal healthcare timeline.

Example:

### 14 August

Blood Test — Precision Diagnostics

### 10 August

Consultation — Dr. Maya Shah

### 28 June

Prescription uploaded

### 15 March

Annual Health Check

### January

Medication updated

Allow filtering:

**All | Consultations | Prescriptions | Diagnostics | Medications**

This should visually communicate the fundamental HelpMI idea:

> The patient's healthcare history remains connected over time.

---

# 7. Medical Document Upload + OCR

Patient selects:

**Add Medical Record**

Options:

- Prescription
- Diagnostic Report
- Discharge Summary
- Other Medical Document

Allow upload of a fictional/sample image or PDF.

For portfolio reliability, the developer should use **predefined demo documents and precomputed OCR outputs** rather than requiring live OCR to work.

Example uploaded prescription:

**Dr. Rahul Joshi**

Medication:
Amlodipine 5 mg

Frequency:
Once daily

Duration:
30 days

The interface should show:

### Original Document

alongside

### Digitised Information

Doctor
Medication
Dosage
Date
Notes

CTA:

**Confirm & Add to Health Record**

This demonstrates HelpMI's original idea of bridging paper-heavy healthcare into digital records.

---

# 8. Doctor Discovery

Patient chooses:

**Find a Doctor**

Filters:

- Specialty
- Location
- Hospital/Clinic
- Availability

Example result:

### Dr. Maya Shah

Internal Medicine

Sunrise Multispeciality Clinic

12 years experience

Next available:
Today 4:30 PM

CTA:

**Book Consultation**

---

# 9. Booking Flow

Patient selects:

**4:30 PM**

Show confirmation:

> Consultation requested with Dr. Maya Shah.

Before appointment:

### Share Health Record?

Explain:

> HelpMI allows you to decide which health information your doctor can access.

Options:

**Share complete medical history**

or

**Select records manually**

Records:

- Existing prescriptions
- Diagnostics
- Medication history
- Known conditions
- Allergies

Duration:

**24 hours**

**7 days**

**Until treatment completed**

CTA:

**Grant Access**

---

# 10. Consent / Patient Access System

This should be one of the most visually important flows.

Generate:

**Patient ID: HM-20487**

and simulated verification:

**OTP: 482913**

Do not send a real SMS.

The doctor receives:

> Aarav Mehta has granted you temporary access to his health record.

Show:

**Access expires in 7 days**

Patient should have a page:

## Who Can Access My Records?

Example:

Dr. Maya Shah
Access: Active
Expires: 21 August

Precision Diagnostics
Access: Limited to diagnostic order/report
Status: Active

CTA:

**Revoke Access**

This communicates the product philosophy:

> Portable records, but patient-controlled access.

---

# 11. Doctor / Clinic / Hospital Experience

Doctor enters a completely different dashboard.

## Doctor Dashboard

### Today's Appointments

Aarav Mehta — 4:30 PM
Anika Kapoor — 5:00 PM
Rohan Desai — 5:30 PM

### Patient Access Requests

Aarav Mehta
Record Access: Granted

### Recent Results

Aarav Mehta
CBC Report available

### Follow-ups

3 patients require review

---

# 12. Doctor Patient View

Doctor opens:

**Aarav Mehta**

The page should immediately display:

### Patient Summary

Age
Blood Group
Allergies
Conditions
Current Medication

Highlight clinically relevant items:

**ALLERGY: PENICILLIN**

### Health Timeline

Same underlying record visible to patient, but presented in a clinician-oriented interface.

Doctor can inspect:

- Previous prescriptions
- Diagnostic results
- Medication history
- Previous consultations
- Uploaded documents

The doctor only sees information permitted by the patient's consent.

---

# 13. Consultation Workspace

Create a structured consultation screen.

### Patient

Aarav Mehta

### Reason for Visit

Fatigue and dizziness

### Relevant History

Hypertension

### Current Medication

Amlodipine

### Clinical Notes

Free-text field.

Example:

> Patient reports fatigue over previous 10 days with occasional dizziness. No fever reported.

### Vitals

BP
Heart Rate
Temperature
Weight

Use fictional values.

---

# 14. Doctor Creates Prescription

Doctor clicks:

**Create Prescription**

Example:

Medication:

Continue Amlodipine 5mg

Instructions:

Once daily

Additional advice:

Hydration + blood pressure monitoring

CTA:

**Issue Digital Prescription**

Immediately:

- Prescription appears in patient dashboard.
- Patient receives notification.
- Health timeline updates.

---

# 15. Doctor Orders Diagnostic Test

Doctor selects:

**Order Diagnostics**

Example:

Tests:

- CBC
- HbA1c
- Lipid Profile

Reason:

Investigate fatigue and cardiovascular risk factors.

Patient can choose diagnostic centre.

Select:

**Precision Diagnostics**

CTA:

**Send Diagnostic Request**

Now switch roles.

---

# 16. Diagnostic Centre Dashboard

Precision Diagnostics sees:

## New Test Requests

### Aarav Mehta

Requested by:
Dr. Maya Shah

Tests:

CBC
HbA1c
Lipid Profile

Status:

**Awaiting Sample**

CTA:

**Accept Request**

---

# 17. Diagnostics Workflow

Stages should be visible:

**Requested**

→ **Accepted**

→ **Sample Collected**

→ **Processing**

→ **Report Ready**

The diagnostic centre should be able to update status.

Patient simultaneously sees:

> Your diagnostic test is being processed.

---

# 18. Diagnostic Results

Diagnostic centre enters fictional values.

Example:

Hemoglobin
14.1 g/dL

HbA1c
5.4%

LDL Cholesterol
118 mg/dL

The exact medical interpretation should remain neutral.

Do not create medical diagnoses.

Upload:

**Diagnostic Report PDF**

CTA:

**Publish Result**

When published:

### Patient receives

> Your diagnostic report is ready.

### Doctor receives

> New diagnostic results available for Aarav Mehta.

### Patient health timeline

Automatically adds:

**CBC + HbA1c + Lipid Profile — Precision Diagnostics**

This is the most important cross-platform moment in the demo.

The visitor should immediately understand:

> The diagnostic report has become part of the patient's longitudinal health record.

---

# 19. Doctor Reviews Diagnostic Results

Switch back to Dr. Maya.

Dashboard shows:

**New Result**

Aarav Mehta

Doctor opens result.

Can:

**Review**

**Add Clinical Note**

**Schedule Follow-up**

**Update Prescription**

Example notification to patient:

> Dr. Maya Shah has reviewed your diagnostic report and requested a follow-up consultation.

This completes the core healthcare loop.

---

# 20. End-to-End Core Journey

The product demo must allow this entire sequence without resetting:

### Patient

Creates profile

↓

Uploads historic medical record

↓

OCR creates structured information

↓

Books doctor

↓

Grants access

↓

### Doctor

Views longitudinal history

↓

Conducts consultation

↓

Creates prescription

↓

Orders diagnostics

↓

### Diagnostic Centre

Receives order

↓

Updates sample/test status

↓

Publishes report

↓

### Patient

Report automatically enters health record

↓

### Doctor

Reviews report

↓

Provides follow-up

↓

### Patient

Maintains one continuously growing health history

That is the central HelpMI experience.

---

# 21. Emergency Module

Include this in the Patient experience as a separate module.

Large button:

## Emergency

**Get Help Now**

When activated, use a confirmation screen to prevent accidental triggering.

Simulate:

### Emergency Coordination

Ambulance
Searching nearby...

Caregiver
Priya Mehta — Alerted

Blood requirement
Not currently required

Patient location
Baner, Pune

Health summary available for emergency responder:

Blood Group: B+
Allergy: Penicillin
Condition: Hypertension

Do not connect to real emergency providers.

This is a simulation of the original HelpMI emergency-coordination vision.

---

# 22. Blood Donor / Blood Bank Vision

Inside Emergency, optionally show:

### Blood Network

Blood Group Required:
B+

Nearby registered donors:
8

Nearby blood banks:
3

CTA:

**Request Assistance**

Again, simulated only.

---

# 23. Telemedicine Vision

Create a separate:

**Remote Care**

module.

Use a rural-care scenario.

Patient:

**Savita Patil**

Local health worker records:

- Blood pressure
- Temperature
- Heart rate
- Symptoms

The information appears for:

**Remote Doctor**

The interface should demonstrate:

Local Health Worker

→ patient vitals

→ remote physician

→ video consultation

→ digital prescription

→ record stored in HelpMI

This illustrates the original hub-and-spoke vision.

It does not need actual video conferencing.

Use a simulated consultation state.

---

# 24. Healthcare Wallet / Credit

This was part of the longer-term HelpMI roadmap, so visually label it:

## Future Vision

rather than presenting it as a historically launched capability.

Patient can see:

### HelpMI Care Wallet

Available Care Credit:
₹5,000

Used:
₹1,250

Outstanding:
₹1,250

Next payment:
30 September

CTA:

**View Eligible Care**

Add explanatory text:

> Designed to explore ways patients could access necessary consultations and diagnostics without healthcare being delayed solely because of immediate liquidity.

This should be a conceptual demonstration.

---

# 25. Insurance Discovery

Also label:

**Future Vision**

Allow comparison cards such as:

Plan A
Plan B
Plan C

Do not integrate or reference real insurance brands.

The point is to demonstrate the original vision of integrating financial protection into the healthcare journey.

---

# 26. Three-Sided Ecosystem View

Create a dedicated visual page:

## One Patient. One Connected Health Journey.

Centre:

**Patient**

Around patient:

Doctor
Hospital
Clinic
Diagnostics
Caregiver
Emergency Services
Remote Care

Animate example data movements:

**Prescription → Patient**

**Diagnostic Order → Lab**

**Report → Patient Record**

**Patient Consent → Doctor**

This should become the clearest visual explanation of HelpMI.

---

# 27. Role-Specific Navigation

## Patient Navigation

Home
Health Record
Doctors
Appointments
Diagnostics
Medications
Emergency
Access & Consent
Profile

---

## Doctor / Clinic Navigation

Dashboard
Appointments
Patients
Access Requests
Consultations
Prescriptions
Diagnostic Results
Follow-ups

---

## Diagnostic Centre Navigation

Dashboard
Test Requests
Patients
Samples
Reports
Completed Tests

---

# 28. Demo Mode

This is essential.

Add a top bar:

**HelpMI Interactive Demo**

and:

**Patient | Doctor | Diagnostics**

Allow instant switching.

The shared database/state must remain persistent when switching roles.

Example:

If the visitor orders a test while acting as Dr. Maya, it must immediately appear in the Diagnostic Centre dashboard.

Do NOT create three static mockups.

The value of the experience is demonstrating the **connected system**.

---

# 29. Demo Reset

Provide:

**Reset Demo**

This restores the fictional dataset to its default state.

Useful for portfolio viewers and demonstrations.

---

# 30. Product Status Labels

To preserve historical accuracy, add subtle tags to the portfolio/product story:

### Built / Prototype

Patient records
Medical document upload
OCR-assisted digitisation
Patient identity
Doctor-access workflow
Diagnostics linkage

### Explored / Early Workflow

Emergency coordination
Telemedicine

### Future Product Vision

Healthcare wallet / credit
Insurance discovery

Do not make the application feel like a disclaimer-heavy museum piece.

These labels can appear primarily in:

**About the Product → Original Product Roadmap**

The interactive demo itself should remain immersive.

---

# 31. Homepage Story

Recommended homepage structure:

## Hero

**Healthcare shouldn't start from zero every time you meet a new provider.**

HelpMI was designed around one idea:

**Let the patient's health record travel with the patient.**

CTA:
Explore HelpMI

---

## The Problem

Three cards:

### Fragmented Records

Prescriptions and reports scattered across providers.

### Disconnected Care

Doctors, diagnostics and patients operate separately.

### Lost Context

Every new provider reconstructs the patient's history.

---

## The HelpMI Model

Visual:

Patient in centre.

Doctor + Diagnostics connected around patient.

---

## Interactive Journey

CTA:

**Experience the Patient Journey**

---

## Original Vision

Records
Emergency
Care Access
Insurance
Telemedicine

---

## Founder Context

Short statement:

> HelpMI was conceived in 2015 as a patient-centred digital health ecosystem. An early prototype was developed and tested with healthcare participants in Pune between 2015 and 2017.

Keep this factual.

---

# 32. UI / Design Direction

Do NOT design this like a hospital ERP.

It should feel:

**Human**
**Modern**
**Calm**
**Trustworthy**
**Healthcare-focused**
**Product-led**

Use substantial whitespace.

Prioritize cards and timelines rather than dense tables.

Patient interface should be simpler and warmer.

Doctor interface should be more information-dense.

Diagnostics interface should feel operational and workflow-driven.

---

# 33. Responsive Behaviour

The entire application must work on:

Desktop
Tablet
Mobile

But desktop should be optimized particularly well because portfolio recruiters/hiring managers are likely to explore it there.

Patient dashboard can behave like a mobile health app inside the responsive system.

Doctor and diagnostics dashboards should take advantage of desktop width.

---

# 34. Data Model

Minimum entities:

## User

id
name
role
email
phone

## Patient

patientId
name
DOB
bloodGroup
allergies
conditions
emergencyContact

## Provider

providerId
doctorName
specialty
clinic
location

## DiagnosticCentre

centreId
name
location

## MedicalRecord

recordId
patientId
type
date
provider
documentURL
structuredData

## Consent

consentId
patientId
providerId
recordsAllowed
startDate
expiryDate
status

## Appointment

appointmentId
patientId
providerId
date
status
reason

## Prescription

prescriptionId
patientId
providerId
medications
instructions
date

## DiagnosticOrder

orderId
patientId
providerId
diagnosticCentreId
tests
status

## DiagnosticResult

resultId
orderId
patientId
values
reportURL
date

## Notification

notificationId
userId
message
date
readStatus

## EmergencyRequest

requestId
patientId
location
caregiverStatus
ambulanceStatus

---

# 35. Recommended Technical Architecture

The developer can choose equivalent technologies, but a practical modern stack would be:

### Front End

React / Next.js

TypeScript

Tailwind CSS or equivalent component framework

### Backend

Supabase or Firebase

### Database

PostgreSQL / Supabase

### Authentication

Demo authentication with role-based accounts.

No real OTP required.

### File Storage

Supabase Storage or equivalent.

Use fictional medical documents only.

### OCR

For portfolio reliability:

**Precomputed OCR demo first.**

Optional real OCR later.

### Maps

Use simulated location/maps.

No real ambulance dispatch.

---

# 36. Demo Accounts

Create instant-demo login accounts.

### Patient

[aarav@helpmi.demo](mailto\:aarav@helpmi.demo)

### Doctor

[maya@helpmi.demo](mailto\:maya@helpmi.demo)

### Diagnostics

[precision@helpmi.demo](mailto\:precision@helpmi.demo)

No password should be required for public portfolio visitors.

CTA:

**Continue as Aarav**

etc.

---

# 37. Notifications

Build a shared notification engine.

Examples:

### Patient

“Dr. Maya has accessed your health record.”

“Your diagnostic report is ready.”

“Your prescription has been updated.”

### Doctor

“Aarav Mehta granted record access.”

“New diagnostic result available.”

### Diagnostics

“New diagnostic order from Dr. Maya Shah.”

Notifications help make the ecosystem feel alive.

---

# 38. Activity Log

Patient should be able to see:

## Record Activity

Dr. Maya viewed health record
17 Aug — 4:12 PM

Precision Diagnostics added CBC result
17 Aug — 6:05 PM

Patient uploaded previous prescription
16 Aug — 9:14 PM

This reinforces transparency and trust.

---

# 39. Portfolio Storytelling Principle

The web app must demonstrate four things without explicitly telling the visitor:

### Product Thinking

Different user journeys have been designed around their real jobs.

### Platform Thinking

Patient, provider and diagnostic workflows are connected.

### Systems Thinking

Changes in one part of the ecosystem affect the others.

### Customer-Centred Thinking

The patient's record and consent remain central.

---

# 40. What NOT to Build

Do not build:

Real patient data

Real medical advice

Real AI diagnosis

Real emergency dispatch

Real payments

Real health-credit underwriting

Real insurance recommendations

Real Aadhaar integration

Real hospital-system integration

Real SMS OTP

The portfolio needs to demonstrate **product architecture and user experience**, not operate as a regulated healthcare platform.

---

# 41. Required Disclaimer

Footer:

> **Portfolio Product Reconstruction:** HelpMI was conceived and prototyped between 2015–2017. This interactive experience reconstructs the broader product vision using fictional users and simulated healthcare workflows. It is not a live healthcare service and does not provide medical advice.

---

# 42. Most Important Development Requirement

The developer should NOT interpret this brief as:

> Build a landing page containing screenshots of three dashboards.

The requirement is:

> **Build one connected working product simulation where Patient, Doctor and Diagnostic Centre operate on the same underlying healthcare journey and actions made in one role are reflected in the others.**

The single most important demonstration should be:

**Patient grants access → Doctor uses history → Doctor orders test → Diagnostic Centre uploads result → Result becomes part of Patient record → Doctor receives it for follow-up.**

If this works beautifully, the core HelpMI vision will be immediately understandable.

---

# 43. Recommended Demo Sequence for Portfolio Visitors

Add an optional guided mode:

## Step 1

**Meet Aarav**

See how fragmented records become one health history.

## Step 2

**Share Care Context**

Grant Dr. Maya temporary access.

## Step 3

**Consult**

Switch to the doctor and review Aarav's history.

## Step 4

**Order Diagnostics**

Send CBC/HbA1c/Lipid request.

## Step 5

**Process Test**

Switch to Precision Diagnostics.

## Step 6

**Publish Result**

Upload the report.

## Step 7

**Close the Loop**

Return to Aarav and Dr. Maya.

Result is now visible across the care journey.

Final message:

# One Patient. One Record. A Connected Care Ecosystem.

**This was the HelpMI vision.**