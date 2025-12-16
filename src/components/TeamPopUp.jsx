// CEOPopup.jsx
export default function TeamPopUp({ isOpen, onClose, index: id }) {
  if (!isOpen) return null;

  const teamBody = () => {
    if (id === 0) {
      return (
        <div className="bg-white rounded-2xl max-w-3xl w-full shadow-xl animate-fadeIn p-6 relative max-h-[80vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-600 hover:text-black font-bold text-2xl cursor-pointer"
          >
            ✕
          </button>

          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Chief Executive Officer (CEO)
          </h2>

          <p className="text-lg font-semibold text-primary">
            Mr. Amit Kumar Dubey
          </p>

          <div className="mt-4 text-gray-700 leading-relaxed space-y-3">
            <p>
              Mr. Amit Kumar Dubey is an MBA in Marketing & Finance and also
              holds LLB & LLM degrees, bringing with him over 15 years of
              extensive experience in the BFSI & Microfinance sector.
            </p>

            <p>
              He has served in senior leadership roles with Satya MicroCapital
              Ltd., Muthoot Microfin, and Satin Creditcare Network Ltd., where
              he successfully led multi-state operations, business growth,
              compliance, and financial inclusion initiatives.
            </p>

            <p>
              A result-oriented leader, Mr. Dubey specializes in business
              expansion, credit and risk management, digital innovation, and
              large team leadership.
            </p>
          </div>
        </div>
      );
    } else if (id === 1) {
      return (
        <div className="bg-white rounded-2xl max-w-3xl w-full shadow-xl animate-fadeIn p-6 relative max-h-[80vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-600 hover:text-black font-bold text-2xl cursor-pointer"
          >
            ✕
          </button>

          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Board Of Director
          </h2>

          <p className="text-lg font-semibold text-primary">
            Mr. Ashish Kumar Dwivedi
          </p>

          <div className="mt-4 text-gray-700 leading-relaxed space-y-3">
            <p>
              Ashish Kumar Dwivedi is a seasoned IT professional with a
              remarkable 18 years career marked by exceptional leadership and
              problem-solving skills. Holding a degree in B.Sc.(IT) and Master's
              in Computer Application (MCA), he furthered his education with a
              post-graduate diploma in Data Science and Artificial Intelligence
              from IIIT Delhi. Ashish is a Microsoft Certified Engineer with
              MCSA and MCSD certifications, underlining his technical prowess.
              Starting as a web developer, he progressed to roles like Assistant
              Manager for Product Development and Manager-Product Development.
            </p>

            <p>
              In his recent role as Team Leader for Product Development at
              Future Soft India Pvt. Ltd., Ashish contributed to prestigious
              projects with major clients like Bank of America, DLF, Asian
              Paints, and Nestle. His proficiency extends beyond technical
              realms; Ashish demonstrates a unique blend of technical and
              marketing acumen.
            </p>

            <p>
              Committed to continuous learning, he actively seeks
              self-improvement, evident in his pursuit of additional
              certifications. Recognized as a sought-after professional in the
              industry, Ashish has consistently contributed to organizational
              success by inspiring and leading diverse teams, providing
              innovative solutions, and staying abreast of the latest technology
              trends.
            </p>
          </div>
        </div>
      );
    } else if (id === 2) {
      return (
        <div className="bg-white rounded-2xl max-w-3xl w-full shadow-xl animate-fadeIn p-6 relative max-h-[80vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-600 hover:text-black font-bold text-2xl cursor-pointer"
          >
            ✕
          </button>

          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Board Of Director
          </h2>

          <p className="text-lg font-semibold text-primary">
            Mr. Prabhat Dwivedi
          </p>

          <div className="mt-4 text-gray-700 leading-relaxed space-y-3 ">
            <p>
              Prabhat Dwivedi is a seasoned professional with over 11 years of
              diverse experience in Business operations, Strategy, and Training
              domains. He has honed his expertise in team management,
              professional development training, and process optimization
              throughout his career.
            </p>

            <p>
              Prabhat's journey began in 2013 when he joined an NGO as a
              development professional, working with Self Help Group (SHG)
              models. In 2014, he transitioned to Satin Credit Care Network Ltd,
              where he held various roles in Business Operations, Process,
              Training, and Recruitment. During his time at Satin Credit Care,
              he played a crucial role in streamlining processes and enhancing
              training methodologies.
            </p>

            <p>
              In 2017, Prabhat took his skills to Axis Bank Ltd, where he spent
              the next 5 years contributing his expertise to the Rural Retail
              Lending domain. His strategic insights and operational acumen
              played a significant role in driving growth and success in this
              sector.
            </p>
            <p>
              Mr. Prabhat Dwivedi's academic accomplishments include completing
              an MBA in Rural Development from Govind Ballabh Pant Social
              Science Institute, Prayagraj, which equipped him with the
              knowledge and understanding to excel in the finance, banking, and
              development sectors.
            </p>
            <p>
              His passion for driving positive change, especially in rural
              areas, is evident from his extensive experience and educational
              background. Prabhat's ability to navigate diverse environments,
              coupled with his dedication to process improvement and
              professional development, has made him a respected and valuable
              asset in every organization he has been associated with.
            </p>
          </div>
        </div>
      );
    } else {
      return null;
    }
  };

  return (
    // <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    //     {teamBody()}
    // </div>
    <div
      onClick={onClose}
      className="fixed top-0 left-0 w-full h-screen bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <div onClick={(e) => e.stopPropagation()}>{teamBody()}</div>
    </div>
  );
}
// TeamPopUp.jsx
