import React from 'react';
import { motion } from 'framer-motion';
import ReservationForm from '../components/ReservationForm';
import { Clock, Users, Calendar } from 'lucide-react';

const Reservations = () => {
  const features = [
    {
      icon: <Calendar className="w-6 h-6 text-coral" />,
      title: "Easy Booking",
      description: "Reserve your table in just a few clicks"
    },
    {
      icon: <Clock className="w-6 h-6 text-coral" />,
      title: "Flexible Times",
      description: "Choose from available time slots that work for you"
    },
    {
      icon: <Users className="w-6 h-6 text-coral" />,
      title: "Group Friendly",
      description: "Perfect for intimate dinners or large celebrations"
    }
  ];

  return (
    <div className="min-h-screen bg-cream py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Make a Reservation
          </h1>
          <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
            Secure your table at Bella Vista and experience exceptional dining in our warm, welcoming atmosphere.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ReservationForm />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <h3 className="font-heading text-2xl font-semibold text-charcoal mb-6">
                Why Reserve with Us?
              </h3>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-charcoal">
                        {feature.title}
                      </h4>
                      <p className="font-body text-sm text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg">
              <h3 className="font-heading text-xl font-semibold text-charcoal mb-4">
                Hours of Operation
              </h3>
              <div className="space-y-2 font-body text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Thursday</span>
                  <span className="text-charcoal font-medium">5:00 PM - 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Friday - Saturday</span>
                  <span className="text-charcoal font-medium">5:00 PM - 11:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="text-charcoal font-medium">4:00 PM - 9:00 PM</span>
                </div>
              </div>
            </div>

            <div className="bg-coral text-white rounded-lg p-6">
              <h3 className="font-heading text-xl font-semibold mb-2">
                Special Events
              </h3>
              <p className="font-body text-sm opacity-90">
                Planning a special celebration? Contact us for private dining options and customized menus for your event.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;