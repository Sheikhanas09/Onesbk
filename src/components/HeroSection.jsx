import React, { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";

function HeroSection() {
  const images = [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Buildings
    "https://images.unsplash.com/photo-1620200423727-8127f75d7f53?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Agriculture
    "https://plus.unsplash.com/premium_photo-1661963219843-f1a50a6cfcd3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"  // Trucks
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div  data-aos="zoom-in" className="relative w-full h-screen overflow-hidden z-0">
      {/* 🌆 Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${images[currentImage]})`
        }}
      ></div>

      {/* 🖤 Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* 📦 Transparent Box - Responsive Layout */}
      <div className="relative z-20 h-full flex items-center justify-center md:justify-end px-4 md:px-12">
        <div className="bg-white/20 backdrop-blur-lg p-6 md:p-8 rounded-xl w-full max-w-lg">
          {/* Heading */}
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-4 text-center md:text-left">
            Simplifying Complexity;
          </h1>

          {/* Typewriter Subheading */}
          <TypeAnimation
            sequence={[
              "Amplifying Potential", 2000,
              "Amplifying Impact", 2000,
              "Amplifying Growth", 2000,
              "Amplifying Success", 2000
            ]}
            wrapper="h2"
            cursor={true}
            repeat={Infinity}
            className="text-lg md:text-xl font-medium text-white text-center md:text-left"
          />

          {/* Logos Row */}
          <div className="flex justify-center md:justify-start space-x-4 mt-6">
            <div className="bg-[#46ecd5] p-2 rounded-lg">
              <img
                src="https://onesbk.com/icons/agri.svg"
                alt="Logo 1"
                className="h-8 w-8 invert"
              />
            </div>
            <div className="bg-[#46ecd5] p-2 rounded-lg">
              <img
                src="https://onesbk.com/icons/truck.svg"
                alt="Logo 2"
                className="h-8 w-8 invert"
              />
            </div>
            <div className="bg-[#46ecd5] p-2 rounded-lg">
              <img
                src="https://onesbk.com/icons/const.svg"
                alt="Logo 3"
                className="h-8 w-8 invert"
              />
            </div>
          </div>

          {/* Typing Text with Light Green Underline */}
          <div className="mt-6 inline-block border-b-4 border-[#46ecd5] pb-1 max-w-full text-center md:text-left">
            <TypeAnimation
              sequence={[
                "We Build, Move, and Grow—For You and With You", 3000,
                "Real People. Real Solutions. Real Progress.", 3000,
                "From Your Vision to Reality—We’re With You", 3000,
                "Solutions You Can Count On, People You Can Trust", 3000,
                "Rooted in Values, Growing Through Relationships", 3000
              ]}
              wrapper="p"
              cursor={true}
              repeat={Infinity}
              className="text-white text-sm md:text-base font-medium"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
