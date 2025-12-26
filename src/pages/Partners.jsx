import { Helmet } from "react-helmet-async";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import PageHead from "../components/PageHead";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const partnersdata = [
  {
    title: "Accredit Tech",
    para: "Technology-driven accreditation solutions for modern financial services.",
    img: "images/partners/accredit_tech.jpeg",
    alt: "Accredit Partner",
  },
  {
    title: "CIBIL Authorized Partner",
    para: "Trusted credit score and financial insights to help you make smarter decisions.",
    img: "images/partners/cibil.png",
    alt: "CIBIL Partner",
  },
  {
    title: "CRIF High Mark",
    para: "Reliable credit information and analytics to support smarter lending decisions.",
    img: "images/partners/crif.png",
    alt: "CRIF Partner",
  },
  {
    title: "Equifax",
    para: "Global leader in credit reporting and data analytics for trusted financial insights.",
    img: "images/partners/equifax.png",
    alt: "Equifax Partner",
  },
  {
    title: "Experian",
    para: "Advanced data and analytics solutions helping businesses manage risk and make informed decisions.",
    img: "images/partners/experian.png",
    alt: "Experian Partner",
  },
];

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
      <Helmet>
        <title>Partners | Junoon Capital Services Pvt. Ltd.</title>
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
            <h2 className="text-3xl font-semibold mb-2 text-blue-900 head2">
              Our Lending Partners
            </h2>
            <p className="text-secondary">
              Junoon Capital Services Private Limited is associated with some
              notable institutional investors and lenders. They assist in the
              smooth functioning of the organization by offering the best
              suitable products for the clients. Our investors and lenders bring
              the underserved people to the formal banking channel by decreasing
              their dependency on unorganized lenders.
            </p>
          </div>

          <div className="h-full w-full md:border border-gray-200 rounded-2xl">
            <img
              className="h-full w-full object-cover object-bottom rounded-2xl shadow-xl"
              src="/images/techp2.png"
              alt=""
            />
          </div>
        </div>

        <div
          data-aos="fade-up"
          className="w-[90%] mx-auto max-w-[1400px] my-15"
        >
          <div>
            <div className="w-[90%] mx-auto max-w-[1400px] my-10">
              <p className="bg-gray-100/20 border mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-200/70 rounded-4xl text-gray-700 text-sm">
                Our Partners
              </p>
              <h2 className="text-3xl font-semibold mb-2 text-center head2">
                Our Technical Partners
              </h2>
              <p className="text-secondary mb-5 text-center">
                Collaborating with leading tech partners to deliver seamless
                digital experiences.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 max-md:grid-cols-2 max-sm:grid-cols-1 place-items-center">
              {partnersdata?.map((item) => {
                return (
                  <div
                    data-aos="fade-up"
                    className="w-full flex flex-col items-center text-center shadow-lg px-4 py-10 border border-gray-200 rounded-lg gap-3"
                  >
                    <img
                      className="w-32 object-contain"
                      src={item?.img}
                      alt={item?.alt}
                    />
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item?.title}
                    </h3>
                    <p className="text-gray-600 max-w-xs">{item?.para}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Partners;
