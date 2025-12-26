import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHead from "../components/PageHead";
import { Helmet } from "react-helmet-async";

const RefundPolicy = () => {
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
        <title>Refund Policy | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="At JPCL (Junoon Capital Services Private Limited), we value our customers and are committed to providing the best services. Refund process will only be initiated by JPCL in the following conditions:"
        />
        <meta
          name="keywords"
          content="loan, fianace, junoon capital, Accredit Tech, CIBIL Authorized Partner, CRIF High Mark, Equifax, Experian"
        />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>
      <Navbar />
      <PageHead
        badge="Refund Policy"
        title="Refund Policy"
        desc="we value our customers and are committed to providing the best services."
      />

      <div className="max-w-[1400px] w-[80%] mx-auto py-6 text-gray-800 leading-7">
        <p className="text-3xl font-semibold text-blue-900 mb-3">
          Refund Policy
        </p>
        <div>
          <p>
            At <strong>JPCL (Junoon Capital Services Private Limited)</strong>,
            we value our customers and are committed to providing the best
            services. Refund process will only be initiated by JPCL in the
            following conditions:
          </p>

          <p className="mt-4">
            We will not pass your details on to any third party.
          </p>

          <ul className="list-decimal ml-6 mt-6 space-y-2">
            <li>
              If repayment of the loan has been done by the borrower twice by
              any means.
            </li>
            <li>
              Any extra payment has been received by JPCL over and above the
              repayment value.
            </li>
            <li>
              Repayment has been done mistakenly by the borrower unintentionally
              before the due date of loan repayment.
            </li>
          </ul>

          <p className="mt-6">
            If for some unforeseen reason, the client is not satisfied with our
            services, they may call us to seek direction on future calls. We
            will give our best effort to increase the satisfaction levels in
            such cases.
          </p>

          <p className="mt-4">
            We strongly recommend that before making a payment, our visitors and
            potential clients should read the refund policy. If the customer is
            eligible for the refund, then the refund amount will be credited to
            the respective bank account within
            <strong> 7 working days</strong>.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default RefundPolicy;
