import { CheckCircle, ArrowRight } from "lucide-react";
import machinesData from "./productdetails/machines_data.json";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const Products = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = (index) => ({
    hidden: {
      x: index % 2 === 0 ? -100 : 100, // Even indexes slide from left, odd from right
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  });

  const cardHoverVariants = {
    hover: {
      y: -8,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 10,
      },
    },
  };

  const imageHoverVariants = {
    hover: {
      scale: 1.08,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <div
      className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4 md:px-8 overflow-hidden"
      ref={ref}
    >
      {/* Decorative elements */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="absolute top-20 left-10 w-40 h-40 rounded-full bg-orange-300 mix-blend-multiply filter blur-3xl"
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 right-20 w-60 h-60 rounded-full bg-blue-300 mix-blend-multiply filter blur-3xl"
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 10,
            delay: 0.2,
          }}
          className="text-center mb-12"
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Galaxy PackTech Pouch Making Machines
          </motion.h2>
          <motion.p
            className="text-md text-gray-600 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Premium pouch making machines delivering precision, speed, and
            versatility for all packaging needs.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {machinesData.machines.map((machine, index) => (
            <motion.div
              key={machine.id}
              variants={itemVariants(index)} // Pass index to determine slide direction
              whileHover="hover"
              className="bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg border border-gray-300"
            >
              {/* Machine Image */}
              <motion.div
                className="relative p-1 bg-gray-300 h-48"
                variants={cardHoverVariants}
              >
                <div className="rounded-xl overflow-hidden">
                  <motion.img
                    src={
                      machinesData.machineImages[
                        index % machinesData.machineImages.length
                      ]
                    }
                    alt={machine.title}
                    className="w-full h-full object-cover"
                    initial={{ scale: 1 }}
                    variants={imageHoverVariants}
                    whileHover="hover"
                    transition={{ duration: 0.4 }}
                  />
                  <div className="absolute inset-0" />
                  <motion.div
                    className="absolute bottom-4 top-0 left-4 right-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <motion.div
                      className="text-xl font-bold text-orange-500"
                      initial={{ y: 10 }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      {machine.model}
                    </motion.div>
                    <motion.h3
                      className="text-lg font-bold text-gray-900"
                      initial={{ y: 10 }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      {machine.title}
                    </motion.h3>
                  </motion.div>
                </div>
              </motion.div>

              {/* Machine Details */}
              <div className="p-5">
                <motion.p
                  className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {machine.description}
                </motion.p>

                {/* Stats */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="grid grid-cols-3 gap-2 mb-4 bg-gray-50 p-2 rounded-lg border border-gray-200/50"
                >
                  {Object.entries(machine.stats).map(([key, value]) => (
                    <motion.div
                      key={key}
                      className="text-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {key}
                      </div>
                      <div className="text-sm font-bold text-orange-500">
                        {value}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Preview & Features Combined Box */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-orange-50/50 p-3 rounded-lg border border-orange-100 mb-4 flex flex-col md:flex-row md:justify-between md:items-start gap-4"
                >
                  {/* Features */}
                  <div className="space-y-2 flex-1">
                    <motion.h3
                      className="text-xs font-semibold mb-2 text-gray-700"
                      initial={{ x: -10 }}
                      animate={{ x: 0 }}
                    >
                      Key Features
                    </motion.h3>
                    <div className="grid grid-cols-1 gap-1">
                      {machine.features
                        .slice(0, 3)
                        .map((feature, featureIndex) => (
                          <motion.div
                            key={featureIndex}
                            className="flex items-start space-x-1"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 + featureIndex * 0.1 }}
                            whileHover={{ x: 5 }}
                          >
                            <CheckCircle className="w-3 h-3 text-orange-400 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700 text-xs line-clamp-1">
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                    </div>
                  </div>

                  {/* Image Slider */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 }}
                    className="flex-shrink-0 w-[100px]"
                  >
                    <h3 className="text-xs font-semibold mb-2 text-gray-700 text-center md:text-left">
                      Preview
                    </h3>
                    <Swiper
                      spaceBetween={8}
                      slidesPerView={1}
                      loop={true}
                      autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                      }}
                      modules={[Autoplay]}
                      className="w-full h-[100px] rounded-lg overflow-hidden border border-gray-200 shadow-sm"
                    >
                      {[1, 2, 3].map((num) => (
                        <SwiperSlide key={num}>
                          <div className="w-full h-full flex items-center justify-center bg-gray-100">
                            <img
                              src={`https://picsum.photos/600/300?random=${
                                num + index * 3
                              }`}
                              alt={`Slide ${num}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </motion.div>
                </motion.div>

                {/* Action Button */}
                <Link to={`/products/${machine.id}`}>
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0px 5px 15px rgba(0,0,0,0.1)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    className="w-full px-4 py-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white font-medium rounded-lg hover:from-orange-500 hover:to-orange-600 transition-all duration-300 flex items-center justify-center space-x-2 text-xs shadow-md"
                  >
                    <motion.span initial={{ x: -5 }} animate={{ x: 0 }}>
                      View Details
                    </motion.span>
                    <motion.div
                      animate={{
                        x: [0, 5, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 2,
                      }}
                    >
                      <ArrowRight className="w-3 h-3" />
                    </motion.div>
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
