'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from './Button';
import { serverInfo } from '@/lib/data';
import styles from './Hero.module.css';

interface DiscordData {
  name: string;
  members: number;
  online: number;
  icon: string | null;
}

const getInviteCode = (inviteLink: string) => {
  try {
    const url = new URL(inviteLink);
    return url.pathname.replace('/', '');
  } catch {
    const parts = inviteLink.split('/');
    return parts[parts.length - 1];
  }
};

export const Hero: React.FC = () => {
  const [discordData, setDiscordData] = useState<DiscordData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiscordData = async () => {
      try {
        const code = getInviteCode(serverInfo.inviteLink);
        const res = await fetch(`https://discord.com/api/v9/invites/${code}?with_counts=true`);
        if (!res.ok) throw new Error('Fetch failed');
        const data = await res.json();
        setDiscordData({
          name: data.guild?.name || serverInfo.name,
          members: data.approximate_member_count || 0,
          online: data.approximate_presence_count || 0,
          icon: data.guild?.icon
            ? `https://cdn.discordapp.com/icons/${data.guild.id}/${data.guild.icon}.png?size=128`
            : null,
        });
      } catch {
        setDiscordData({ name: serverInfo.name, members: 0, online: 0, icon: null });
      } finally {
        setLoading(false);
      }
    };
    fetchDiscordData();
  }, []);

  const handleScroll = () => {
    document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      {/* Starfield + glow layers */}
      <div className={styles.heroBackground}>
        <div className={styles.stars1} />
        <div className={styles.stars2} />
        <div className={styles.stars3} />
        <div className={styles.glow} />
        <div className={styles.vignette} />
      </div>

      <div className={styles.heroContent}>
        {/* Badge pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={styles.heroBadge}
        >
          <span className="live-badge">
            <span className="dot" />
            Live Trading Signals
          </span>
        </motion.div>

        {/* Floating logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className={styles.heroLogo}
        >
          <img src="/assets/trading-logo-optimized.gif" alt={`${serverInfo.name} Logo`} />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className={styles.heroTitle}
        >
          Welcome to{' '}
          <span className="gradient-text">{serverInfo.name}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={styles.heroSubtitle}
        >
          A 45,000+ member Discord server built for traders — real-time signals,
          algo bots, live voice sessions, and a verified community.
        </motion.p>

        {/* Discord invite card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className={styles.discordInviteCard}
        >
          {loading ? (
            <div className={styles.cardLoading}>Loading…</div>
          ) : (
            <div className={styles.inviteInner}>
              <div className={styles.inviteIconContainer}>
                <img
                  src={discordData?.icon ?? '/assets/trading-logo-optimized.gif'}
                  alt="Server Icon"
                  className={styles.inviteIcon}
                />
              </div>
              <div className={styles.inviteInfo}>
                <div className={styles.inviteName}>{discordData?.name || serverInfo.name}</div>
                <div className={styles.inviteStats}>
                  <span className={styles.onlineDot} />
                  {discordData?.online ? `${discordData.online.toLocaleString()} Online` : 'Active now'}
                  <span className={styles.statsSeparator}> · </span>
                  {discordData?.members ? `${discordData.members.toLocaleString()} Members` : '45,000+ Members'}
                </div>
              </div>
              <Button
                as="a"
                href={serverInfo.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                size="md"
                className={styles.inviteJoinBtn}
              >
                Join
              </Button>
            </div>
          )}
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.54 }}
          className={styles.heroActions}
        >
          <Button
            as="a"
            href={serverInfo.inviteLink}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
          >
            Join Trading Empire
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => document.querySelector('#stats')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Verify Server ID
          </Button>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.68 }}
          className={styles.disclaimer}
        >
          Always verify the server ID and owner IDs before following signals or sending funds. Stay safe.
        </motion.p>
      </div>

      <button className={styles.scrollIndicator} onClick={handleScroll} aria-label="Scroll down">
        <ChevronDown size={20} />
      </button>
    </section>
  );
};
