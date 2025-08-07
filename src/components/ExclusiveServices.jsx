import React from 'react';
import { PiPlantLight } from "react-icons/pi";
import { FiTruck } from "react-icons/fi";
import { LuConstruction } from "react-icons/lu";

const services = [
  {
    icon: <PiPlantLight size={30} />,
    title: 'Agriculture Services',
    description: 'Reliable agriculture solutions to support growth, productivity, and farming success.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661833922750-053f94e54bd7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    icon: <FiTruck size={30} />,
    title: 'Transport Solutions',
    description: 'Trusted transport services for smooth, secure, and scalable operations.',
    imageUrl: 'https://images.unsplash.com/photo-1592805144716-feeccccef5ac?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    icon: <LuConstruction size={30} />,
    title: 'Construction Projects',
    description: 'Reliable construction services for projects that stand the test of time.',
    imageUrl: 'https://images.unsplash.com/photo-1609867271967-a82f85c48531?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

const ExclusiveServices = () => {
  return (
    <section
      className="w-full bg-cover bg-center py-16 px-4 sm:px-6 md:px-12 lg:px-20"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1560780552-ba54683cb263?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
      }}
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <h2
        className="text-3xl sm:text-4xl md:text-5xl text-center font-bold bg-gradient-to-r from-black via-gray-500 to-black bg-clip-text text-transparent mb-12"
        data-aos="zoom-in"
        data-aos-delay="100"
      >
        Exclusive Services
      </h2>

      <div className="max-w-7xl mx-auto grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="group bg-white border-2 border-transparent rounded-xl shadow-md p-6 flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:border-[#1ac4ac] hover:shadow-[0_0_15px_#1ac4ac]"
            data-aos="fade-up"
            data-aos-delay={200 + index * 100}
            data-aos-duration="1000"
          >
            {/* Icon Container */}
            <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-full bg-gray-200 text-[#46ecd5] group-hover:bg-[#46ecd5] group-hover:text-white transition-all duration-300">
              {service.icon}
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold mb-2 text-gray-800 relative pb-2">
              {service.title}
              <span className="absolute left-0 bottom-0 w-12 h-[2px] bg-[#46ecd5] rounded-sm"></span>
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-4 flex-1">{service.description}</p>

            {/* Image */}
            <div className="w-full aspect-[4/3] rounded-md overflow-hidden bg-gray-100">
              <img
                src={service.imageUrl || ''}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExclusiveServices;
