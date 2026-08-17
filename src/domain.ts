export type Role = 'patient' | 'doctor' | 'diagnostics'
export type Screen = 'landing' | 'entry' | 'app' | 'remote-care'
export type PatientPage = 'Dashboard' | 'Health Record' | 'Doctors' | 'Appointments' | 'Diagnostics' | 'Reports' | 'Medications' | 'Emergency' | 'Telemedicine' | 'Access & Consent' | 'Identity' | 'Future Vision' | 'Profile'
export type DoctorPage = 'Dashboard' | 'Appointments' | 'Patients' | 'Access Requests' | 'Consultations' | 'Prescriptions' | 'Diagnostic Results' | 'Follow-ups' | 'Remote Care'
export type DiagnosticsPage = 'Dashboard' | 'Appointments' | 'Test Requests' | 'Patients' | 'Samples' | 'Reports' | 'Completed Tests'
export type DiagnosticStatus = 'Requested' | 'Accepted' | 'Sample Collected' | 'Processing' | 'Report Ready'
export type SampleStatus = 'Test Ordered' | 'Lab Selected' | 'Appointment Confirmed' | 'Patient Checked In' | 'Sample Collected' | 'Received at Lab' | 'Processing' | 'Quality Check' | 'Report Ready'
export type TimelineKind = 'Consultations' | 'Prescriptions' | 'Diagnostics' | 'Medications'

export interface Appointment { id: string; patientId: string; providerId: string; date: string; time: string; reason: string; status: 'Requested' | 'Confirmed' | 'Completed' }
export interface PatientAccessRequest { id: string; patientId: string; providerId: string; status: 'Awaiting patient approval' | 'Approved'; requestedAt: string }
export interface Consent { id: string; providerId: string; providerName: string; scope: string; expiry: string; status: 'Active' | 'Revoked' }
export interface MedicationOrder { medication: string; instructions: string; advice: string; duration: string }
export interface Prescription extends MedicationOrder { id: string; date: string; status: 'Active' | 'Completed'; provider: string }
export interface DiagnosticOrder { id: string; tests: string[]; reason: string; status: DiagnosticStatus; provider: string; centre?: string; partnerId?: string; createdAt: string }
export interface DiagnosticPartner { id: string; name: string; location: string; distance: string; homeCollection: boolean; nextSlot: string; packageAvailable: boolean; centrePrice: string; homePrice?: string }
export interface DiagnosticAppointment { id: string; orderId: string; partnerId: string; centre: string; collectionType: 'Visit Centre' | 'Home Sample Collection'; date: string; time: string; status: 'Awaiting Confirmation' | 'Confirmed' | 'Completed' }
export interface SampleTrackingEvent { status: SampleStatus; timestamp: string }
export interface IdentityVerification { method: 'Aadhaar-based verification'; maskedIdentifier: string; status: 'Not started' | 'OTP sent' | 'Verified'; patientId?: string }
export interface UploadedMedicalDocument { id: string; type: 'Prescription' | 'Diagnostic Report' | 'Discharge Summary' | 'Other'; title: string; doctor: string; medication: string; dosage: string; frequency: string; duration: string; date: string }
export interface EmergencyRequest { id: string; status: 'Searching nearby'; location: string; caregiverStatus: 'Priya Mehta — Alerted' }
export interface BloodAssistanceRequest { id: string; bloodGroup: 'B+'; status: 'Simulated request created' }
export interface RemoteCareIntake { age: string; sex: string; height: string; weight: string; bloodPressure: string; temperature: string; heartRate: string; oxygenSaturation: string; symptoms: string; symptomDuration: string; currentMedication: string; allergies: string; assistantNotes: string }
export interface RemoteCareSession { id: string; patient: 'Savita Patil'; linkedDoctor: 'Dr. Maya Shah'; status: 'Intake pending' | 'Vitals recorded' | 'Doctor connected' | 'Consultation completed'; prescriptionStored: boolean; intake?: RemoteCareIntake; doctorNotes?: string; carePlan?: string; medicines?: MedicationOrder[] }
export interface GuidedDemoProgress { enabled: boolean; step: number }
export interface DiagnosticResult { id: string; orderId: string; date: string; centre: string; values: { label: string; value: string }[]; reviewed: boolean; reviewNote?: string }
export interface Notification { id: string; audience: Role; message: string; timestamp: string; read: boolean }
export interface TimelineEvent { id: string; kind: TimelineKind; title: string; subtitle: string; date: string }
export interface Activity { id: string; text: string; timestamp: string }

