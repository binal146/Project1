import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Restaurant ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="flex justify-center items-center space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
            ))}
            <span className="ml-2 font-body text-sm">4.9/5 Rating</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
            Bella Vista
          </h1>
          <p className="font-body text-xl md:text-2xl text-gray-200 mb-8">
            Authentic Italian Cuisine in the Heart of the City
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center"
        >
          <button
            onClick={() => navigate('/reservations')}
            className="group bg-coral text-white px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 flex items-center justify-center space-x-2 w-full sm:w-auto"
          >
            <span>Make Reservation</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          <button
            onClick={() => navigate('/menu')}
            className="border-2 border-white text-white px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-white hover:text-charcoal transition-all duration-300 w-full sm:w-auto"
          >
            View Menu
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 grid grid-cols-3 gap-8 max-w-md mx-auto"
        >
          <div className="text-center">
            <div className="font-heading text-2xl md:text-3xl font-bold">25+</div>
            <div className="font-body text-sm text-gray-300">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-2xl md:text-3xl font-bold">50+</div>
            <div className="font-body text-sm text-gray-300">Menu Items</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-2xl md:text-3xl font-bold">1000+</div>
            <div className="font-body text-sm text-gray-300">Happy Customers</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;