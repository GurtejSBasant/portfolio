import React from 'react';
import { motion } from 'framer-motion';
import './Header.css';

const Header = () => {
  return (
    <motion.header 
      className="header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="header-left">
        <div className="status-indicator">
          <span className="status-dot"></span>
          <span className="status-text">Gurtej S. Basant</span>
          <span className="availability">Available for work</span>
        </div>
      </div>
      
      <div className="header-right">
        <motion.a 
          href="/Gurtej's resume.pdf" 
          download
          className="header-btn download-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Download CV
        </motion.a>
        <motion.button 
          className="header-btn contact-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Contact Me
        </motion.button>
        <div className="timezone">
          (UTC-8)
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
