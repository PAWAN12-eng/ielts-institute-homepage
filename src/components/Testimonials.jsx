import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    image: 'https://placehold.co/100x100/4f46e5/ffffff?text=SJ',
    name: 'Aisha Khan',
    role: 'Student, Band 8.0',
    stars: 5,
    text: '“I struggled with writing, but the AI Band Predictor and personalized feedback pushed my score from 6.0 to 7.5! Highly recommend the mock tests.”'
  },
  {
    id: 2,
    image: 'https://placehold.co/100x100/0d9488/ffffff?text=MC',
    name: 'Ben Carter',
    role: 'University Applicant, Band 7.5',
    stars: 5,
    text: '“The live speaking sessions with the examiner were invaluable. I gained the confidence I needed and scored a perfect 8.0 in my speaking module!”'
  },
  {
    id: 3,
    image: 'https://placehold.co/100x100/4f46e5/ffffff?text=ER',
    name: 'Priya Sharma',
    role: 'Immigration Applicant, Band 7.0',
    stars: 5,
    text: '“The flexible study plans allowed me to prepare around my work schedule. I got my required score on the first attempt, saving me time and money.”'
  }
];

const renderStars = (count) => (
  <div className="flex justify-center sm:justify-start">
    {[...Array(count)].map((_, i) => (
      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
);

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
};

const Testimonials = () => {
  return (
    <motion.section 
      id="testimonials"
      className="py-16 sm:py-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-2">
            Proven Results
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Hear From Our <span className="text-indigo-600">Successful Students</span>
          </h3>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by hundreds of students worldwide to achieve their high-stakes IELTS goals.
          </p>
        </div>
        
        {/* Testimonial Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="bg-gray-50 border border-gray-100 rounded-3xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl hover:border-teal-300 flex flex-col"
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
            >
              
              {/* Star Rating */}
              <div className="mb-4">{renderStars(testimonial.stars)}</div>

              {/* Text */}
              <p className="text-gray-700 italic text-lg mb-6 flex-grow">
                {testimonial.text}
              </p>

              {/* Profile */}
              <div className="flex items-center mt-auto pt-4 border-t border-gray-200">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/100x100/cccccc/333333?text=User" }}
                  className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-teal-500"
                />
                <div>
                  <h3 className="text-base font-bold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-indigo-600 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Testimonials;
