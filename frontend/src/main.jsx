import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import BaseScreen from './components/BaseScreen/BaseScreen.jsx'

import 'normalize.css'
import './config/_fonts.scss'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BaseScreen/>
    <App />
  </StrictMode>
)
