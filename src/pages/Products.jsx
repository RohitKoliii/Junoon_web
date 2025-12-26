import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import ProductSlider from "../components/ProductSlider";
import { BsFillHandbagFill } from "react-icons/bs";
import { IoMdBusiness } from "react-icons/io";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { Helmet } from "react-helmet-async";

const Products = () => {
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
        <title>Our Products | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="Junoon Capital Services Private Limited is associated with some notable institutional investors and lenders. They assist in the smooth functioning of the organization by offering the best suitable products for the clients. Our investors and lenders bring the underserved people to the formal banking channel by decreasing their dependency on unorganized lenders."
        />
        <meta
          name="keywords"
          content="loan, fianace, junoon capital, Accredit Tech, CIBIL Authorized Partner, CRIF High Mark, Equifax, Experian"
        />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>

      <Navbar />
      <PageHead
        badge="Products"
        title="Our Products & Services"
        desc="Explore our range of products and services designed to meet diverse financial needs."
      />

      <section className="w-full bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-4 relative">
          {/* Background Accent */}
          <div className="absolute right-0 top-12 w-[420px] h-[420px] bg-blue-500/10 rounded-2xl hidden md:block mt-20"></div>
          <h2 className="text-3xl max-md:text-2xl font-semibold mb-2 head2">
            Products & Services That Power Growth
          </h2>
          <p className="text-secondary mb-20">
            In today’s modern financial market, borrowers expect convenience and
            speed. At Junoon Capital Services Pvt. Ltd.
          </p>
          <div className="relative flex flex-col md:flex-row items-center gap-10">
            {/* Left Content Card */}
            <div className="bg-primary text-white p-10 rounded-2xl shadow-xl max-w-lg z-10">
              <h2 className="text-4xl font-bold mb-5 head2">
                Our Services & Products
              </h2>

              <p className="text-white/90 leading-relaxed mb-6">
                Our hassle-free loans are driven by technology revolutions and
                influence the digital payments ecosystem. Our bankrolling not
                only assistances our clienteles grow but also creates a
                constructive impact.
              </p>

              <Link
                to="/about"
                className="border border-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-white hover:text-primary transition"
              >
                LEARN MORE
              </Link>
            </div>

            {/* Right Image */}
            <div className="relative z-10">
              <img
                src="/images/loan3.webp"
                alt="Our Services"
                className="w-[450px] h-[420px] object-cover object-left rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="w-[80%] max-w-[1400px] max-lg:w-[95%] m-auto my-20">
          <div className="grid grid-cols-2 gap-5 my-10 max-lg:grid-cols-2 max-md:grid-cols-1">
            <Link
              data-aos="fade-up"
              to="/salary_advance_loan"
              className="shadow-xl p-5 rounded-md cursor-pointer border-1 border-b-3 border-gray-200  border-b-primary hover:translate-y-[-10px] transition-all duration-300"
            >
              <p className="bg-red-50 w-fit p-2 rounded mb-3">
                <FaMoneyBill1Wave className="text-5xl text-primary" />
              </p>
              <p className="flex items-center text-xl gap-1 font-semibold head2">
                Salary Advance Loan
              </p>
              <p className="text-secondary text-md my-2">
                In today’s modern financial market, borrowers expect convenience
                and speed. At Junoon Capital Services Pvt. Ltd. we understand
                the need of our customers and offer a Salary Advance Loan that
                flawlessly caters to their needs.
              </p>
              <p className="text-primary text-xs flex items-center gap-1">
                Now More <FaArrowRight />
              </p>
            </Link>
            <Link
              data-aos="fade-up"
              to="/microfinance_loan"
              className="shadow-xl p-5 rounded-md cursor-pointer border-1 border-b-3 border-gray-200  border-b-primary hover:translate-y-[-10px] transition-all duration-300"
            >
              <p className="bg-red-50 w-fit p-2 rounded mb-3">
                <IoMdBusiness className="text-5xl text-primary" />
              </p>
              <p className="flex items-center text-xl gap-1 font-semibold head2">
                Microfinance Loan
              </p>
              <p className="text-secondary text-md my-2">
                Microfinance customers are typically under / unbanked
                individuals or groups who do not have access to traditional
                financial resources. They are self-employed, and typically
                migrated and home-based entrepreneurs.
              </p>
              <p className="text-primary text-xs flex items-center gap-1">
                Now More <FaArrowRight />
              </p>
            </Link>
            <Link
              data-aos="fade-up"
              to="/secured_business_loan"
              className="shadow-xl p-5 rounded-md cursor-pointer border-1 border-b-3 border-gray-200  border-b-primary hover:translate-y-[-10px] transition-all duration-300"
            >
              <p className="bg-red-50 w-fit p-2 rounded mb-3">
                <BsFillHandbagFill className="text-5xl text-primary" />
              </p>
              <p className="flex items-center text-xl gap-1 font-semibold head2">
                Secured Business Loan
              </p>
              <p className="text-secondary text-md my-2">
                Upgrade your business and take it to new-fangled heights with a
                capital infusion from Junoon Capital Services Pvt. Ltd. fast
                Secured Business Loans.
              </p>
              <p className="text-primary text-xs flex items-center gap-1">
                Now More <FaArrowRight />
              </p>
            </Link>
            <Link
              data-aos="fade-up"
              to="/unsecured_business_loan"
              className="shadow-xl p-5 rounded-md cursor-pointer border-1 border-b-3 border-gray-200  border-b-primary hover:translate-y-[-10px] transition-all duration-300"
            >
              <p className="bg-red-50 w-fit p-2 rounded mb-3">
                <BsFillHandbagFill className="text-5xl text-primary" />
              </p>
              <p className="flex items-center text-xl gap-1 font-semibold head2">
                Unsecured Business Loan
              </p>
              <p className="text-secondary text-md my-2">
                Upgrade your business and take it to new-fangled heights with a
                capital infusion from Junoon Capital Services Pvt. Ltd. fast
                unsecured Business Loans.
              </p>
              <p className="text-primary text-xs flex items-center gap-1">
                Now More <FaArrowRight />
              </p>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Products;
