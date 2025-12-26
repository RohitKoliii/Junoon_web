import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHead from "../components/PageHead";
import PolicyContent from "../components/PolicyContent";
import { Helmet } from "react-helmet-async";

const PrivacyPolicy = () => {
  useEffect(() => {
    if (window.scrollY > 100) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, []);
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="We, at Junoon Capital Services Private Limited (“Early Wages” or “We”) understand Privacy and its value. Therefore, it is all the more important for us to make You (“You” or “Customer” or “User”), its mobile applications, Early Wages (“Application” or “App”) (collectively, the “Platform”) understand the reason behind collection of your information and its usage and the manner in which we collect, use, store and share information about you (“Privacy Policy”)."
        />
        <meta
          name="keywords"
          content="loan, fianace, junoon capital, Accredit Tech, CIBIL Authorized Partner, CRIF High Mark, Equifax, Experian"
        />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>
      <Navbar />
      <PageHead
        title="Privacy Policy"
        badge="Privacy Policy"
        desc="DATE OF LATEST VERSION: 30st Aug, 2023"
      />
      <PolicyContent />
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
