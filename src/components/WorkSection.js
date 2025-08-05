import React from 'react';
import { motion } from 'framer-motion';
import './WorkSection.css';

const WorkSection = () => {
  const projects = [
    {
      title: "AI-Recruiter",
      description: "Created a RAG (Retrieval-Augmented Generation) system and AI model that conducts comprehensive candidate interviews. Built with FastAPI, the application features advanced speech processing via Deepgram and intelligent candidate assessment capabilities.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      technologies: ["FastAPI", "RAG", "Deepgram", "Python", "AI/ML"],
      link: "https://airecruiter.sourcebae.com/",
      year: "2023"
    },
    {
      title: "Felix: HR Campaign Platform",
      description: "Spearheaded the Felix project, transforming HR campaign launches for multiple corporations. Leveraged AWS Amplify and integrated Microsoft Teams with tailored bots for streamlined collaboration. Seamlessly connected Slack with AWS Lex.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
      technologies: ["AWS Amplify", "Microsoft Teams", "Slack", "AWS Lex"],
      link: "#",
      year: "2023"
    },
    {
      title: "DEX-uniswap-V1: Decentralized Exchange",
      description: "Developed a decentralized exchange similar to Uniswap V1, enabling seamless token swaps. Implemented Solidity smart contracts for secure transactions and integrated Web3 libraries like ethers.js for wallet connections.",
      image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=600&h=400&fit=crop",
      technologies: ["Solidity", "Smart Contracts", "ethers.js", "Web3", "Blockchain"],
      link: "#",
      year: "2023"
    },
    {
      title: "Support - Decentralized Autonomous Organization",
      description: "Created a decentralized autonomous marketplace where Crypto Dev token holders participate in governance. Implemented smart contracts for token-based voting and secure pricing mechanisms with seamless Web3 interactions.",
      image: "https://images.unsplash.com/photo-1639322537504-6427a16b0a28?w=600&h=400&fit=crop",
      technologies: ["Smart Contracts", "Blockchain", "Web3", "DAO", "Governance"],
      link: "#",
      year: "2023"
    },
    {
      title: "Birdy - NFT Marketplace",
      description: "Built an NFT marketplace on the Celo blockchain allowing users to list, buy, and sell NFTs. Implemented smart contracts for secure transactions with a feature-rich interface for managing digital assets with fast, low-cost transactions.",
      image: "https://images.unsplash.com/photo-1646815079115-3dba3303c0bc?w=600&h=400&fit=crop",
      technologies: ["Celo", "Blockchain", "NFT", "Smart Contracts", "Web3"],
      link: "#",
      year: "2023"
    }
  ];

  return (
    <motion.section 
      className="work-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="work-container">
        <motion.div 
          className="work-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="section-number">03. WORK</h2>
          <p className="work-subtitle">
            Selected projects from recent years
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <span className="project-year">{project.year}</span>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <motion.a 
                  href={project.link}
                  className="project-link"
                  whileHover={{ x: 5 }}
                >
                  View Project →
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default WorkSection;
