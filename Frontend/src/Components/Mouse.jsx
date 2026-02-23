import React, { useContext, useState } from 'react'
import Card from './Card';
import Mouse1 from '../assets/Images/Mouse1.png'
import Mouse2 from '../assets/Images/Mouse2.png'
import Mouse3 from '../assets/Images/Mouse3.png'
import Mouse4 from '../assets/Images/Mouse4.png'
import Mouse5 from '../assets/Images/Mouse5.png'
import { ProductsContext } from '../Context/ProductsContext';

const Mouse = () => {

    const { products } = useContext(ProductsContext)

    const mouseProducts = products.filter(elem => elem.category === "Mouse")

    const [showAll, setShowAll] = useState(false);

    const visibleProducts = showAll ? mouseProducts : mouseProducts.slice(0, 4);

    return (
        <div className="
    max-w-7xl
    mx-auto
    font-mono
    mt-8 sm:mt-10 lg:mt-15
    px-4 sm:px-6 lg:px-5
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
                    Gaming Mouse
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

export default Mouse