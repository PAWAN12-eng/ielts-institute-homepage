import React from "react";
import { motion } from "framer-motion";
import { Send, TrendingUp } from 'lucide-react'; // Using lucide-react for modern, professional icons

// Define the animation variants for a cleaner look
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Hero = () => {
  return (
    // Outer container with responsive padding and a large max-width for modern feel
    <motion.section
      className="relative overflow-hidden py-16 md:py-24 lg:py-32"
      id="home"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Background Abstract Element (Adds Visual Depth on Desktop) */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse pointer-events-none hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Text Content Area (Centered on Mobile, Left-aligned on Desktop) */}
          <div className="lg:col-span-6 xl:col-span-7 text-center lg:text-left">

            {/* Sub-headline / Tagline */}
            <motion.p
              className="text-sm font-semibold text-teal-600 uppercase tracking-wider"
              variants={itemVariants}
            >
              The Modern Way to Prepare for IELTS
            </motion.p>
            
            {/* Main Headline - Applied brand colors (Indigo) */}
            <motion.h1
              className="mt-4 text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900"
              variants={itemVariants}
            >
              Achieve Your <br className="hidden md:inline" />
              <span className="text-indigo-600">Dream Band Score</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="mt-6 text-xl text-gray-600 max-w-xl mx-auto lg:mx-0"
              variants={itemVariants}
            >
              Get expert guidance, personalized practice tools, and **AI-powered band prediction** to achieve your goal of 7+ or higher.
            </motion.p>

            {/* CTA Buttons - Applied brand CTA color (Teal) */}
            <motion.div
              className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4"
              variants={itemVariants}
            >
              <a href="#contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-teal-500 hover:bg-teal-600 shadow-lg transition duration-200 focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Start Learning Now
                </motion.button>
              </a>

              <a href="#features" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-indigo-200 text-base font-medium rounded-xl text-indigo-700 bg-white hover:bg-indigo-50 transition duration-200 focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
                >
                  <TrendingUp className="w-5 h-5 mr-2" />
                  View Success Features
                </motion.button>
              </a>
            </motion.div>
          </div>

          {/* Visual/Image Placeholder Area (Hidden on small screens) */}
          <motion.div
            className="hidden lg:block lg:col-span-6 xl:col-span-5 mt-10 lg:mt-0 relative"
            variants={itemVariants}
          >
            {/* Modern, abstract illustration placeholder with a tilt effect */}
            <div className="p-8 bg-indigo-50 rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="flex flex-col items-center justify-center h-full text-indigo-700 aspect-square">
                <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414a1 1 0 00-.707-.293H7a2 2 0 00-2 2v11m11 0v2m0-2h2m-4 0v2m0-2h-2m10-4v-2m-2 2h-2m-2-2v-2m0 2h2m-6-4V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2h7l-3-3m3 3l-3-3m3 3V16M5 15l4-4m-4 4l4-4"></path>
                </svg>
                <p className="mt-4 text-lg font-medium">Your IELTS Success Roadmap</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;