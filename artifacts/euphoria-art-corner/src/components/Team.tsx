import React from 'react';
import { ownersData, serverInfo } from '@/lib/data';
import styles from './Team.module.css';

export const Team: React.FC = () => {
  return (
    <section id="team" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            Our <span className="gradient-text">Team</span>
          </h2>
          <p className={styles.subtitle}>
            Verified founders and leadership for {serverInfo.name}
          </p>
        </div>
        <div className={styles.grid}>
          {ownersData.map((owner, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.top}>
                <div className={styles.avatar}>
                  <img src={owner.image} alt={owner.displayName} />
                </div>
                <div>
                  <div className={styles.nameRow}>
                    <h3 className={styles.name}>{owner.displayName}</h3>
                    <span className={styles.role}>{owner.role}</span>
                  </div>
                  <div className={styles.meta}>
                    <span>@{owner.username}</span>
                    <span className={styles.sep}>•</span>
                    <span className={styles.id}>{owner.userId}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
