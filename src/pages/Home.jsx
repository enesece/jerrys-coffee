import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion"; // motion import edildi
import Hero from "../components/Hero";
import MenuSection from "../components/MenuSection";
import AboutUs from "../components/AboutUs";
import { menuData } from "../data/menuDataX";

const Home = () => {
  const { state } = useLocation();

  useEffect(() => {
    if (state?.scrollTo) {
      const timeout = setTimeout(() => {
        const element = document.getElementById(state.scrollTo);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [state]);

  const homeBeverages = [
    ...menuData.beverages.hotDrinks.slice(0, 3),
    ...menuData.beverages.coldDrinks.slice(0, 3),
  ];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div id="hero-section">
        <Hero />
      </div>

      <div id="menu-section">
        <MenuSection
          title="Drinks"
          products={homeBeverages}
          linkTo="/beverages"
        />
        <MenuSection
          title="Foods"
          products={menuData.desserts}
          linkTo="/patisserie"
        />
      </div>
      <AboutUs />
    </motion.div>
  );
};

export default Home;
