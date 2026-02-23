import React from 'react'
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Card = ({ product }) => {
    return (
        <Link to={`/product/${product.id}`}>
            <div className='
                w-full
                rounded-xl
                border border-gray-200
                overflow-hidden
                bg-white
                hover:shadow-xl
                transition duration-300
            '>

                {/* ---------- IMAGE ---------- */}
                <div className='
                    w-full
                    h-52 sm:h-60 md:h-64 lg:h-72
                    relative
                    bg-gray-100
                    flex items-center justify-center
                '>

                    {/* Rating Badge */}
                    <div className='
                        absolute bottom-3 left-3
                        flex items-center gap-1
                        bg-white
                        px-2 py-1
                        rounded-full
                        text-xs sm:text-sm
                        shadow
                    '>
                        <FaStar className='text-yellow-400 text-xs sm:text-sm' />
                        <span>{product.rating}</span>
                    </div>

                    <img
                        className='
                            h-36 sm:h-40 md:h-44 lg:h-48
                            object-contain
                            transition-transform duration-300
                            hover:scale-105
                        '
                        src={product.img}
                        alt={product.name}
                    />
                </div>

                {/* ---------- CONTENT ---------- */}
                <div className='
                    w-full
                    flex flex-col
                    justify-between
                    p-3 sm:p-4
                    gap-3
                '>

                    {/* Text Section */}
                    <div className='flex flex-col gap-1'>

                        <h1 className='
                            text-sm sm:text-base md:text-lg lg:text-xl
                            font-semibold
                            line-clamp-1
                        '>
                            {product.name}
                        </h1>

                        <p className='
                            text-[11px] sm:text-xs md:text-sm
                            text-gray-600
                            line-clamp-2
                        '>
                            {product.desc}
                        </p>

                        <h1 className='
                            text-sm sm:text-base md:text-lg
                            font-bold
                        '>
                            ${product.price}
                        </h1>

                    </div>

                    {/* Button */}
                    <button className='
                        w-full
                        py-2 sm:py-2.5
                        rounded-lg
                        text-xs sm:text-sm md:text-base
                        text-white
                        bg-black
                        hover:bg-gray-800
                        transition
                    '>
                        Add to Cart
                    </button>

                </div>

            </div>
        </Link>
    )
}

export default Card