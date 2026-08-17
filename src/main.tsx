import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.tsx'
import { DemoProvider } from './store.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DemoProvider><App /></DemoProvider>
    <Analytics />
  </StrictMode>,
)
