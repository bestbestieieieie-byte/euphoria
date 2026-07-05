import React from 'react';
import { Card } from './Card';
import { featuresData, serverInfo } from '@/lib/data';
import styles from './Features.module.css';

export const Features: React.FC = () => {
  return (
    <section id="features" className={styles.features}>
      <div className="container">
        <div className={styles.featuresHeader}>
          <h2 className={styles.featuresTitle}>
            Built for winners on <span className="gradient-text">{serverInfo.name}</span>
          </h2>
          <p className={styles.featuresSubtitle}>
            Professional tools, real-time signals, and a verified community — everything you need to trade with an edge.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {featuresData.map((feature, index) => (
            <Card
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              interactive
              gradient
            />
          ))}
        </div>
      </div>
    </section>
  );
};
