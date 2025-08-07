import React, { useState } from "react";
import { UserIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav data-aos="slide-up" className="sticky top-0 z-50 flex justify-center py-4 backdrop-blur-md">
      <div className="w-[88%] max-w-5xl bg-gradient-to-r from-gray-700 to-transparent rounded-2xl px-6 py-3 shadow-xl flex items-center justify-between">

        {/* Logo */}
        <div>
          <img
            src="https://onesbk.com/onesbkw.svg"
            alt="Logo"
            className="h-12 transition duration-300 hover:filter hover:drop-shadow-[0_0_10px_white]"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-white font-medium">
          <li className="hover:text-gray-300 cursor-pointer">Home</li>
          <li className="hover:text-gray-300 cursor-pointer">About Us</li>
          <li className="hover:text-gray-300 cursor-pointer">Team</li>
          <li className="hover:text-gray-300 cursor-pointer">Services</li>
          <li className="hover:text-gray-300 cursor-pointer">Policy</li>
          <li className="hover:text-gray-300 cursor-pointer">Contact Us</li>
        </ul>

        {/* Login Button */}
        <button className="hidden md:flex items-center gap-2 bg-white text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all">
          <UserIcon className="h-5 w-5" />
          User Log-in
        </button>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? (
              <XMarkIcon className="h-8 w-8" />
            ) : (
              <Bars3Icon className="h-8 w-8" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-20 w-[88%] max-w-5xl bg-gray-800 text-white rounded-xl py-4 px-6 shadow-lg md:hidden">
          <ul className="space-y-4 font-medium">
            <li className="hover:text-gray-300 cursor-pointer">Home</li>
            <li className="hover:text-gray-300 cursor-pointer">About Us</li>
            <li className="hover:text-gray-300 cursor-pointer">Team</li>
            <li className="hover:text-gray-300 cursor-pointer">Services</li>
            <li className="hover:text-gray-300 cursor-pointer">Policy</li>
            <li className="hover:text-gray-300 cursor-pointer">Contact Us</li>
          </ul>

          <div className="mt-4">
            <button className="flex items-center gap-2 bg-white text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all w-full justify-center">
              <UserIcon className="h-5 w-5" />
              User Log-in
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
