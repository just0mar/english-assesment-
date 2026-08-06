import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const imgIcBaselineFacebook = "http://localhost:3845/assets/06790fb71d270ccc10807b40a9a26a92c2a6da0e.svg";
const imgSelfhstInstagramDark = "http://localhost:3845/assets/2112d09eb4979ee7531ec79f82502b402af55185.svg";
const imgUilLinkedin = "http://localhost:3845/assets/d274b056e5b998a24b6657c3af74cd3a5131bc4c.svg";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="bg-[rgba(0,58,143,0.95)] text-brand-light py-20 px-6 md:px-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        
        {/* Left Section: Branding and Socials */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center md:items-start gap-8"
        >
          <div className="flex flex-col items-center">
            <h2 className="font-handwriting text-[48px] bg-clip-text text-transparent bg-gradient-to-r from-brand-pink to-brand-light leading-none">
              SARAH SAFAA
            </h2>
            <p className="text-[18px] font-sans">
              C-suite English Mentor
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <motion.a whileHover={{ scale: 1.1, y: -2 }} href="#" className="w-8 h-8">
              <img src={imgIcBaselineFacebook} alt="Facebook" className="w-full h-full" />
            </motion.a>
            <motion.a whileHover={{ scale: 1.1, y: -2 }} href="#" className="w-8 h-8">
              <img src={imgSelfhstInstagramDark} alt="Instagram" className="w-full h-full" />
            </motion.a>
            <motion.a whileHover={{ scale: 1.1, y: -2 }} href="#" className="w-8 h-8">
              <img src={imgUilLinkedin} alt="LinkedIn" className="w-full h-full" />
            </motion.a>
          </div>
        </motion.div>

        {/* Center Section: Navigation */}
        <motion.nav 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col items-center gap-6 text-[18px]"
        >
          <Link to="/" className="hover:text-brand-pink transition-colors">Home</Link>
          <Link to="/assessment/register" className="hover:text-brand-pink transition-colors">Executive Audit</Link>
          <Link to="/learning-hub" className="hover:text-brand-pink transition-colors">Learning Hub</Link>
          <Link to="/" className="hover:text-brand-pink transition-colors">Overview</Link>
        </motion.nav>

        {/* Right Section: Actions */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col gap-6"
        >
          <motion.button 
            onClick={() => navigate('/assessment/register')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-brand-light text-brand-primary font-medium text-[18px] px-8 py-4 rounded-full shadow-lg"
          >
            Start Your Executive Audit
          </motion.button>
          
          <motion.button 
            onClick={() => navigate('/learning-hub')}
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(250,248,246,0.1)' }}
            whileTap={{ scale: 0.98 }}
            className="border-2 border-brand-light text-brand-light font-medium text-[18px] px-8 py-4 rounded-full"
          >
            Explore the Learning Hub
          </motion.button>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;
