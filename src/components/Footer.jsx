import React from 'react';
import { personal } from '../data/portfolio';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} {personal.name}</span>
      <a href="#overview">Back to top ↑</a>
    </footer>
  );
}
