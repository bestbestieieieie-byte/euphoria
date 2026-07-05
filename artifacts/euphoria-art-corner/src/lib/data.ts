import { BarChart3, ShieldCheck, Bot, Radio } from 'lucide-react';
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
    icon: BarChart3,
    title: 'Real-Time Trade Signals',
    description:
      'Institutional-grade alerts with entry, stop-loss, and target delivered instantly by top analysts across forex, crypto, and stocks.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified & Safe Community',
    description:
      'Confirm the official server ID and owner IDs before you follow any signal. Stay safe — never send funds to unverified users.',
  },
  {
    icon: Bot,
    title: 'Algo Bot Alerts',
    description:
      'Proprietary bots scanning whale wallets, order flow, and momentum 24/7 so you never miss a high-probability setup.',
  },
  {
    icon: Radio,
    title: 'Live Voice Trading',
    description:
      'Join analysts every morning on live voice. Watch the charts, hear the logic, and take trades alongside the community.',
  },
];

export const statsData: StatItem[] = [
  {
    icon: ShieldCheck,
    value: 'Verify First',
    label: 'Check server + owner IDs',
    description: 'Always confirm the server ID and owner IDs before following any signal or sending funds.',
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
