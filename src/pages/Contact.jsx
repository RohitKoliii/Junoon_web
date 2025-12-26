import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";
import Footer from "../components/Footer";

// icons
import { IoLocationSharp } from "react-icons/io5";
import { IoIosCall } from "react-icons/io";
import { MdEmail, MdMail } from "react-icons/md";
import { CiGlobe } from "react-icons/ci";
import { IoDocumentText } from "react-icons/io5";

import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ContactForm from "../components/ContactForm";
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
      <Helmet>
        <title>Contact Us | Junoon Capital Services Pvt. Ltd.</title>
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
        title="We’re Just a Message Away"
        badge="Contact US"
        desc="Reach out to us by calling, emailing or visiting our office to address grievance, or any other problems"
      />

      <section>
        <div className="w-[90%] mx-auto max-w-[1400px] my-15 max-lg:w-[95%]">
          {/* <p className="bg-gray-100/20 border mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-200/70 rounded-4xl text-gray-700 text-sm">
            Contact Us
          </p> */}
          <h2 className="text-4xl font-semibold mb-2 text-center head2">
            Reach out to us by Following Ways.
          </h2>
          <p className="text-secondary mb-5 text-center">
            Reach out to us by calling, emailing or visiting our office to
            address grievance, or any other problems.
          </p>

          <div className="w-[90%] max-w-[1400px] max-lg:w-[95%] mx-auto my-15 grid grid-cols-2 gap-10 max-lg:grid-cols-1 items-center">
            <div>
              <div className="text-secondary border border-gray-200 shadow-2xs p-5 rounded-2xl mb-1">
                <p className="flex items-center gap-2 text-2xl font-bold mb-2 text-primary head2">
                  JUNOON CAPITAL PRIVATE LIMITED
                </p>
                <p className="">
                  PROPERTY NO. 6, POCKET 3, BLOCK B, SECTOR 17, DWARKA NEW DELHI
                  {/* Unit No.683, Business Park, Vegas Mall, Plot No. 06,
                  Sector-14, Dwarka, New Delhi, Delhi - 110078 */}
                </p>
                <p style={{marginTop: 10}}>CIN:U74899DL1996PTC080511 RBI Regd. No.: B-14.01812</p>
                <br />

                <div className="flex">
                  <div className="flex items-center gap-2 mb-2 head2">
                    <div className="bg-blue-500/20 h-8 w-8 flex items-center justify-center rounded-md">
                      <IoIosCall className="text-blue-500 text-lg" />
                    </div>
                    <p className="flex items-center gap-2">
                      <span className="text-black font-medium">
                        Phone Number :{" "}
                      </span>
                      <Link className="" to="tel:+91-9311343335">
                        +91-9311343335
                      </Link>
                    </p>
                  </div>
                </div>

                <div className="flex">
                  <div className="flex items-center gap-2 mb-2 head2">
                    <div className="bg-blue-500/20 h-8 w-8 flex items-center justify-center rounded-md">
                      <MdEmail className="text-blue-500 text-lg" />
                    </div>
                    <p className="flex items-center gap-2">
                      <span className="text-black font-medium">
                        Email Id :{" "}
                      </span>
                      <Link className="" to="mailto:info@junooncapital.com">
                        info@junooncapital.com
                      </Link>
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full m-auto">
                <div>
                  <div className="grid grid-cols-1 gap-6 max-md:grid-cols-1 my-5">
                    {/* JCPL CARD */}
                    <div className="p-6 shadow-lg rounded-xl border border-gray-100 bg-white border-b-2 border-b-primary">
                      <p className="text-lg text-primary uppercase font-bold head2">
                        Grievance Redressal
                      </p>
                      <p className="text-lg text-blue-500 font-semibold head2">
                        Mr. Sachin Kumar Srivastava
                      </p>
                      <p className="text-sm text-gray-600 mb-3">
                        The Nodal Officer
                      </p>

                      <div className="text-sm text-gray-700 space-y-1">
                        <div className="">
                          <div className="flex items-center gap-2 mb-2 head2">
                            <div className="bg-blue-500/20 h-8 w-8 flex items-center justify-center rounded-md">
                              <IoIosCall className="text-blue-500 text-lg" />
                            </div>
                            <p className="flex items-center gap-2">
                              <span className="text-black font-medium">
                                Phone Number :{" "}
                              </span>
                              <Link className="" to="tel:+91-9311343335">
                                +91-9311343335
                              </Link>
                            </p>
                          </div>

                          <div className="flex items-center gap-2 mb-2 head2">
                            <div className="bg-blue-500/20 h-8 w-8 flex items-center justify-center rounded-md">
                              <MdMail className="text-blue-500 text-lg" />
                            </div>
                            <p className="flex items-center gap-2">
                              <span className="text-black font-medium">
                                Email Id
                              </span>
                              <Link className="" to="mailto:info@junooncapital.com">
                                info@junooncapital.com
                              </Link>
                            </p>
                          </div>

                          <div className="flex items-center gap-2 mb-2 head2">
                            <div className="bg-blue-500/20 h-8 w-8 flex items-center justify-center rounded-md">
                              <CiGlobe className="text-blue-500 text-lg" />
                            </div>
                            <p className="flex items-center gap-2">
                              <span className="text-black font-medium">
                                Website
                              </span>
                              <Link className="" to="/">
                                  www.junooncapital.com
                              </Link>
                            </p>
                          </div>

                          <div className="flex items-center gap-2 mb-2 head2">
                            <div className="bg-blue-500/20 h-8 w-8 flex items-center justify-center rounded-md">
                              <IoDocumentText className="text-blue-500 text-lg" />
                            </div>
                            <p className="flex items-center gap-2">
                              <span className="text-black font-medium">
                                Terms & Policy
                              </span>
                              <Link className="" to="/privacy-policy">
                                Terms & Policy
                              </Link>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="border-1 border-gray-200 shadow-2xs p-5 rounded-2xl mb-5">
                <p className="flex items-center gap-2 text-2xl font-semibold mb-2 text-blue-900 head2">
                  <IoIosCall />
                  Our Phone Number
                </p>
                <Link
                  className="text-primary font-semibold"
                  to="tel:+91-9311343335"
                >
                  +91-9311343335
                </Link>
              </div>

              <div className="border-1 border-gray-200 shadow-2xs p-5 rounded-2xl mb-5">
                <p className="flex items-center gap-2 text-2xl font-semibold mb-2 text-blue-900 head2">
                  <MdEmail />
                  Our Email
                </p>
                <Link
                  className="text-primary font-semibold"
                  to="mailto:info@junooncapital.com"
                >
                  info@junooncapital.com
                </Link>
              </div> */}
            </div>

            <ContactForm />
          </div>

          <div className="h-[400px] w-[90%] max-lg:w-[95%] m-auto">
            <iframe
              className="h-full rounded-lg shadow-lg w-full"
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1274.5362708820044!2d77.02492266884215!3d28.593585179179428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDM1JzM2LjkiTiA3N8KwMDEnMzIuOCJF!5e0!3m2!1sen!2sin!4v1766742843124!5m2!1sen!2sin"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* <div className="py-10 w-[98%] m-auto">
            <p className="text-3xl font-bold text-blue-900 text-center head2">
              Grievance Redressal
            </p>
            <p className="text-secondary text-center">
              In case you have any grievance against our services, please feel
              free to reach out to us at
            </p>
            <div>
              <div className="grid grid-cols-1 gap-6 max-md:grid-cols-1 my-10">
                <div className="p-6 shadow-lg rounded-xl border border-gray-100 bg-white border-b-2 border-b-primary">
                  <h2 className="text-2xl font-bold text-primary mb-1 head2">
                    JUNOON CAPITAL PRIVATE LIMITED
                  </h2>

                  <p className="text-lg font-semibold head2">
                    Mr. Sachin Kumar Srivastava
                  </p>
                  <p className="text-sm text-gray-600 mb-3">
                    The Nodal Officer
                  </p>

                  <div className="text-sm text-gray-700 space-y-1">
                    <p>
                      Junoon Capital Services Pvt. Ltd. Unit No.683, Business
                      Park, Vegas Mall,
                    </p>
                    <p></p>
                    <p>
                      Plot No. 06, Sector-14, Dwarka, New Delhi, Delhi – 110075
                    </p>
                    <p></p>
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
              </div>
            </div>
          </div> */}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
