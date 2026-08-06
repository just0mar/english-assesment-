import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const links = ['Home', 'Executive Audit', 'Learning Hub', 'Overview'];

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col md:flex-row justify-between items-center py-6 px-10 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm"
    >
      <div className="flex flex-col md:flex-row gap-8 items-center w-full max-w-7xl mx-auto">
        <div className="flex-1 flex gap-6 text-sm font-medium text-gray-600">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="hover:text-brand-primary transition-colors">
              {link}
            </a>
          ))}
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 rounded-full font-medium text-brand-primary hover:bg-blue-50 transition-colors">
            Start Your Executive Audit
          </button>
          <button className="px-6 py-2 rounded-full font-medium text-gray-600 hover:bg-gray-100 transition-colors">
            Explore the Learning Hub
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
