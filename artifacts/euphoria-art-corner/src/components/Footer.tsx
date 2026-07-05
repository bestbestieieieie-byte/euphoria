'use client';

import React from 'react';
import { serverInfo } from '@/lib/data';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.brand}>
            <img src="/assets/logo.png" alt={serverInfo.name} className={styles.logo} />
            <div>
              <span className={styles.name}>{serverInfo.name}</span>
              <p className={styles.tagline}>20k member kawaii art server</p>
            </div>
          </div>

          <nav className={styles.links}>
            <a
              href={serverInfo.inviteLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Discord
            </a>
            <button onClick={() => handleNavClick('#features')}>
              About
            </button>
            <button onClick={() => handleNavClick('#stats')}>
              Verification
            </button>
            <button onClick={() => handleNavClick('#team')}>
              Team
            </button>
          </nav>

          <div className={styles.bottom}>
            <p>© {new Date().getFullYear()} {serverInfo.name}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
