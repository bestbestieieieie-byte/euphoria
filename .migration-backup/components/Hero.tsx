'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ShieldCheck } from 'lucide-react';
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
      } catch (error) {
        console.error('Discord fetch error:', error);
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
      <div className={styles.heroBackground}>
        <div className={styles.grid} />
        <div className={styles.glow} />
      </div>

      <div className={styles.heroContent}>
        <div className={styles.heroLogo}>
          <img src="/assets/logo.png" alt={`${serverInfo.name} Logo`} />
        </div>

        <h1 className={styles.heroTitle}>
          Welcome to{' '}
          <span className="gradient-text">Euphoria&apos;s Art Corner</span>
        </h1>

        <p className={styles.heroSubtitle}>
          <span className="gradient-text">{serverInfo.name}</span> is a cozy 20k member art server for sharing
          sketches, commissions, and cute vibes with other creatives.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className={styles.discordInviteCard}
        >
          {loading ? (
            <div className={styles.cardLoading}>Loading…</div>
          ) : (
            <div className={styles.inviteInner}>
              <div className={styles.inviteIconContainer}>
                {discordData?.icon ? (
                  <img src={discordData.icon} alt="Server Icon" className={styles.inviteIcon} />
                ) : (
                  <div className={styles.fallbackIcon}>
                    <ShieldCheck size={22} />
                  </div>
                )}
              </div>

              <div className={styles.inviteInfo}>
                <div className={styles.inviteName}>{discordData?.name}</div>
                <div className={styles.inviteStats}>
                  <span className={styles.onlineDot} />
                  {discordData?.online.toLocaleString()} Online
                  <span className={styles.statsSeparator}> • </span>
                  {discordData?.members.toLocaleString()} Members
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

        <div className={styles.heroActions}>
          <Button
            as="a"
            href={serverInfo.inviteLink}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
          >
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

        <p className={styles.disclaimer}>
          Always verify server & user IDs before commissions or sales. Stay safe and support artists fairly.
        </p>
      </div>

      <button className={styles.scrollIndicator} onClick={handleScroll} aria-label="Scroll">
        <ChevronDown size={26} />
      </button>
    </section>
  );
};
