import { useState } from "react";
import { FaCircleUser } from "react-icons/fa6";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoLocationSharp, IoStar } from "react-icons/io5";
import MenuModal from "./MenuModal";

const Navbar = () => {
  let [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black h-[64px] md:h-[84px] w-full">
      <nav className="flex items-center justify-between max-w-[70rem] mx-auto px-4 h-full">
        {/* left side */}
        <div>
          <span onClick={() => setIsOpen(true)}>
            <GiHamburgerMenu className="text-white text-2xl cursor-pointer" />
          </span>
        </div>
        {isOpen && <MenuModal onClose={() => setIsOpen(false)} />}

        {/* logo */}
        <div className="flex items-center">
          <img
            src="https://assets.oneweb.mercedes-benz.com/plugin/hp-assets/latest/images/brands/mercedes-benz/logo.svg"
            alt="Mercedes Logo"
            className="h-8 md:h-10"
          />
        </div>

        {/* right side */}
        <div>
          <div className="flex items-center gap-3 md:gap-5 text-white text-lg md:text-xl cursor-pointer">
            <IoStar className="hidden sm:block" />
            <IoLocationSharp className="hidden sm:block" />
            <span className="flex items-center gap-1 md:gap-2">
              <FaCircleUser /> 
              <span className="hidden sm:inline">Login</span>
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
