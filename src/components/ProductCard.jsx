import React from "react";
import { motion } from "framer-motion";

const ProductCard = ({ name, price, image, description }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-white p-3 md:p-5 rounded-[1.5rem] md:rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-jerrys-teal/10 group flex flex-col h-full relative"
    >
      <div className="w-full aspect-square overflow-hidden rounded-[1.2rem] md:rounded-[2rem] mb-3 md:mb-6 bg-jerrys-cream/30 flex items-center justify-center p-3 md:p-4 relative">
        <motion.img
          src={image}
          alt={name}
          whileHover={{ scale: 1.1, rotate: 2 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="max-w-full max-h-full object-contain drop-shadow-xl z-10"
        />

        <div className="absolute inset-0 bg-jerrys-teal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6"></div>
      </div>

      <div className="flex flex-col flex-1 justify-between text-center z-10">
        <div>
          <h3 className="text-jerrys-teal font-bold text-lg md:text-2xl mb-1 tracking-tight italic line-clamp-1">
            {name}
          </h3>
        </div>

        <div className="mt-2 md:mt-6">
          <span className="text-jerrys-teal font-black text-sm md:text-sm">
            {description}{" "}
          </span>
        </div>

        <div className="mt-2 md:mt-6">
          <span className="text-jerrys-teal font-black text-2xl md:text-3xl">
            {price}{" "}
            <span className="text-[10px] md:text-lg font-bold uppercase">
              €
            </span>
          </span>
        </div>
      </div>

      <div className="hidden md:block absolute -bottom-6 -right-6 w-24 h-24 bg-jerrys-teal/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-700 ease-out -z-0" />
    </motion.div>
  );
};

export default ProductCard;
