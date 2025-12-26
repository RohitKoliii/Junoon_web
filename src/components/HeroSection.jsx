import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";


import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { Link } from "react-router-dom";

const HeroSection = () => {
  
  useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);

  return (
    <>
      <section className="relative">
        {/* <div className="absolute inset-0 bg-black opacity-50"></div> Dark overlay */}
        {/* <img className="absolute opacity-8" src="/images/des1.png" alt="" /> */}
        {/* bg-[url('/images/b1.png'),linear-gradient(to_right,#0f0f0f,#e0f2ff00)] */}
        <div
          className="
          py-[180px] w-full
          bg-[url('/images/herog1.png'),linear-gradient(to_right,#0d0d0dd0,#e0f2ff00)]
            bg-cover bg-top
            bg-blend-overlay
            max-sm:pb-[80px]
            max-sm:pt-[120px]
            head2
            "
        >
          <div data-aos="fade-down" className="w-[90%] max-w-[1400px] m-auto pt-10 max-sm:w-[95%]">
            <div className="w-[50%] max-lg:w-full">
              <p className="w-fit text-6xl max-md:text-6xl max-sm:text-[40px] font-extrabold text-white">
                Junoon Capital
              </p>
              <h1 className="text-7xl font-extrabold text-white text-shadow-2xs max-md:text-6xl max-sm:text-[40px]">
                Best <span className="text-primary">Innovation</span> Financial
                Inclusion
              </h1>
              <p className="my-5 text-gray-300">
                Our hassle-free loans are driven by technology revolutions and
                influence the digital payments ecosystem. Our bankrolling not
                only assistances our clienteles grow but also creates a
                constructive impact.
              </p>
              <div className="flex gap-2 max-[350px]:flex-col mt-8 max-sm:w-full">
                {/* <button className="btn flex items-center gap-2 btn-white group">Our Products <FaArrowRight className="opacity-0 translate-x-[-5px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" /></button> */}
                <Link to="/products" className="btn flex items-center gap-2 btn-white justify-center max-sm:w-full">Our Products</Link>
                <Link to="/about" className="btn flex items-center gap-2 btn-primary justify-center max-sm:w-full">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
