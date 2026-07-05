'use client';

import React, { useState } from 'react';
import { serverInfo } from '@/lib/data';
import { Copy, Check } from 'lucide-react';
import styles from './Stats.module.css';

const CopyRow: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <div className={styles.copyRow}>
      <div className={styles.copyMeta}>
        <div className={styles.copyLabel}>{label}</div>
        <div className={styles.copyValue}>{value}</div>
      </div>
      <button className={styles.copyButton} onClick={onCopy} aria-label={`Copy ${label}`}>
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
    </div>
  );
};

const safetyItems = [
  'Only join from the official invite link',
  'Verify the server ID matches the one shown here',
  'Never send funds to unverified members',
  'Report any imposters to our moderation team',
];

export const Stats: React.FC = () => {
  return (
    <section id="stats" className={styles.stats}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            Verify our <span className="gradient-text">Empire</span>
          </h2>
          <p className={styles.subtitle}>
            Don't get tricked by lookalikes. Confirm the official server ID before you follow any
            signal or trust anyone claiming to be staff.
          </p>
        </div>

        <div className={styles.verifyGrid}>
          <div className={styles.verifyCard}>
            <div className={styles.cardTitle}>Official Server ID</div>
            <CopyRow label={serverInfo.name} value={serverInfo.id} />
            <div className={styles.note}>
              Always check this Server ID in Discord before following signals or engaging with staff.
            </div>
          </div>

          <div className={styles.verifyCard}>
            <div className={styles.cardTitle}>Stay Safe</div>
            <div className={styles.safetyList}>
              {safetyItems.map((item, i) => (
                <div key={i} className={styles.safetyItem}>
                  <span className={styles.safetyIcon}>✓</span>
                  {item}
                </div>
              ))}
            </div>
            <div className={styles.note}>
              When in doubt, reach out to our mods directly through the verified server.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
