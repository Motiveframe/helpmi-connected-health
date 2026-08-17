import { useEffect, useState } from 'react'
import './App.css'
import './Completion.css'
import './AccessWorkflow.css'
import './Scenario.css'
import { Logo, RoleBar } from './components'
import { DemoEntry, Landing } from './Landing'
import { RemoteCareModule } from './PatientModules'
import { RoleApp } from './RoleViews'
import type { Role, Screen } from './domain'
import { useDemo } from './demoContext'
import { GuidedDemo } from './GuidedDemo'

function App() {
  const { state, dispatch } = useDemo()
  const [screen, setScreen] = useState<Screen>('landing')
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [screen])
  const enter = (role: Role) => { dispatch({ type: 'SWITCH_ROLE', role }); setScreen('app') }
  if (screen === 'landing') return <Landing onExplore={() => document.querySelector('#product')?.scrollIntoView({ behavior: 'smooth' })} onLaunch={() => setScreen('entry')} />
  if (screen === 'entry') return <DemoEntry onEnter={enter} onRemoteCare={() => setScreen('remote-care')} onGuided={() => { dispatch({ type: 'START_GUIDED_DEMO' }); enter('patient') }} onBack={() => setScreen('landing')} hasProgress={Boolean(state.appointment || state.consents.length || state.orders.length)} />
  if (screen === 'remote-care') return <div className="standalone-scenario"><nav className="standalone-header"><Logo /><div><span>Separate explored workflow</span><button className="btn btn-ghost btn-sm" onClick={() => setScreen('entry')}>Back to demo entry</button></div></nav><main className="workspace standalone-remote"><RemoteCareModule /></main></div>
  return <div className="demo-app"><RoleBar onExit={() => setScreen('entry')} /><RoleApp /><GuidedDemo /></div>
}

export default App
