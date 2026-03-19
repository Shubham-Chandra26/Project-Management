import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './Context/AuthProvider.jsx'

localStorage.clear();
import { setLocalStorage } from './utils/localStorage'

// populate storage with default lists so `getLocalStorage` returns something
setLocalStorage()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  
  </StrictMode>,
)
