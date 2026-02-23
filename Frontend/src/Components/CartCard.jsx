import React from "react";
import OrbitSpeaker from "../assets/Images/Speaker.png";

const CartCard = () => {
  const data = {
    id: 1,
    name: "Orbit Speaker",
    price: 49,
    rating: 4.5,
    category: "other",
    img: OrbitSpeaker,
    desc: "Immersive stereo sound with deep bass, ambient RGB lighting, and a compact futuristic design built for modern desk setups.",
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-white border border-gray-300 rounded-xl p-3 sm:p-4 md:p-5 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between shadow-sm">

      {/* ---------- LEFT SECTION ---------- */}
      <div className="flex gap-3 sm:gap-4">

        {/* IMAGE */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-zinc-200 rounded-lg overflow-hidden shrink-0">
          <img
            src={data.img}
            alt={data.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* PRODUCT INFO */}
        <div className="flex flex-col justify-between">

          <h1 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold line-clamp-1">
            {data.name}
          </h1>

          <p className="text-[11px] sm:text-xs md:text-sm text-gray-600 line-clamp-2 max-w-[220px] sm:max-w-xs md:max-w-sm lg:max-w-md">
            {data.desc}
          </p>

          <h2 className="text-sm sm:text-base md:text-lg font-bold">
            ${data.price}
          </h2>

        </div>
      </div>

      {/* ---------- RIGHT SECTION ---------- */}
      <div className="flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-3 w-full sm:w-auto">

        <button className="w-full sm:w-auto px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm md:text-base text-white bg-black hover:bg-gray-800 transition">
          Buy Now
        </button>

        <button className="w-full sm:w-auto px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm md:text-base text-white bg-red-500 hover:bg-red-600 transition">
          Remove
        </button>

      </div>
    </div>
  );
};

export default CartCard;