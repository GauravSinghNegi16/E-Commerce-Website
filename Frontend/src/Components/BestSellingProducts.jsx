import React, { useState } from 'react'
import Card from './Card';
import Speaker from '../assets/Images/Speaker.png'
import Camera from '../assets/Images/Camera.png'
import Mouse5 from '../assets/Images/Mouse5.png'
import Mouse4 from '../assets/Images/Mouse4.png'
import Headset from '../assets/Images/Headset.png'
import KeyBoard1 from '../assets/Images/Keyboard3.png'

const BestSellingProducts = () => {

    // ---------- DEMO DATA ----------
    const products = [
        {
            id: 1,
            name: "Orbit Speaker",
            price: 49,
            rating: 4.5,
            img: Speaker,
            desc: "Immersive sound with RGB lighting."
        },
        {
            id: 2,
            name: "Nova RGB Headset",
            price: 79,
            rating: 4.7,
            img: Camera,
            desc: "Crystal clear mic & surround audio."
        },
        {
            id: 3,
            name: "Phantom Gaming Mouse",
            price: 59,
            rating: 4.6,
            img: Mouse5,
            desc: "Ultra-fast sensor with RGB strips."
        },
        {
            id: 4,
            name: "Stealth M4 Keyboard",
            price: 129,
            rating: 4.8,
            img: KeyBoard1,
            desc: "Tactile switches & premium build."
        },
        {
            id: 5,
            name: "Dragon RGB Mouse",
            price: 29,
            rating: 4.4,
            img: Mouse4,
            desc: "Extended RGB lighting mousepad."
        },
        {
            id: 6,
            name: "Phantom Headset Stand",
            price: 39,
            rating: 4.3,
            img: Headset,
            desc: "Premium aluminum stand."
        },
    ];

    // ---------- STATE ----------
    const [showAll, setShowAll] = useState(false);

    // Visible products logic
    const visibleProducts = showAll
        ? products
        : products.slice(0, 4);

    return (
        <div className="
    max-w-7xl
    mx-auto
    mt-8 sm:mt-10 lg:mt-15
    px-4 sm:px-6 lg:px-5
    font-mono
  ">

            {/* ---------- HEADING ---------- */}
            <div className="
      border-b border-gray-300
      py-6 sm:py-8
      text-center lg:text-left
    ">
                <h1 className="
        text-2xl sm:text-3xl md:text-4xl
        font-semibold
      ">
                    Best Selling Products
                </h1>
            </div>

            {/* ---------- PRODUCT GRID ---------- */}
            <div className="
      w-full
      grid
      grid-cols-2 md:grid-cols-3 lg:grid-cols-4
      gap-3 sm:gap-5 lg:gap-6
      py-10 sm:py-12 lg:py-15
      border-b border-gray-300
    ">

                {visibleProducts.map((product) => (
                    <Card key={product.id} product={product} />
                ))}

            </div>

            {/* ---------- TOGGLE BUTTON ---------- */}
            <div className="text-center mt-6 sm:mt-8">

                {!showAll ? (
                    <button
                        onClick={() => setShowAll(true)}
                        className="
            px-6 py-2
            sm:px-8 sm:py-2.5
            lg:px-10 lg:py-3
            rounded-full
            text-sm sm:text-base
            text-black
            border border-gray-300
            hover:bg-black hover:text-white
            transition
          "
                    >
                        Show More
                    </button>
                ) : (
                    <button
                        onClick={() => setShowAll(false)}
                        className="
            px-6 py-2
            sm:px-8 sm:py-2.5
            lg:px-10 lg:py-3
            rounded-full
            text-sm sm:text-base
            text-black
            border border-gray-300
            hover:bg-black hover:text-white
            transition
          "
                    >
                        Show Less
                    </button>
                )}

            </div>

        </div>
    );
}

export default BestSellingProducts