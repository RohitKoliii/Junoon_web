import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";
import Footer from "../components/Footer";

// icons
import { IoLocationSharp } from "react-icons/io5";
import { IoIosCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";

import { Link } from "react-router-dom";
const Contact = () => {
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
      <Navbar />
      <PageHead
        title="We’re Just a Message Away"
        badge="Contact US"
        desc="Reach out to us by calling, emailing or visiting our office to address grievance, or any other problems"
      />

      <section>
        <div className="w-[90%] mx-auto max-w-[1400px] my-15 max-lg:w-[95%]">
          <p className="bg-gray-100/70 border-1 mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-200 rounded-4xl text-gray-700 text-sm">
            Contact Us
          </p>
          <h2 className="text-3xl font-semibold mb-2 text-center">
            Reach out to us by Following Ways.
          </h2>
          <p className="text-secondary mb-5 text-center">
            Reach out to us by calling, emailing or visiting our office to
            address grievance, or any other problems.
          </p>

          <div className="w-[90%] max-w-[1400px] mx-auto my-15 grid grid-cols-2 gap-10 max-lg:grid-cols-1 items-center">
            <div>
              <div className="border-1 border-gray-200 shadow-2xs p-5 rounded-2xl mb-5">
                <p className="flex items-center gap-2 text-2xl font-semibold mb-2 text-blue-900">
                  <IoLocationSharp />
                  Our Address
                </p>
                <address>
                  Unit No.683, Business Park, Vegas Mall, Plot No. 06,
                  Sector-14, Dwarka, New Delhi, Delhi - 110078 CIN:
                  U74899DL1996PTC080511 RBI Regd. No.: B-14.01812
                </address>
              </div>

              <div className="border-1 border-gray-200 shadow-2xs p-5 rounded-2xl mb-5">
                <p className="flex items-center gap-2 text-2xl font-semibold mb-2 text-blue-900">
                  <IoIosCall />
                  Our Phone Number
                </p>
                <Link to="tel:+91-9311343335">+91-9311343335</Link>
              </div>

              <div className="border-1 border-gray-200 shadow-2xs p-5 rounded-2xl mb-5">
                <p className="flex items-center gap-2 text-2xl font-semibold mb-2 text-blue-900">
                  <MdEmail />
                  Our Email
                </p>
                <Link to="mailto:info@junooncapital.com">
                  info@junooncapital.com
                </Link>
              </div>
            </div>
            <div>
              <form className="bg-white p-10 max-md:px-5 rounded-xl max-lg:w-full m-auto shadow-sm shadow-gray-400">
                <p className="text-lg font-semibold mb-0">Track a Case</p>
                <p className="text-secondary mb-5">
                  Reach out to us by calling, emailing or visiting our office to
                  address grievance, or any other problems.
                </p>
                <div className="flex gap-4 max-md:flex-col">
                  <div className="flex flex-col w-full">
                    <label htmlFor="cnumber">Case Number:</label>
                    <input
                      className="w-full border border-gray-300 p-2 focus:outline-none focus:border-primary"
                      placeholder="Enter case number"
                      type="text"
                      name="cnumber"
                      id=""
                    />
                  </div>
                  <div className="flex flex-col w-full">
                    <label htmlFor="email">Email:</label>
                    <input
                      className="w-full border border-gray-300 p-2 focus:outline-none focus:border-primary"
                      placeholder="Enter Email Id"
                      type="text"
                      name="email"
                      id=""
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-3">
                  <div className="flex flex-col w-full">
                    <label htmlFor="mnumber">Mobile Number:</label>
                    <input
                      className="w-full border border-gray-300 p-2 focus:outline-none focus:border-primary"
                      placeholder="Enter Mobile number"
                      type="text"
                      name="mnumber"
                      id=""
                    />
                  </div>
                </div>

                <div className="flex flex-col w-full my-5">
                  <button className="btn btn-primary">Submit</button>
                </div>
              </form>
            </div>
          </div>

          <div className="h-[400px] w-[90%] m-auto">
            <iframe
              className="h-full rounded-lg shadow-lg w-full"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d101882.66775299306!2d77.01215909428286!3d28.6396407977794!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b8910a90c47%3A0xc6918c1ff5827c78!2sJUNOON%20CAPITAL%20SERVICES%20PRIVATE%20LIMITED!5e0!3m2!1sen!2sin!4v1764668061611!5m2!1sen!2sin"
              // width="600"
              // height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="py-10">
            <p className="text-3xl font-bold text-blue-900 text-center">
              Grievance Redressal
            </p>
            <p className="text-secondary text-center">
              In case you have any grievance against our services, please feel
              free to reach out to us at
            </p>
            <div>
              <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1 my-10">
                {/* JCPL CARD */}
                <div className="p-6 shadow-lg rounded-xl border border-gray-100 bg-white border-b-2 border-b-primary">
                  <h2 className="text-2xl font-bold text-primary mb-1">JCPL</h2>

                  <p className="text-lg font-semibold">
                    Mr. Sachin Kumar Srivastava
                  </p>
                  <p className="text-sm text-gray-600 mb-3">
                    The Nodal Officer
                  </p>

                  <div className="text-sm text-gray-700 space-y-1">
                    <p>Junoon Capital Services Pvt. Ltd.</p>
                    <p>Unit No.683, Business Park, Vegas Mall,</p>
                    <p>Plot No. 06, Sector-14, Dwarka,</p>
                    <p>New Delhi, Delhi – 110075</p>
                    <p>
                      <span className="font-semibold">Email:</span>{" "}
                      info@junooncapital.com
                    </p>
                    <p>
                      <span className="font-semibold">Phone:</span>{" "}
                      +91-9311343335
                    </p>

                    <p>
                      <span className="font-semibold">Website:</span>{" "}
                      <a
                        href="https://www.junooncapital.com"
                        target="_blank"
                        className="text-primary underline"
                      >
                        www.junooncapital.com
                      </a>
                    </p>

                    <p>
                      <span className="font-semibold">Terms & Policy:</span>{" "}
                      <a
                        href="https://www.junooncapital.com/privacy-policy.html"
                        target="_blank"
                        className="text-primary underline"
                      >
                        Privacy Policy Link
                      </a>
                    </p>
                  </div>
                </div>

                {/* ARTHMATE CARD */}
                <div className="p-6 shadow-lg rounded-xl border border-gray-100 bg-white border-b-2 border-b-primary">
                  <h2 className="text-2xl font-bold text-primary mb-3">
                    Arthmate Grievance
                  </h2>

                  <p className="text-lg font-semibold">Ms. Deepika Rawat</p>
                  <p className="text-sm text-gray-600 mb-3">
                    Arthmate Financing India Pvt. Ltd.
                  </p>

                  <div className="text-sm text-gray-700 space-y-1">
                    <p>The Circle Work, 3rd Floor,</p>
                    <p>Huda City Center, Sector – 29,</p>
                    <p>Gurugram, Haryana – 122002</p>

                    <p>
                      <span className="font-semibold">Email:</span>{" "}
                      statutory.compliance@arthmate.com
                    </p>
                    <p>
                      <span className="font-semibold">Phone:</span>{" "}
                      +91-7835009643
                    </p>

                    <p>
                      <span className="font-semibold">Website:</span>{" "}
                      <a
                        href="https://www.arthmate.com"
                        target="_blank"
                        className="text-primary underline"
                      >
                        www.arthmate.com
                      </a>
                    </p>

                    <p>
                      <span className="font-semibold">Terms & Policy:</span>{" "}
                      <a
                        href="https://www.arthmate.com"
                        target="_blank"
                        className="text-primary underline"
                      >
                        Terms & Policy Link
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
