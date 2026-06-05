import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero container" id="home">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="greeting">Hi, I'm</span>
          <h1 className="hero-title">Waiga Reagan</h1>
          <h2 className="hero-subtitle">
            <span className="gradient-text">Full Stack</span> & Mobile App Developer
          </h2>
          <p className="hero-description">
            I craft responsive websites and seamless mobile applications that deliver
            exceptional user experiences and drive business growth.
          </p>
          
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={20} />
            </a>
            <div className="social-links">
              <a href="#" className="social-icon"><FaGithub size={24} /></a>
              <a href="#" className="social-icon"><FaLinkedin size={24} /></a>
              <a href="https://x.com/WaigaReagan" target="_blank" rel="noopener noreferrer" className="social-icon"><FaTwitter size={24} /></a>
              <a href="https://instagram.com/kraven_721" target="_blank" rel="noopener noreferrer" className="social-icon"><FaInstagram size={24} /></a>
              <a href="mailto:bautureagan@gmail.com" className="social-icon"><Mail size={24} /></a>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="glow-orb"></div>
        <div className="profile-container">
          <img src="profile.jpeg" alt="Waiga Reagan" className="profile-image" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
