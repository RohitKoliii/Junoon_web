import React from "react";

const ContactSection = () => {
  return (
    <>
      {/* bg-[linear-gradient(to_right,rgba(0,0,0,0.7),rgba(0,0,0,0.100)),url(/images/b1.png)] bg-cover bg-center */}
      <section className="bg-gradient-to-r from-primary to-blue-900 py-15 max-lg:bg-gradient-to-b">
        <p className="bg-gray-100/70 border-1 mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-200 rounded-4xl text-gray-700 text-sm">
              Contact Us
            </p>
        <p className="text-white text-4xl font-semibold text-center">We’re Just a Message Away</p>
        <p className="text-gray-300 text-center">Reach out to us by calling, emailing or visiting our office to address grievance, or any other problems</p>
        {/* <section className='bg-[url(/images/hero4.jpg)] bg-cover py-10 text-white'> */}
        <div className="w-[90%] max-w-[1400px] mx-auto mb-5 mt-10 grid grid-cols-2 gap-10 max-lg:grid-cols-1 items-center">
          <div className="h-[300px] w-full">
            <iframe
              className="h-full rounded-lg shadow-lg w-full"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d101882.66775299306!2d77.01215909428286!3d28.6396407977794!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b8910a90c47%3A0xc6918c1ff5827c78!2sJUNOON%20CAPITAL%20SERVICES%20PRIVATE%20LIMITED!5e0!3m2!1sen!2sin!4v1764668061611!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div>
            <form className="bg-white p-10 max-md:px-5 rounded-xl w-[90%] max-lg:w-full m-auto shadow-sm shadow-gray-400">
              <p className="text-lg font-semibold mb-3">Track a Case</p>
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
      </section>
    </>
  );
};

export default ContactSection;
