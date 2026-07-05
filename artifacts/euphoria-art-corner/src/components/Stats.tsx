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
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );
};

export const Stats: React.FC = () => {
  return (
    <section id="stats" className={styles.stats}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            Verify our <span className="gradient-text">Empire</span>
          </h2>
          <p className={styles.subtitle}>
            Don't get tricked by lookalikes. Confirm the official server ID before you follow any signal
            or send any funds.
          </p>
        </div>

        <div className={styles.verifyGrid}>
          <div className={styles.verifyCard}>
            <div className={styles.cardTitle}>Official Server ID</div>
            <CopyRow label={serverInfo.name} value={serverInfo.id} />
            <div className={styles.note}>Always check the Server ID in Discord before trusting anyone claiming to be staff.</div>
          </div>

          <div className={styles.verifyCard}>
            <div className={styles.cardTitle}>Stay Safe</div>
            <div className={styles.copyRow} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem' }}>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                ✅ Only join from the official invite link<br />
                ✅ Verify the server ID matches above<br />
                ✅ Never send funds to unverified users<br />
                ✅ Report imposters to our mods
              </p>
            </div>
            <div className={styles.note}>
              If someone claims to be staff, always confirm their identity through the official server first.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
