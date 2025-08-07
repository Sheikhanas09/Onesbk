import React from 'react';
import { FaStar } from 'react-icons/fa';

const reviews = [
  {
    stars: 5,
    review: 'Outstanding service quality and professionalism. Their agriculture expertise helped increase our crop yield by 40%.',
    name: 'Ali Junaid',
    company: 'AgriTech',
  },
  {
    stars: 4,
    review: 'Reliable construction partner with exceptional project management. Delivered our commercial project ahead of schedule',
    name: 'Muhammad Saim',
    company: 'Baloch Brother Builders Pvt Ltd',
  },
  {
    stars: 5,
    review: 'Their transport solutions revolutionized our supply chain. Real-time tracking and professional drivers exceeded expectations.',
    name: 'Ishaq Ahmed',
    company: 'FAST Logistics Pvt',
  },
];

const ClientReviews = () => {
  return (
    <section
      className="w-full bg-cover bg-center py-20 px-5"
      style={{
        backgroundImage: 'url("https://www.toptal.com/designers/subtlepatterns/uploads/dot-grid.png")', // 🔁 Add your background image URL here
        backgroundColor: 'rgba(70, 236, 213, 0.1)',
        backgroundBlendMode: 'overlay',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-left bg-gradient-to-r from-black via-gray-500 to-black bg-clip-text text-transparent">
          What Our Clients Say
        </h2>

        {/* Gradient Line */}
        <div className="h-1 w-48 mt-4 mb-12 bg-gradient-to-r from-[#46ecd5] to-gray-300 rounded-full" />

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-white/40 shadow-md rounded-xl p-6 flex flex-col justify-between h-full border border-transparent transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_#46ecd5] hover:border-[#46ecd5]"
            >
              {/* Stars */}
              <div className="flex mb-3">
                {[...Array(review.stars)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-500 mr-1" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-700 italic mb-6">"{review.review}"</p>

              {/* Client Info */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900">{review.name}</h4>
                <p className="text-sm text-gray-600">{review.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientReviews;
// https://onesbk.com/laptopmockup.svg
// https://onesbk.com/mobmockup.png