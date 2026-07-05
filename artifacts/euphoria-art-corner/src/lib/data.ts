import { TrendingUp, ShieldCheck, Zap, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface StatItem {
  icon: LucideIcon;
  value: string;
  label: string;
  description?: string;
}

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface OwnerData {
  displayName: string;
  username: string;
  userId: string;
  image: string;
  role: string;
}

export const featuresData: FeatureItem[] = [
  {
    icon: TrendingUp,
    title: 'Real-Time Trade Signals',
    description:
      'Institutional-grade alerts with entry, stop-loss, and target delivered instantly by top analysts across all markets.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Owners & Safety',
    description:
      'Confirm the official server ID and owner IDs before you follow any signal or send any money. Stay safe.',
  },
  {
    icon: Zap,
    title: 'Algo Bot Alerts',
    description:
      'Proprietary bots scanning whale wallets, order flow, and momentum 24/7 so you never miss a setup.',
  },
  {
    icon: Users,
    title: 'Live Voice Trading',
    description:
      'Join analysts every morning on live voice. Watch the screens, hear the logic, and take the trades together.',
  },
];

export const statsData: StatItem[] = [
  {
    icon: ShieldCheck,
    value: 'Verify First',
    label: 'Check server + owner IDs',
    description: 'Always confirm the server ID and owner IDs before following any signal or sending funds.',
  },
  {
    icon: Users,
    value: '45,000+ traders',
    label: 'Trading Empire community',
    description: 'A serious Discord community for signals, live sessions, and profitable trading.',
  },
];

export const ownersData: OwnerData[] = [
  {
    displayName: 'Empire Lead',
    username: 'empirelead',
    userId: '596582397873618945',
    image: '/assets/trading-logo-optimized.gif',
    role: 'Owner',
  },
  {
    displayName: 'Head Analyst',
    username: 'headanalyst',
    userId: '1304855960598351932',
    image: '/assets/trading-logo-optimized.gif',
    role: 'Lead Analyst',
  },
];

export const serverInfo = {
  name: 'Trading Empire',
  id: '1370390022171267214',
  inviteLink: 'https://discord.gg/tradingempire',
};
