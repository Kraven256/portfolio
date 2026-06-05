import { motion } from 'framer-motion';
import { Code, Database, Layout, Smartphone } from 'lucide-react';
import './About.css';

const skills = [
  { icon: <Layout size={24} />, name: 'Frontend', desc: 'React, Vite, HTML/CSS' },
  { icon: <Database size={24} />, name: 'Backend', desc: 'Node.js, Express, SQL' },
  { icon: <Smartphone size={24} />, name: 'Mobile', desc: 'React Native' },
  { icon: <Code size={24} />, name: 'Languages', desc: 'JavaScript, TypeScript' }
];

const About = () => {
  return (
    <section className="about container" id="skills">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        About & Skills
      </motion.h2>
      
      <div className="about-content">
        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p>
            I'm a passionate Full Stack and Mobile App Developer with a knack for building 
            dynamic, high-performance web and mobile applications. My journey in tech is driven 
            by a continuous desire to learn and create impactful digital solutions.
          </p>
          <p>
            Whether it's crafting a sleek user interface or designing a robust backend architecture,
            I focus on delivering quality code and excellent user experiences.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              className="skill-card glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <p>{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default About;
