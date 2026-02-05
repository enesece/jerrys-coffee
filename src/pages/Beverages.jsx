import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { menuData } from "../data/menuDataX";
import ProductCard from "../components/ProductCard";

import { Link } from "react-router-dom";

const Beverages = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { title: "Hot Drinks", data: menuData.beverages.hotDrinks },
    { title: "Cold Drinks", data: menuData.beverages.coldDrinks },
    { title: "Fresh Drinks", data: menuData.beverages.freshDrinks },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-40 pb-20 px-6 bg-jerrys-cream min-h-screen"
    >
      <div className="max-w-[1200px] mx-auto">
        <h1 className="text-jerrys-teal text-6xl md:text-8xl font-bold mb-20 text-center font-bambola">
          Drinks
        </h1>

        {categories.map((cat, index) => (
          <div key={index} className="mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 border-b border-jerrys-teal/20 pb-4 gap-4">
              <h2 className="text-jerrys-teal text-3xl md:text-4xl font-bold italic">
                {cat.title}
              </h2>

              {cat.title === "Hot Drinks" && (
                <Link
                  to="/patisserie"
                  className="group flex items-center gap-2 text-jerrys-teal/60 hover:text-jerrys-teal transition-all duration-300 text-sm md:text-base font-medium"
                >
                  Foods
                  <motion.span
                    className="inline-block transform group-hover:translate-x-2 transition-transform duration-300 ease-in-out"
                    whileHover={{ x: 5 }}
                  >
                    →
                  </motion.span>
                </Link>
              )}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
              {cat.data.map((item) => (
                <ProductCard key={item.id} {...item} />
              ))}
            </div>
          </div>
        ))}

        {/* İlave Notu */}
        <div className="mt-10 p-6 bg-white/50 rounded-2xl text-center border border-jerrys-teal/10">
          <p className="text-jerrys-teal font-medium">
            Extra: Plant Milk (1 €) • Extra Syrup (1 €)
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Beverages;
