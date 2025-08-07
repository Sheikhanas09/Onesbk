import React, { useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PromisesSection from "./components/PromisesSection";
import ExclusiveServices from "./components/ExclusiveServices";
import Gallery from "./components/Gallery";
import TrustedPartners from "./components/TrustedPartners";
import ClientReviews from "./components/ClientReviews";
import ElevateSection from "./components/ElevateSection";
import Footer from "./components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  useEffect(() => {
    const trailContainer = document.getElementById("cursor-trail");

    const handleMouseMove = (e) => {
      const glow = document.createElement("div");
      glow.className = "cursor-glow";
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;

      trailContainer.appendChild(glow);

      setTimeout(() => {
        trailContainer.removeChild(glow);
      }, 1000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Cursor Trail Layer (Not wrapping the content!) */}
      <div
        id="cursor-trail"
        className="pointer-events-none fixed top-0 left-0 w-full h-full z-[9999]"
      ></div>

      {/* Main App Content */}
      <div className="relative z-0">
        <div className="absolute top-0 left-0 w-full z-30">
          <Navbar />
        </div>

        <HeroSection />
        <PromisesSection />
        <ExclusiveServices />
        <Gallery />
        <TrustedPartners />
        <ClientReviews />
        <ElevateSection />
        <Footer />
      </div>
    </>
  );
}

export default App;
