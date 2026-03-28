import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Footer from './components/Footer'
import HomePage from './page/HomePage'
import Header from './components/Header'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header/>
    <HomePage />
    <Footer/>
  </StrictMode>,
)
