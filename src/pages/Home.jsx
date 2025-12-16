import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Partners from '../components/Partners'
import Intro from '../components/Intro'
import ServiceSection from '../components/ServiceSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import StatsCounterSection from "../components/Counter"
const Home = () => {
  useEffect(()=> {
    if(window.scrollY > 100){
      window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    }
  }, [])
  return (
    <>
      <Navbar />
      {/* <Hero /> */}
      <HeroSection />
      <Partners />
      <Intro />
      <StatsCounterSection />
      <ServiceSection />
      <ContactSection />
      <Footer />
    </>
  )
}

export default Home
