import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "../assets/s.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md px-6 py-4">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={Logo} alt="logo" className="w-8 h-8" />
          <span className="font-bold text-xl">Coffeeeco</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6">
          <li>Home</li>
          <li>Shop</li>
          <li>Offers</li>
          <li>Reviews</li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden mt-4 flex flex-col gap-3">
          <li>Home</li>
          <li>Shop</li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
