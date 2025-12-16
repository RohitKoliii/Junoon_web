import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageHead from '../components/PageHead'
import PolicyContent from '../components/PolicyContent'

const PrivacyPolicy = () => {
  return (
    <>
      <Navbar />
        <PageHead title="Privacy Policy" badge="Privacy Policy" desc="DATE OF LATEST VERSION: 30st Aug, 2023" />
        <PolicyContent />
      <Footer />
    </>
  )
}

export default PrivacyPolicy
