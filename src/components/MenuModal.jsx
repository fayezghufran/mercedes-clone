import React, { useEffect, useRef } from "react";
import { IoClose } from "react-icons/io5";
import { BiSearch } from "react-icons/bi";
import "../styles/MenuModal.css";

const MenuModal = ({ onClose }) => {
  const modalRef = useRef();


  useEffect(()=>{
    document.body.style.overflow = "hidden" // disable scroll

    return () => {
      document.body.style.overflow = ""; // re-enable scroll on unmount
    };
  },[])

  const closeModal = (e) => {
    if (modalRef.current === e.target) {
      onClose();
    }
  };

  return (
    <div
      ref={modalRef}
      onClick={closeModal}
      className="fixed inset-0 bg-black/60 flex px-4 py-10 md:px-20 md:py-20 z-100"
    >
      <div className="bg-white p-6 flex flex-col gap-6 w-full h-screen max-w-2xl animate-[scale-in_.3s_ease-out]">
        <button
          onClick={onClose}
          className="self-start text-gray-500 hover:text-gray-900 transition-colors"
        >
          <IoClose size={28} />
        </button>

        <div>
          <h2 className="text-3xl font-custom text-gray-900 mb-4">Menu</h2>

          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Your search term / OnlineCode"
              className="w-full px-4 py-3 border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <BiSearch className="absolute right-3 text-gray-500 text-xl pointer-events-none" />
          </div>

          <ul className="flex flex-col gap-2 mt-6">
            <li className="hover:bg-gray-200 hover:px-3 py-3 px-2 transition-all duration-200 cursor-pointer">
              Models
            </li>
            <li className="hover:bg-gray-200 hover:px-3 py-3 px-2 transition-all duration-200 cursor-pointer">
              Buy
            </li>
            <li className="hover:bg-gray-200 hover:px-3 py-3 px-2 transition-all duration-200 cursor-pointer">
              Services
            </li>
            <li className="hover:bg-gray-200 hover:px-3 py-3 px-2 transition-all duration-200 cursor-pointer">
              Brand
            </li>
            <hr className="my-2" />
            <li className="hover:bg-gray-200 hover:px-3 py-3 px-2 transition-all duration-200 cursor-pointer">
              Provider / Data protection
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MenuModal;
