import { ArrowRight, Route } from 'lucide-react'
import { hasDoctorAccess, type DemoState, type Role } from './domain'
import { useDemo } from './demoContext'

type NextStep = {
  label: string
  role: Role
}

function getNextStep(role: Role, page: string, state: DemoState): NextStep | null {
  const result = state.results[0]

  if (role === 'patient') {
    if (page === 'Reports' && result && !result.reviewed) {
      return { label: 'Dr. Maya reviews the result', role: 'doctor' }
    }
    if (state.diagnosticAppointment && !result) {
      return { label: 'Switch to Diagnostics', role: 'diagnostics' }
    }
    if (hasDoctorAccess(state) && !state.orders.length) {
      return { label: 'Switch to Doctor', role: 'doctor' }
    }
  }

  if (role === 'doctor' && state.orders.length > 0 && !state.diagnosticAppointment) {
    return { label: 'Return to Patient', role: 'patient' }
  }

  if (role === 'diagnostics' && result && !result.reviewed) {
    return { label: 'View result as Aarav', role: 'patient' }
  }

  return null
}

export function JourneyNextStep({ role, page }: { role: Role; page: string }) {
  const { state, dispatch } = useDemo()
  const nextStep = getNextStep(role, page, state)

  if (!nextStep) return null

  return <aside className="journey-next-step" aria-label="Suggested next step"><span><Route size={17} /></span><div><small>Connected journey</small><strong>Next: {nextStep.label}</strong></div><button onClick={() => dispatch({ type: 'SWITCH_ROLE', role: nextStep.role })}>{nextStep.label} <ArrowRight size={16} /></button></aside>
}
