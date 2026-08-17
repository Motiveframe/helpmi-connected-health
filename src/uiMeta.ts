import type { Role } from './domain'

export const roleMeta: Record<Role, { label: string; name: string; initials: string }> = {
  patient: { label: 'Patient', name: 'Aarav Mehta', initials: 'AM' },
  doctor: { label: 'Doctor', name: 'Dr. Maya Shah', initials: 'MS' },
  diagnostics: { label: 'Diagnostics', name: 'Precision Diagnostics', initials: 'PD' },
}
