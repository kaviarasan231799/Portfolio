import React, { useState, useEffect } from 'react';
import {
  Home,
  Briefcase,
  FolderKanban,
  Layers,
  GraduationCap,
  Mail,
  MapPin,
  Copy,
  Check,
  Phone,
  Moon,
  Sun,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personal } from '../data/portfolio';
import styles from './Navbar.module.scss';

const navItems = [
  { id: 'overview', label: 'Overview', mobileLabel: 'Home', icon: Home },
  { id: 'experience', label: 'Experience', mobileLabel: 'Work', icon: Briefcase },
  { id: 'projects', label: 'Projects', mobileLabel: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', mobileLabel: 'Skills', icon: Layers },
  { id: 'education', label: 'Education', mobileLabel: 'Study', icon: GraduationCap, hideMobile: true },
  { id: 'contact', label: 'Contact', mobileLabel: 'Contact', icon: Mail },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [active, setActive] = useState('overview');
  const [copied, setCopied] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = 'overview';
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 160) {
          current = section.id;
        }
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Mobile Compact Top Header */}
      <header className={styles.mobileTopBar}>
        <a href="#overview" className={styles.mobileBrand}>
          <span className={styles.miniAvatar}>
            {!photoError ? (
              <img
                src="/profile.jpg"
                alt={personal.name}
                className={styles.avatarImg}
                onError={() => setPhotoError(true)}
              />
            ) : (
              'KK'
            )}
          </span>
          <span className={styles.mobileBrandText}>
            <strong>{personal.name}</strong>
            <span>{personal.role}</span>
          </span>
        </a>
        <div className={styles.mobileTopActions}>
          <button
            type="button"
            onClick={onToggleTheme}
            className={styles.iconAction}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <a href={`mailto:${personal.email}`} className={styles.mobileHireBtn}>
            Email
          </a>
        </div>
      </header>

      {/* Desktop Sticky Left Profile Rail */}
      <aside className={styles.sidebar} aria-label="Profile and navigation">
        <div className={styles.profileCard}>
          <div className={styles.identity}>
            <div className={styles.avatarWrap}>
              <div className={styles.avatar}>
                {!photoError ? (
                  <img
                    src="/profile.jpg"
                    alt={personal.name}
                    className={styles.avatarImg}
                    onError={() => setPhotoError(true)}
                  />
                ) : (
                  'KK'
                )}
              </div>
              <span className={styles.statusIndicator} title="Open to work" />
            </div>
            <div>
              <h2 className={styles.name}>{personal.name}</h2>
              <p className={styles.role}>{personal.role}</p>
              <p className={styles.location}>
                <MapPin size={13} />
                <span>Coimbatore, India</span>
              </p>
            </div>
          </div>

          <div className={styles.statusPill}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>Open to work · Full Stack Roles</span>
          </div>

          <div className={styles.primaryActions}>
            <a href={`mailto:${personal.email}`} className={styles.emailBtn}>
              <Mail size={15} />
              <span>Email Me</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={styles.copyBtn}
              title="Copy email address"
              aria-label="Copy email address"
            >
              {copied ? <Check size={15} className={styles.checkIcon} /> : <Copy size={15} />}
            </button>
          </div>

          <nav className={styles.navList} aria-label="Section links">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`${styles.navLink} ${active === item.id ? styles.navActive : ''}`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className={styles.footerRow}>
            <div className={styles.socials}>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className={styles.iconAction}
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className={styles.iconAction}
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href={`tel:${personal.phoneHref}`}
                className={styles.iconAction}
                aria-label="Call"
                title={personal.phone}
              >
                <Phone size={15} />
              </a>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className={styles.themeBtn}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Floating Bottom Navigation Bar */}
      <nav className={styles.mobileBottomNav} aria-label="Mobile navigation">
        {navItems
          .filter((item) => !item.hideMobile)
          .map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${styles.bottomLink} ${active === item.id ? styles.bottomActive : ''}`}
              >
                <Icon size={18} />
                <span>{item.mobileLabel}</span>
              </a>
            );
          })}
      </nav>
    </>
  );
}
