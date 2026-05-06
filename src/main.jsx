import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './Context/AuthProvider.jsx'
import { setLocalStorage } from './utils/localStorage'

// populate storage with default lists on first load if needed
const employees = localStorage.getItem("employees")
if (!employees) {
  setLocalStorage()
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  
  </StrictMode>,
)
