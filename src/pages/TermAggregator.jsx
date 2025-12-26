import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet-async";

const TermAggregator = () => {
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
        <title>Terms Aggregator | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="By using our services, you authorize us to access your financial information through an RBI-licensed Account Aggregator (AA). We act as a Financial Information User (FIU) and access data only with your explicit consent."
        />
        <meta
          name="keywords"
          content="loan, fianace, junoon capital, Accredit Tech, CIBIL Authorized Partner, CRIF High Mark, Equifax, Experian"
        />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>
      <Navbar />
      <PageHead
        badge="Terms Aggregator"
        title="Terms & Conditions of Account Aggregator"
        desc="Terms & Conditions of Account Aggregator"
      />
      <section id="contact" className="animate-fadeInUp py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Terms & Conditions of Account Aggregator
            </h1>
          </div>

          {/* Content */}
          <div className="space-y-5 text-gray-700 leading-relaxed">
            <p>
              <strong>1- Eligibility: </strong>
              You must be at least 18 years old and legally competent to
              contract under Indian law to use our services.
            </p>

            <p>
              <strong>2- Services Offered: </strong>
              We are a Reserve Bank of India (RBI) registered Non-Banking
              Financial Company (NBFC). Our services include loans, credit
              facilities, and advance salary services offered digitally.
            </p>

            {/* Section 3 */}
            <div>
              <p className="font-semibold">
                3- Data Sharing via Account Aggregator Framework:
              </p>

              <ul className="list-disc pl-6 space-y-4 mt-3">
                <li>
                  <strong>3.1: Consent-Based Financial Data Access</strong>
                  <p className="mt-1">
                    By using our services, you authorize us to access your
                    financial information through an RBI-licensed Account
                    Aggregator (AA). We act as a Financial Information User
                    (FIU) and access data only with your explicit consent.
                  </p>
                  <p className="mt-1">
                    The data may include bank account details, transaction
                    history, credit card statements, investment information,
                    insurance policies, and tax data.
                  </p>
                </li>

                <li>
                  <strong>3.2: Purpose of Data Access</strong>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Assessing your creditworthiness</li>
                    <li>Processing and managing loan applications</li>
                    <li>Regulatory compliance and reporting</li>
                    <li>Fraud detection and risk evaluation</li>
                  </ul>
                </li>

                <li>
                  <strong>3.3: Scope and Validity of Consent</strong>
                  <p className="mt-1">
                    You will be notified of the type and duration of access
                    during the consent process. You can revoke this consent
                    anytime via the Account Aggregator interface.
                  </p>
                </li>

                <li>
                  <strong>3.4: Data Security and Use</strong>
                  <p className="mt-1">
                    We do not store or share your financial data beyond your
                    consented purpose. All data is encrypted, securely handled,
                    and never shared with third parties, except as required by
                    law or regulators.
                  </p>
                </li>
              </ul>
            </div>

            <p>
              <strong>4- Your Responsibilities: </strong>
              You agree to provide accurate and truthful information and
              cooperate in any data verification or consent procedures.
            </p>

            <p>
              <strong>5- Limitation of Liability: </strong>
              We are not responsible for delays, errors, or issues caused by the
              Account Aggregator system or Financial Information Providers
              (FIPs). Our obligation is limited to proper handling of your data
              as per your consent.
            </p>

            <p>
              <strong>6- Changes to Terms: </strong>
              We may update these Terms from time to time. Updates will be
              published on this page with the effective date. Continued use of
              our services after changes implies your acceptance.
            </p>

            <p>
              <strong>7- Contact Us: </strong>
              <br />
              <span className="block mt-1">
                Grievance Officer: Sachin Kumar Srivastava
              </span>
              <span className="block">Email: info@junooncapital.com</span>
              <span className="block">Phone: 9311343335</span>
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default TermAggregator;
