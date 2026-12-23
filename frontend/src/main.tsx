import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { aplicarTema } from './config/tema'
import './index.css'

aplicarTema()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
