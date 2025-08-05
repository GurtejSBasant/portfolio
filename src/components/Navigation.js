import React from 'react';
import { motion } from 'framer-motion';
import './Navigation.css';

const Navigation = ({ activeSection, onSectionClick }) => {
  const navItems = [
    { id: '01', title: 'ABOUT', section: 'about' },
    { id: '02', title: 'EXPERIENCE', section: 'experience' },
    { id: '03', title: 'WORK', section: 'work' },
    { id: '04', title: 'CONTACT', section: 'contact' }
  ];

  return (
    <motion.nav 
      className="navigation"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      <div className="nav-content">
        {navItems.map((item, index) => (
          <motion.div
            key={item.id}
            className={`nav-item ${activeSection === item.section ? 'active' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
            whileHover={{ x: 10 }}
            onClick={() => onSectionClick(item.section)}
          >
            <span className="nav-number">{item.id}.</span>
            <span className="nav-title">{item.title}</span>
            {activeSection === item.section && (
              <motion.div 
                className="nav-indicator"
                layoutId="navIndicator"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        className="nav-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.8 }}
      >
        <p className="nav-description">
          experience building web apps, tools, and internal<br />
          systems for companies ranging from startups to<br />
          Fortune 500s.
        </p>
      </motion.div>
    </motion.nav>
  );
};

export default Navigation;
