import React from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";

const AboutUsPage = () => {

    const navigate = useNavigate();

    return (
        <div className="w-full min-h-screen text-black font-mono">

            {/* ---------- HERO SECTION ---------- */}
            <section className="max-w-7xl mx-auto px-6 py-12 border-b border-gray-300">

                <div className="flex items-center gap-3 mb-6">

                    <button onClick={() => navigate(-1)} className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 hover:bg-gray-100 active:scale-95 transition shrink-0">
                        <FaChevronLeft className="text-sm sm:text-base" />
                    </button>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                        About Us
                    </h1>

                </div>

                <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
                    We are a next-generation gaming gear brand focused on delivering high-performance peripherals designed for gamers, creators, and tech enthusiasts. Our mission is to combine futuristic aesthetics with cutting-edge technology to elevate every desk setup.
                </p>

            </section>

            {/* ---------- OUR STORY ---------- */}
            <section className="max-w-7xl mx-auto px-6 py-20 border-b border-gray-300 grid md:grid-cols-2 gap-12">

                <div>
                    <h2 className="text-3xl font-semibold mb-6">
                        Our Story
                    </h2>

                    <p className="text-gray-600 leading-relaxed">
                        Founded with a passion for gaming and innovation, our journey started with a simple goal — build peripherals that look stunning and perform flawlessly. From mechanical keyboards to precision gaming mice, every product is crafted with attention to detail, durability, and user comfort.
                    </p>
                </div>

                <div className="bg-gray-100 rounded-2xl flex items-center justify-center p-10">
                    <span className="text-gray-400">
                        Brand Visual / Image
                    </span>
                </div>

            </section>

            {/* ---------- WHY CHOOSE US ---------- */}
            <section className="max-w-7xl mx-auto px-6 py-20 border-b border-gray-300">

                <h2 className="text-3xl font-semibold mb-12">
                    Why Choose Us
                </h2>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

                    <div className="p-6 border rounded-2xl">
                        <h3 className="text-xl font-semibold mb-3">
                            Premium Build
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Our products use high-quality materials ensuring durability, long lifespan, and a premium hand-feel experience.
                        </p>
                    </div>

                    <div className="p-6 border rounded-2xl">
                        <h3 className="text-xl font-semibold mb-3">
                            Gamer Focused
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Designed with gamers in mind — fast response, ergonomic comfort, and immersive RGB environments.
                        </p>
                    </div>

                    <div className="p-6 border rounded-2xl">
                        <h3 className="text-xl font-semibold mb-3">
                            Modern Design
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Minimal yet futuristic aesthetics crafted to enhance modern desk setups and streaming environments.
                        </p>
                    </div>

                </div>

            </section>

            {/* ---------- STATS ---------- */}
            <section className="max-w-7xl mx-auto px-6 py-20 border-b border-gray-300">

                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

                    <div>
                        <h3 className="text-4xl font-bold">50K+</h3>
                        <p className="text-gray-500 mt-2">Customers</p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold">120+</h3>
                        <p className="text-gray-500 mt-2">Products</p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold">4.8★</h3>
                        <p className="text-gray-500 mt-2">Average Rating</p>
                    </div>

                    <div>
                        <h3 className="text-4xl font-bold">24/7</h3>
                        <p className="text-gray-500 mt-2">Support</p>
                    </div>

                </div>

            </section>

            {/* ---------- CTA ---------- */}
            <section className="max-w-7xl mx-auto px-6 py-20 text-center">

                <h2 className="text-3xl font-semibold mb-6">
                    Build Your Ultimate Setup
                </h2>

                <p className="text-gray-600 mb-8">
                    Explore our premium collection of gaming peripherals and upgrade your experience today.
                </p>

                <button className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition">
                    Explore Products
                </button>

            </section>

        </div>
    );
};

export default AboutUsPage;