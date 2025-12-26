import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHead from "../components/PageHead";
import { PiEyeBold } from "react-icons/pi";
import { PiTargetBold } from "react-icons/pi";
import { GrValidate } from "react-icons/gr";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import TeamPopUp from "../components/TeamPopUp";
import { Helmet } from "react-helmet-async";

const teamMembers = [
  {
    name: "Mr. Amit Kumar Dubey",
    role: "Chief Executive Officer",
    image: "/images/team/t1.webp",
  },
  {
    name: "Mr. Ashish Kumar Dwivedi",
    role: "Board Of Directors",
    image: "/images/team/t2.jpeg",
  },
  {
    name: "Mr. Prabhat Dwivedi",
    role: "Board Of Directors",
    image: "/images/team/t3.jpg",
  },
];

const About = () => {
  const [open, setOpen] = useState(false);
  const [index, setindex] = useState(false);
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const showTeamCard = (index) => {
    setindex(index);
    setOpen(true);
  };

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
        <title>About Us | Junoon Capital Services Pvt. Ltd.</title>
        <meta
          name="description"
          content="Junoon Capital Services Pvt. Ltd is a Non-Deposit taking RBI Registered NBFC in SME lending based on the underwriting of digital payments data. We deliver finance to small business owners to drive business growth that matches their determinations. CIN: U74899DL1996PTC080511 RBI Regd. No.: B-14.01812"
        />
        <meta name="keywords" content="loan, fianace, junoon capital" />
        <link rel="canonical" href="https://www.junooncapital.com/" />
      </Helmet>
      <Navbar />
      <TeamPopUp isOpen={open} onClose={() => setOpen(false)} index={index} />
      <PageHead
        badge="About Us"
        title="Junoon Capital: Where Ambition Meets Action"
        desc="Our hassle-free loans are driven by technology revolutions and influence the digital payments ecosystem."
      />
      <div>
        <div
          data-aos="zoom-in-up"
          className="w-[90%] max-w-[1400px] my-5 max-md:mt-3 m-auto pt-20"
        >
          <p className="backdrop-blur-sm w-fit mb-2 uppercase rounded-4xl text-blue-900 text-md font-semibold head1">
            About Junoon Capital Private Limited
          </p>
          <h2 className="text-4xl font-bold capitalize w-[70%] max-lg:w-full max-lg:text-3xl max-md:text-2xl head1">
            Crafting the future, empowering communities, defining excellence -
            Junoon Capital
          </h2>
          <p className="text-secondary w-[60%] max-lg:w-full">
            Our hassle-free loans are driven by technology revolutions and
            influence the digital payments ecosystem.
          </p>
          <div className="w-full max-lg:h-[60%] h-[500px] overflow-hidden rounded-2xl my-8 shadow-lg border-1 border-gray-200">
            <img
              className="rounded-2xl h-full w-full object-cover object-center hover:scale-102 transition duration-300"
              src="/images/junoon_il.png"
              alt=""
            />
          </div>

          <p className="text-secondary mb-2">
            Junoon Capital Services Pvt. Ltd is a Non-Deposit taking RBI
            Registered NBFC in SME lending based on the underwriting of digital
            payments data. We deliver finance to small business owners to drive
            business growth that matches their determinations. CIN:
            U74899DL1996PTC080511 RBI Regd. No.: B-14.01812
          </p>

          <p className="text-secondary mb-2">
            Our hassle-free loans are driven by technology revolutions and
            influence the digital payments ecosystem. Our bankrolling not only
            assistances our clienteles grow but also creates a constructive
            impact.
          </p>
        </div>

        {/* <div>
          <div className="grid grid-cols-2 w-[90%] max-w-[1400px] mx-auto gap-10 my-15 max-lg:grid-cols-1">
            <div data-aos="fade-up">
              <div>
                <p className="font-semibold text-2xl flex items-center gap-2 mb-3 head2">
                  <TiPointOfInterest className="text-primary text-md" />
                  Our Values
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <IoCheckmarkDone className="text-xl text-primary shrink-0" />
                    <p className="leading-snug text-secondary">
                      <span className="font-semibold text-black">
                        Provision:
                      </span>{" "}
                      We escalate a customer's independence. We mark the
                      resolutions.
                    </p>
                  </li>

                  <li className="flex items-start gap-3">
                    <IoCheckmarkDone className="text-xl text-primary shrink-0" />
                    <p className="leading-snug text-secondary">
                      <span className="font-semibold text-black">
                        Pioneering:
                      </span>{" "}
                      We explore new approaches that add value to the customer's
                      business.
                    </p>
                  </li>

                  <li className="flex items-start gap-3">
                    <IoCheckmarkDone className="text-xl text-primary shrink-0" />
                    <p className="leading-snug text-secondary">
                      <span className="font-semibold text-black">
                        Reliable:
                      </span>{" "}
                      We “walk the talk”. We do everything possible to deliver
                      with honesty.
                    </p>
                  </li>

                  <li className="flex items-start gap-3">
                    <IoCheckmarkDone className="text-xl text-primary shrink-0" />
                    <p className="leading-snug text-secondary">
                      <span className="font-semibold text-black">
                        Mentoring:
                      </span>{" "}
                      We grow our squad to be the top specialists in our
                      commercial & jobs.
                    </p>
                  </li>

                  <li className="flex items-start gap-3">
                    <IoCheckmarkDone className="text-xl text-primary shrink-0" />
                    <p className="leading-snug text-secondary">
                      <span className="font-semibold text-black">
                        Community Decent:
                      </span>{" "}
                      We display accountability for the broader public.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
            <div data-aos="fade-up">
              <div className="mb-10">
                <p className="font-semibold text-2xl flex items-center gap-2 mb-2">
                  <TiPointOfInterest className="text-primary text-md head2" />
                  Our vision
                </p>
                <p className="text-secondary">
                  To be a substance in as long as economic support to the
                  underserved in realizing larger monetary and community well
                  being.
                </p>
              </div>
              <div className="mb-10">
                <p className="font-semibold text-2xl flex items-center gap-2 mb-2 head2">
                  <TiPointOfInterest className="text-primary text-md" />
                  Our Mission
                </p>
                <p className="text-secondary">
                  To advance the monetary health of the underserved Micro and
                  Small entrepreneurs, by supportive them in income-generation
                  activities through financial intermediation.
                </p>
              </div>
            </div>
          </div>
        </div> */}

        <div className="my-20" data-aos="fade-up">
          <div className="text-center my-10 w-[95%]">
            <h2 className="bg-gray-100/20 border mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-200/50 rounded-4xl text-gray-700 text-sm font-medium head2">
              Why Us
            </h2>
              <p className="text-3xl font-bold head1">Our Purpose and Principles</p>
              <p className="text-secondary">Our purpose is to empower businesses through reliable, innovative solutions, guided by integrity, accountability, and long-term value creation.</p>
            </div>
          <div className="grid grid-cols-2 w-[80%] mx-auto max-w-[1400px] gap-10 max-lg:w-[95%] max-md:grid-cols-1">
            <div className="bg-blue-50/30 p-5 rounded-md  border border-black/10 shadow-md">
              <div className="bg-primary/70 w-12 h-12 flex items-center justify-center text-white rounded-lg">
                <PiEyeBold className="text-xl" />
              </div>
              <p className="head1 font-bold mt-2 text-xl head1">Our Vision</p>
              <p className="text-secondary">
                To be a substance in as long as economic support to the
                underserved in realizing larger monetary and community well
                being.
              </p>
            </div>

            <div className="bg-blue-50/30 p-5 rounded-md  border border-black/10 shadow-md">
              <div className="bg-primary/70 w-12 h-12 flex items-center justify-center text-white rounded-lg">
                <PiTargetBold className="text-xl" />
              </div>
              <p className="head1 font-bold mt-2 text-xl head1">Our Mision</p>
              <p className="text-secondary">
                To advance the monetary health of the underserved Micro and
                Small entrepreneurs, by supportive them in income-generation
                activities through financial intermediation.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-md w-[80%] max-w-[1400px] m-auto max-lg:w-[95%]" data-aos="fade-up">
          <div className="w-[95%] m-auto">
            <div className="mb-5">
              <p className="text-2xl font-bold head1">Our Values</p>
              <p className="text-secondary">Our values are rooted in integrity, innovation, and reliability.</p>
            </div>

            <div className="grid grid-cols-3 gap-5 max-md:grid-cols-1">
              <div className="bg-blue-50/30 p-5 rounded-md  border border-black/10 shadow-md">
                <div className="bg-primary/70 w-12 h-12 flex items-center justify-center text-white rounded-lg">
                  <GrValidate className="text-xl" />
                </div>
                <p className="head1 font-bold mt-2 text-xl head1">Provision</p>
                <p className="text-secondary">
                  We escalate a customer's independence. We mark the resolutions.
                </p>
              </div>
              <div className="bg-blue-50/30 p-5 rounded-md  border border-black/10 shadow-md">
                <div className="bg-primary/70 w-12 h-12 flex items-center justify-center text-white rounded-lg">
                  <GrValidate className="text-xl" />
                </div>
                <p className="head1 font-bold mt-2 text-xl head1">Pioneering</p>
                <p className="text-secondary">
                  We explore new approaches that add value to the customer's business.
                </p>
              </div>
              <div className="bg-blue-50/30 p-5 rounded-md  border border-black/10 shadow-md">
                <div className="bg-primary/70 w-12 h-12 flex items-center justify-center text-white rounded-lg">
                  <GrValidate className="text-xl" />
                </div>
                <p className="head1 font-bold mt-2 text-xl head1">Reliable</p>
                <p className="text-secondary">
                  We “walk the talk”. We do everything possible to deliver with honesty.
                </p>
              </div>
            </div>
            <br />
            <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
              <div className="bg-blue-50/30 p-5 rounded-md  border border-black/10 shadow-md">
                <div className="bg-primary/70 w-12 h-12 flex items-center justify-center text-white rounded-lg">
                  <GrValidate className="text-xl" />
                </div>
                <p className="head1 font-bold mt-2 text-xl head1">Mentoring</p>
                <p className="text-secondary">
                  We grow our squad to be the top specialists in our commercial & jobs.
                </p>
              </div>
              <div className="bg-blue-50/30 p-5 rounded-md  border border-black/10 shadow-md">
                <div className="bg-primary/70 w-12 h-12 flex items-center justify-center text-white rounded-lg">
                  <GrValidate className="text-xl" />
                </div>
                <p className="head1 font-bold mt-2 text-xl head1">Community Decent</p>
                <p className="text-secondary">
                  We display accountability for the broader public.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="w-[90%] mx-auto max-w-[1400px] my-20">
            <h2 className="bg-gray-100/20 border mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-200/50 rounded-4xl text-gray-700 text-sm font-medium head2">
              Our Team
            </h2>
            <h2 className="text-3xl font-semibold mb-2 text-center head1">
              People Behind the junoon
            </h2>
            <p className="text-secondary mb-5 text-center">
              We are driven by a shared vision to empower small businesses and
              foster financial inclusion.
            </p>

            <div  data-aos="zoom-in-up">
              <div className="grid grid-cols-3 gap-10 w-[80%] m-auto max-lg:w-[100%] max-md:grid-cols-2 max-sm:grid-cols-1">
                {teamMembers?.map((member, index) => {
                  return (
                    <div
                      key={index}
                      onClick={() => showTeamCard(index)}
                      className="w-full shadow-2xl h-[380px] max-lg:h-[300px] max-md:h-[350px] rounded-2xl my-8 relative hover:-translate-y-5 transition duration-500 cursor-pointer"
                    >
                      <img
                        className="rounded-2xl h-full w-full object-cover z-0"
                        src={member.image}
                        alt={member.name}
                      />

                      <div className="absolute text-center bg-white w-[90%] left-1/2 -translate-x-1/2 translate-y-1/2 bottom-0 rounded-xl px-4 py-2 shadow-lg z-20">
                        <p className="font-semibold text-md">{member.name}</p>
                        <p className="text-secondary text-sm">{member.role}</p>
                        <p className="text-secondary text-sm text-primary mt-1">
                          - Know About Me -
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-20" data-aos="fade-up">
              <p className="text-blue-900 text-3xl font-semibold head1">
                Chief Executive Officer (CEO)
              </p>
              <p className="text-2xl font-semibold my-3 head1">
                Mr. Amit Kumar Dubey
              </p>

              <p className="text-secondary my-2">
                Mr. Amit Kumar Dubey is an MBA in Marketing & Finance and also
                holds LLB & LLM degrees, bringing with him over 15 years of
                extensive experience in the BFSI & Microfinance sector.
              </p>
              <p className="text-secondary my-2">
                He has served in senior leadership roles with Satya MicroCapital
                Ltd., Muthoot Microfin, and Satin Creditcare Network Ltd., where
                he successfully led multi-state operations, business growth,
                compliance, and financial inclusion initiatives.
              </p>
              <p className="text-secondary my-2">
                A result-oriented leader, Mr. Dubey specializes in business
                expansion, credit and risk management, digital innovation, and
                large team leadership.
              </p>
            </div>

            <div className="mt-10" data-aos="fade-up">
              <p className="text-blue-900 text-3xl font-semibold head1">
                Board Of Directors
              </p>
              <div className="">
                <div className="my-5">
                  <p className="text-2xl font-semibold my-3 head1">
                    Mr. Ashish Kumar Dwivedi
                  </p>

                  <p className="text-secondary my-2">
                    Ashish Kumar Dwivedi is a seasoned IT professional with a
                    remarkable 18 years career marked by exceptional leadership
                    and problem-solving skills. Holding a degree in B.Sc.(IT)
                    and Master's in Computer Application (MCA), he furthered his
                    education with a post-graduate diploma in Data Science and
                    Artificial Intelligence from IIIT Delhi. Ashish is a
                    Microsoft Certified Engineer with MCSA and MCSD
                    certifications, underlining his technical prowess. Starting
                    as a web developer, he progressed to roles like Assistant
                    Manager for Product Development and Manager-Product
                    Development.
                  </p>
                  <p className="text-secondary my-2">
                    In his recent role as Team Leader for Product Development at
                    Future Soft India Pvt. Ltd., Ashish contributed to
                    prestigious projects with major clients like Bank of
                    America, DLF, Asian Paints, and Nestle. His proficiency
                    extends beyond technical realms; Ashish demonstrates a
                    unique blend of technical and marketing acumen.
                  </p>
                  <p className="text-secondary my-2">
                    Committed to continuous learning, he actively seeks
                    self-improvement, evident in his pursuit of additional
                    certifications. Recognized as a sought-after professional in
                    the industry, Ashish has consistently contributed to
                    organizational success by inspiring and leading diverse
                    teams, providing innovative solutions, and staying abreast
                    of the latest technology trends.
                  </p>
                </div>

                <div className="my-5">
                  <p className="text-2xl font-semibold my-3 head1">
                    Mr. Prabhat Dwivedi
                  </p>

                  <p className="text-secondary my-2">
                    Prabhat Dwivedi is a seasoned professional with over 11
                    years of diverse experience in Business operations,
                    Strategy, and Training domains. He has honed his expertise
                    in team management, professional development training, and
                    process optimization throughout his career.
                  </p>
                  <p className="text-secondary my-2">
                    Prabhat's journey began in 2013 when he joined an NGO as a
                    development professional, working with Self Help Group (SHG)
                    models. In 2014, he transitioned to Satin Credit Care
                    Network Ltd, where he held various roles in Business
                    Operations, Process, Training, and Recruitment. During his
                    time at Satin Credit Care, he played a crucial role in
                    streamlining processes and enhancing training methodologies.
                  </p>
                  <p className="text-secondary my-2">
                    In 2017, Prabhat took his skills to Axis Bank Ltd, where he
                    spent the next 5 years contributing his expertise to the
                    Rural Retail Lending domain. His strategic insights and
                    operational acumen played a significant role in driving
                    growth and success in this sector.
                  </p>
                  <p className="text-secondary my-2">
                    Mr. Prabhat Dwivedi's academic accomplishments include
                    completing an MBA in Rural Development from Govind Ballabh
                    Pant Social Science Institute, Prayagraj, which equipped him
                    with the knowledge and understanding to excel in the
                    finance, banking, and development sectors.
                  </p>
                  <p className="text-secondary my-2">
                    His passion for driving positive change, especially in rural
                    areas, is evident from his extensive experience and
                    educational background. Prabhat's ability to navigate
                    diverse environments, coupled with his dedication to process
                    improvement and professional development, has made him a
                    respected and valuable asset in every organization he has
                    been associated with.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;
