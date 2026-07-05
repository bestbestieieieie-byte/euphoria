"use client";

import React from 'react';
import { TrendingUp } from 'lucide-react';
import { Button } from './Button';
import { serverInfo } from '@/lib/data';
import styles from './CTA.module.css';

export const CTA: React.FC = () => {
  return (
    <section className={styles.cta}>
      <div className="container">
        <div className={styles.ctaCard}>
          <div className={styles.ctaBackground}>
            <div className={styles.ctaGradient} />
            <div className={styles.ctaGradient} />
          </div>

          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>
              Trade smarter on <span className="gradient-text">{serverInfo.name}</span>
            </h2>
            <p className={styles.ctaDescription}>
              Join 45,000+ traders getting real-time signals, live voice sessions, and algo bot alerts every day.
            </p>

            <div className={styles.ctaActions}>
              <Button
                as="a"
                href={serverInfo.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                <TrendingUp size={18} />
                Join Trading Empire
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => document.querySelector('#stats')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Verify Server ID
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
