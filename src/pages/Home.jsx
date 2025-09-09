import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Star className="w-8 h-8 text-coral" />,
      title: "Award Winning",
      description: "Recognized for exceptional cuisine and service excellence"
    },
    {
      icon: <Clock className="w-8 h-8 text-coral" />,
      title: "Fresh Daily",
      description: "Ingredients sourced fresh every morning from local farms"
    },
    {
      icon: <MapPin className="w-8 h-8 text-coral" />,
      title: "Prime Location",
      description: "Located in the heart of downtown with stunning city views"
    }
  ];

  return (
    <div className="min-h-screen">
      <Hero />
      
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-4">
              Why Choose Bella Vista?
            </h2>
            <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
              Experience exceptional dining with our commitment to quality, freshness, and unforgettable flavors.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold text-charcoal mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Our Story
              </h2>
              <p className="font-body text-lg text-gray-600 mb-6">
                Founded in 1985, Bella Vista has been serving authentic Italian cuisine with a modern twist. 
                Our passion for food and dedication to quality has made us a beloved destination for food lovers.
              </p>
              <p className="font-body text-lg text-gray-600">
                Every dish is crafted with love, using traditional recipes passed down through generations, 
                combined with fresh, locally-sourced ingredients.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Restaurant interior"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;