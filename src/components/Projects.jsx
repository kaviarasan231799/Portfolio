import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, Box, Factory, Activity, KeyRound } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/portfolio';
import styles from './Projects.module.scss';

const projectVisuals = {
  1: { icon: Box, theme: 'indigo', label: '3D Quotation Engine' },
  2: { icon: Factory, theme: 'amber', label: '7-Module ERP Suite' },
  3: { icon: Activity, theme: 'slate', label: 'Live Sensor Telemetry' },
};

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section className="bento-section" id="projects" ref={ref}>
      <div className="bento-heading-row">
        <h2 className="bento-heading">Selected Projects</h2>
        <span className="bento-kicker">Production &amp; Client Work</span>
      </div>

      <div className={styles.bentoGrid}>
        {projects.map((project, idx) => {
          const visual = projectVisuals[project.id] || projectVisuals[1];
          const Icon = visual.icon;
          const isWide = idx === 2;

          return (
            <motion.article
              key={project.id}
              className={`${styles.card} ${isWide ? styles.wideCard : ''}`}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              {/* Modern Miniature Product Header */}
              <div
                className={`${styles.banner} ${
                  visual.theme === 'indigo'
                    ? styles.bannerIndigo
                    : visual.theme === 'amber'
                    ? styles.bannerAmber
                    : styles.bannerSlate
                }`}
              >
                <div className={styles.windowBar}>
                  <div className={styles.windowDots} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className={styles.domainPill}>
                    {project.liveLabel || project.type}
                  </span>
                </div>

                <div className={styles.bannerBody}>
                  <span className={styles.bannerIcon}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <div className={styles.bannerType}>{project.type}</div>
                    <div className={styles.bannerLabel}>{visual.label}</div>
                  </div>
                </div>
              </div>

              <div className={styles.content}>
                <div>
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.subtitle}>{project.subtitle}</p>
                </div>

                <p className={styles.description}>{project.description}</p>

                <ul className={styles.highlights}>
                  {project.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <div className={styles.techRow}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.techTag}>
                      {t}
                    </span>
                  ))}
                </div>

                {project.demoCredentials && (
                  <div className={styles.demoBox}>
                    <KeyRound size={14} className={styles.demoIcon} />
                    <span>
                      Demo Login: <strong>{project.demoCredentials.username}</strong> /{' '}
                      <strong>{project.demoCredentials.password}</strong>
                    </span>
                  </div>
                )}

                {(project.liveUrl || project.githubUrl) && (
                  <div className={styles.actions}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.liveBtn}
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.codeBtn}
                      >
                        <GithubIcon size={15} />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
