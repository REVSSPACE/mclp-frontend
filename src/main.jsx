import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './components/styles/index.css'
import './assets/styles/mobile.css' // Add this line

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
