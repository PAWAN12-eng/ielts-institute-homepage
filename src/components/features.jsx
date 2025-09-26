import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ClipboardList, Zap, Clock } from 'lucide-react';

const featureData = [
  {
    icon: MessageSquare,
    title: "Live Speaking Practice",
    description: "One-on-one sessions with certified examiners to boost your fluency and confidence.",
  },
  {
    icon: ClipboardList,
    title: "Full Mock Tests",
    description: "Simulate the real exam with timed, full-length tests across all four modules.",
  },
  {
    icon: Zap,
    title: "AI Band Score Predictor",
    description: "Instant, data-driven score predictions and personalized feedback on your writing and speaking.",
  },
  {
    icon: Clock,
    title: "Flexible Study Plans",
    description: "Access materials 24/7 and set your own learning pace with adaptive scheduling and resources.",
  },
];

// Animation variants for staggered appearance
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const Features = () => {
  return (
    <motion.section 
      id="features" 
      className="py-16 sm:py-24 "
      variants={containerVariants}
      initial="hidden"
      whileInView="visible" // Use whileInView to trigger animation when scrolled into view
      viewport={{ once: true, amount: 0.3 }} // Ensures it only animates once
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-2">
            Core Methodology
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Everything You Need for a <span className="text-indigo-600">High Band Score</span>
          </h3>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Our platform combines expert human coaching with cutting-edge technology for maximum efficiency and results.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureData.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-teal-500 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1"
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
            >
              {/* Icon */}
              <div className="p-3 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 mb-4 shadow-md">
                <feature.icon className="w-6 h-6" />
              </div>
              
              {/* Title and Description */}
              <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600 text-base">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Features;