export interface DemoState {
  role: Role
  appointment?: Appointment
  patientAccessRequest?: PatientAccessRequest
  consents: Consent[]
  prescriptions: Prescription[]
  orders: DiagnosticOrder[]
  diagnosticAppointment?: DiagnosticAppointment
  sampleTracking: SampleTrackingEvent[]
  results: DiagnosticResult[]
  identity: IdentityVerification
  documents: UploadedMedicalDocument[]
  emergencyRequest?: EmergencyRequest
  bloodRequest?: BloodAssistanceRequest
  remoteCare: RemoteCareSession
  guidedDemo: GuidedDemoProgress
  notifications: Notification[]
  timeline: TimelineEvent[]
  activity: Activity[]
  followUpRequested: boolean
  virtualFollowUpBooked: boolean
  consultationCompleted: boolean
  lastUpdated: string
}

export type DemoAction =
  | { type: 'SWITCH_ROLE'; role: Role }
  | { type: 'BOOK_APPOINTMENT' }
  | { type: 'ACCEPT_APPOINTMENT' }
  | { type: 'REQUEST_ACCESS_BY_PATIENT_ID'; patientId: string }
  | { type: 'APPROVE_ACCESS_REQUEST'; otp: string }
  | { type: 'GRANT_ACCESS'; duration: '24 hours' | '7 days' | 'Until treatment completed'; scope: string }
  | { type: 'REVOKE_ACCESS'; consentId: string }
  | { type: 'COMPLETE_CONSULTATION' }
  | { type: 'ISSUE_PRESCRIPTION'; medicines: MedicationOrder[] }
  | { type: 'CREATE_DIAGNOSTIC_ORDER' }
  | { type: 'SELECT_DIAGNOSTIC_PARTNER'; orderId: string; partner: DiagnosticPartner }
  | { type: 'BOOK_DIAGNOSTIC_APPOINTMENT'; orderId: string; collectionType: DiagnosticAppointment['collectionType']; date: string; time: string }
  | { type: 'CONFIRM_DIAGNOSTIC_APPOINTMENT' }
  | { type: 'UPDATE_SAMPLE_STATUS'; status: SampleStatus }
  | { type: 'UPDATE_DIAGNOSTIC_STATUS'; orderId: string; status: DiagnosticStatus }
  | { type: 'PUBLISH_DIAGNOSTIC_RESULT'; orderId: string }
  | { type: 'REVIEW_DIAGNOSTIC_RESULT'; resultId: string }
  | { type: 'REQUEST_FOLLOW_UP' }
  | { type: 'BOOK_VIDEO_FOLLOW_UP' }
  | { type: 'MARK_NOTIFICATION_READ'; id: string }
  | { type: 'SEND_IDENTITY_OTP' }
  | { type: 'VERIFY_IDENTITY'; otp: string }
  | { type: 'CONFIRM_OCR_DOCUMENT'; document: UploadedMedicalDocument }
  | { type: 'ACTIVATE_EMERGENCY' }
  | { type: 'REQUEST_BLOOD_ASSISTANCE' }
  | { type: 'SAVE_REMOTE_CARE_INTAKE'; intake: RemoteCareIntake }
  | { type: 'ADVANCE_REMOTE_CARE' }
  | { type: 'COMPLETE_REMOTE_CARE'; doctorNotes: string; carePlan: string; medicines: MedicationOrder[] }
  | { type: 'START_GUIDED_DEMO' }
  | { type: 'SET_GUIDED_STEP'; step: number }
  | { type: 'EXIT_GUIDED_DEMO' }
  | { type: 'RESET_DEMO' }

