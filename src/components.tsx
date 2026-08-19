import { Activity, ArrowLeft, Bell, ChevronRight, HeartPulse, RotateCcw, ShieldCheck, X, type LucideIcon } from 'lucide-react'
import { useDemo } from './demoContext'
import type { Role } from './domain'
import { roleMeta } from './uiMeta'

export function Logo({ light = false, onClick }: { light?: boolean; onClick?: () => void }) {
  const content = <><span className="brand-mark"><HeartPulse size={18} /></span><span>HelpMI</span></>
  if (onClick) return <button type="button" className={`brand brand-button ${light ? 'brand-light' : ''}`} onClick={onClick} aria-label="Return to HelpMI product page">{content}</button>
  return <div className={`brand ${light ? 'brand-light' : ''}`}>{content}</div>
}

export function RoleBar({ activeMode, onRoleChange, onRemoteCare, onProduct }: { activeMode: Role | 'remote-care' | null; onRoleChange: (role: Role) => void; onRemoteCare: () => void; onProduct: () => void }) {
  const { dispatch } = useDemo()
  return <header className="rolebar">
    <button type="button" className="product-link" onClick={onProduct}><ArrowLeft size={16} /> Product</button>
    <div className="demo-branding"><Logo onClick={onProduct} /><div className="demo-label"><span className="live-dot" /> Interactive Demo</div></div>
    <div className="role-tabs" aria-label="Demo navigation">
      {(Object.keys(roleMeta) as Role[]).map(role => <button key={role} className={activeMode === role ? 'active' : ''} aria-current={activeMode === role ? 'page' : undefined} onClick={() => onRoleChange(role)}><span>{roleMeta[role].label}</span></button>)}
      <button className={`role-tab-remote ${activeMode === 'remote-care' ? 'active' : ''}`} aria-current={activeMode === 'remote-care' ? 'page' : undefined} onClick={onRemoteCare}><span>Remote Care</span><small>Separate scenario</small></button>
    </div>
    <button className="icon-button" aria-label="Reset demo" title="Reset Demo" onClick={() => { if (confirm('Reset all demo progress?')) dispatch({ type: 'RESET_DEMO' }) }}><RotateCcw size={18} /></button>
  </header>
}

export function Avatar({ role, size = 'md' }: { role: Role; size?: 'sm' | 'md' | 'lg' }) {
  return <div className={`avatar avatar-${size} avatar-${role}`}>{roleMeta[role].initials}</div>
}

export function StatusPill({ children, tone = 'green' }: { children: React.ReactNode; tone?: 'green' | 'amber' | 'blue' | 'slate' | 'red' }) {
  return <span className={`status status-${tone}`}><span />{children}</span>
}

export function EmptyState({ icon: Icon = Activity, title, body, action }: { icon?: LucideIcon; title: string; body: string; action?: React.ReactNode }) {
  return <div className="empty-state"><span className="empty-icon"><Icon size={24} /></span><h3>{title}</h3><p>{body}</p>{action}</div>
}

export function Notifications({ audience }: { audience: Role }) {
  const { state, dispatch } = useDemo()
  const items = state.notifications.filter(n => n.audience === audience)
  return <section className="section-block"><div className="section-heading"><div><span className="eyebrow">Updates</span><h2>Notifications</h2></div><Bell size={20} /></div>
    <div className="notification-list">{items.length ? items.slice(0, 5).map(n => <button key={n.id} className={`notification ${n.read ? '' : 'unread'}`} onClick={() => dispatch({ type: 'MARK_NOTIFICATION_READ', id: n.id })}><span className="notification-dot" /><span><strong>{n.message}</strong><small>{n.timestamp}</small></span><ChevronRight size={16} /></button>) : <p className="muted">No new updates.</p>}</div>
  </section>
}

export function ConsentBadge() { return <span className="consent-badge"><ShieldCheck size={16} /> Patient-authorised access</span> }

export function Metric({ label, value, helper, tone }: { label: string; value: string; helper?: string; tone?: string }) {
  return <div className={`metric ${tone ? `metric-${tone}` : ''}`}><small>{label}</small><strong>{value}</strong>{helper && <span>{helper}</span>}</div>
}

export function Modal({ title, subtitle, children, onClose }: { title: string; subtitle?: string; children: React.ReactNode; onClose: () => void }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}><div className="modal" role="dialog" aria-modal="true" aria-label={title}><div className="modal-header"><div><span className="eyebrow">HelpMI secure flow</span><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button></div>{children}</div></div>
}
