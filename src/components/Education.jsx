import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award } from 'lucide-react';
import { education, certifications } from '../data/portfolio';
import styles from './Education.module.scss';

export default function Education() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="bento-section" id="education" ref={ref}>
      <div className="bento-heading-row">
        <h2 className="bento-heading">Education &amp; Certifications</h2>
        <span className="bento-kicker">Background</span>
      </div>

      <div className={styles.grid}>
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.header}>
            <span className={styles.iconBox}>
              <GraduationCap size={17} />
            </span>
            <h3>Academic Degrees</h3>
          </div>

          <div className={styles.items}>
            {education.map((item) => (
              <div key={item.degree} className={styles.row}>
                <div>
                  <div className={styles.title}>{item.degree}</div>
                  <div className={styles.org}>{item.institution}</div>
                </div>
                <span className={styles.year}>{item.year}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={`${styles.card} ${styles.certCard}`}
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.08 }}
        >
          <div className={styles.header}>
            <span className={`${styles.iconBox} ${styles.iconAmber}`}>
              <Award size={17} />
            </span>
            <h3>Certification</h3>
          </div>

          <div className={styles.items}>
            {certifications.map((cert) => (
              <div key={cert.title} className={styles.row}>
                <div>
                  <div className={styles.title}>{cert.title}</div>
                  <div className={styles.org}>{cert.issuer}</div>
                </div>
                <span className={styles.year}>{cert.year}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