const stamp = (time = '4:30 PM') => `17 Aug 2026 · ${time}`
const uid = (prefix: string, state: DemoState) => `${prefix}-${state.activity.length + state.notifications.length + 1}`

export const seedState: DemoState = {
  role: 'patient', consents: [], prescriptions: [
    { id: 'rx-old', medication: 'Amlodipine 5 mg', instructions: 'Once daily', advice: '30-day course completed on 8 Aug 2026', date: '10 Jul 2026', duration: '30 days', status: 'Completed', provider: 'Dr. Rahul Joshi' },
  ], orders: [], sampleTracking: [], results: [], identity: { method: 'Aadhaar-based verification', maskedIdentifier: 'XXXX XXXX 4827', status: 'Not started' }, documents: [], remoteCare: { id: 'remote-savita', patient: 'Savita Patil', linkedDoctor: 'Dr. Maya Shah', status: 'Intake pending', prescriptionStored: false }, guidedDemo: { enabled: false, step: 0 }, notifications: [
    { id: 'n-seed', audience: 'patient', message: 'Your annual health record is up to date.', timestamp: '14 Aug 2026 · 10:20 AM', read: false },
  ], timeline: [
    { id: 't2', kind: 'Medications', title: '30-day course completed', subtitle: 'Amlodipine 5 mg · prescribed by Dr. Rahul Joshi', date: '8 Aug' },
    { id: 't3', kind: 'Consultations', title: 'Previous consultation', subtitle: 'Dr. Rahul Joshi · hypertension review', date: '10 Jul' },
    { id: 't-rx-old', kind: 'Prescriptions', title: 'Amlodipine prescribed for 30 days', subtitle: 'Dr. Rahul Joshi · once daily', date: '10 Jul' },
    { id: 't4', kind: 'Diagnostics', title: 'Annual Health Check', subtitle: 'Wellness assessment', date: '15 Mar' },
    { id: 't5', kind: 'Medications', title: 'Medication updated', subtitle: 'Amlodipine', date: 'Jan' },
  ], activity: [{ id: 'a-seed', text: 'HelpMI patient profile created', timestamp: '16 Aug 2026 · 9:14 PM' }],
  followUpRequested: false, virtualFollowUpBooked: false, consultationCompleted: false, lastUpdated: stamp('9:00 AM'),
}

