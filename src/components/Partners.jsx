import React from "react";

const logos = [
  "/images/partners/accredit_tech.jpeg",
  "/images/partners/cibil.png",
  "/images/partners/crif.png",
  "/images/partners/equifax.png",
  "/images/partners/experian.png",
];

const Partners = () => {
  return (
    <section className="py-12 bg-white">
      <div className="overflow-hidden relative">
        
        {/* Slider Row */}
        <div className="flex items-center animate-scroll gap-10 w-max">
          {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
            <div key={index} className="w-40 h-20 flex-shrink-0 max-md:w-25 max-sm:w-20">
              <img
                src={logo}
                alt="tech-logo"
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Partners;
