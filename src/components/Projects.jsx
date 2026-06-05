import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    title: 'InternUG Placement Portal',
    desc: 'A comprehensive Uganda Internship Placement Portal connecting students, companies, and administrators.',
    image: '/internug.png',
    link: 'https://kraven256.github.io/Heavens/',
    github: 'https://github.com/kraven256/Heavens',
    tech: ['HTML', 'CSS', 'JavaScript']
  },
  {
    title: 'E-Commerce Dashboard',
    desc: 'A modern styled dark-mode e-commerce web application dashboard.',
    image: '/ecommerce.png',
    link: '#',
    github: '#',
    tech: ['React', 'Node.js', 'Redux']
  },
  {
    title: 'Fitness Tracker App',
    desc: 'A sleek mobile application UI design for fitness tracking with neon accents.',
    image: '/fitness.png',
    link: '#',
    github: '#',
    tech: ['React Native', 'Firebase']
  },
  {
    title: 'Financial SaaS Analytics',
    desc: 'A professional dark-mode SaaS dashboard interface with complex data charts.',
    image: '/saas.png',
    link: '#',
    github: '#',
    tech: ['React', 'TypeScript', 'Chart.js']
  }
];

const Projects = () => {
  return (
    <section className="projects container" id="projects">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Featured Projects
      </motion.h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            className="project-card glass-panel"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <div className="project-overlay">
                <a href={project.link} target={project.link !== '#' ? "_blank" : "_self"} rel="noopener noreferrer" className="overlay-btn"><ExternalLink size={20} /></a>
                <a href={project.github} target={project.github !== '#' ? "_blank" : "_self"} rel="noopener noreferrer" className="overlay-btn"><FaGithub size={20} /></a>
              </div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
export default Projects;
