import React from "react";
import { motion } from "framer-motion";

const Pouchesshowcase = () => {
  const products = [
    {
      href: "#",
      img: "/images/pouches-img/Stand-Up-Pouches.jpg",
      title: "Stand-Up Pouches",
    },
    {
      href: "#",
      img: "/images/pouches-img/Flat-Bottom-Pouches.jpg",
      title: "Flat Bottom Pouches",
    },
    {
      href: "#",
      img: "/images/pouches-img/Coffee-Bags-With-Valve.jpg",
      title: "Coffee Bags With Valve",
    },
    {
      href: "#",
      img: "/images/pouches-img/Spout-Pouches.jpg",
      title: "Spout Pouches",
    },
    {
      href: "#",
      img: "/images/pouches-img/Shrink-Sleeves-Labels.jpg",
      title: "Shrink Sleeves",
    },
    {
      href: "#",
      img: "/images/pouches-img/Printed-Labels.jpg",
      title: "Printed Labels",
    },
    {
      href: "#",
      img: "/images/pouches-img/Printed-Rewind-Rolls.jpg",
      title: "Rewind Rolls",
    },
    {
      href: "#",
      img: "/images/pouches-img/Plastic-Courier-Bags.jpg",
      title: "Mailer Bags",
    },
    {
      href: "#",
      img: "/images/pouches-img/Sustainable-materials.jpg",
      title: "Sustainable Packs",
    },
    {
      href: "#",
      img: "/images/pouches-img/Printed-Sheets-for-Chocolates.jpg",
      title: "Chocolate Sheets",
    },
    {
      href: "#",
      img: "/images/pouches-img/filling-machine.jpg",
      title: "Filling Machines",
    },
    {
      href: "#",
      img: "/images/pouches-img/sealing-machines.jpg",
      title: "Sealing Machines",
    },
    {
      href: "#",
      img: "/images/pouches-img/coding-machine.jpg",
      title: "Coding Machines",
    },
    {
      href: "#",
      img: "/images/pouches-img/measuring-scoops.jpg",
      title: "Measuring Spoons",
    },
    {
      href: "#",
      img: "/images/pouches-img/Child_Resistant_Pouches_02.jpg",
      title: "Child Resistant",
    },
    {
      href: "#",
      img: "/images/pouches-img/chocolate-cold-seal-rolls.jpg",
      title: "Cold Seal Rolls",
    },
    {
      href: "#",
      img: "/images/pouches-img/paper-cartons.jpg",
      title: "Paper Cartons",
    },
    {
      href: "#",
      img: "/images/pouches-img/Woven-Polypropylene-Bags.jpg",
      title: "Woven Bags",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const slideInTop = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div
      className="bg-gradient-to-br from-white to-gray-50 px-4 py-12 md:py-16"
      style={{
        backgroundImage: "url('/images/bg-theme/IMG-20250725-WA0204.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 md:gap-12">
        {/* Left Column - Text with top-to-bottom animation */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideInTop}
          viewport={{ once: false, margin: "-100px" }}
          className="md:w-1/3 md:sticky md:top-35 md:self-start text-center md:text-left"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            <span className="text-orange-500">GALAXY </span>
            <span className="text-gray-800">PACKTECH</span>
          </h1>
          <h2 className="text-base sm:text-lg text-gray-600 leading-relaxed">
            A leading manufacturer in flexible packaging, established for over
            24 years. We're trusted by the biggest consumer brands worldwide.
          </h2>
          <div className="mt-6 md:mt-8">
            <motion.a
              href="/inquiry"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 sm:py-3 sm:px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-sm sm:text-base"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Inquire Now
            </motion.a>
          </div>
        </motion.div>

        {/* Right Column - Scrollable Products with staggered animations */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: false, margin: "-100px" }}
          className="md:w-2/3"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {products.map((product, index) => (
              <motion.div
                key={index}
                variants={index % 2 === 0 ? slideInLeft : slideInRight}
                className="group relative overflow-hidden rounded-lg sm:rounded-xl bg-white shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-orange-300"
                whileHover={{ y: -5 }}
                viewport={{ once: false }}
              >
                <a
                  href={product.href}
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="relative h-28 sm:h-32 md:h-40 overflow-hidden">
                    <motion.img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      whileHover={{ scale: 1.1 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2 sm:p-3">
                      <span className="text-white font-medium text-xs sm:text-sm truncate">
                        {product.title}
                      </span>
                    </div>
                  </div>

                  <div className="p-2 md:hidden">
                    <p className="text-gray-700 text-xs font-medium truncate">
                      {product.title}
                    </p>
                  </div>

                  <motion.div
                    className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-2 py-1 transform translate-x-8 group-hover:translate-x-0 transition-transform duration-300"
                    whileHover={{ scale: 1.1 }}
                  >
                    View
                  </motion.div>
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Pouchesshowcase;
