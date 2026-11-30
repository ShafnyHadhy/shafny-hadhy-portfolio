import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LucideProvider } from 'lucide-react'
import './index.css';
import './components/heroDotEffect.js';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Icon conventions: Lucide outlines at 1.75 stroke, sized 16/18/20/24. Brand and
        technology logos come from Simple Icons (react-icons/si), in the current text colour. */}
    <LucideProvider size={16} strokeWidth={1.75}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LucideProvider>
  </StrictMode>,
)
