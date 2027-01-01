import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LocaleProvider } from './context/LocaleContext'
import { NoticeProvider } from './components/common/Notices'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <NoticeProvider>
        <App />
      </NoticeProvider>
    </LocaleProvider>
  </StrictMode>,
)
