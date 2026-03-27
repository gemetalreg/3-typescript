import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { UserProvider } from './context/name.context.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UserProvider>
          <App />
    </UserProvider>
  </StrictMode>,
)
