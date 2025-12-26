import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";
import { Helmet } from "react-helmet-async";

const Salary_Ad_Loan = () => {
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
        <title>Salary Advance Loan | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="In today’s modern financial market, borrowers expect convenience and speed. At Junoon Capital Services Pvt. Ltd. we understand the need of our customers and offer a Salary Advance Loan that flawlessly caters to their needs."
        />
        <meta
          name="keywords"
          content="loan, fianace, junoon capital, Accredit Tech, CIBIL Authorized Partner, CRIF High Mark, Equifax, Experian"
        />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>
      <Navbar />
      <PageHead
        badge="Our Products"
        title="Salary Advance Loan"
        desc="In today’s modern financial market, borrowers expect convenience and speed. At Junoon Capital Services Pvt"
      />
      <section id="about" className="py-12">
        <div className="w-[80%] max-w-[1400px] max-lg:w-[98%] mx-auto px-4">
          {/* Heading */}

          {/* Section 1 */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12 items-center">
            <div className="space-y-4 text-secondary">
              <h1 className="text-3xl font-bold mb-4 text-primary head1">
                Salary Advance Loan
              </h1>
              <p>
                In today’s modern financial market, borrowers expect convenience
                and speed. At Junoon Capital Services Pvt. Ltd. we understand
                the need of our customers and offer a Salary Advance Loan that
                flawlessly caters to their needs.
              </p>
              <p>
                This loan is loaded with well-paid features, Salary Advance
                provisions, and perks that not only save you time and money but
                also reduce the effort required to get immediate funds.
              </p>
            </div>
            <div>
              <img
                src="/images/loan.webp"
                alt="Salary Advance Loan"
                className="rounded-lg w-full h-[300px] object-cover shadow-2xl"
              />
            </div>
          </div>

          {/* Section 2 */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12 items-center">
            <div className="max-lg:hidden">
              <img
                src="/images/loan1.webp"
                alt="Salary Advance loan images"
                className="rounded-lg w-full shadow-2xl h-[300px] object-cover"
              />
            </div>
            <div className="space-y-4 text-secondary">
              <p>
                In just a few clicks, you can apply for a loan and get a high-value, multi-purpose loan sanction. Within minutes, you can get approved for a Salary Advance Loan at competitive terms and also get online disbursal. Being a NBFC, we optimize every step of this journey to ensure you have the best borrowing experience right from loan planning with the online EMI calculator to loan application, disbursal, and repayment. So, if you need funds immediately, you can get an instant Salary Advance Personal Loan online with Junoon Capital Services Pvt. Ltd.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mb-12">
            <h4 className="text-xl font-semibold mb-3 head1 text-gray-900">
              Collateral-Free | Quick Approval | Flexible Tenure
            </h4>
            <p className="mb-3 text-secondary">
              We highly value your borrowing experience and have customized our
              Salary Advance Personal Loan to meet your expectations.
            </p>
            <p className="text-secondary">
              The features & benefits of a Personal Loan offered by Junoon Capital Services Pvt. Ltd. make it one of the best choices when you’re looking to get an instant loan online. Our Salary Advance Loan is easy to get, offers quick processing and disbursal, has minimal documentation requirements, and provides you with the flexibility required to manage repayment with ease.
            </p>
          </div>

          {/* Section 4 features + image */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12 items-center">
            <div>
              <h4 className="text-xl font-semibold mb-4 head1 text-gray-900">
                Top Features of the Junoon Capital Services Pvt. Ltd. Salary Advance Loan
              </h4>
              <ul className="text-secondary space-y-3">
                <li>
                  <b>Collateral-free</b> – There is no need to pledge any collateral with us. Focus on your dreams without worrying about your assets!
                </li>
                <li>
                  <b>Multi-purpose usage</b> – Use the loan for any purpose, we won’t limit the end-use. Right from vacation, wedding, and higher education to medical emergency, home renovation, and debt consolidation; the loan can be used for multiple purposes.
                </li>
              </ul>
            </div>
            <div>
              <img
                src="/images/loan2.webp"
                alt="Salary Advance loan image 3"
                className="rounded-lg w-full h-[300px] object-cover shadow-2xl"
              />
            </div>
          </div>

          <div className="mb-12 space-y-3">
            <ul className="space-y-3 text-secondary">
              <li>
                <b className="text-blue-900">
                  Competitive interest rate & charges
                </b>{" "}
                – With Junoon Capital Services Pvt. Ltd. Personal Loan, you can
                be sure of getting the best interest rate that is available in
                the market. Apart from that, other charges and fees are also
                priced rightly, so that you don’t have to worry about paying too
                much every month.
              </li>
              <li>
                <b className="text-blue-900">Quick approval</b> – If you fulfil
                our basic Salary Advance Personal Loan eligibility criteria and
                have all the required documents in place, loan approvals are
                given speedily. So, if your need is to get Salary Advance
                Personal Loan immediately, choose Junoon Capital Services Pvt.
                Ltd.
              </li>
              <li>
                <b className="text-blue-900">Instant disbursal</b> – We realize
                that time is of the essence, and we disburse the loan instantly
                once all approvals are in place.
              </li>
              <li>
                <b className="text-blue-900">No hidden charges</b> – Whatever
                charges are to be paid will be mentioned clearly at the outset.
                We believe in having complete transparency in all our dealings
                with our customers. This makes sure that there are no unpleasant
                surprises or unexpected charges that you end up paying.
              </li>
              <li>
                <b className="text-blue-900">
                  No penalty for prepayment or foreclosure
                </b>{" "}
                – If you have extra funds and want to prepay your loan partially
                or fully, you can do so without worrying about any penalty or
                charges.
              </li>
              <li>
                <b className="text-blue-900">Flexible repayment plans</b> –
                Select a comfortable repayment tenure between 1- months to 3
                months. Go for a tenure that best suits your repayment capacity.
                So, what are you waiting for? Get instant Salary Advance
                Personal Loan online from Junoon Capital Services Pvt. Ltd.to
                meet your various financial obligations.
              </li>
              <li>
                <b className="text-blue-900">
                  Simple 5-step online application
                </b>{" "}
                – Applying for a Personal Loan from Junoon Capital Services Pvt.
                Ltd. is as easy as chat on whatsapp! Go to the "Apply Now"
                section under Personal Loan on our website/App. Enter your basic
                KYC details and then upload the required documents. After
                assessment from our side, you will receive the confirmation and
                receive a verification call to Approve the offer and the loan
                amount will be disbursed to your bank account directly. This
                way, you get an instant loan online without any delay.
              </li>
              <li>
                <b className="text-blue-900">Easy-to-use EMI calculator</b> –
                Before opting for a loan, you must plan it wisely. Check out the
                EMI you will need to pay every month using the free Personal
                Loan EMI calculator available on our website. The calculator is
                very easy to use. Enter all the three values in the calculator,
                namely Personal Loan amount, interest rate, and tenure to know
                the exact EMI value.
              </li>
            </ul>
          </div>

          <hr className="my-8 text-gray-200" />

          {/* Section: Our Salary Advance Products */}
          <div className="grid lg:grid-cols-4 gap-8 mb-12">
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xl font-semibold head1 text-gray-900">
                Our Salary Advance Loan Products
              </h4>
              <p className="text-secondary">Get Instant Personal Loans!</p>
              <ul className="list-disc space-y-2 text-secondary">
                <li>Up to ₹50,000 for salaried employees</li>
                <li>Quick processing</li>
                <li>No collateral required</li>
                <li>Fast approval & disbursal</li>
                <li>Flexible tenure & repayment</li>
                <li>Apply online easily</li>
              </ul>

              <p>
                Unlock your dreams with Early Wages:{" "}
                <b>
                  <a
                    href="https://www.earlywages.in/"
                    target="_blank"
                    className="text-primary"
                  >
                    https://www.earlywages.in/
                  </a>
                </b>
              </p>
            </div>

            <div className="flex justify-center">
              <a href="https://www.earlywages.in/" target="_blank">
                <img
                  src="/images/plogo1.png"
                  alt="early wages"
                  className="w-[220px]"
                />
              </a>
            </div>
          </div>

          <hr className="my-8 text-gray-200" />

          {/* digital credit Loan */}
          <div className="grid lg:grid-cols-4 gap-8 mb-12">
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xl font-semibold head1">Digital credit Loan</h4>
              <p className="text-secondary">
                PaisaUdhar offers instant credit lines for salaried individuals.
              </p>
              <ul className="list-disc space-y-2 text-secondary">
                <li>Upto ₹100000 based on your salary and eligibility.</li>
                <li>Easy and quick access to funds</li>
                <li>Improve your credit score</li>
                <li>No prepayment penalty</li>
                <li>Flexible Amounts</li>
                <li>Apply online easily</li>
              </ul>
              <p>
                Visit:{" "}
                <b>
                  <a
                    href="https://www.paisaudhar.com/"
                    target="_blank"
                    className="text-primary"
                  >
                    https://www.paisaudhar.com
                  </a>
                </b>
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="/images/plogo2.svg"
                alt="Paisa Udhar"
                className="w-full"
              />
            </div>
          </div>

          <hr className="my-8 text-gray-200" />

          {/* Advance Salary Loan / InstaPaise */}
          <div className="grid lg:grid-cols-4 gap-8 mb-12">
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xl font-semibold head1">Advance Salary Loan</h4>
              <p className="text-secondary">
                InstaPaise offers loans up to ₹1,00,000 for salaried employees.
              </p>
              <ul className="list-disc space-y-2 text-secondary">
                <li>Get quick loans up to Rs1,00,000/- with no prepayment charges and instant approval.</li>
                <li>Fast Approval Process</li>
                <li>Easy Repayment Options</li>
                <li>Transparent Process</li>
                <li>Quick Approval</li>
              </ul>
              <p>
                Visit:{" "}
                <b>
                  <a
                    href="https://instapaise.com/"
                    target="_blank"
                    className="text-primary"
                  >
                    https://instapaise.com
                  </a>
                </b>
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="/images/plogo3.jpeg"
                alt="insta paisa"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Salary_Ad_Loan;
