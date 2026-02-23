import React, { useContext, useState } from "react";
import { ProductsContext } from "../Context/ProductsContext";
import Card from "../Components/Card";
import { FaChevronLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AllProductsPage = () => {

  const navigate = useNavigate();
  const { products } = useContext(ProductsContext);
  const [category, setCategory] = useState("all");

  const finalProducts = category === "all"
    ? products
    : products.filter(elem => elem.category.toLowerCase() === category);

  return (
    <div className="max-w-7xl min-h-screen mx-auto mt-8 sm:mt-10 lg:mt-14 px-4 sm:px-6 lg:px-8 font-mono">

      {/* ---------- HEADING + FILTERS ---------- */}
      <div className="border-b border-gray-300 py-6 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">

          {/* BACK BUTTON */}
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 hover:bg-gray-100 active:scale-95 transition shrink-0">
            <FaChevronLeft className="text-sm sm:text-base" />
          </button>

          {/* HEADING */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
            All Products
          </h1>

        </div>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 lg:justify-end">

          <button onClick={() => setCategory("all")} className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white text-xs sm:text-sm md:text-base border hover:bg-black hover:text-white transition">
            All
          </button>

          <button onClick={() => setCategory("keyboard")} className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white text-xs sm:text-sm md:text-base border hover:bg-black hover:text-white transition">
            Keyboards
          </button>

          <button onClick={() => setCategory("mouse")} className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white text-xs sm:text-sm md:text-base border hover:bg-black hover:text-white transition">
            Mouse
          </button>

          <button onClick={() => setCategory("other")} className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white text-xs sm:text-sm md:text-base border hover:bg-black hover:text-white transition">
            Other
          </button>

        </div>
      </div>

      {/* ---------- PRODUCT GRID ---------- */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 py-10 sm:py-12 lg:py-14 border-b border-gray-300">

        {finalProducts.map((product) => (
          <Card key={product.id} product={product} />
        ))}

      </div>

    </div>
  );
};

export default AllProductsPage;