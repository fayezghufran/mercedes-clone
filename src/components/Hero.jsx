import React from "react";
import heroImage from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section className="relative text-white">
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Mercedes Hero"
        className="w-full h-[60vh] md:h-[80vh] object-cover"
      />

      {/* Content Overlay */}
      <div
        className="
          absolute 
          top-1/2 
          left-1/2 md:left-1/5 
          -translate-x-1/2 md:-translate-x-1/3 
          -translate-y-1/2 
          text-center md:text-left 
          px-4 
          w-full md:w-[34rem]
        "
      >
        <h1 className="text-3xl sm:text-4xl md:text-7xl mb-4 font-custom">
          Dream Days by Mercedes-Benz
        </h1>
        <p className="text-base sm:text-lg md:text-xl mb-6 text-gray-300">
          This festive season drive home the Mercedes-Benz of your dreams.
        </p>
        <button className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#0078D6] text-white font-semibold shadow-md hover:bg-[#014982] transition">
          Learn More
        </button>
      </div>
    </section>
  );
};

export default Hero;
