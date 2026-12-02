import { StrictMode } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import ShoppingBagProvider from './context/ShoppingBagProvider.jsx'
import ShoppingBagDrawer from './components/ShoppingBagDrawer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LazyMotion features={domAnimation} strict>
      <ShoppingBagProvider>
        <App />
        <ShoppingBagDrawer />
      </ShoppingBagProvider>
    </LazyMotion>
  </StrictMode>,
)
