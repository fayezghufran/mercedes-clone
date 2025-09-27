import React from "react";
import SlideImage from "../assets/imgi_35_1740015975368.jpg";
import SlideImage2 from "../assets/imgi_36_1740065262547.jpg";

const Service = () => {
  const cars = [
    {
      title: "Digital extras for your Mercedes-Benz",
      desc: "Simply book additional digital extras and experience your Mercedes-Benz in a new way.",
      img: SlideImage,
    },
    {
      title: "Maintenance and Service",
      desc: "Enjoy Peace of Mind with Mercedes-Benz Service, Maintenance and Repair.",
      img: SlideImage2,
    },
  ];
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      {/* Heading */}
      <div className="mb-12 max-w-[38rem]">
        <h2 className="text-3xl md:text-5xl font-custom mb-8 text-gray-900">
          Service and accessories.
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {cars.map((item, index) => (
          <div key={index} className="overflow-hidden">
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-56 md:h-72 object-cover"
            />

            {/* Content */}
            <div className="flex flex-col justify-between mt-4">
              <div>
                <h3 className="text-lg md:text-xl font-semibold mb-2">{item.title}</h3>
                <p className="mb-4 text-sm md:text-base">{item.desc}</p>
                <button className="px-4 py-2 font-medium border hover:bg-gray-200 transition">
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

export default Service;
