import React, { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ProductsContext } from "../Context/ProductsContext";
import { FaChevronLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ProductDetailPage = () => {
    const { id } = useParams();
    const { products } = useContext(ProductsContext);
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Find product by ID
    const product = products.find(
        (item) => item.id === parseInt(id)
    );

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center font-mono">
                Product Not Found
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 font-mono min-h-screen">
            {/* ---------- GRID ---------- */}
            <div className="grid md:grid-cols-2 gap-16">

                {/* IMAGE */}
                <div className="bg-gray-200 rounded-3xl p-10 flex items-center justify-center relative">

                    <button
                        onClick={() => navigate(-1)}
                        className="bg-white rounded-full w-12 h-12 flex items-center justify-center absolute top-5 left-5  flex items-center gap-2 text-sm font-medium hover:opacity-70 transition"
                    >
                        <FaChevronLeft />
                    </button>

                    <img
                        src={product.img}
                        alt={product.name}
                        className="max-h-[400px] object-contain"
                    />
                </div>

                {/* INFO */}
                <div className="flex flex-col justify-center">

                    {/* CATEGORY */}
                    <span className="text-sm text-gray-500 mb-2">
                        {product.category}
                    </span>

                    {/* NAME */}
                    <h1 className="text-4xl font-semibold mb-4">
                        {product.name}
                    </h1>

                    {/* RATING */}
                    <p className="text-yellow-500 mb-4">
                        ⭐ {product.rating} / 5
                    </p>

                    {/* PRICE */}
                    <h2 className="text-3xl font-bold mb-6">
                        ${product.price}
                    </h2>

                    {/* DESCRIPTION */}
                    <p className="text-gray-600 leading-relaxed mb-8">
                        {product.desc}
                    </p>

                    {/* BUTTONS */}
                    <div className="flex gap-6">

                        <button className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition">
                            Add to Cart
                        </button>

                        <button className="px-8 py-3 border rounded-full hover:bg-gray-100 transition">
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;