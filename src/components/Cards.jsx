import React from 'react'
import { IoCart } from "react-icons/io5";
import { MdAddLocation } from "react-icons/md";
import { FaCar } from "react-icons/fa";
import { BsCalculatorFill } from "react-icons/bs";

const Cards = () => {
  const cards = [
    {
      icon: <IoCart className="text-3xl text-black" />,
      title: "Mercedes-Benz Store",
      desc: "Discover your new Mercedes."
    },
    {
      icon: <MdAddLocation className="text-3xl text-black" />,
      title: "Dealer locator",
      desc: "Find a Mercedes-Benz dealer."
    },
    {
      icon: <FaCar className="text-3xl text-black" />,
      title: "Configurator",
      desc: "Configure your vehicle now."
    },
    {
      icon: <BsCalculatorFill className="text-3xl text-black" />,
      title: "Finance & Insurance",
      desc: "Find the right financial product for you."
    }
  ];

  return (
    <div className="flex flex-wrap justify-center items-center gap-5 px-5 py-16">
      {cards.map((card, index) => (
        <div
          key={index}
          className="flex flex-col items-center justify-center text-center bg-[#eeeeeed9] border-2 border-gray-300 rounded w-[280px] h-[260px] p-5 hover:shadow-lg transition cursor-pointer"
        >
          <div className="flex flex-col items-center gap-3 w-[180px]">
            {card.icon}
            <h4 className="text-lg font-medium">{card.title}</h4>
            <p className="text-sm">{card.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
