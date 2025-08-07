import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const ElevateSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <section className="w-full py-20 px-6 bg-gradient-to-br from-white to-[#46ecd5]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
        
        {/* HEADING always on top in mobile */}
        <div className="w-full text-center lg:text-left" data-aos="fade-up">
          <h2 className="text-[2.3rem] sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Elevate Your Financial <br />
            Management with <br />
            <span className="text-[#46ecd5]">ONESBK</span>
          </h2>
        </div>

        {/* IMAGES */}
        <div className="flex-1 flex items-center justify-center gap-4 lg:gap-10" data-aos="fade-up">
          
          {/* Mobile Image */}
          <div className="w-36 sm:w-44 md:w-48 transform hover:scale-110 hover:rotate-3 transition-all duration-500 ease-in-out drop-shadow-2xl z-10">
            <img
              src="https://onesbk.com/mobmockup.png"
              alt="Mobile View"
              className="w-full object-contain rounded-xl"
            />
          </div>

          {/* Laptop Image - Slightly larger */}
          <div className="w-72 sm:w-80 md:w-[22rem] transform hover:scale-110 hover:-rotate-3 transition-all duration-500 ease-in-out drop-shadow-2xl z-0 -ml-4">
            <img
              src="https://onesbk.com/laptopmockup.svg"
              alt="Laptop View"
              className="w-full object-contain rounded-xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ElevateSection;