const withEvent = (state: DemoState, activity: string, notification?: Omit<Notification, 'id' | 'read'>): DemoState => ({
  ...state,
  activity: [{ id: uid('activity', state), text: activity, timestamp: stamp() }, ...state.activity],
  notifications: notification ? [{ id: uid('notification', state), ...notification, read: false }, ...state.notifications] : state.notifications,
  lastUpdated: stamp(),
})

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'SWITCH_ROLE': return { ...state, role: action.role }
    case 'BOOK_APPOINTMENT': {
      if (state.appointment) return state
      const next = { ...state, appointment: { id: 'appt-aarav-maya', patientId: 'HM-20487', providerId: 'DR-MAYA', date: '17 Aug 2026', time: '4:30 PM', reason: 'Fatigue and occasional dizziness', status: 'Requested' as const } }
      return withEvent(next, 'Aarav requested a consultation with Dr. Maya Shah', { audience: 'doctor', message: 'New consultation request from Aarav Mehta for today at 4:30 PM.', timestamp: stamp() })
    }
    case 'ACCEPT_APPOINTMENT': {
      if (!state.appointment || state.appointment.status !== 'Requested') return state
      return withEvent({ ...state, appointment: { ...state.appointment, status: 'Confirmed' } }, 'Dr. Maya accepted Aarav’s consultation', { audience: 'patient', message: 'Dr. Maya Shah accepted your consultation for today at 4:30 PM.', timestamp: stamp('4:05 PM') })
    }
    case 'REQUEST_ACCESS_BY_PATIENT_ID': {
      if (action.patientId !== 'HM-20487') return state
      const request: PatientAccessRequest = { id: 'access-request-maya', patientId: action.patientId, providerId: 'DR-MAYA', status: 'Awaiting patient approval', requestedAt: stamp('4:10 PM') }
      return withEvent({ ...state, patientAccessRequest: request }, 'Dr. Maya requested access using Patient ID HM-20487', { audience: 'patient', message: 'Dr. Maya Shah requested access to your HelpMI health record. Approve with simulated OTP 482913.', timestamp: stamp('4:10 PM') })
    }
    case 'APPROVE_ACCESS_REQUEST': {
      if (action.otp !== '482913' || !state.patientAccessRequest) return state
      const consent: Consent = { id: 'consent-maya', providerId: 'DR-MAYA', providerName: 'Dr. Maya Shah', scope: 'Complete medical history', expiry: '24 Aug 2026', status: 'Active' }
      const next = { ...state, patientAccessRequest: { ...state.patientAccessRequest, status: 'Approved' as const }, consents: [consent, ...state.consents.filter(c => c.id !== consent.id)] }
      return withEvent(next, 'Aarav approved Dr. Maya’s access request', { audience: 'doctor', message: 'Aarav Mehta approved record access.', timestamp: stamp('4:12 PM') })
    }
    case 'GRANT_ACCESS': {
      const expiry = action.duration === '7 days' ? '24 Aug 2026' : action.duration === '24 hours' ? '18 Aug 2026' : 'Until treatment completed'
      const consent: Consent = { id: 'consent-maya', providerId: 'DR-MAYA', providerName: 'Dr. Maya Shah', scope: action.scope, expiry, status: 'Active' }
      const next = { ...state, consents: [consent, ...state.consents.filter(c => c.id !== consent.id)] }
      return withEvent(next, 'Aarav granted Dr. Maya Shah record access', { audience: 'doctor', message: 'Aarav Mehta granted record access.', timestamp: stamp() })
    }
    case 'REVOKE_ACCESS': return withEvent({ ...state, consents: state.consents.map(c => c.id === action.consentId ? { ...c, status: 'Revoked' } : c) }, 'Aarav revoked record access')
    case 'COMPLETE_CONSULTATION': {
      if (state.consultationCompleted) return state
      const next = { ...state, consultationCompleted: true, appointment: state.appointment ? { ...state.appointment, status: 'Completed' as const } : undefined, timeline: [{ id: 't-consult-maya', kind: 'Consultations' as const, title: 'Consultation completed', subtitle: 'Dr. Maya Shah · fatigue and dizziness', date: '17 Aug' }, ...state.timeline] }
      return withEvent(next, 'Dr. Maya completed Aarav’s consultation', { audience: 'patient', message: 'Your consultation notes have been added to your health record.', timestamp: stamp('4:52 PM') })
    }
    case 'ISSUE_PRESCRIPTION': {
      if (state.prescriptions.some(p => p.provider === 'Dr. Maya Shah') || !action.medicines.length) return state
      const medicines: Prescription[] = action.medicines.map((medicine, index) => ({ ...medicine, id: `rx-maya-${index + 1}`, date: '17 Aug 2026', status: 'Active', provider: 'Dr. Maya Shah' }))
      const summary = medicines.map(item => item.medication).join(' + ')
      const next = { ...state, prescriptions: [...medicines, ...state.prescriptions], timeline: [{ id: 't-rx-maya', kind: 'Prescriptions' as const, title: `Digital prescription issued · ${medicines.length} medicine${medicines.length > 1 ? 's' : ''}`, subtitle: `Dr. Maya Shah · ${summary}`, date: '17 Aug' }, ...state.timeline] }
      return withEvent(next, `Dr. Maya issued ${medicines.length} prescribed medicine${medicines.length > 1 ? 's' : ''}`, { audience: 'patient', message: `Dr. Maya Shah issued a prescription with ${medicines.length} medicine${medicines.length > 1 ? 's' : ''}.`, timestamp: stamp('4:55 PM') })
    }
    case 'CREATE_DIAGNOSTIC_ORDER': {
      if (state.orders.length) return state
      const order: DiagnosticOrder = { id: 'order-precision-1', tests: ['CBC', 'HbA1c', 'Lipid Profile'], reason: 'Investigate fatigue and cardiovascular risk factors.', status: 'Requested', provider: 'Dr. Maya Shah', createdAt: stamp('5:00 PM') }
      const next = { ...state, orders: [order], sampleTracking: [{ status: 'Test Ordered' as const, timestamp: stamp('5:00 PM') }], timeline: [{ id: 't-order-maya', kind: 'Diagnostics' as const, title: 'Diagnostic tests requested', subtitle: 'CBC + HbA1c + Lipid Profile · choose a diagnostic partner', date: '17 Aug' }, ...state.timeline] }
      return withEvent(next, 'Dr. Maya requested diagnostic tests for Aarav', { audience: 'patient', message: 'Dr. Maya Shah requested tests. Choose a diagnostic centre and appointment.', timestamp: stamp('5:00 PM') })
    }
    case 'SELECT_DIAGNOSTIC_PARTNER': {
      const next = { ...state, orders: state.orders.map(o => o.id === action.orderId ? { ...o, centre: action.partner.name, partnerId: action.partner.id } : o), sampleTracking: [...state.sampleTracking, { status: 'Lab Selected' as const, timestamp: stamp('5:05 PM') }] }
      return withEvent(next, `Aarav selected ${action.partner.name} for diagnostics`)
    }
    case 'BOOK_DIAGNOSTIC_APPOINTMENT': {
      const order = state.orders.find(o => o.id === action.orderId)
      if (!order?.centre || !order.partnerId) return state
      const appointment: DiagnosticAppointment = { id: 'diag-appt-1', orderId: order.id, partnerId: order.partnerId, centre: order.centre, collectionType: action.collectionType, date: action.date, time: action.time, status: 'Awaiting Confirmation' }
      const next = { ...state, diagnosticAppointment: appointment, consents: [{ id: 'consent-precision', providerId: 'PRECISION', providerName: order.centre, scope: 'Limited to diagnostic order/report', expiry: 'Until report published', status: 'Active' as const }, ...state.consents.filter(c => c.id !== 'consent-precision')] }
      return withEvent(next, `Aarav booked ${order.centre} for ${action.date} at ${action.time}`, { audience: 'diagnostics', message: 'New diagnostic appointment for Aarav Mehta.', timestamp: stamp('5:08 PM') })
    }
    case 'CONFIRM_DIAGNOSTIC_APPOINTMENT': {
      if (!state.diagnosticAppointment) return state
      const next = { ...state, diagnosticAppointment: { ...state.diagnosticAppointment, status: 'Confirmed' as const }, sampleTracking: [...state.sampleTracking, { status: 'Appointment Confirmed' as const, timestamp: stamp('5:10 PM') }] }
      return withEvent(next, 'Precision Diagnostics confirmed Aarav’s appointment', { audience: 'patient', message: 'Precision Diagnostics confirmed your appointment.', timestamp: stamp('5:10 PM') })
    }
    case 'UPDATE_SAMPLE_STATUS': {
      if (!state.diagnosticAppointment || state.sampleTracking.some(e => e.status === action.status)) return state
      const statusMap: Partial<Record<SampleStatus, DiagnosticStatus>> = { 'Sample Collected': 'Sample Collected', Processing: 'Processing', 'Report Ready': 'Report Ready' }
      const next = { ...state, sampleTracking: [...state.sampleTracking, { status: action.status, timestamp: stamp('5:30 PM') }], orders: state.orders.map(o => statusMap[action.status] ? { ...o, status: statusMap[action.status]! } : o) }
      return withEvent(next, `Precision Diagnostics updated sample journey: ${action.status}`, { audience: 'patient', message: `Diagnostic status updated: ${action.status}.`, timestamp: stamp('5:30 PM') })
    }
    case 'UPDATE_DIAGNOSTIC_STATUS': {
      const next = { ...state, orders: state.orders.map(o => o.id === action.orderId ? { ...o, status: action.status } : o) }
      return withEvent(next, `Precision Diagnostics marked Aarav’s tests ${action.status}`, { audience: 'patient', message: `Your diagnostic test status is now: ${action.status}.`, timestamp: stamp('5:20 PM') })
    }
    case 'PUBLISH_DIAGNOSTIC_RESULT': {
      if (state.results.some(r => r.orderId === action.orderId)) return state
      const result: DiagnosticResult = { id: 'result-precision-1', orderId: action.orderId, date: '17 Aug 2026', centre: 'Precision Diagnostics', reviewed: false, values: [{ label: 'Hemoglobin', value: '14.1 g/dL' }, { label: 'HbA1c', value: '5.4%' }, { label: 'LDL Cholesterol', value: '118 mg/dL' }] }
      const next: DemoState = { ...state, results: [result], diagnosticAppointment: state.diagnosticAppointment ? { ...state.diagnosticAppointment, status: 'Completed' } : undefined, sampleTracking: state.sampleTracking.some(e => e.status === 'Report Ready') ? state.sampleTracking : [...state.sampleTracking, { status: 'Report Ready', timestamp: stamp('6:05 PM') }], orders: state.orders.map(o => o.id === action.orderId ? { ...o, status: 'Report Ready' } : o), timeline: [{ id: 't-result', kind: 'Diagnostics', title: 'CBC + HbA1c + Lipid Profile', subtitle: 'Precision Diagnostics · Report ready', date: '17 Aug' }, ...state.timeline], notifications: [{ id: 'n-result-doctor', audience: 'doctor', message: 'New diagnostic results available for Aarav Mehta.', timestamp: stamp('6:05 PM'), read: false }, ...state.notifications] }
      return withEvent(next, 'Precision Diagnostics published Aarav’s diagnostic result', { audience: 'patient', message: 'Your diagnostic report is ready.', timestamp: stamp('6:05 PM') })
    }
    case 'REVIEW_DIAGNOSTIC_RESULT': return withEvent({ ...state, results: state.results.map(r => r.id === action.resultId ? { ...r, reviewed: true, reviewNote: 'Results reviewed in context of the consultation.' } : r) }, 'Dr. Maya reviewed Aarav’s diagnostic result')
    case 'REQUEST_FOLLOW_UP': {
      if (state.followUpRequested) return state
      const next = { ...state, followUpRequested: true }
      return withEvent(next, 'Dr. Maya requested a follow-up consultation', { audience: 'patient', message: 'Dr. Maya Shah has reviewed your diagnostic report and requested a follow-up consultation.', timestamp: stamp('6:20 PM') })
    }
    case 'BOOK_VIDEO_FOLLOW_UP': return withEvent({ ...state, virtualFollowUpBooked: true }, 'Aarav booked a simulated online follow-up with Dr. Maya', { audience: 'doctor', message: 'Aarav Mehta booked a video follow-up consultation.', timestamp: stamp('6:30 PM') })
    case 'MARK_NOTIFICATION_READ': return { ...state, notifications: state.notifications.map(n => n.id === action.id ? { ...n, read: true } : n) }
    case 'SEND_IDENTITY_OTP': return withEvent({ ...state, identity: { ...state.identity, status: 'OTP sent' } }, 'Aarav started the simulated health identity verification')
    case 'VERIFY_IDENTITY': {
      if (action.otp !== '482913') return state
      return withEvent({ ...state, identity: { ...state.identity, status: 'Verified', patientId: 'HM-20487' } }, 'Aarav verified his simulated health identity', { audience: 'patient', message: 'Identity verified. HelpMI Patient ID HM-20487 is active.', timestamp: stamp('3:50 PM') })
    }
    case 'CONFIRM_OCR_DOCUMENT': {
      if (state.documents.some(d => d.id === action.document.id)) return state
      const next = { ...state, documents: [action.document, ...state.documents], timeline: [{ id: `t-${action.document.id}`, kind: 'Prescriptions' as const, title: 'Historical prescription digitised', subtitle: `${action.document.doctor} · issued ${action.document.date} · ${action.document.duration}`, date: action.document.date.replace(' 2026', '') }, ...state.timeline] }
      return withEvent(next, 'Aarav confirmed an OCR-assisted medical record', { audience: 'patient', message: 'Your digitised prescription was added to your health record.', timestamp: stamp('4:00 PM') })
    }
    case 'ACTIVATE_EMERGENCY': return withEvent({ ...state, emergencyRequest: { id: 'emergency-1', status: 'Searching nearby', location: 'Baner, Pune', caregiverStatus: 'Priya Mehta — Alerted' } }, 'Aarav activated the simulated emergency coordination flow')
    case 'REQUEST_BLOOD_ASSISTANCE': return withEvent({ ...state, bloodRequest: { id: 'blood-1', bloodGroup: 'B+', status: 'Simulated request created' } }, 'Aarav created a simulated blood-network assistance request')
    case 'SAVE_REMOTE_CARE_INTAKE': {
      const next = { ...state, remoteCare: { ...state.remoteCare, intake: action.intake, status: 'Vitals recorded' as const } }
      return withEvent(next, 'Local health worker submitted Savita Patil’s intake to Dr. Maya Shah', { audience: 'doctor', message: 'Remote-care intake ready for Savita Patil.', timestamp: stamp('3:30 PM') })
    }
    case 'ADVANCE_REMOTE_CARE': {
      if (state.remoteCare.status === 'Intake pending') return state
      const current = state.remoteCare
      if (current.status !== 'Vitals recorded') return state
      const remoteCare: RemoteCareSession = { ...current, status: 'Doctor connected' }
      return withEvent({ ...state, remoteCare }, `Remote care session: ${remoteCare.status}`)
    }
    case 'COMPLETE_REMOTE_CARE': {
      if (state.remoteCare.status !== 'Doctor connected') return state
      const remoteCare: RemoteCareSession = { ...state.remoteCare, status: 'Consultation completed', prescriptionStored: action.medicines.length > 0, doctorNotes: action.doctorNotes, carePlan: action.carePlan, medicines: action.medicines }
      return withEvent({ ...state, remoteCare }, 'Dr. Maya completed Savita Patil’s remote consultation', { audience: 'doctor', message: 'Savita Patil’s remote-care plan was stored in her HelpMI record.', timestamp: stamp('3:52 PM') })
    }
    case 'START_GUIDED_DEMO': return { ...state, guidedDemo: { enabled: true, step: 1 } }
    case 'SET_GUIDED_STEP': return { ...state, guidedDemo: { enabled: true, step: Math.max(1, Math.min(24, action.step)) } }
    case 'EXIT_GUIDED_DEMO': return { ...state, guidedDemo: { enabled: false, step: state.guidedDemo.step } }
    case 'RESET_DEMO': return structuredClone(seedState)
  }
}

export const hasDoctorAccess = (state: DemoState) => state.consents.some(c => c.providerId === 'DR-MAYA' && c.status === 'Active')
