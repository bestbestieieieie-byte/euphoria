"use client";

import React from 'react';
import { ShieldCheck } from 'lucide-react';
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
              Create, share & vibe on <span className="gradient-text">{serverInfo.name}</span>
            </h2>
            <p className={styles.ctaDescription}>
              Join the 20k member art server, post your work, and hang out with artists who love the same cute,
              cozy aesthetics you do.
            </p>

            <div className={styles.ctaActions}>
              <Button
                as="a"
                href={serverInfo.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                <ShieldCheck size={18} />
                Join Art Server
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => document.querySelector('#stats')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Owner IDs
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
