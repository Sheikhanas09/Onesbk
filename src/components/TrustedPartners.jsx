import React from "react";

const partnerData = [
  "M&Y Enterprises",
  "Stately Solutions",
  "Master Business",
  "Minds & Hands",
];

const TrustedPartners = () => {
  return (
    <section
      className="w-full bg-cover bg-center py-20 px-4 sm:px-8"
      style={{
        backgroundImage: `url("https://www.toptal.com/designers/subtlepatterns/uploads/dot-grid.png")`, // 👉 INSERT your background image URL here
      }}
    >
      <div className="max-w-7xl mx-auto bg-white/60 backdrop-blur-md rounded-xl p-6 md:p-12 shadow-lg grid md:grid-cols-2 gap-10">
        {/* LEFT BOX */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-black via-gray-500 to-black bg-clip-text text-transparent text-left">
            Our Trusted Partners
          </h2>

          <div className="h-1 w-40 bg-gradient-to-r from-[#46ecd5] to-gray-400 my-4 rounded-full"></div>

          <p className="text-gray-700 text-sm sm:text-base">
            We proudly collaborate with industry-leading partners who share our
            commitment to excellence, innovation, and customer satisfaction.
          </p>
        </div>

        {/* RIGHT BOXES */}
        <div className="grid grid-cols-2 gap-4">
          {partnerData.map((partner, index) => (
            <div
              key={index}
              className="bg-white border-2 border-[#46ecd5] rounded-lg shadow-[0_0_20px_#46ecd5] flex items-center justify-center text-center text-[#1a1a1a] font-semibold h-24 transition-all duration-300"
            >
              <span className="px-4">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedPartners;
