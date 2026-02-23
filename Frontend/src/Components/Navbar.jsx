import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import LOGO from "../assets/Images/LOGO.png";
import { IoIosSearch } from "react-icons/io";
import { GoPerson } from "react-icons/go";
import { PiShoppingCartSimple } from "react-icons/pi";
import { IoMenu, IoClose } from "react-icons/io5";

const Navbar = () => {

  const [open, setOpen] = useState(false);

  const linkStyle = "cursor-pointer transition duration-200";
  const activeStyle = "text-black border-b-2 border-black pb-1";

  return (
    <>
      {/* ---------- NAVBAR ---------- */}
      <div className="max-w-7xl h-[10vh] lg:h-[13vh] px-4 sm:px-6 lg:px-8 mx-auto flex items-center justify-between border-b border-gray-200">

        {/* LOGO */}
        <NavLink to="/">
          <img className="h-10 sm:h-12 lg:h-16" src={LOGO} alt="logo" />
        </NavLink>

        {/* ---------- DESKTOP LINKS ---------- */}
        <div className="hidden lg:flex items-center justify-center gap-10 font-mono text-md">

          <NavLink to="/" className={({ isActive }) => `${linkStyle} ${isActive ? activeStyle : ""}`}>Home</NavLink>

          <NavLink to="/products" className={({ isActive }) => `${linkStyle} ${isActive ? activeStyle : ""}`}>All Products</NavLink>

          <NavLink to="/about" className={({ isActive }) => `${linkStyle} ${isActive ? activeStyle : ""}`}>About Us</NavLink>

          <NavLink to="/contact" className={({ isActive }) => `${linkStyle} ${isActive ? activeStyle : ""}`}>Contact Us</NavLink>

        </div>

        <div className="flex gap-4">

          {/* ---------- ICONS + SEARCH ---------- */}
          <div className="flex items-center gap-4 text-2xl">

            {/* SEARCH */}
            <form className="w-full max-w-[130px] sm:max-w-xs md:max-w-sm h-9 sm:h-10 flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white">

              <input type="text" placeholder="Search" className="flex-1 min-w-0 h-full px-2 text-xs sm:text-sm outline-none" />

              <button type="submit" className="flex items-center justify-center h-full px-2 text-base sm:text-lg hover:bg-gray-100 transition shrink-0">
                <IoIosSearch />
              </button>

            </form>

            <GoPerson className="cursor-pointer" />
            <Link to={'/cart'}>
              <PiShoppingCartSimple className="cursor-pointer" />
            </Link>
          </div>

          {/* ---------- HAMBURGER ---------- */}
          <div onClick={() => setOpen(true)} className="text-2xl lg:hidden cursor-pointer flex items-center justify-center">
            <IoMenu />
          </div>

        </div>

      </div>

      {/* ---------- MOBILE OVERLAY ---------- */}
      <div className={`fixed inset-0 bg-black/40 z-40 transition ${open ? "opacity-100 visible" : "opacity-0 invisible"}`} onClick={() => setOpen(false)} />

      {/* ---------- MOBILE MENU ---------- */}
      <div className={`fixed top-0 right-0 h-full w-[75%] sm:w-[60%] bg-white z-50 shadow-xl p-8 flex flex-col gap-8 font-mono text-lg transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>

        {/* CLOSE */}
        <div onClick={() => setOpen(false)} className="text-3xl self-end cursor-pointer">
          <IoClose />
        </div>

        {/* LINKS */}
        <NavLink onClick={() => setOpen(false)} to="/">Home</NavLink>
        <NavLink onClick={() => setOpen(false)} to="/products">All Products</NavLink>
        <NavLink onClick={() => setOpen(false)} to="/about">About Us</NavLink>
        <NavLink onClick={() => setOpen(false)} to="/contact">Contact Us</NavLink>

      </div>
    </>
  );
};

export default Navbar;