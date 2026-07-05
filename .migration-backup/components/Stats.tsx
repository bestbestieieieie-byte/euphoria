'use client';

import React, { useState } from 'react';
import { ownersData, serverInfo } from '@/lib/data';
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
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );
};

export const Stats: React.FC = () => {
  const founderRows = ownersData.map((o) => ({
    label: `${o.displayName} (${o.username})`,
    value: o.userId,
  }));

  return (
    <section id="stats" className={styles.stats}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            Verify our <span className="gradient-text">Art Home</span>
          </h2>
          <p className={styles.subtitle}>
            Don’t get tricked by lookalikes. Confirm the official server ID and owner IDs before you commission,
            trade, or share anything important.
          </p>
        </div>

        <div className={styles.verifyGrid}>
          <div className={styles.verifyCard}>
            <div className={styles.cardTitle}>Official Server ID</div>
            <CopyRow label={serverInfo.name} value={serverInfo.id} />
            <div className={styles.note}>Always check the Server ID in Discord before you trade.</div>
          </div>

          <div className={styles.verifyCard}>
            <div className={styles.cardTitle}>Owners</div>
            <div className={styles.founders}>
              {founderRows.map((r) => (
                <CopyRow key={r.value} label={r.label} value={r.value} />
              ))}
            </div>
            <div className={styles.note}>
              If someone claims to be staff, compare their User ID—not just their display name.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
