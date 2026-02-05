import React from "react";
import { motion } from "framer-motion";

import heroLatte from "../assets/images/hero-latte22.webp";
import coffeeBean from "../assets/images/coffee-bean.webp";
import coffeeBeans2 from "../assets/images/coffee-bean2.webp";
import croissant from "../assets/images/croissant.webp";

const Hero = () => {
  return (
    <section
      id="hero-section"
      className="min-h-screen flex items-center justify-center pt-24 lg:pt-32 pb-10 px-4 md:px-10 bg-jerrys-cream overflow-hidden relative"
    >
      <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4 md:space-y-6 text-center lg:text-left order-2 lg:order-1"
        >
          <h2 className="text-jerrys-teal text-4xl sm:text-6xl lg:text-8xl font-bold leading-[1.1]">
            Heartcrafted <br />
            <span className="italic font-light text-3xl sm:text-5xl lg:text-7xl">
              Happiness
            </span>{" "}
            <br />
            <span className="text-4xl md:text-4xl lg:text-6xl italic">
              for Every Heart
            </span>
          </h2>
          <p className="text-jerrys-teal text-sm sm:text-base lg:text-xl max-w-[280px] sm:max-w-md mx-auto lg:mx-0">
            Right ingredients, passionate touches. Discover that unique moment
            of rest, prepared with love in the heart of Liechtenstein.
          </p>
        </motion.div>

        <div className="relative h-[280px] sm:h-[400px] lg:h-[600px] w-full flex justify-center items-center order-1 lg:order-2">
          <motion.img
            src={heroLatte}
            alt="Jerrys Special Coffee"
            className="z-20 w-[220px] sm:w-[320px] lg:w-[480px] drop-shadow-2xl"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.img
            src={croissant}
            alt="Croissant"
            className="absolute z-30 
              /* Mobil */
              top-[5%] left-[15%] w-[80px]
              /* Tablet */
              sm:top-[10%] sm:left-[20%] sm:w-[120px] 
              /* Desktop */
              lg:top-[15%] lg:left-[5%] lg:w-[160px]"
            animate={{ rotate: [0, 15, 0], y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.img
            src={coffeeBean}
            alt="Coffee Beans"
            className="absolute z-10 
              top-[15%] right-[20%] w-[30px]
              sm:top-[15%] sm:right-[20%] sm:w-[40px]
              lg:right-[15%] lg:w-[60px]"
            animate={{ y: [0, -10, 0], rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.img
            src={coffeeBeans2}
            alt="Coffee Beans"
            className="absolute z-10 
              bottom-[15%] left-[20%] w-[40px]
              sm:bottom-[15%] sm:left-[25%] sm:w-[50px]
              lg:left-[20%] lg:w-[80px]"
            animate={{ y: [0, 15, 0], rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.img
            src={coffeeBean}
            alt="Coffee Beans"
            className="absolute z-10
              bottom-[25%] right-[22%] w-[20px]
              sm:bottom-[20%] sm:right-[25%] sm:w-[30px]
              lg:right-[20%] lg:w-[40px]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
