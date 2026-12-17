import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { message } from './message.js'
import './index.css'
import App from './App.jsx'

console.log(message)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
