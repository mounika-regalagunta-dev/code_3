import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './components/Navbar.jsx' 
import Banner from './components/Banner.jsx'
import New from './components/New_Product.jsx'
import Products from './components/Products.jsx'
import Footer from './components/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />  {/* <App></App> */}
    <Navbar></Navbar> 
    <Banner></Banner>
    <New></New>
    <Products></Products>
    <Footer></Footer>
    
  </StrictMode>,
)
