import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Partners = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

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
        badge="Partners"
        title="Our Trusted Partners"
        desc="We collaborate with trusted partners who share our commitment to growth, integrity, and impact."
      />

      <div>
        <div
          data-aos="fade-down"
          className="w-[80%] mx-auto max-w-[1400px] my-15 grid grid-cols-2 gap-10 items-center max-lg:w-[90%] max-md:grid-cols-1"
        >
          <div>
            <p className="bg-gray-100/70 border-1 backdrop-blur-sm w-fit mb-3 px-5 py-2 uppercase border-gray-200 rounded-4xl text-gray-700 text-sm">
              Our Partners
            </p>
            <p className="text-3xl font-semibold mb-2 text-blue-900">Our Lending Partners</p>
            <p className="text-secondary">
              Junoon Capital Services Private Limited is associated with some
              notable institutional investors and lenders. They assist in the
              smooth functioning of the organization by offering the best
              suitable products for the clients. Our investors and lenders bring
              the underserved people to the formal banking channel by decreasing
              their dependency on unorganized lenders.
            </p>
          </div>

          <div className="h-[300px] w-full md:border border-gray-200 rounded-2xl md:p-5">
            <img className="h-full w-full object-cover rounded-2xl shadow-xl" src="/images/handshake.jpg" alt="" />
          </div>
          
        </div>

        <div
          data-aos="fade-up"
          className="w-[90%] mx-auto max-w-[1400px] my-15"
        >
          <div>
            <div className="w-[90%] mx-auto max-w-[1400px] my-10">
            <p className="bg-gray-100/70 border-1 mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-200 rounded-4xl text-gray-700 text-sm">
              Our Partners
            </p>
            <h2 className="text-3xl font-semibold mb-2 text-center">
              Our Technical Partners
            </h2>
            <p className="text-secondary mb-5 text-center">
              Collaborating with leading tech partners to deliver seamless digital experiences.
            </p>
            </div>
            <div className="grid grid-cols-3 gap-6 max-md:grid-cols-2 max-sm:grid-cols-1 place-items-center">
              <div
                data-aos="fade-up"
                className="w-full flex flex-col items-center text-center shadow-lg px-4 py-10 border border-gray-200 rounded-lg gap-3"
              >
                <img
                  className="w-32 object-contain"
                  src="images/partners/accredit_tech.jpeg"
                  alt="CIBIL Partner"
                />

                <h3 className="text-lg font-semibold text-gray-800">
                  Accredit Tech
                </h3>

                <p className="text-sm text-gray-600 max-w-xs">
                  Technology-driven accreditation solutions for modern financial
                  services.
                </p>
              </div>

              <div
                data-aos="fade-up"
                className="w-full flex flex-col items-center text-center shadow-lg px-4 py-10 border border-gray-200 rounded-lg gap-3"
              >
                <img
                  className="w-32 object-contain"
                  src="images/partners/cibil.png"
                  alt="CIBIL Partner"
                />

                <h3 className="text-lg font-semibold text-gray-800">
                  CIBIL Authorized Partner
                </h3>

                <p className="text-sm text-gray-600 max-w-xs">
                  Trusted credit score and financial insights to help you make
                  smarter decisions.
                </p>
              </div>

              <div
                data-aos="fade-up"
                className="w-full flex flex-col items-center text-center shadow-lg px-4 py-10 border border-gray-200 rounded-lg gap-3"
              >
                <img
                  className="w-32 object-contain"
                  src="images/partners/crif.png"
                  alt="CRIF Partner"
                />

                <h3 className="text-lg font-semibold text-gray-800">
                  CRIF High Mark
                </h3>

                <p className="text-sm text-gray-600 max-w-xs">
                  Reliable credit information and analytics to support smarter
                  lending decisions.
                </p>
              </div>

              <div
                data-aos="fade-up"
                className="w-full flex flex-col items-center text-center shadow-lg px-4 py-10 border border-gray-200 rounded-lg gap-3"
              >
                <img
                  className="w-32 object-contain"
                  src="images/partners/equifax.png"
                  alt="Equifax Partner"
                />

                <h3 className="text-lg font-semibold text-gray-800">Equifax</h3>

                <p className="text-sm text-gray-600 max-w-xs">
                  Global leader in credit reporting and data analytics for
                  trusted financial insights.
                </p>
              </div>

              <div
                data-aos="fade-up"
                className="w-full flex flex-col items-center text-center shadow-lg px-4 py-10 border border-gray-200 rounded-lg gap-3"
              >
                <img
                  className="w-32 object-contain"
                  src="images/partners/experian.png"
                  alt="Experian Partner"
                />

                <h3 className="text-lg font-semibold text-gray-800">
                  Experian
                </h3>

                <p className="text-sm text-gray-600 max-w-xs">
                  Advanced data and analytics solutions helping businesses
                  manage risk and make informed decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Partners;
