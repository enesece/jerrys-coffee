import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollTo = (id) => {
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  return (
    <nav className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4 md:px-10">
      <div className="w-full max-w-[1200px] bg-jerrys-cream/70 backdrop-blur-md py-3 px-6 md:px-10 rounded-full shadow-lg flex justify-center items-center border border-jerrys-teal/10">
        <div className="flex items-center gap-4 sm:gap-8 md:gap-14">
          <button
            onClick={() => handleScrollTo("menu-section")}
            className="text-jerrys-teal font-semibold hover:opacity-60 transition-all text-sm md:text-lg whitespace-nowrap cursor-pointer"
          >
            Menu
          </button>

          {/* Logo always takes you to the top of Home */}
          <button
            onClick={() => handleScrollTo("hero-section")}
            className="font-bambola text-3xl md:text-5xl text-jerrys-teal cursor-pointer select-none pt-1"
          >
            Jerrys Coffee
          </button>

          <button
            onClick={() => handleScrollTo("about-section")}
            className="text-jerrys-teal font-semibold hover:opacity-60 transition-all text-sm md:text-lg whitespace-nowrap cursor-pointer"
          >
            About Us
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
