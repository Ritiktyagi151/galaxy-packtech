import React from "react";
import { motion } from "framer-motion";

const CompanyProfile = () => (
  <div className="space-y-8">
    {/* Header with animated underline */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-8"
    >
      <motion.h1 
        className="text-4xl font-bold text-orange-600 mb-4"
      >
        Company Profile
      </motion.h1>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100px" }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="h-1 bg-orange-400 rounded-full"
      />
    </motion.div>

    {/* Main Content */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.8 }}
      className="bg-white/90 p-8 rounded-xl shadow-lg border border-orange-100"
    >
      <motion.p 
        className="text-lg text-gray-700 mb-6 leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <span className="text-orange-500 font-semibold">Galaxy PackTech</span> was founded in 1995 with the vision to innovate packaging solutions that combine sustainability with cutting-edge technology.
      </motion.p>

      {/* Timeline */}
      <motion.div 
        className="space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {/* Timeline Item 1 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-start"
        >
          <div className="flex-shrink-0 mt-1">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white">
              1
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-orange-600">Founding Years (1995-2000)</h3>
            <p className="text-gray-600 mt-1">
              Established our first manufacturing facility in Mumbai, pioneering eco-friendly packaging materials.
            </p>
          </div>
        </motion.div>

        {/* Timeline Item 2 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-start"
        >
          <div className="flex-shrink-0 mt-1">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-400 text-white">
              2
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-orange-600">Expansion Era (2001-2010)</h3>
            <p className="text-gray-600 mt-1">
              Expanded to 5 countries across Asia, introducing our patented biodegradable packaging technology.
            </p>
          </div>
        </motion.div>

        {/* Timeline Item 3 */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-start"
        >
          <div className="flex-shrink-0 mt-1">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-300 text-white">
              3
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-orange-600">Innovation Phase (2011-Present)</h3>
            <p className="text-gray-600 mt-1">
              Launched smart packaging solutions with IoT integration, becoming a global leader in sustainable packaging.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <motion.div 
        className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="bg-orange-50 p-6 rounded-xl text-center border border-orange-100"
        >
          <div className="text-4xl font-bold text-orange-600 mb-2">25+</div>
          <div className="text-gray-700">Years of Experience</div>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="bg-orange-50 p-6 rounded-xl text-center border border-orange-100"
        >
          <div className="text-4xl font-bold text-orange-600 mb-2">40+</div>
          <div className="text-gray-700">Countries Served</div>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="bg-orange-50 p-6 rounded-xl text-center border border-orange-100"
        >
          <div className="text-4xl font-bold text-orange-600 mb-2">500+</div>
          <div className="text-gray-700">Dedicated Employees</div>
        </motion.div>
      </motion.div>

      {/* Mission Statement */}
      <motion.div 
        className="mt-12 bg-gradient-to-r from-orange-100 to-orange-50 p-8 rounded-xl border border-orange-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <h3 className="text-2xl font-bold text-orange-700 mb-4">Our Commitment</h3>
        <p className="text-gray-700 italic">
          "At Galaxy PackTech, we believe packaging should protect both products and our planet. 
          Through continuous innovation, we're reducing environmental impact while delivering 
          superior packaging solutions for the modern world."
        </p>
        <p className="mt-4 text-orange-600 font-medium">- Galaxy PackTech Leadership</p>
      </motion.div>
    </motion.div>
  </div>
);

export default CompanyProfile;