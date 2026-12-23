import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Layout, Server, Database, Cloud } from 'lucide-react';
import { skills } from '../data/portfolio';
import styles from './Skills.module.scss';

const categoryIcons = {
  Frontend: Layout,
  'Backend & APIs': Server,
  Databases: Database,
  'Tools & Cloud': Cloud,
};

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="bento-section" id="skills" ref={ref}>
      <div className="bento-heading-row">
        <h2 className="bento-heading">Technical Skills</h2>
        <span className="bento-kicker">Core Stack</span>
      </div>

      <div className={styles.grid}>
        {skills.map((group, idx) => {
          const Icon = categoryIcons[group.category] || Layout;
          return (
            <motion.div
              key={group.category}
              className={styles.card}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.iconBox}>
                  <Icon size={16} />
                </span>
                <h3 className={styles.category}>{group.category}</h3>
              </div>

              <div className={styles.pills}>
                {group.items.map((item) => (
                  <span key={item} className={styles.pill}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
