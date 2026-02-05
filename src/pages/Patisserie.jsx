import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // Link import edildi
import { menuData } from "../data/menuDataX";
import ProductCard from "../components/ProductCard";

const Patisserie = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="pt-45 pb-20 px-6 bg-jerrys-cream min-h-screen">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 border-b border-jerrys-teal/20 pb-5 gap-4">
            <h1 className="text-jerrys-teal text-5xl md:text-6xl font-bold italic">
              Foods
            </h1>

            <Link
              to="/beverages"
              className="group flex items-center gap-2 text-jerrys-teal/60 hover:text-jerrys-teal transition-all duration-300 text-sm md:text-lg font-medium mb-1"
            >
              Drinks
              <span className="inline-block transform group-hover:translate-x-2 transition-transform duration-300 ease-in-out">
                →
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
            {menuData.desserts.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Patisserie;
