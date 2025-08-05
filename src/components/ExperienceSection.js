import React from 'react';
import { motion } from 'framer-motion';
import './ExperienceSection.css';

const ExperienceSection = () => {
  const experiences = [
    {
      period: "SheThink • 04/2024-Present",
      title: "Full Stack Developer",
      description: "Led development of full-stack web applications with Django, managing both backend and frontend components. Integrated UPI payment gateway, designed RESTful APIs, and utilized web scraping libraries (Beautiful Soup, Scrapy) for data extraction. Employed Regex for data cleaning while following Agile methodologies.",
      technologies: ["Django", "Python", "RESTful APIs", "Beautiful Soup", "Scrapy", "Regex"]
    },
    {
      period: "Awwgment • 08/2022-04/2024",
      title: "Associate Blockchain Developer L1",
      description: "Created and deployed smart contracts using Solidity, tested with Mocha and Chai for functionality and security. Designed and implemented Node.js and serverless APIs for blockchain applications.",
      technologies: ["Solidity", "Blockchain", "Node.js", "Mocha", "Chai", "Serverless"]
    },
    {
      period: "Awwgment • 01/2022-07/2022",
      title: "Intern - Blockchain Development",
      description: "Gained hands-on experience in understanding, creating, testing, and deploying smart contracts. Wrote deployment scripts using Hardhat and integrated smart contracts with frontend applications.",
      technologies: ["Solidity", "Hardhat", "Smart Contracts", "Frontend Integration"]
    }
  ];

  return (
    <motion.section 
      className="experience-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="experience-container">
        <motion.div 
          className="experience-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="section-number">02. EXPERIENCE</h2>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="experience-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="experience-period">
                {exp.period}
              </div>
              <div className="experience-content">
                <h3 className="experience-title">{exp.title}</h3>
                <p className="experience-description">{exp.description}</p>
                <div className="experience-technologies">
                  {exp.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="experience-line"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ExperienceSection;
