import React from "react";
import imageVisible from "../assets/iris 3 first.png";
import imageVisible2 from "../assets/iris first.avif";
import imageVisible3 from "../assets/iris 2 first.png";
import imageHover from "../assets/iris 3 first.png";
import imageHover2 from "../assets/iris second.avif";
import imageHover3 from "../assets/iris 2 second.png";

const Discover = () => {
  const cars = [
    { title: "Limousine", img1: imageVisible, img2: imageHover },
    { title: "SUV Range", img1: imageVisible2, img2: imageHover2 },
    { title: "Cabriolets / Roadster", img1: imageVisible3, img2: imageHover3 },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-12 max-w-full md:w-[48rem]">
        <h2 className="text-3xl md:text-5xl font-custom mb-8 text-gray-900">
          The perfect blend of luxury, sportiness and performance: Discover our
          latest models
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
          <button className="px-4 py-2 border border-gray-500 font-medium hover:bg-gray-200 hover:text-black transition text-sm md:text-base">
            Discover All Models
          </button>
          <button className="px-4 py-2 sm:py-3 border border-gray-500 font-medium hover:bg-gray-200 hover:text-black transition text-sm md:text-base">
            Discover Electric Models
          </button>
        </div>
      </div>

      {/* Grid for 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {cars.map((car, index) => (
          <div
            key={index}
            className="relative bg-gradient-to-r from-gray-300 to-gray-100 w-full md:w-[35rem] h-auto md:h-[8rem] text-black overflow-hidden flex flex-col md:flex-row items-center p-6 group mx-auto"
          >
            {/* Left Side Content */}
            <div className="flex-1 flex flex-col justify-center z-10 text-center md:text-left">
              <p className="text-xs md:text-sm mb-2">Discover the models</p>
              <h3 className="text-xl md:text-3xl font-custom">{car.title}</h3>
            </div>

            {/* Right Side Floating Image */}
            <div className="absolute md:right-[-2rem] md:top-1/2 md:-translate-y-1/2 z-20 w-[10rem] sm:w-[12rem] md:w-[16rem] bottom-0 md:bottom-auto">
              {/* Default Image */}
              <img
                src={car.img1}
                alt={car.title}
                className="w-full h-auto object-contain transition-opacity duration-500 group-hover:opacity-0"
              />
              {/* Hover Image */}
              <img
                src={car.img2}
                alt={car.title}
                className="w-full h-auto object-contain absolute top-0 left-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Discover;
