import React from "react";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import ProductSlider from "../components/ProductSlider";
import { BsFillHandbagFill } from "react-icons/bs";
import { IoMdBusiness } from "react-icons/io";
import { FaMoneyBill1Wave } from "react-icons/fa6";

const Products = () => {
  return (
    <>
      <Navbar />
      <PageHead
        badge="Products"
        title="Our Products & Services"
        desc="Explore our range of products and services designed to meet diverse financial needs."
      />

      {/* <section>
        <div className="w-[80%] mx-auto max-w-[1400px] max-md:w-[90%] my-10">
          <div>
            <p className="bg-gray-100/70 border-1 mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-200 rounded-4xl text-gray-700 text-sm">
              Our Products
            </p>
            <h2 className="text-3xl max-md:text-2xl font-semibold mb-2 text-center">
              Our Products and Services
            </h2>
            <p className="text-secondary mb-5 text-center">
              In today’s modern financial market, borrowers expect convenience
              and speed. At Junoon Capital Services Pvt. Ltd.
            </p>
          </div>

          <div className="my-5">
            <Link
              data-aos="fade-up"
              to="/products/salary_advance_loan"
              className="shadow-x p-5 rounded-md cursor-pointer border-1 border-gray-200 shadow border-b-2 border-b-primary mb-5 block"
            >
              <div className="flex gap-10 max-md:flex-col items-center">
                
                <div className="w-[40%] max-md:w-full">
                  <img
                    className="rounded-sm mb-3 w-full h-full object-cover"
                    src="images/b2.jpg"
                    alt=""
                  />
                </div>

                <div className="w-[60%] max-md:w-full">
                  <p className="flex items-center text-xl gap-1 font-semibold">
                    Digital Loan
                  </p>
                  <p className="text-secondary text-sm my-2">
                    In today’s modern financial market, borrowers expect convenience and speed. At Junoon Capital Services Pvt. Ltd. we understand the need of our customers and offer a Digital Loan that flawlessly caters to their needs. This loan is loaded with well-paid features, digital provisions, and perks that not only save you time and money but also reduce the effort required to get immediate funds.
                  </p>
                  <p className="text-primary text-xs flex items-center gap-1">
                    Now More <FaArrowRight />
                  </p>
                </div>
              </div>
            </Link>

            <Link
              data-aos="fade-up"
              to="/products/microfinance_loan"
              className="shadow-x p-5 rounded-md cursor-pointer border-1 border-gray-200 shadow border-b-2 border-b-primary mb-5 block"
            >
              <div className="flex gap-10 max-md:flex-col-reverse items-center">
                <div className="w-[60%] max-md:w-full">
                  <p className="flex items-center text-xl gap-1 font-semibold">
                    Microfinance Loan
                  </p>
                  <p className="text-secondary text-sm my-2">
                    Microfinance customers are typically under / unbanked individuals or groups who do not have access to traditional financial resources. They are self-employed, and typically migrated and home-based entrepreneurs. In rural and urban areas, the customers are naturally those engaged in small-scale income generating activities.
                  </p>
                  <p className="text-primary text-xs flex items-center gap-1">
                    Now More <FaArrowRight />
                  </p>
                </div>

                
                <div className="w-[40%] max-md:w-full">
                  <img
                    className="rounded-sm mb-3 w-full h-full object-cover"
                    src="images/b2.jpg"
                    alt=""
                  />
                </div>
              </div>
            </Link>

            <Link
              data-aos="fade-up"
              to="/products/secured_business_loan"
              className="shadow-x p-5 rounded-md cursor-pointer border-1 border-gray-200 shadow border-b-2 border-b-primary mb-5 block"
            >
              <div className="flex gap-10 max-md:flex-col items-center">
                
                <div className="w-[40%] max-md:w-full">
                  <img
                    className="rounded-sm mb-3 w-full h-full object-cover"
                    src="images/b2.jpg"
                    alt=""
                  />
                </div>

                <div className="w-[60%] max-md:w-full">
                  <p className="flex items-center text-xl gap-1 font-semibold">
                    Secured Business Loan
                  </p>
                  <p className="text-secondary text-sm my-2">
                    Upgrade your business and take it to new-fangled heights with a capital infusion from Junoon Capital Services Pvt. Ltd. fast Secured Business Loans. We offer offline as well as online Business Loan in India for the Micro enterprise sector and have designed our offering to match your unique needs. Junoon Capital Services Pvt. Ltd. offers business owners.
                  </p>
                  <p className="text-primary text-xs flex items-center gap-1">
                    Now More <FaArrowRight />
                  </p>
                </div>
              </div>
            </Link>

            <Link
              data-aos="fade-up"
              to="/products/unsecured_business_loan"
              className="shadow-x p-5 rounded-md cursor-pointer border-1 border-gray-200 shadow border-b-2 border-b-primary mb-5 block"
            >
              <div className="flex gap-10 max-md:flex-col-reverse items-center">
                <div className="w-[60%] max-md:w-full">
                  <p className="flex items-center text-xl gap-1 font-semibold">
                    Unsecured Business Loan
                  </p>
                  <p className="text-secondary text-sm my-2">
                    Upgrade your business and take it to new-fangled heights with a capital infusion from Junoon Capital Services Pvt. Ltd. fast unsecured Business Loans. We offer offline as well as online Business Loan in India for the MSME sector and have designed our offering to match your unique needs.. 
                  </p>
                  <p className="text-primary text-xs flex items-center gap-1">
                    Now More <FaArrowRight />
                  </p>
                </div>

                
                <div className="w-[40%] max-md:w-full">
                  <img
                    className="rounded-sm mb-3 w-full h-full object-cover"
                    src="images/b2.jpg"
                    alt=""
                  />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section> */}

      <section>
        <div className="w-[80%] max-w-[1400px] max-lg:w-[95%] m-auto my-20">
          <div>
            <p className="bg-gray-100/70 border-1 mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-200 rounded-4xl text-gray-700 text-sm">
              Our Products
            </p>
            <h2 className="text-3xl max-md:text-2xl font-semibold mb-2 text-center">
              Our Products and Services
            </h2>
            <p className="text-secondary mb-5 text-center">
              In today’s modern financial market, borrowers expect convenience
              and speed. At Junoon Capital Services Pvt. Ltd.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 my-10 max-lg:grid-cols-2 max-md:grid-cols-1">
            <Link
              data-aos="fade-up"
              to="/products/salary_advance_loan"
              className="shadow-xl p-5 rounded-md cursor-pointer border-1 border-b-3 border-gray-200  border-b-primary hover:translate-y-[-10px] transition-all duration-300"
            >
              <p className="bg-red-50 w-fit p-2 rounded mb-3">
                <FaMoneyBill1Wave className="text-5xl text-primary" />
              </p>
              <p className="flex items-center text-xl gap-1 font-semibold">
                Salary Advance Loan
              </p>
              <p className="text-secondary text-sm my-2">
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
              to="/products/unsecured_business_loan"
              className="shadow-xl p-5 rounded-md cursor-pointer border-1 border-b-3 border-gray-200  border-b-primary hover:translate-y-[-10px] transition-all duration-300"
            >
              <p className="bg-red-50 w-fit p-2 rounded mb-3">
                <IoMdBusiness className="text-5xl text-primary" />
              </p>
              <p className="flex items-center text-xl gap-1 font-semibold">
                Microfinance Loan
              </p>
              <p className="text-secondary text-sm my-2">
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
              to="/products/secured_business_loan"
              className="shadow-xl p-5 rounded-md cursor-pointer border-1 border-b-3 border-gray-200  border-b-primary hover:translate-y-[-10px] transition-all duration-300"
            >
              <p className="bg-red-50 w-fit p-2 rounded mb-3">
                <BsFillHandbagFill className="text-5xl text-primary" />
              </p>
              <p className="flex items-center text-xl gap-1 font-semibold">
                Secured Business Loan
              </p>
              <p className="text-secondary text-sm my-2">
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
              to="/products/unsecured_business_loan"
              className="shadow-xl p-5 rounded-md cursor-pointer border-1 border-b-3 border-gray-200  border-b-primary hover:translate-y-[-10px] transition-all duration-300"
            >
              <p className="bg-red-50 w-fit p-2 rounded mb-3">
                <BsFillHandbagFill className="text-5xl text-primary" />
              </p>
              <p className="flex items-center text-xl gap-1 font-semibold">
                Unsecured Business Loan
              </p>
              <p className="text-secondary text-sm my-2">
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
