import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, TrendingDown, Layers, Code2, Globe } from 'lucide-react';
import { personal } from '../data/portfolio';
import styles from './Hero.module.scss';

const statTiles = [
  { value: '2.5+', label: 'Years Experience', icon: Code2, tone: 'neutral' },
  { value: '20%', label: 'Downtime Reduced', icon: TrendingDown, tone: 'indigo' },
  { value: '7', label: 'ERP Modules Built', icon: Layers, tone: 'neutral' },
  { value: '2', label: 'Live Production Apps', icon: Globe, tone: 'amber' },
];

const coreStack = ['React.js', 'TypeScript', 'Node.js', 'WebSocket', 'MS SQL Server', 'AWS EC2'];

export default function Hero() {
  return (
    <section className={styles.overview} id="overview">
      <div className={styles.bentoGrid}>
        {/* Primary Intro Bento Card */}
        <motion.div
          className={styles.introCard}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.mobileMeta}>
            <span className={styles.availabilityPill}>
              <span className={styles.dot} aria-hidden="true" />
              Open to Full Stack roles
            </span>
            <span className={styles.locationChip}>
              <MapPin size={13} />
              Coimbatore, India
            </span>
          </div>

          <h1 className={styles.headline}>
            Building reliable web apps &amp;{' '}
            <span className={styles.gradientText}>real-time dashboards.</span>
          </h1>

          <p className={styles.summary}>{personal.summary}</p>

          <div className={styles.stackStrip} aria-label="Primary tech stack">
            {coreStack.map((tech) => (
              <span key={tech} className={styles.stackChip}>
                {tech}
              </span>
            ))}
          </div>

          <div className={styles.actions}>
            <a href="#projects" className={styles.primaryBtn}>
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              <Mail size={16} />
              <span>Contact Me</span>
            </a>
          </div>
        </motion.div>

        {/* Right 2x2 Bento Metrics Grid */}
        <motion.div
          className={styles.statsGrid}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
        >
          {statTiles.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`${styles.statCard} ${
                  stat.tone === 'indigo'
                    ? styles.toneIndigo
                    : stat.tone === 'amber'
                    ? styles.toneAmber
                    : ''
                }`}
              >
                <div className={styles.statIcon}>
                  <Icon size={17} />
                </div>
                <div>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
