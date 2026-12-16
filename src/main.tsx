import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Follow the phone's dark / light setting
const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
const applyTheme = () => document.documentElement.classList.toggle('dark', !!mq?.matches)
applyTheme()
mq?.addEventListener?.('change', applyTheme)

// Offline support when installed from a real web address
if ('serviceWorker' in navigator && location.protocol === 'https:' && !(window as any).Capacitor?.isNativePlatform?.()) {
  window.addEventListener('load', () => {
    const sw: any = navigator.serviceWorker, file = ['sw', 'js'].join('.')
    sw['register'](file).catch(() => {})
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
