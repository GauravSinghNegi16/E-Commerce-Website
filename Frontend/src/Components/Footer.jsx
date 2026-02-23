import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

import WhiteLogo from '../assets/Images/WhiteLogo.png'

const Footer = () => {
  return (
    <footer className="w-full bg-[#020617] text-gray-300 font-mono mt-20">

      {/* ---------- TOP ---------- */}
      <div className="max-w-7xl mx-auto px-5 py-15 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 border-b border-gray-700">

        {/* BRAND */}
        <div>
          <div className="h-16 flex gap-2 items-end">
            <img className="w-16 h-full" src={WhiteLogo} alt="" />
            <h1 className="text-2xl font-bold text-white mb-4">
              GDragon
            </h1>
          </div>

          <p className="text-sm leading-relaxed">
            Build your ultimate gaming setup with premium
            gear, RGB accessories, and pro-level performance
            products designed for gamers.
          </p>

          {/* SOCIAL */}
          <div className="flex gap-4 mt-5 text-lg">
            <FaFacebookF className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaYoutube className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* CATEGORIES */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">
            Categories
          </h2>

          <ul className="flex flex-col gap-2 text-sm">
            <li className="hover:text-white cursor-pointer">Keyboards</li>
            <li className="hover:text-white cursor-pointer">Mouse</li>
            <li className="hover:text-white cursor-pointer">Headsets</li>
            <li className="hover:text-white cursor-pointer">Monitors</li>
            <li className="hover:text-white cursor-pointer">Accessories</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">
            Support
          </h2>

          <ul className="flex flex-col gap-2 text-sm">
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">Track Order</li>
            <li className="hover:text-white cursor-pointer">Returns</li>
            <li className="hover:text-white cursor-pointer">FAQs</li>
            <li className="hover:text-white cursor-pointer">Warranty</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <div>
            <h2 className="text-white text-lg font-semibold mb-4">
              Join Dragon Squad
            </h2>
          </div>

          <p className="text-sm mb-4">
            Get updates on new gear & exclusive deals.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-lg bg-gray-800 text-sm outline-none"
            />
            <button className="px-4 py-2 bg-emerald-500 text-black rounded-r-lg font-semibold hover:bg-emerald-400 transition">
              Join
            </button>
          </div>
        </div>

      </div>

      {/* ---------- BOTTOM ---------- */}
      <div className="max-w-7xl mx-auto px-5 py-5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">

        <p>
          © 2026 Green Dragon. All Rights Reserved.
        </p>

        <div className="flex gap-5 mt-2 sm:mt-0">
          <span className="hover:text-white cursor-pointer">
            Privacy Policy
          </span>
          <span className="hover:text-white cursor-pointer">
            Terms of Service
          </span>
        </div>

      </div>

    </footer>
  );
};

export default Footer;