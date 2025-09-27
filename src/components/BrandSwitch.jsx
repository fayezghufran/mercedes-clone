import React from "react";
import brandSwitch1 from "../assets/brand-switch (2).svg";
import brandSwitch2 from "../assets/brand-switch (3).svg";
import brandSwitch3 from "../assets/brand-switch (1).svg";

const BrandSwitch = () => {
  return (
    <nav className="relative -mt-10 z-50">
      <ul className="flex items-center justify-center bg-white border-2 border-gray-300  max-w-[30rem] mx-auto divide-x-2 divide-gray-300">
        <li className="p-3 px-8">
          <img src={brandSwitch1} alt="Brand 1" className="h-10 w-28 object-contain" />
        </li>
        <li className="p-3 px-8">
          <img src={brandSwitch2} alt="Brand 2" className="h-10 w-28 object-contain" />
        </li>
        <li className="p-3 px-8">
          <img src={brandSwitch3} alt="Brand 3" className="h-10 w-28 object-contain" />
        </li>
      </ul>
    </nav>
  );
};

export default BrandSwitch;
