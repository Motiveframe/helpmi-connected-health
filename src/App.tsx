import { useEffect, useState } from 'react'
import './App.css'
import './Completion.css'
import './AccessWorkflow.css'
import './Scenario.css'
import { RoleBar } from './components'
import { DemoEntry, Landing } from './Landing'
import { RemoteCareModule } from './PatientModules'
import { RoleApp } from './RoleViews'
import type { Role, Screen } from './domain'
import { useDemo } from './demoContext'
import { GuidedDemo } from './GuidedDemo'

const START_HERE_KEY = 'helpmi-start-here-v1'

function App() {
  const { state, dispatch } = useDemo()
  const [screen, setScreen] = useState<Screen>('landing')
  const [showStartHere, setShowStartHere] = useState(() => localStorage.getItem(START_HERE_KEY) !== 'seen')
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [screen])
  const enter = (role: Role) => { dispatch({ type: 'SWITCH_ROLE', role }); setScreen('app') }
  const completeStartHere = () => { localStorage.setItem(START_HERE_KEY, 'seen'); setShowStartHere(false) }
  const startAsAarav = () => { completeStartHere(); enter('patient') }
  const startGuided = () => { completeStartHere(); dispatch({ type: 'START_GUIDED_DEMO' }); enter('patient') }
  const demoNavigation = <RoleBar activeMode={screen === 'remote-care' ? 'remote-care' : screen === 'app' ? state.role : null} onRoleChange={enter} onRemoteCare={() => setScreen('remote-care')} onExit={() => setScreen(screen === 'entry' ? 'landing' : 'entry')} />
  if (screen === 'landing') return <Landing onExplore={() => document.querySelector('#product')?.scrollIntoView({ behavior: 'smooth' })} onLaunch={() => setScreen('entry')} />
  if (screen === 'entry') return <div className="entry-page">{demoNavigation}<DemoEntry onEnter={enter} onGuided={startGuided} onStartAsAarav={startAsAarav} onExploreFreely={completeStartHere} showStartHere={showStartHere} hasProgress={Boolean(state.appointment || state.consents.length || state.orders.length)} /></div>
  if (screen === 'remote-care') return <div className="demo-app">{demoNavigation}<main className="workspace standalone-remote"><RemoteCareModule /></main></div>
  return <div className="demo-app">{demoNavigation}<RoleApp /><GuidedDemo /></div>
}

export default App
