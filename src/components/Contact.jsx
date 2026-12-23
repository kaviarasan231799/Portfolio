import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, Copy, Check, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personal } from '../data/portfolio';
import styles from './Contact.module.scss';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [copiedKey, setCopiedKey] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleCopy = (value, key) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Opportunity / Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\nFrom: ${formData.name} (${formData.email})`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="bento-section" id="contact" ref={ref}>
      <div className="bento-heading-row">
        <h2 className="bento-heading">Get in Touch</h2>
        <span className="bento-kicker">Let’s Talk</span>
      </div>

      <motion.div
        className={styles.grid}
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4 }}
      >
        <div className={styles.directCard}>
          <h3 className={styles.cardTitle}>Open to Full Stack Developer roles</h3>
          <p className={styles.cardText}>
            Reach out directly for full-time opportunities, freelance projects, or technical discussions.
          </p>

          <div className={styles.channels}>
            <div className={styles.channelRow}>
              <a href={`mailto:${personal.email}`} className={styles.channelLink}>
                <Mail size={16} />
                <span>{personal.email}</span>
              </a>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={() => handleCopy(personal.email, 'email')}
                aria-label="Copy email"
              >
                {copiedKey === 'email' ? <Check size={14} className={styles.check} /> : <Copy size={14} />}
              </button>
            </div>

            <div className={styles.channelRow}>
              <a href={`tel:${personal.phoneHref}`} className={styles.channelLink}>
                <Phone size={16} />
                <span>{personal.phone}</span>
              </a>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={() => handleCopy(personal.phone, 'phone')}
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? <Check size={14} className={styles.check} /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          <div className={styles.socialPills}>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className={styles.socialPill}>
              <LinkedinIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a href={personal.github} target="_blank" rel="noreferrer" className={styles.socialPill}>
              <GithubIcon size={15} />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className={styles.formCard}>
          {sent ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>
                <Check size={20} />
              </span>
              <h3>Draft ready in your email app</h3>
              <p>I typically respond within 24 hours.</p>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={() => {
                  setSent(false);
                  setFormData({ name: '', email: '', message: '' });
                }}
              >
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.twoCol}>
                <div className={styles.field}>
                  <label htmlFor="c-name">Name</label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="c-msg">Message</label>
                <textarea
                  id="c-msg"
                  rows={3}
                  required
                  placeholder="Tell me about the role or project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <button type="submit" className={styles.submitBtn}>
                <Send size={15} />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
