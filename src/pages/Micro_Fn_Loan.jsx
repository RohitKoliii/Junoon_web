import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHead from "../components/PageHead";
import { IoCheckmarkDone } from "react-icons/io5";
import { Helmet } from "react-helmet-async";

const Micro_Fn_Loan = () => {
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
        <title>Microfianance Loan | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="Microfinance customers are typically under / unbanked individuals or groups who do not have access to traditional financial resources. They are self-employed, and typically migrated and home-based entrepreneurs. In rural and urban areas, the customers are naturally those engaged in small-scale income generating activities – hawkers, petty traders, small shopkeepers, farming, food processing, etc."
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
        title="Microfianance Loan"
        desc="In today’s modern financial market, borrowers expect convenience and speed. At Junoon Capital Services Pvt"
      />
      <section id="about" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          {/* Heading */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12 items-center">
            <div className="space-y-4 text-secondary">
              <h1 className="text-3xl font-bold mb-4 text-primary head1">
                Microfinance Loan
              </h1>
              <p>
                Microfinance customers are typically under / unbanked
                individuals or groups who do not have access to traditional
                financial resources. They are self-employed, and typically
                migrated and home-based entrepreneurs. In rural and urban areas,
                the customers are naturally those engaged in small-scale income
                generating activities – hawkers, petty traders, small
                shopkeepers, farming, food processing, etc.
              </p>
              <p>
                Microfinance Loans have played a critical role in driving
                financial inclusion in India. Microfinance lenders have done
                this by providing easy access to formal credit to borrowers in
                semi-urban and rural areas.
              </p>
            </div>
            <div>
              <img
                src="/images/loan7.webp"
                alt="Salary Advance Loan"
                className="rounded-lg w-full h-[300px] object-cover shadow-2xl"
              />
            </div>
          </div>

          {/* Section 2 */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12 items-center">
            <div className="max-lg:hidden">
              <img
                src="/images/loan8.webp"
                alt="Salary Advance loan images"
                className="rounded-lg w-full h-[300px] object-cover shadow-2xl"
              />
            </div>
            <div className="space-y-4 text-secondary">
              <p>
                Junoon Capital provides easy Microfinance Loans available at
                attractive interest rates. Avail a loan up to Rs. Rs.75000/-
                through a modest process with minimal documentation.
              </p>
              <p>
                Get flexible tenures up to 36 months and repay your Microfinance
                loan EMI as per your convenience.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mb-12">
            <h4 className="text-xl font-semibold mb-3 head1">
              We help promising women entrepreneurs to be self-sufficient
            </h4>
            <p className="mb-3 text-secondary">Enhanced revenue-</p>
            <p className="text-secondary">
              These small loans help women borrowers get admittance to key
              agricultural contributions such as seeds and fertilizers for
              increasing crop productivity and generating more income from the
              market as well as petty traders, hawkers, micro manufacturer. The
              loans also help clients involved in farming-allied and other small
              activities improve their incomes.
            </p>
          </div>

          {/* Section 4 features + image */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12 items-center">
            <div>
              <h4 className="text-xl font-semibold mb-4 head1">HOW TO APPLY?</h4>

              <p className="font-semibold text-xl head1 text-gray-500">Visit our Branch</p>
              <p className="text-secondary mb-2">
                One of the ways to apply for a Microfinance Loan is to visit one
                of our country-wide MFI branches and our representatives will
                walk you through the entire process.
              </p>
              <p className="font-semibold text-xl head1 text-gray-500">Call us</p>
              <p className="text-secondary mb-2">
                Applying for a Microfinance Loan at Junoon Capital is just a
                phone call away! Simply contact us at 9311343335 and we will
                guide you through the process.
              </p>
            </div>
            <div>
              <img
                src="/images/loan9.webp"
                alt="Salary Advance loan image 3"
                className="rounded-lg w-full h-[300px] object-cover shadow-2xl"
              />
            </div>
          </div>

          {/* Section 5 */}
          <div>
            <h4 className="font-semibold text-xl head1">REQUEST A CALL BACK</h4>
            <p className="text-secondary mb-2">Contact our Representatives</p>
            <p className="text-secondary mb-2">
              Our representatives visit villages/slums/towns/ three tier cities/
              as well as we offer to familiarize themselves with the environment
              in which they will be working. They identify prospective clientele
              and explain the purpose and functions to them. LOCATE A BRANCH{" "}
            </p>
          </div>

          <p className="text-2xl mt-10 mb-3 head1 font-semibold">
            What are the Microfinance Loan EMI options available?
          </p>

          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                <b className="text-black">Bi-Monthly</b> Microfinance Loan EMI
                is a static payment made by the debtor to a creditor on a
                specified date, starting 14 days from the disbursement date.
                EMIs are applied to both the interest and principal components
                over the tenure of the loan.
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                <b className="text-black">Monthly </b>EMI is a fixed payment
                made by borrower to a lender on a specified date of each month.
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                <b className="text-black">Weekly</b>EMI is a fixed payment made
                by client to the company on specified date of each JLG weekly
                meeting date in which all clients are present and the loan
                officer is also present in meeting and after documentation the
                loan officer collects the payment from them and deposits the
                same at branch.
              </p>
            </li>

            <br />

            <p className="text-secondary leading-4">Lending model – JLG</p>
            <p className="text-secondary leading-4">
              Minimum members in JLG – 5
            </p>
            <p className="text-secondary leading-4">
              JLG Member background – Must be women, Self-Business/new business
              in local market/shop,
            </p>
          </ul>

          <p className="text-2xl mt-10 mb-3 head1 font-semibold">How to Apply</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Step 1: Click on the ‘Enquiry Now’ button on our website.
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Step 2: Select Category
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Step 3: Enter basic information and submit
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Step 4: Our Customer Care will connect you and refer to Credit
                Team
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Step 5: Credit Team contacts you and processes the loan.
              </p>
            </li>
          </ul>

          <p className="text-2xl mt-10 mb-3 head1">Customer</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">Own business</p>
            </li>
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Agreed to NACH/ECS and Geo Tag of Business and House premises
              </p>
            </li>
          </ul>

          <p className="text-2xl mt-10 mb-3 head1">Platform / T&C</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">Offline/Branch</p>
            </li>
          </ul>

          <p className="text-2xl mt-10 mb-3 head1">Loan</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Rs.25000/- to 75000/-
              </p>
            </li>
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Tenure upto 18 months
              </p>
            </li>
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Weekly/Bimonthly/Monthly Repayment
              </p>
            </li>
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Processing Fee-10% +GST
              </p>
            </li>
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Interest Rate upto 34% annum
              </p>
            </li>
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Late payment– Rs.50/- per day, but not more than Rs.1500/-
              </p>
            </li>
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">Loan Insurance</p>
            </li>
          </ul>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Micro_Fn_Loan;
