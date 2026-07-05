import { ShieldCheck, Scale, BadgeCheck, ArrowLeftRight, Users } from 'lucide-react';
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
  role: string; // Added role field
}

export const featuresData: FeatureItem[] = [
  {
    icon: Scale,
    title: 'Supportive Art Feedback',
    description:
      'Kind, constructive critique channels to help you grow your style and confidence at your own pace.',
  },
  {
    icon: BadgeCheck,
    title: 'Verified Owners & Safety',
    description:
      'Simple verification flow and official IDs so you always know you are in the real Euphoria art server.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Commissions & Art Trades',
    description:
      'Spaces for commissions, YCHs, and trades, all with clear rules so everyone feels protected.',
  },
  {
    icon: ShieldCheck,
    title: 'Cozy, Moderated Vibes',
    description:
      'Soft, aesthetic channels and active moderation to keep the atmosphere comfy, inclusive, and drama-free.',
  },
];

export const statsData: StatItem[] = [
  {
    icon: ShieldCheck,
    value: 'Safe Commissions',
    label: 'Verify server + owner IDs',
    description: 'Use the IDs below before booking commissions or trades with anyone.',
  },
  {
    icon: Users,
    value: '20,000+ artists',
    label: 'Euphoria community',
    description: 'A cozy Discord home for sharing art, feedback, and commissions.',
  },
];

export const ownersData: OwnerData[] = [
  {
    displayName: 'Freya',
    username: 'b3gg4r',
    userId: '596582397873618945',
    image: '/assets/owner1.png',
    role: 'Owner',
  },
  {
    displayName: 'Mikayla',
    username: 'vare.me',
    userId: '1304855960598351932',
    image: '/assets/owner2.png',
    role: 'Owner',
  },
];

export const serverInfo = {
  name: 'euphoria',
  id: '1370390022171267214',
  inviteLink: 'https://discord.gg/cutey',
};
