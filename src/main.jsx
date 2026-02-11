import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Page from './Connexion/Page.jsx'
import MyAppLaunch from './Menu/MyAppLaunch.jsx'
import Launch from './Projet/Launch.jsx'




createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*<App />*/}
      <Launch />
  </StrictMode>,
)
