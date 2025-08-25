
import React from "react";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="w-full min-h-[600px] bg-[#0067B1] flex items-center justify-center py-12 px-4"
    >
      <div className="w-full max-w-[1362px] rounded-lg flex flex-col md:flex-row text-white px-6 md:px-16 py-10">
        
        {/* Left: Contact Info */}
        <div className="w-full md:w-1/2 md:pr-12 flex flex-col justify-center mb-10 md:mb-0">
          <h2 className="text-2xl md:text-3xl font-semibold mb-10 leading-[1.4]">
            Get in touch
          </h2>
          <p className="mb-8 text-base md:text-lg leading-[1.6]">
            For general enquiries
          </p>

          <p className="mb-6 text-sm md:text-base leading-[1.6]">
            <span className="font-semibold">Address:</span> <br />
            102, MIDC Road, Chembur, Mumbai – 400071
          </p>
          <p className="mb-6 text-sm md:text-base leading-[1.6]">
            <span className="font-semibold">Phone:</span> <br />
            +91 22 25208322
          </p>
          <p className="text-sm md:text-base leading-[1.6]">
            <span className="font-semibold">Email:</span> <br />
            info@supremegroup.co.in
          </p>
        </div>

        {/* Right: Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <form className="space-y-8">
            <input
              type="text"
              placeholder="Fullname"
              className="w-full border-b border-white/60 bg-transparent outline-none pb-2 placeholder-white focus:border-b-2 focus:border-white transition-all duration-300"
            />
            <input
              type="email"
              placeholder="E-mail"
              className="w-full border-b border-white/60 bg-transparent outline-none pb-2 placeholder-white focus:border-b-2 focus:border-white transition-all duration-300"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full border-b border-white/60 bg-transparent outline-none pb-2 placeholder-white focus:border-b-2 focus:border-white transition-all duration-300"
            />
            <textarea
              placeholder="Message"
              rows={4}
              className="w-full border-b border-white/60 bg-transparent outline-none pb-2 placeholder-white resize-none focus:border-b-2 focus:border-white transition-all duration-300"
            ></textarea>
            
            <button
              type="submit"
              className="border-2 border-white text-white font-semibold px-6 py-2 rounded-lg hover:bg-white hover:text-[#0067B1] transition-all duration-300"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
