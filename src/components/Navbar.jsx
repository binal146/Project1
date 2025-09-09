import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-coral rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="font-heading text-xl font-bold text-charcoal">Bella Vista</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-body text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-coral border-b-2 border-coral'
                    : 'text-charcoal hover:text-coral'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="tel:+1234567890"
              className="flex items-center space-x-1 bg-coral text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all duration-200"
            >
              <Phone size={16} />
              <span className="font-body text-sm font-medium">Call Now</span>
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-white border-t border-gray-200"
        >
          <div className="px-4 py-2 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg font-body text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-coral bg-coral bg-opacity-10'
                    : 'text-charcoal hover:text-coral hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="tel:+1234567890"
              className="flex items-center space-x-2 px-3 py-2 bg-coral text-white rounded-lg hover:bg-opacity-90 transition-all duration-200"
            >
              <Phone size={16} />
              <span className="font-body text-sm font-medium">Call Now</span>
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;