import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource/bebas-neue/400.css'
import '@fontsource/poppins/300.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import './index.css'
// Always open on the Home page (and at the top). Set to false to keep deep links like /#/contact.
const START_ON_HOME = true
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
if (START_ON_HOME && window.location.hash && window.location.hash !== '#/') {
  history.replaceState(null, '', window.location.pathname + window.location.search + '#/')
}
createRoot(document.getElementById('root')).render(<App />)
