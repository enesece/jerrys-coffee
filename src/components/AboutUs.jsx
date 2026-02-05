import React from "react";
import { motion } from "framer-motion";

const AboutUs = () => (
  <section
    id="about-section"
    className="py-24 px-6 bg-jerrys-teal text-jerrys-cream overflow-hidden scroll-mt-24"
  >
    <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-16 items-center">
      {/* Brand story and history */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        <h2 className="font-bambola text-5xl md:text-7xl">Abous Us</h2>
        <p className="text-lg md:text-xl leading-relaxed font-light opacity-90">
          Jerry’s is more than a café; it’s a serene escape in the heart of the
          Alps where friendship meets artisan flavors. Every morning, we wake up
          the valley with the smell of freshly baked croissants and specialty
          coffee beans.
        </p>
        <div className="pt-4 space-y-2">
          <h4 className="font-bold text-2xl underline underline-offset-8 decoration-jerrys-cream/20 font-sans">
            Working hours
          </h4>
          <p className="opacity-80">Monday - Sunday: 10:00 - 23:00 </p>
        </div>
      </motion.div>

      {/* Embedded Google Maps container */}
      <div className="w-full h-[450px] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-jerrys-cream/10 relative group">
        <iframe
          title="Jerrys Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d173627.23809747296!2d9.241883654400882!3d47.1593116399322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479b31441d472ffd%3A0x60eab536dd5ab189!2sLiechtenstein!5e0!3m2!1sen!2str!4v1770292073259!5m2!1sen!2str"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  </section>
);

export default AboutUs;
