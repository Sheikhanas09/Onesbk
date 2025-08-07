import React, { useState } from "react";
import { CalendarCog } from 'lucide-react';

import {
  ChevronDownIcon,
  ChevronUpIcon,
  CheckBadgeIcon,
  UsersIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/solid";

function PromisesSection() {
  const [activeCard, setActiveCard] = useState(null);

  const toggleCard = (index) => {
    setActiveCard(activeCard === index ? null : index);
  };

  const cardsData = [
    {
      title: "A Secure, Dependable Framework for Business Excellence",
      description:
        "One of the simplest ways to build customer confidence is to show that your business is as secure and stable as the blue sky above. That’s exactly how we operate—through a strong, reliable security model and a clear-sighted approach that reflects our deep care for every business matter. With a ‘third eye’ for insight, we stay sharp, focused, and ahead.",
      icon: <CheckBadgeIcon className="h-8 w-8 text-[#46ecd5] mb-4" />,
    },
    {
      title: "A Diverse Portfolio of Satisfied Clients",
      description:
        "Success doesn’t grow overnight—it takes loyalty to customer satisfaction and consistently delivering on promises. We’re a customer-focused company that values feedback and works hard to foster a warm, reliable business environment. For us, winning trust means winning what truly matters—and that’s growing happier and stronger each day.",
      icon: <UsersIcon className="h-8 w-8 text-[#46ecd5] mb-4" />,
    },
    {
      title: "A Team of Industry Experts with a Proven Track Record",
      description:
        "Knowledge, trust, experience, and productivity are the core strengths our passionate team has built over the years—keeping our heads high and our vision strong. We believe in performance that reflects responsibility and builds lasting, dynamic relationships.",
      icon: <CalendarDaysIcon className="h-8 w-8 text-[#46ecd5] mb-4" />,
    },
  ];

  return (
    <section
      className="w-full bg-cover bg-center py-16 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url('https://www.toptal.com/designers/subtlepatterns/uploads/dot-grid.png')`,
        backgroundColor: "#46ecd5",
      }}
    >
      {/* Heading */}
      <h2
        data-aos="fade-up"
        className="text-3xl sm:text-4xl md:text-5xl text-center font-bold bg-gradient-to-r from-black via-gray-500 to-black bg-clip-text text-transparent mb-12"
      >
        Our Promises
      </h2>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cardsData.map((card, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            onClick={() => toggleCard(index)}
            className="bg-white bg-opacity-30 backdrop-blur-md border rounded-2xl p-6 cursor-pointer hover:shadow-lg transition-all relative flex flex-col justify-between"
            style={{
              borderColor: "#46ecd5",
            }}
          >
            {/* Custom Icon */}
            {card.icon}

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
              {card.title}
            </h3>

            {/* Description */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                activeCard === index ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-sm text-black">{card.description}</p>
            </div>

            {/* Toggle Arrow */}
            {activeCard === index ? (
              <ChevronUpIcon className="h-5 w-5 text-[#46ecd5] absolute bottom-4 right-4" />
            ) : (
              <ChevronDownIcon className="h-5 w-5 text-[#46ecd5] absolute bottom-4 right-4" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default PromisesSection;
