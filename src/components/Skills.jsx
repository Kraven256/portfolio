import { motion } from 'framer-motion';
import { Layout, Server, Smartphone, Wrench } from 'lucide-react';
import './Skills.css';

const skillsData = [
  {
    category: 'Frontend',
    icon: <Layout size={32} />,
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS']
  },
  {
    category: 'Backend',
    icon: <Server size={32} />,
    items: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'MongoDB']
  },
  {
    category: 'Mobile',
    icon: <Smartphone size={32} />,
    items: ['React Native', 'Expo', 'iOS', 'Android']
  },
  {
    category: 'Tools',
    icon: <Wrench size={32} />,
    items: ['Git', 'Docker', 'Vite', 'Figma', 'AWS']
  }
];

const Skills = () => {
  return (
    <section className="section container" id="skills">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          {skillsData.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              className="skill-card glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skill-icon">{skillGroup.icon}</div>
              <h3 className="skill-category">{skillGroup.category}</h3>
              <ul className="skill-list">
                {skillGroup.items.map((skill) => (
                  <li key={skill} className="skill-item">
                    <span className="skill-dot"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
