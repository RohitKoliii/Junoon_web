import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import HeroSection from './components/HeroSection'
import ServiceSection from './components/ServiceSection'
import Footer from './components/Footer'
import Partners from './pages/Partners'
import ContactSection from './components/ContactSection'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import GrievanceRedressal from './pages/GrievanceRedressal'
import Products from './pages/Products'
import Contact from './pages/Contact'


import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import PrivacyPolicy from './pages/PrivacyPolicy'
import RefundPolicy from './pages/RefundPolicy'
import Salary_Ad_Loan from './pages/Salary_Ad_Loan'
import Unsecured_Bs_Loan from './pages/Unsecured_Bs_Loan'
import Secured_Bs_Loan from './pages/Secured_Bs_Loan'
import Micro_Fn_Loan from './pages/Micro_Fn_Loan'
import TermAggregator from './pages/TermAggregator'
import PolicyAggregator from './pages/PolicyAggregator'
import TermCondition from './pages/TermCondition'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/our-investors-lenders' element={<Partners />}/>
        <Route path='/grievance-redressal' element={<GrievanceRedressal />}/>
        <Route path='/products' element={<Products />}/>
        <Route path='/contact' element={<Contact />}/>

        <Route path='/privacy-policy' element={<PrivacyPolicy />}/>
        <Route path='/refund-policy' element={<RefundPolicy />}/>
        <Route path='/account-aggregator-term' element={<TermAggregator />}/>
        <Route path='/account-aggregator-policy' element={<PolicyAggregator />}/>
        <Route path='/terms-condition' element={<TermCondition />}/>

        <Route path='/salary_advance_loan' element={<Salary_Ad_Loan />}/>
        <Route path='/secured_business_loan' element={< Secured_Bs_Loan/>}/>
        <Route path='/unsecured_business_loan' element={<Unsecured_Bs_Loan />}/>
        <Route path='/microfinance_loan' element={<Micro_Fn_Loan />}/>
      </Routes>
    </>
  )
}

export default App
