import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHead from "../components/PageHead";
import Terms from "../components/Terms";
import { Helmet } from "react-helmet-async";

const TermCondition = () => {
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
        <title>Terms and Condition | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="Definitions: In the Loan Documents, unless there is anything repugnant to the subject or context thereof, the expressions listed below shall have the following special meaning as assigned to them:"
        />
        <meta
          name="keywords"
          content="loan, fianace, junoon capital, Accredit Tech, CIBIL Authorized Partner, CRIF High Mark, Equifax, Experian"
        />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>
      <Navbar />
      <PageHead badge="Terms & Condition" title="Terms and Condition" desc="By using our services, you agree to our Terms & Conditions and applicable laws. All services are subject to company policies and RBI guidelines."/>
      <Terms />
      <Footer />
    </>
  );
};

export default TermCondition;
