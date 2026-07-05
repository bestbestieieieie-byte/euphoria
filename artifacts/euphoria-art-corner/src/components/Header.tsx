'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { serverInfo } from '@/lib/data';
import styles from './Header.module.css';

const navLinks = [
  { label: 'About', href: '#features' },
  { label: 'Server ID', href: '#stats' },
  { label: 'Team', href: '#team' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        {/* Announcement bar */}
        <div className={styles.announcement}>
          <span className={styles.announceDot} />
          <strong>Live now</strong>
          &nbsp;·&nbsp; Real-time signals dropping daily &nbsp;·&nbsp; 120k+ traders strong
        </div>

        {/* Main nav */}
        <div className={styles.headerInner}>
          <div className={styles.headerContainer}>
            <a
              href="#"
              className={styles.logo}
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <img src="/assets/trading-logo-optimized.gif" alt={serverInfo.name} className={styles.logoImage} />
              <span>{serverInfo.name.toUpperCase()}</span>
            </a>

            <nav className={styles.nav}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={styles.navLink}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className={styles.actions}>
              <Button
                variant="secondary"
                size="md"
                onClick={() => handleNavClick('#stats')}
                className={styles.verifyBtn}
              >
                Verify ID
              </Button>
              <Button
                as="a"
                href={serverInfo.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                size="md"
              >
                Join Server
              </Button>
              <button
                className={styles.mobileMenuButton}
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.mobileNavLink}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
            >
              {link.label}
            </a>
          ))}
          <div className={styles.mobileActions}>
            <Button variant="secondary" size="lg" onClick={() => handleNavClick('#stats')} style={{ width: '100%' }}>
              Verify ID
            </Button>
            <Button as="a" href={serverInfo.inviteLink} target="_blank" rel="noopener noreferrer" size="lg" style={{ width: '100%' }}>
              Join Server
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
