import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="bg-gradient-to-br from-white to-[#46ecd5] py-12 px-6"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start"
        data-aos="fade-up"
        data-aos-delay="100"
        data-aos-duration="1000"
      >
        {/* LOGO + COPYRIGHT */}
        <div
          className="flex flex-col gap-4 items-start"
          data-aos="fade-right"
          data-aos-delay="200"
        >
          <img
            src="https://onesbk.com/onesbkw.svg"
            alt="ONESBK Logo"
            className="w-36 filter grayscale brightness-0 opacity-70 hover:drop-shadow-[0_0_10px_#46ecd5] transition-all duration-300"
          />
          <p className="text-sm text-gray-700">
            © {new Date().getFullYear()} ONESBK. All rights reserved.
          </p>
        </div>

        {/* COMPANY LINKS */}
        <div data-aos="fade-up" data-aos-delay="300">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Company</h3>
          <ul className="space-y-2">
            {["About Us", "Our Team", "Contact Us", "Privacy Policy"].map((item, index) => (
              <li key={index}>
                <a
                  href="#"
                  className="text-gray-700 hover:text-white hover:drop-shadow-[0_0_10px_white] transition duration-300"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* SERVICES LINKS */}
        <div data-aos="fade-up" data-aos-delay="400">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Services</h3>
          <ul className="space-y-2">
            {[
              "Transport Solutions",
              "Agriculture Services",
              "Construction Projects",
              "Consulting",
            ].map((item, index) => (
              <li key={index}>
                <a
                  href="#"
                  className="text-gray-700 hover:text-white hover:drop-shadow-[0_0_10px_white] transition duration-300"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* SOCIAL MEDIA ICONS */}
      <div
        className="mt-10 flex justify-center space-x-6"
        data-aos="zoom-in"
        data-aos-delay="500"
      >
        {[
          { icon: <FaFacebookF />, url: "#" },
          { icon: <FaTwitter />, url: "#" },
          { icon: <FaLinkedinIn />, url: "#" },
          { icon: <FaInstagram />, url: "#" },
        ].map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            className="text-gray-700 text-xl hover:text-white hover:drop-shadow-[0_0_10px_white] transition duration-300"
          >
            {item.icon}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;  