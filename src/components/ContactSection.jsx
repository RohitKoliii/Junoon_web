import React from "react";
import ContactForm from "./ContactForm";

const ContactSection = () => {
  return (
    <>
      {/* bg-[linear-gradient(to_right,rgba(0,0,0,0.7),rgba(0,0,0,0.100)),url(/images/b1.png)] bg-cover bg-center */}
      <section className="bg-gradient-to-r from-primary to-blue-900 py-15 max-lg:bg-gradient-to-b">
        <p className="bg-gray-100/10 border mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-50/10 rounded-4xl text-white text-sm">
          Contact Us
        </p>
        <h2 className="text-white text-4xl font-semibold text-center head2">
          We’re Just a Message Away
        </h2>
        <p className="text-gray-300 text-center">
          Reach out to us by calling, emailing or visiting our office to address
          grievance, or any other problems
        </p>
        {/* <section className='bg-[url(/images/hero4.jpg)] bg-cover py-10 text-white'> */}
        <div className="w-[90%] max-w-[1400px] mx-auto mb-5 mt-10 grid grid-cols-2 gap-10 max-lg:grid-cols-1 items-center">
          <div className="h-[500px] w-full max-lg:order-2">
            <iframe
              className="h-full rounded-lg shadow-lg w-full"
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1274.5362708820044!2d77.02492266884215!3d28.593585179179428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDM1JzM2LjkiTiA3N8KwMDEnMzIuOCJF!5e0!3m2!1sen!2sin!4v1766742843124!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
};

export default ContactSection;
