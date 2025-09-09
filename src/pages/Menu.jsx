import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MenuCard from '../components/MenuCard';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('appetizers');

  const categories = [
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'mains', name: 'Main Courses' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'beverages', name: 'Beverages' }
  ];

  const menuItems = {
    appetizers: [
      {
        id: 1,
        name: 'Bruschetta Trio',
        description: 'Three varieties of our signature bruschetta with fresh tomatoes, basil, and mozzarella',
        price: '$12.99',
        image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 2,
        name: 'Antipasto Platter',
        description: 'Selection of cured meats, artisanal cheeses, olives, and roasted vegetables',
        price: '$18.99',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 3,
        name: 'Calamari Fritti',
        description: 'Crispy fried squid rings served with marinara sauce and lemon',
        price: '$14.99',
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      }
    ],
    mains: [
      {
        id: 4,
        name: 'Osso Buco',
        description: 'Braised veal shanks with saffron risotto and gremolata',
        price: '$32.99',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 5,
        name: 'Linguine alle Vongole',
        description: 'Fresh clams with linguine pasta in white wine and garlic sauce',
        price: '$24.99',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 6,
        name: 'Bistecca alla Fiorentina',
        description: 'Grilled T-bone steak with rosemary potatoes and seasonal vegetables',
        price: '$38.99',
        image: 'https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      }
    ],
    desserts: [
      {
        id: 7,
        name: 'Tiramisu',
        description: 'Classic Italian dessert with espresso-soaked ladyfingers and mascarpone',
        price: '$8.99',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 8,
        name: 'Panna Cotta',
        description: 'Silky vanilla custard with berry compote and mint',
        price: '$7.99',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      }
    ],
    beverages: [
      {
        id: 9,
        name: 'House Wine Selection',
        description: 'Curated selection of Italian wines by the glass or bottle',
        price: '$8-45',
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        id: 10,
        name: 'Espresso & Coffee',
        description: 'Authentic Italian espresso, cappuccino, and specialty coffee drinks',
        price: '$3-6',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      }
    ]
  };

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
            Our Menu
          </h1>
          <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our carefully crafted dishes made with the finest ingredients and traditional Italian recipes.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-body font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-coral text-white shadow-lg'
                  : 'bg-white text-charcoal hover:bg-coral hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuItems[activeCategory].map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Menu;