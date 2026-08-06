import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const imgDesktop1 = "http://localhost:3845/assets/d6bfe66097b8397effa8e1058bf81fcae5b0220d.png";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] flex flex-col items-center justify-center">
      {/* Background with overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src={imgDesktop1} 
          alt="C-Suite Assessment Background" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      {/* Floating Header Pill */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute top-6 px-8 py-2 rounded-full backdrop-blur-md bg-white/10 flex flex-col items-center border border-white/20"
      >
        <Link to="/" className="font-handwriting text-3xl bg-clip-text text-transparent bg-gradient-to-r from-white to-white/90 flex flex-col items-center">
          Sarah Safaa
          <span className="text-brand-light text-xs font-sans tracking-wide uppercase mt-1">
            C-suite English Mentor
          </span>
        </Link>
      </motion.div>

      {/* Main Title */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 flex flex-col items-center"
      >
        <h1 className="text-5xl md:text-7xl font-medium text-brand-light text-center leading-tight">
          C-Suite Assessment
        </h1>
      </motion.div>

      {/* Overlapping Welcome Card (Frame 46) */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute -bottom-24 w-11/12 max-w-5xl bg-white rounded-2xl shadow-[0px_0px_10px_0px_rgba(0,58,143,0.15)] p-10 md:p-14 text-center z-20"
      >
        <h2 className="text-2xl md:text-[32px] font-medium text-brand-primary leading-snug mb-4">
          Welcome to your <br className="hidden md:block" /> C-Suite English Communication Assessment
        </h2>
        <p className="text-lg md:text-[18px] font-medium text-brand-primary/80 max-w-3xl mx-auto leading-relaxed">
          Evaluate how effectively you communicate in high-stakes business environments and discover where your English stands today.
        </p>
      </motion.div>
    </section>
  );
};

export default HeroSection;
