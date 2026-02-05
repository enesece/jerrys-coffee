import React from "react";

const Footer = () => {
  return (
    // Dark teal background matching the About Us section for visual continuity
    <footer className="bg-jerrys-teal text-jerrys-cream/60 py-16 px-6 border-t border-jerrys-cream/5">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        {/* Brand Identity: Using the signature Bambola font */}
        <div className="text-center mb-10">
          <h2 className="font-bambola text-5xl text-jerrys-cream mb-4">
            Jerrys Coffee
          </h2>
          <p className="max-w-xs mx-auto text-sm leading-relaxed">
            Fresh coffee. Delicious flavors. Sweet moments.
          </p>
        </div>

        {/* Social Links and Navigation Quick Links */}
        <div className="flex gap-8 mb-12">
          <a
            href="https://instagram.com/enesecee"
            target="_blank"
            className="hover:text-jerrys-cream transition-colors duration-300 font-medium tracking-wider uppercase text-xs"
          >
            Instagram
          </a>
        </div>

        {/* Bottom Bar: Copyright and Design credit */}
        <div className="w-full pt-8 border-t border-jerrys-cream/10 flex flex-col md:flex-row justify-center items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
          <p>© 2026 Jerrys Coffee & Patisserie. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
