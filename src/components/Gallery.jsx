import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Gallery = () => {
  const images = [
    "https://onesbk.com/gallery/team.jpg",
    "https://onesbk.com/gallery/indoor1.jpg",
    "https://onesbk.com/gallery/indoor2.jpg",
    "https://onesbk.com/gallery/front.jpg",
    "https://onesbk.com/gallery/im%20(2).jpg",
    "https://onesbk.com/gallery/im%20(1).jpg",
    "https://onesbk.com/gallery/im%20(3).jpg",
    "https://onesbk.com/gallery/im%20(4).jpg",
    "https://onesbk.com/gallery/im%20(5).jpg",
    "https://onesbk.com/gallery/obj1.jpg",
    "https://onesbk.com/gallery/obj2.jpg",
  ];

  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const changeImage = (index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(index);
      setIsTransitioning(false);
    }, 250);
  };

  const nextImage = () => {
    changeImage((current + 1) % images.length);
  };

  const prevImage = () => {
    changeImage((current - 1 + images.length) % images.length);
  };

  return (
    <section className="relative bg-gradient-to-br from-[#e6fffa] via-[#d1f7ee] to-[#c7ebdf] py-16 px-4 sm:px-6 md:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-left text-[#101010]">Our Gallery</h2>
          <div className="h-1 w-full bg-gradient-to-r from-[#46ecd5] to-gray-400 mt-2 rounded-full"></div>
        </div>

        {/* Gallery Box */}
        <div className="relative bg-white/20 backdrop-blur-md rounded-xl p-4 sm:p-6 shadow-2xl">
          {/* Image Container */}
          <div className="relative flex items-center justify-center min-h-[250px] sm:min-h-[350px] md:min-h-[450px] max-h-[550px] overflow-hidden rounded-xl">
            <img
              src={images[current]}
              alt={`Gallery ${current + 1}`}
              className={`w-full h-full max-h-[550px] object-contain transition-opacity duration-300 ease-in-out ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Prev Button */}
            <button
              onClick={prevImage}
              className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 text-white bg-[#46ecd5] hover:bg-white hover:text-[#46ecd5] p-2 sm:p-3 rounded-full shadow-lg transition duration-200 cursor-pointer"
            >
              <FaChevronLeft size={20} />
            </button>

            {/* Next Button */}
            <button
              onClick={nextImage}
              className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 text-white bg-[#46ecd5] hover:bg-white hover:text-[#46ecd5] p-2 sm:p-3 rounded-full shadow-lg transition duration-200 cursor-pointer"
            >
              <FaChevronRight size={20} />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center mt-4 flex-wrap gap-2">
            {images.map((_, index) => (
              <span
                key={index}
                onClick={() => changeImage(index)}
                className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                  index === current ? "bg-[#46ecd5]" : "bg-gray-400"
                }`}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
