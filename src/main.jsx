import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import  DataProvider from './pages/DataProvider.jsx'
// importing the navbar appearing content 
import './i18n.js'  


import AOS from 'aos'
import 'aos/dist/aos.css'

// initlizingf aos for animations
AOS.init({
  duration: 1000,
  delay: 200,
  offset: 100,
  easing: "ease-in-out",
  once: true,
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <DataProvider>
        <App />
      </DataProvider>
  </StrictMode>,
)
