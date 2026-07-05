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
      <div className={styles.heroBackground}>
        <div className={styles.grid} />
        <div className={styles.glow} />
      </div>

      <div className={styles.heroContent}>
        <div className={styles.heroLogo}>
          <img src="/assets/trading-logo-optimized.gif" alt={`${serverInfo.name} Logo`} />
        </div>

        <h1 className={styles.heroTitle}>
          Welcome to{' '}
          <span className="gradient-text">{serverInfo.name}</span>
        </h1>

        <p className={styles.heroSubtitle}>
          <span className="gradient-text">{serverInfo.name}</span> is a 45,000+ member trading server
          for real-time signals, live voice sessions, and algorithmic edge.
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
                  <img src="/assets/trading-logo-optimized.gif" alt="Server Icon" className={styles.inviteIcon} />
                )}
              </div>

              <div className={styles.inviteInfo}>
                <div className={styles.inviteName}>{discordData?.name || serverInfo.name}</div>
                <div className={styles.inviteStats}>
                  <span className={styles.onlineDot} />
                  {discordData?.online ? `${discordData.online.toLocaleString()} Online` : 'Trading Empire'}
                  <span className={styles.statsSeparator}> • </span>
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

        <div className={styles.heroActions}>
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
        </div>

        <p className={styles.disclaimer}>
          Always verify the server ID and owner IDs before following signals or sending funds. Stay safe.
        </p>
      </div>

      <button className={styles.scrollIndicator} onClick={handleScroll} aria-label="Scroll">
        <ChevronDown size={26} />
      </button>
    </section>
  );
};
