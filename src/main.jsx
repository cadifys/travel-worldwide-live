import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext'
import { PlacesProvider } from './context/PlacesContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <PlacesProvider>
        <App />
      </PlacesProvider>
    </ThemeProvider>
  </StrictMode>,
)
