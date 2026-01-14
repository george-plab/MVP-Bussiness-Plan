import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initializeDefaultData } from './utils/defaultData'

// Inicializar datos por defecto si el localStorage está vacío
initializeDefaultData();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
