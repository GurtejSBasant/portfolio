import React from 'react';
import { motion } from 'framer-motion';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <motion.section 
      className="about-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="about-container">
        <motion.div 
          className="about-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="section-number">01. ABOUT</h2>
        </motion.div>

        <motion.div 
          className="about-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="about-text">
            I'm a full stack web developer with 3+ years of experience specializing in AI/ML and Blockchain technologies. I build modern web applications, intelligent systems, and decentralized solutions that solve real-world problems.
          </p>
          <p className="about-text">
            I'm passionate about creating innovative solutions that bridge traditional web development with cutting-edge AI and blockchain technologies.
          </p>
        </motion.div>

        <motion.div 
          className="about-skills"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="skills-grid">
            <div className="skill-category">
              <h4>Frontend</h4>
              <ul>
                <li>React, Next.js, Vue</li>
                <li>TypeScript, JavaScript</li>
                <li>Tailwind CSS, Material-UI</li>
                <li>Three.js, Framer Motion</li>
              </ul>
            </div>
            <div className="skill-category">
              <h4>Backend & AI/ML</h4>
              <ul>
                <li>Node.js, Python, Django</li>
                <li>TensorFlow, PyTorch</li>
                <li>PostgreSQL, MongoDB</li>
                <li>FastAPI, GraphQL</li>
              </ul>
            </div>
            <div className="skill-category">
              <h4>Blockchain & Tools</h4>
              <ul>
                <li>Solidity, Web3.js, Ethers.js</li>
                <li>Hardhat, Truffle, Ganache</li>
                <li>Docker, AWS, Git</li>
                <li>Jupyter, VS Code</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
