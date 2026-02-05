import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Beverages from "./pages/Beverages";
import Patisserie from "./pages/Patisserie";

// Animasyonların çalışması için Routes'u ayrı bir bileşene alıyoruz
// Çünkü useLocation, Router sarmalayıcısının içinde olmalı.
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/beverages" element={<Beverages />} />
        <Route path="/patisserie" element={<Patisserie />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div className="bg-laribera-cream selection:bg-laribera-teal selection:text-laribera-cream">
        <Navbar />

        <AnimatedRoutes />

        <Footer />
      </div>
    </Router>
  );
}

export default App;
