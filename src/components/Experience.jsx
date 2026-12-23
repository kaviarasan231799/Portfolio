import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience } from '../data/portfolio';
import styles from './Experience.module.scss';

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="bento-section" id="experience" ref={ref}>
      <div className="bento-heading-row">
        <h2 className="bento-heading">Work Experience</h2>
        <span className="bento-kicker">2024 – Present</span>
      </div>

      <div className={styles.timeline}>
        {experience.map((item, idx) => (
          <motion.article
            key={item.id}
            className={styles.card}
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
          >
            <div className={styles.header}>
              <div className={styles.roleGroup}>
                <div className={styles.companyBadge} aria-hidden="true">
                  D4
                </div>
                <div>
                  <h3 className={styles.role}>{item.role}</h3>
                  <p className={styles.meta}>
                    <span className={styles.company}>{item.company}</span>
                    <span>·</span>
                    <span>{item.location}</span>
                  </p>
                </div>
              </div>

              <div className={styles.badges}>
                <span className={styles.periodBadge}>{item.period}</span>
                <span className={styles.typeBadge}>{item.type}</span>
              </div>
            </div>

            <ul className={styles.bullets}>
              {item.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
