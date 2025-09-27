import React from "react";
import SlideImage from "../assets/imgi_5_1752732873363.jpg";
import SlideImage2 from "../assets/imgi_7_1752732873363.jpg";
import SlideImage3 from "../assets/1752732873363.avif";
import SlideImage4 from "../assets/imgi_8_1752732873363.jpg";
import SlideImage5 from "../assets/imgi_9_1752732873363.jpg";

const Recommendation = () => {
  // Dummy data (5 cards)
  const recommendations = [
    { title: "Mercedes-AMG GT 63", desc: "SO THRILLING. SO AMG.", img: SlideImage },
    { title: "The new GLE LWB", desc: "Know your way", img: SlideImage3 },
    { title: "The new GLA", desc: "Dynamic all the way.", img: SlideImage2 },
    { title: "The all new GLS 450d 4MATIC AMG Line", desc: "Committed to greatness.", img: SlideImage4 },
    { title: "Browse & Buy your Mercedes-Benz", desc: "Explore our Online Store.", img: SlideImage5 },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      {/* Heading */}
      <h2 className="text-3xl md:text-5xl mb-8 text-gray-900 font-custom">
        Our Recommendations.
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recommendations.map((item, index) => (
          <div
            key={index}
            className={`overflow-hidden ${
              index === 0 ? "md:col-span-2" : ""
            }`}
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className={`w-full object-cover ${
                index === 0 ? "h-56 sm:h-64 md:h-80" : "h-48 sm:h-56 md:h-64"
              }`}
            />

            {/* Content */}
            <div className="bg-black text-white p-4 sm:p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-custom mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base">{item.desc}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4">
                <button className="px-4 py-2 bg-[#0078D6] text-white font-medium hover:bg-[#014982] transition text-sm sm:text-base">
                  Find Available Cars
                </button>
                <button className="px-4 py-2 border border-white text-white font-medium hover:bg-white hover:text-black transition text-sm sm:text-base">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Recommendation;
