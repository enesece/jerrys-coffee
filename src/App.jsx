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
      <div className="bg-jerrys-cream selection:bg-jerrys-teal selection:text-jerrys-cream">
        <Navbar />

        <AnimatedRoutes />

        <Footer />
      </div>
    </Router>
  );
}

export default App;
