import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Keyboard1 from "../assets/Images/Keyboard1.png";
import Mouse5 from "../assets/Images/Mouse5.png";
import Headset from '../assets/Images/Headset.png';

const Slider = () => {

  const slides = [
    {
      mainHeading: "MediCore Pro",
      subHeading: "Precision at Every Key.",
      para: "Specialized macro keys and tactile switches for high-performance workflows.",
      img: Mouse5,
      bg: "bg-purple-300",
    },
    {
      mainHeading: "NovaCore K7",
      subHeading: "Control the Game, Command the Space.",
      para: "A compact powerhouse with futuristic design and premium keycaps.",
      img: Headset,
      bg: "bg-[#20B2AA]",
    },
    {
      mainHeading: "StealCore M4",
      subHeading: "Silent Power. Tactical Precision.",
      para: "Built for control and customization with macro keys and precision switches.",
      img: Keyboard1,
      bg: "bg-yellow-400",
    },
  ];

  const allSlides = [...slides, ...slides];

  const [index, setIndex] = useState(0);

  const sliderRef = useRef();
  const wrapperRef = useRef();
  const intervalRef = useRef();

  const total = slides.length;

  /* ---------------- AUTO LOOP ---------------- */

  const startSlider = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setIndex(prev => prev + 1);
    }, 4000);
  };

  useEffect(() => {

    startSlider();

    const handleVisibility = () => {
      if (document.hidden) {
        clearInterval(intervalRef.current);
      } else {
        startSlider();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearInterval(intervalRef.current);
      document.removeEventListener("visibilitychange", handleVisibility);
    };

  }, []);

  /* ---------------- SLIDE ANIMATION ---------------- */

  useEffect(() => {

    const width = wrapperRef.current.offsetWidth;

    gsap.to(sliderRef.current, {
      x: -(width * index),
      duration: 1,
      ease: "power2.inOut",
      overwrite: "auto",

      onComplete: () => {
        if (index === total) {
          gsap.set(sliderRef.current, { x: 0 });
          setIndex(0);
        }
      }
    });

  }, [index]);

  /* ---------------- ARROWS ---------------- */

  const nextSlide = () => {
    clearInterval(intervalRef.current);
    setIndex(prev => prev + 1);
    startSlider();
  };

  const prevSlide = () => {
    clearInterval(intervalRef.current);

    setIndex(prev =>
      prev === 0 ? total - 1 : prev - 1
    );

    startSlider();
  };

  /* ---------------- JSX ---------------- */

  return (
    <div
      ref={wrapperRef}
      className="
        max-w-7xl
        h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh]
        mx-auto my-5
        overflow-hidden
        rounded-2xl lg:rounded-4xl
        relative
      "
    >

      {/* ---------- SLIDES ---------- */}
      <div ref={sliderRef} className="flex h-full">
        {allSlides.map((elem, i) => (
          <div
            key={i}
            className={`
              min-w-full h-full
              flex flex-col-reverse lg:flex-row
              items-center justify-center
              ${elem.bg}
              px-4 sm:px-8 md:px-12 lg:px-20
              py-6 lg:py-0
            `}
          >

            {/* ---------- TEXT ---------- */}
            <div className="
              w-full lg:w-1/2
              text-white font-mono
              text-center lg:text-left
            ">

              <h1 className="
                text-xl sm:text-3xl md:text-5xl lg:text-7xl
                font-bold
              ">
                {elem.mainHeading}
              </h1>

              <h2 className="
                text-sm sm:text-base md:text-lg lg:text-xl
              ">
                {elem.subHeading}
              </h2>

              <p className="
                text-xs sm:text-sm md:text-base
                max-w-md mx-auto lg:mx-0
              ">
                {elem.para}
              </p>

              <div className="mt-4 sm:mt-8 lg:mt-16">
                <button className="
                  px-5 py-2
                  sm:px-6 sm:py-2.5
                  lg:px-10 lg:py-3
                  rounded-lg lg:rounded-xl
                  bg-white text-black
                  text-sm sm:text-base lg:text-xl
                  font-semibold
                ">
                  Shop Now
                </button>
              </div>

            </div>

            {/* ---------- IMAGE ---------- */}
            <div className="
              w-full lg:w-1/2
              h-[180px] sm:h-[250px] md:h-[300px] lg:h-full
              flex items-center justify-center lg:justify-end
              mb-6 lg:mb-0
            ">
              <img
                className="h-full object-contain"
                src={elem.img}
                alt=""
              />
            </div>

          </div>
        ))}
      </div>

      {/* ---------- ARROWS (Desktop Only) ---------- */}

      <button
        onClick={prevSlide}
        className="
          hidden lg:flex
          absolute left-5 top-1/2 -translate-y-1/2
          bg-white/80 p-3 rounded-full
          hover:scale-110 transition
        "
      >
        <FaChevronLeft />
      </button>

      <button
        onClick={nextSlide}
        className="
          hidden lg:flex
          absolute right-5 top-1/2 -translate-y-1/2
          bg-white/80 p-3 rounded-full
          hover:scale-110 transition
        "
      >
        <FaChevronRight />
      </button>

    </div>
  );
};

export default Slider;