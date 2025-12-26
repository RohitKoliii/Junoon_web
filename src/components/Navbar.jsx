import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { RiMenu3Fill } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";
import { IoIosMail } from "react-icons/io";
import { IoIosCall } from "react-icons/io";

import { FiFacebook } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { AiOutlineLinkedin } from "react-icons/ai";
import { FaXTwitter } from "react-icons/fa6";

import { MdKeyboardArrowDown } from "react-icons/md";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const [openProducts, setOpenProducts] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHide(window.scrollY > 50);
    };

    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  return (
    <>
      <nav className="max-lg:bg-white bg-white backdrop-blur-sm shadow fixed top-0 w-full z-50">
        <div
          className={`bg-white/90 border-b-1 border-gray-200 font-light text-sm p-2 max-sm:hidden ${
            hide ? "hidden" : ""
          }`}
        >
          <div className="w-[90%] mx-auto flex justify-between">
            <div className="flex gap-2">
              <NavLink
                className="flex items-center gap-0.5 border-r-1 border-r-gray-300 pr-2"
                to="mailto:info@junooncapital.com"
              >
                <IoIosMail />
                info@junooncapital.com
              </NavLink>
              <NavLink
                className="flex items-center gap-0.5"
                to="tel:+91-9311343335"
              >
                <IoIosCall />
                +91-9311343335
              </NavLink>
            </div>

            <div className="flex items-center">
              <NavLink
                target="_blank"
                className="flex items-center gap-0.5 border-r-1 border-r-gray-300 px-2"
                to="https://www.facebook.com/people/Junoon-Capital/100089056193621/"
              >
                <FiFacebook className="text-[16px] text-gray-700" />
              </NavLink>
              <NavLink
                target="_blank"
                className="flex items-center gap-0.5 border-r-1 border-r-gray-300 px-2"
                to="https://www.instagram.com/junooncapital/"
              >
                <FaInstagram className="text-[16px] text-gray-700" />
              </NavLink>
              <NavLink
                target="_blank"
                className="flex items-center gap-0.5 border-r-1 border-r-gray-300 px-2"
                to="https://www.linkedin.com/in/junoon-capital-services-pvt-ltd-55b4a4261/"
              >
                <AiOutlineLinkedin className="text-[16px] text-gray-700" />
              </NavLink>
              <NavLink
                target="_blank"
                className="flex items-center gap-0.5 border-r-gray-300 px-2"
                to="https://x.com/Junoon_Capital"
              >
                <FaXTwitter className="text-[16px] text-gray-700" />
              </NavLink>
            </div>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto flex justify-between items-center px-8 py-2">
          <NavLink to="/" className="w-[80px]">
            <img className="w-full" src="/images/logo.jpeg" alt="Logo" />
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-5 [&>*]:hover:text-primary [&>*]:transition [&>*]:duration-300 text-md">
            <li>
              <NavLink
              className={({ isActive }) =>`${isActive ? "text-primary" : ""}`}
              to="/">Home</NavLink>
            </li>
            <li>
              <NavLink
              className={({ isActive }) =>`${isActive ? "text-primary" : ""}`}
              to="/about">About Us</NavLink>
            </li>
            <li>
              <NavLink
              className={({ isActive }) =>`${isActive ? "text-primary" : ""}`}
              to="/our-investors-lenders">Partners</NavLink>
            </li>
            <li>
              <NavLink
              className={({ isActive }) =>`${isActive ? "text-primary" : ""}`}
              to="/grievance-redressal">Grievance Redressal</NavLink>
            </li>
            {/* <li>
              <NavLink to="/products">Products</NavLink>
            </li> */}
            <li className="relative group">
              <NavLink to="/products"
              className={({ isActive }) =>`${isActive ? "text-primary cursor-pointer flex items-center" : "cursor-pointer flex items-center"}`}>
                Products <MdKeyboardArrowDown className="text-lg" />
              </NavLink>

              {/* Dropdown */}
              <ul className="absolute right-0 mt-2 w-60 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <li className="px-4 py-2 hover:bg-pink-50">
                  <NavLink 
                  className={({ isActive }) =>`${isActive ? "text-blue-500 block" : "block"}`}
                  to="/salary_advance_loan">
                    Salary Advance Loan
                  </NavLink>
                </li>
                <li className="px-4 py-2 hover:bg-pink-50">
                  <NavLink
                    
                    className={({ isActive }) =>`${isActive ? "text-blue-500 block" : "block"}`}

                    to="/unsecured_business_loan"
                  >
                    Unsecured Business Loan
                  </NavLink>
                </li>
                <li className="px-4 py-2 hover:bg-pink-50">
                  <NavLink 
                  className={({ isActive }) =>`${isActive ? "text-blue-500 block" : "block"}`}
                  to="/secured_business_loan">
                    Secured Business Loan
                  </NavLink>
                </li>
                <li className="px-4 py-2 hover:bg-pink-50">
                  <NavLink 
                  className={({ isActive }) =>`${isActive ? "text-blue-500 block" : "block"}`}
                  to="/microfinance_loan">
                    Microfinance Loan
                  </NavLink>
                </li>
              </ul>
            </li>
            <li>
              <NavLink
              className={({ isActive }) =>`${isActive ? "text-primary" : ""}`}
              to="/contact">Contact Us</NavLink>
            </li>
          </ul>

          {/* Menu Icon */}
          <button
            className="text-2xl cursor-pointer lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <IoMdClose /> : <RiMenu3Fill />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed lg:top-[110px] left-0 w-full h-[100vh] bg-white border-t-1 border-gray-300 backdrop-blur-md z-40 flex flex-col items-start transition-all duration-300 ${
            open ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <ul className="flex flex-col overflow-y-auto pb-[150px] gap-0 text-lg font-medium [&>*]:p-4 [&>*]:w-screen [&>*]:border-b-1 [&>*]:cursor-pointer [&>*]:hover:bg-red-50 [&>*]:transition [&>*]:duration-300 [&>*]:border-gray-200">
            <li onClick={() => setOpen(false)}>
              <NavLink className="w-full block block" to="/">
                Home
              </NavLink>
            </li>
            <li onClick={() => setOpen(false)}>
              <NavLink className="w-full block" to="/about">
                About Us
              </NavLink>
            </li>
            <li onClick={() => setOpen(false)}>
              <NavLink className="w-full block" to="/our-investors-lenders">
                Partners
              </NavLink>
            </li>
            <li onClick={() => setOpen(false)}>
              <NavLink className="w-full block" to="/grievance-redressal">
                Grievance Redressal
              </NavLink>
            </li>

            <li onClick={() => setOpenProducts(!openProducts)}>
              <div className="w-full flex justify-between items-center">
                <span>Products</span>
                <span
                  className={`transition-transform ${
                    openProducts ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </div>
            </li>

            {openProducts && (
              <ul className="bg-gray-100/30 text-base p-0">
                <li className="hover:bg-blue-200" onClick={() => setOpen(false)}>
                  <NavLink
                    className="block px-8 py-3 border-b border-gray-300"
                    to="/products"
                  >
                    All Products
                  </NavLink>
                </li>
                <li className="hover:bg-blue-200" onClick={() => setOpen(false)}>
                  <NavLink
                    className="block px-8 py-3 border-b border-gray-300"
                    to="/salary_advance_loan"
                  >
                    Salary Advance Loan
                  </NavLink>
                </li>
                <li className="hover:bg-blue-200" onClick={() => setOpen(false)}>
                  <NavLink
                    className="block px-8 py-3 border-b border-gray-300"
                    to="/unsecured_business_loan"
                  >
                    UnSecured Business Loan
                  </NavLink>
                </li>
                <li className="hover:bg-blue-200" onClick={() => setOpen(false)}>
                  <NavLink
                    className="block px-8 py-3 border-b border-gray-300"
                    to="/secured_business_loan"
                  >
                    Secured Bussiness Loan
                  </NavLink>
                </li>
                <li className="hover:bg-blue-200" onClick={() => setOpen(false)}>
                  <NavLink className="block px-8 py-3" to="/microfinance_loan">
                    Microfinance Loan
                  </NavLink>
                </li>
              </ul>
            )}

            <li onClick={() => setOpen(false)}>
              <NavLink className="w-full block" to="/contact">
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
