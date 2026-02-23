import React, { useContext, useState } from 'react'
import Card from './Card';
import KeyBoard1 from '../assets/Images/Keyboard1.png'
import KeyBoard2 from '../assets/Images/Keyboard2.png'
import KeyBoard3 from '../assets/Images/Keyboard3.png'
import KeyBoard4 from '../assets/Images/Keyboard4.png'
import KeyBoard5 from '../assets/Images/Keyboard5.png'
import KeyBoard6 from '../assets/Images/Keyboard6.png'
import { ProductsContext } from '../Context/ProductsContext';

const keyboardProducts = () => {

    const { products } = useContext(ProductsContext)

    // ---------- DEMO DATA ----------
    const keyboardProducts = products.filter(elem => elem.category === "Keyboard")

    // ---------- STATE ----------
    const [showAll, setShowAll] = useState(false);

    // Visible products logic
    const visibleProducts = showAll
        ? keyboardProducts
        : keyboardProducts.slice(0, 4);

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
                    Gaming Keyboards
                </h1>
            </div>

            {/* ---------- PRODUCT GRID ---------- */}
            <div className="
      w-full
      grid
      grid-cols-2  md:grid-cols-3 lg:grid-cols-4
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

export default keyboardProducts