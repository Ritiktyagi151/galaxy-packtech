import React from "react";
import { motion } from "framer-motion";

const Trustedbybrands = () => {
  return (
    <div className="flex flex-col items-center justify-center py-8 px-4 sm:px-6 md:px-10 bg-[#D5EBA2] text-center overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false, margin: "-100px" }} // 👈 change here
        className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6"
      >
        Trusted By Brands
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: false, margin: "-100px" }} // 👈 change here
        className="w-full max-w-6xl px-4"
      >
        <img
          src="https://www.swissonline.co.in/pub/media/wysiwyg/home/newimg/logo-banner.png"
          alt="Brand Logos"
          className="w-full h-auto object-contain"
        />
      </motion.div>
    </div>
  );
};

export default Trustedbybrands;
