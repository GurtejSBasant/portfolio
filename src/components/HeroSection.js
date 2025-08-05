import React from 'react';
import { motion } from 'framer-motion';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="content-left">
          <motion.div 
            className="experience-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            3+ Years Experience
          </motion.div>

          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Gurtej S.
            <br />
            Basant
          </motion.h1>

          <motion.div 
            className="hero-subtitle-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <p className="hero-subtitle">Full Stack Web Developer</p>
            <p className="hero-subtitle">AI/ML Engineer</p>
            <p className="hero-subtitle">Blockchain Engineer</p>
          </motion.div>
        </div>

        <div className="content-right">
          <motion.div 
            className="hero-quote"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <p>"Building innovative solutions that bridge the gap between cutting-edge technology and real-world applications."</p>
          </motion.div>

          <motion.div 
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <div className="scroll-line"></div>
            <span>Scroll to explore</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
