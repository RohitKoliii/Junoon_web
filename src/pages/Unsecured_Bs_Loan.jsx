import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";
import Footer from "../components/Footer";
import { IoCheckmarkDone } from "react-icons/io5";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const Secured_Bs_Loan = () => {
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
        <title>
          UnSecured Business Loan | Junoon Capital Services Pvt. Ltd.
        </title>
        <meta
          name="description"
          content="Upgrade your business and take it to new-fangled heights with a capital infusion from Junoon Capital Services Pvt. Ltd. fast unsecured Business Loans. We offer offline as well as online Business Loan in India for the MSME sector and have designed our offering to match your unique needs. Junoon Capital Services Pvt. Ltd. offers business owners and entrepreneurs easy Business Loans in India, and quick, small Business Loan to ensure funding is never an obstacle when striving towards success."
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
        title="UnSecured Bussiness Loan"
        desc="Upgrade your business and take it to new-fangled heights with a capital infusion from Junoon Capital Services Pvt."
      />

      <section id="about" className="py-12">
        <div className="max-w-[1400px] w-[80%] max-lg:w-[98%] mx-auto px-4">
          {/* Heading */}
          <div className="grid grid-cols-2 gap-10 my-10 max-lg:grid-cols-1 items-center">
            <div>
              <h1 className="text-3xl font-bold mb-4 text-primary head1">
                UnSecured Business Loan
              </h1>
              <p className="text-secondary">
                Upgrade your business and take it to new-fangled heights with a
                capital infusion from Junoon Capital Services Pvt. Ltd. fast
                unsecured Business Loans. We offer offline as well as online
                Business Loan in India for the MSME sector and have designed our
                offering to match your unique needs. Junoon Capital Services
                Pvt. Ltd. offers business owners and entrepreneurs easy Business
                Loans in India, and quick, small Business Loan to ensure funding
                is never an obstacle when striving towards success.
              </p>
              {/* <p className="text-secondary">
                Junoon Capital Services Pvt. Ltd. is among the best Business
                Loan lenders that provides a secured business loan offline and
                online both models to help needy businessman.
              </p> */}
            </div>
            <div className="w-full h-[300px] max-lg:order-1">
              <img
                className="w-full h-full object-cover rounded"
                src="/images/loan3.webp"
                alt=""
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 my-10 max-lg:grid-cols-1">
            <div className="w-full h-[300px] max-lg:order-2">
              <img
                className="w-full h-full object-cover rounded"
                src="/images/loan4.webp"
                alt=""
              />
            </div>

            <div>
              <p className="text-secondary">
                Junoon Capital Services Pvt. Ltd. is between the best Business
                Loan lenders that provides an unsecured business loan offline
                and online both models to help needy businessman. The loan can
                be gotten without the need for any security or many documents. A
                primary benefit of an unsecured Business Loan is that it defends
                your company's assets. Furthermore, our unsecured Business Loan
                is easier to obtain and has faster turnaround times, ensuring
                that you have the funds you need on time. With this USP of ours,
                you get an easy Business Loan in India. Also, if you are looking
                at a smaller ticket size (lower loan amount), a small Business
                Loan from Junoon Capital Services Pvt. Ltd. is the product for
                you.
              </p>

              <p className="text-secondary">
                A regular Business Loan and a small Business Loan from Junoon
                Capital Services Pvt. Ltd. are very similar in their eligibility
                criteria, features and benefits, documentation requirement and
                so on. The only difference between the two is the ticket size.
              </p>
            </div>
          </div>

          <p className="text-secondary">
            We have optimized every step of the way to promise a hassle-free and
            time-efficient experience. You can touch with our local branches as
            well as online, in just a few days, get Business Loan fast approval,
            and have the entire sanction disbursed just as quickly. You can rely
            on the Junoon Capital Services Pvt. Ltd. Business Loan in
            emergencies and never have to worry about lack of capital.
          </p>

          <br />
          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            Various Business Loan Needs
          </p>
          <p className="text-secondary">
            You can apply to cover any business-related expense. Business owners
            can use the capital to:
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Fund business expansion or diversification
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Improve existing business set-up
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Boost ⦁ working capital reserves
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Purchase and stock inventory
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Buy new machinery, equipment, stock
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Capitalize on business opportunities
              </p>
            </li>
          </ul>

          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            A Business Loan with customer-friendly features & benefits
          </p>
          <ul className="text-secondary my-2 leading-relaxed">
            <li className="flex items-start gap-3 mb-2">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Running a business successfully is a capital-intensive task. All
                enterprises incur a variety of expenses that must be made on
                time to ensure business operations. Having easy access to
                capital can make all the difference, especially when
                capitalizing on market opportunities.
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                At Junoon Capital Services Pvt. Ltd., we understand these needs
                and offer the Secured Business Loan as a viable solution for all
                entrepreneurs looking to stay competitive. Borrowers enjoy a
                countless of cost-effective advantages of taking a Business
                Loan.
              </p>
            </li>
          </ul>

          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            Loan disbursal amounts
          </p>
          <p className="text-secondary">
            Business expenditures and working capital require sufficient
            finance. With our Business Loan, you can access capital up to ₹5
            lakh and fund any business-related expense without compromise. It is
            one of the primary advantages of Unsecured Business Loan.
          </p>

          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            Faster and smooth disbursal
          </p>
          <p className="text-secondary">
            Faster and smooth disbursal is another Business Loan benefit. The
            Junoon Capital Services Pvt. Ltd. Business Loan is designed to suit
            your busy lifestyle and schedule. We offer quick loans online,
            ensuring you have a hassle-free experience whenever you need funds
            for your business. This is a key advantage of Business Loans, and we
            ensure a quick turnaround time to minimize delays.
          </p>

          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            Competitive interest rates
          </p>
          <p className="text-secondary">
            When you opt for the Junoon Capital Services Pvt. Ltd. Business
            Loan, you enjoy a competitive interest rate. Among the many Business
            Loan benefits, a low-interest rate makes our offering a
            cost-effective solution that you can rely on to maximise revenue.
          </p>

          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            Simplified documentation process
          </p>
          <p className="text-secondary">
            To minimise delays altogether and speed up loan processing, we only
            require you to submit basic Business Loan documents. This feature
            complements the ease of availing capital with Junoon Capital
            Services Pvt. Ltd. and offers you a swift and simple solution. Our
            speedy and simplified documental process gives an edge over other
            businesses seeking loans and therefore acts as another advantage of
            a Business Loan.
          </p>
          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            Extended loan tenure
          </p>
          <p className="text-secondary">
            Loan EMIs should never strain working capital reserves or cause you
            to dip into profits. With our Business Loan, you don’t have to worry
            about this as you can opt for a flexible tenure ranging up to 36
            months. This helps you plan your repayment optimally based on your
            business’ cash flow.
          </p>
          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            Quick approvals
          </p>
          <p className="text-secondary">
            Delays, especially because of a lack of funding, can affect profits
            or cause losses in business. To ensure you never face this problem,
            we offer quick approvals on our Business Loan. Thanks to the online
            loan applications and quick processing, you can get an instant
            Business Loan.
          </p>

          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            Convenience of online process
          </p>
          <p className="text-secondary">
            The convenience of an online process is another Business Loan
            benefit. Get access to capital digitally and from the convenience of
            your home or office. Apply online in just 5 simple steps, get
            instant approval, and have the funds credited to your account
            without any delays.
          </p>

          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            Smart Ways to Use A Junoon Capital Services Pvt. Ltd. Business Loan
          </p>
          <p className="text-secondary">
            You can use the Business Loan for business growth or meet the
            short-term needs of your enterprise. Some of the smart ways to use
            this Business Loan are as follows.
          </p>

          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Bolster working capital
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Manage operational cost
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Upgrade, maintain, repair, or purchase new machinery, software,
                and other assets
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Improve business infrastructure
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Hire trained, skilled staff
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Expand to newer markets
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Adopt new marketing or sales strategies
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">Restock inventory</p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Diversify your product/service portfolio
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Take your business online
              </p>
            </li>
          </ul>

          <p className="text-2xl mt-10 mb-3 head1 font-medium">
            How To Apply for A Junoon Capital Services Pvt. Ltd. Business Loan
          </p>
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

          <p className="mt-5 font-semibold head1 font-medium">Customer</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Up to 2 years old owned business
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">Running business</p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Agreed to NACH/ECS and geo-tagging of applicant / business
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Agreed to NACH/ECS and geo-tagging of business premises and
                applicant’s house
              </p>
            </li>
          </ul>

          <p className="mt-5 font-semibold head1 font-medium">Platform / T&C</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Agreed to NACH/ECS and geo-tagging of business premises and
                applicant’s house
              </p>
            </li>
          </ul>

          <p className="mt-5 font-semibold head1 font-medium">Loan-</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">Loan up to 5.00 Lac</p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Tenure between 6 - 36 months
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">Repayment - Monthly</p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Processing Fee - 2 to 5%
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Documentation Fee - 1%
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Against hypothecation of stock
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Co-Borrower Guarantee
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Loan Credit Insurance
              </p>
            </li>

            <li className="flex items-start gap-3">
              <IoCheckmarkDone className="text-xl text-primary shrink-0" />
              <p className="leading-snug text-secondary">
                Annual Percentage Rate 20% to 23%
              </p>
            </li>
          </ul>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Secured_Bs_Loan;
