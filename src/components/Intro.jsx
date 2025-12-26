import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";
const Intro = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <section className="overflow-hidden">
        <div className="grid grid-cols-2 w-[90%] mx-auto my-10 gap-10 max-w-[1400px] max-lg:grid-cols-1">
          <div
            data-aos="fade-right"
            className="rounded-2xl h-[350px] max-lg:hidden"
          >
            <img
              className="rounded-xl shadow-md max-lg:hidden h-full w-full object-cover"
              // src="/images/b1.png"
              src="/images/junoon_il.png"
              alt=""
            />
          </div>

          <div data-aos="fade-left">
            <h2 className="text-4xl font-semibold mb-5 text-blue-900 max-md:text-3xl head1">
              Why Junoon Capital?
            </h2>
            <p className="text-secondary mb-2 text-justify leading-relaxed">
              Junoon Capital Services Pvt. Ltd is a Non-Deposit taking RBI
              Registered NBFC in SME lending based on the underwriting of
              digital payments data. We deliver finance to small business owners
              to drive business growth that matches their determinations.
            </p>
            <p className="text-secondary mb-2 text-justify leading-relaxed">
              Our hassle-free loans are driven by technology revolutions and
              influence the digital payments ecosystem. Our bankrolling not only
              assistances our clienteles grow but also creates a constructive
              impact.
            </p>
            <div className="rounded-2xl">
              <img
                className="rounded-xl shadow-md lg:hidden"
                src="/images/junoon_il.png"
                alt=""
              />
            </div>
            <Link to="/about" className="btn btn-primary block w-fit mt-3">
              More About junoon
            </Link>
          </div>
        </div>

        <div>
          <div className="w-[80%] mx-auto max-w-[1400px] max-lg:w-[90%]">
            <div className="grid grid-cols-2 gap-20 my-20 items-center max-lg:grid-cols-1 max-lg:gap-5">
              <div data-aos="fade-left">
                <h3 className="text-3xl font-semibold mb-2 head1">
                  Our Vision for Inclusive Growth
                </h3>
                <p className="text-secondary text-justify leading-relaxed">
                  To be a substance in as long as economic support to the
                  underserved in realizing larger monetary and community well
                  being. Our effort is to figure a justifiable monetary
                  organization that not only carries high standards of facility
                  and worth to our clients nevertheless is also gratifying to
                  all our stakeholders.”
                </p>
              </div>

              <div data-aos="fade-right" className="h-[300px] w-full">
                <img
                  className="h-full w-full rounded-xl object-cover shadow-md"
                  src="/images/b3.webp"
                  alt=""
                />
              </div>
            </div>

            <div
              className="grid grid-cols-2 gap-20 my-20 items-center max-lg:grid-cols-1 grid-cols-reverse  max-lg:[&>div:nth-child(1)]:order-2
                max-lg:[&>div:nth-child(2)]:order-1 max-lg:gap-5"
            >
              <div data-aos="fade-right" className="h-[300px] w-full">
                <img
                  className="h-full w-full rounded-xl object-cover shadow-md"
                  src="/images/b2.webp"
                  alt=""
                />
              </div>

              <div data-aos="fade-left">
                <h3 className="text-3xl font-semibold mb-2 head1">
                  Empowering Micro & Small Entrepreneurs
                </h3>
                <p className="text-secondary text-justify leading-relaxed">
                  To advance the monetary health of the underserved Micro and
                  Small entrepreneurs, by supportive them in income-generation
                  activities through financial intermediation.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-20 my-20 items-center max-lg:grid-cols-1 max-lg:gap-5">
              <div data-aos="fade-left">
                <h3 className="text-3xl font-semibold mb-2 head1">
                  Values That Guide Our Promise
                </h3>
                <p className="text-secondary text-justify leading-relaxed">
                  We are committed to empowering our customers with independent,
                  impactful solutions. With a pioneering mindset, we
                  continuously explore innovative approaches that create real
                  value for their businesses. Reliability is central to our
                  work—we uphold our commitments with honesty, integrity, and
                  accountability. We also invest in mentoring our team to grow
                  as industry specialists while acting responsibly toward the
                  broader community.
                </p>
              </div>

              <div data-aos="fade-right" className="h-[300px] w-full">
                <img
                  className="h-full w-full rounded-xl object-cover shadow-md"
                  src="/images/b4.webp"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Intro;
