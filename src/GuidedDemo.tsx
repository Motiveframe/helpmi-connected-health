import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react'
import { useDemo } from './demoContext'

const guideSteps = [
  ['Meet Aarav','Start in Patient Home and see the health snapshot.'],
  ['Connected history','Open Health Record to see one longitudinal timeline.'],
  ['Verify identity','Open Identity and complete the simulated OTP flow.'],
  ['Book Dr. Maya','Open Doctors and choose today at 4:30 PM.'],
  ['Grant access','Share Aarav’s complete history for 7 days.'],
  ['Switch to Doctor','Use the role switcher to enter Dr. Maya’s view.'],
  ['Review history','Open Patients and inspect Aarav’s permitted timeline.'],
  ['Conduct consultation','Open Consultations and save the fictional notes.'],
  ['Issue prescription','Create the digital Amlodipine prescription.'],
  ['Order diagnostics','Send CBC, HbA1c and Lipid Profile to Aarav.'],
  ['Return to Patient','Switch back to Aarav and open Diagnostics.'],
  ['Choose partner','Select Precision Diagnostics in Baner.'],
  ['Book appointment','Choose Visit Centre and Today at 5:30 PM.'],
  ['Switch to Diagnostics','Enter the Precision Diagnostics view.'],
  ['Confirm appointment','Open Appointments and confirm Aarav’s booking.'],
  ['Track sample journey','Open Samples and advance every workflow stage.'],
  ['Publish report','Publish the supplied fictional result.'],
  ['Return to Patient','Open Reports and see it in Aarav’s record.'],
  ['See connected record','View the report in the longitudinal timeline.'],
  ['Switch to Doctor','Open Dr. Maya’s Diagnostic Results.'],
  ['Review result','Mark the report reviewed.'],
  ['Request follow-up','Schedule the follow-up consultation.'],
  ['Explore the vision','Visit Emergency, Remote Care and Future Vision.'],
  ['See the ecosystem','Return to the story’s connected ecosystem map.'],
] as const

export function GuidedDemo() { const { state, dispatch } = useDemo(); if (!state.guidedDemo.enabled) return null; const step = state.guidedDemo.step; const [title, text] = guideSteps[step - 1] ?? guideSteps[0]; return <aside className="guide-panel"><div className="guide-top"><span><Compass size={15} /> Guided Demo</span><button aria-label="Exit guide" onClick={() => dispatch({ type: 'EXIT_GUIDED_DEMO' })}><X size={16} /></button></div><div className="guide-progress"><i style={{ width: `${step / guideSteps.length * 100}%` }} /></div><small>Step {step} of {guideSteps.length}</small><h3>{title}</h3><p>{text}</p>{step === guideSteps.length && <strong className="guide-final">One patient. One record. A connected care ecosystem.<br />This was the HelpMI vision.</strong>}<div className="guide-actions"><button disabled={step === 1} onClick={() => dispatch({ type: 'SET_GUIDED_STEP', step: step - 1 })}><ArrowLeft size={15} /> Back</button>{step < guideSteps.length ? <button className="guide-next" onClick={() => dispatch({ type: 'SET_GUIDED_STEP', step: step + 1 })}>Next <ArrowRight size={15} /></button> : <button className="guide-next" onClick={() => dispatch({ type: 'EXIT_GUIDED_DEMO' })}>Finish</button>}</div></aside> }
