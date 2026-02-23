import React from "react";
import CartCard from "../Components/CartCard";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";

const Cart = () => {

    const navigate = useNavigate();

    return (
        <div className="max-w-7xl min-h-screen mx-auto mt-8 sm:mt-10 lg:mt-14 px-4 sm:px-6 lg:px-8 font-mono">

            {/* ---------- HEADER ---------- */}
            <div className="border-b border-gray-300 py-6 sm:py-8 flex items-center gap-3 sm:gap-4 mb-6">

                {/* BACK BUTTON */}
                <button onClick={() => navigate(-1)} className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 hover:bg-gray-100 active:scale-95 transition shrink-0">
                    <FaChevronLeft className="text-sm sm:text-base" />
                </button>

                {/* HEADING */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
                    Your Cart
                </h1>

                {/* ITEM COUNT */}
                <p className="text-xs sm:text-sm md:text-base text-gray-500">
                    3 Items
                </p>

            </div>

            {/* ---------- CART LIST ---------- */}
            <div className="flex flex-col gap-4 sm:gap-5">

                <CartCard />
                <CartCard />
                <CartCard />

            </div>

        </div>
    );
};

export default Cart;