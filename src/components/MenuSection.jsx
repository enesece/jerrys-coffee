import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

const MenuSection = ({ title, products, linkTo }) => {
  const displayProducts = (products || []).slice(0, 6);

  return (
    <section className="py-16 md:py-24 px-4 md:px-10 bg-jerrys-cream">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-jerrys-teal text-3xl md:text-5xl font-bold mb-12 md:mb-16 text-center underline decoration-jerrys-teal/10 underline-offset-8">
          {title}
        </h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-10">
            {displayProducts.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>

          {/* Dynamic Link: Sends the user to either /beverages or /patisserie */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="w-full flex justify-center items-center pt-12 md:pt-16"
          >
            <Link
              to={linkTo}
              className="w-full sm:w-auto text-center min-w-[200px] bg-jerrys-teal text-jerrys-cream px-10 py-4 rounded-full font-bold shadow-xl active:scale-95 transition-all duration-300"
            >
              Other {title.split(" ")[0]}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
