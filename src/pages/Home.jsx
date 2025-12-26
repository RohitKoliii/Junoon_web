import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Partners from "../components/Partners";
import Intro from "../components/Intro";
import ServiceSection from "../components/ServiceSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import StatsCounterSection from "../components/Counter";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import AOS from "aos";
const Home = () => {
  useEffect(() => {
    if (window.scrollY > 100) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, []);

   useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);

  return (
    <>
      <Helmet>
        <title>Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="Best Innovation Financial Inclusion, Our hassle-free loans are driven by technology revolutions and influence the digital payments ecosystem. Our bankrolling not only assistances our clienteles grow but also creates a constructive impact."
        />
        <meta name="keywords" content="loan, fianace, junoon capital" />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>

      <Navbar />
      {/* <Hero /> */}
      <HeroSection />
      <Partners />
      <Intro />
      <section data-aos="fade-up" className="w-full bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-4 relative">
          {/* Background Accent */}
          <div className="absolute left-0 top-12 w-[420px] h-[420px] bg-blue-500/10 rounded-2xl hidden md:block"></div>

          <div className="relative flex flex-col md:flex-row-reverse items-center gap-10">
            {/* Left Content Card */}
            <div className="bg-primary text-white p-10 rounded-2xl shadow-xl max-w-lg z-10">
              <h2 className="text-4xl font-bold mb-5 head1">
                Why Choose US
              </h2>

              <p className="text-white/90 leading-relaxed mb-6">
                Junoon Capital Services Pvt. Ltd is a Non-Deposit taking RBI Registered NBFC in SME lending based on the underwriting of digital payments data. We deliver finance to small business owners to drive business growth that matches their determinations.
              </p>

              {/* <p className="text-sm text-white/80 mb-8">
              Image from <span className="underline">Freepik</span>
            </p> */}

              <Link to="/about" className="border border-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-white hover:text-primary transition">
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
      <StatsCounterSection />
      <ServiceSection />
      <ContactSection />
      <Footer />
    </>
  );
};

export default Home;
