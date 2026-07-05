import {
  Activity,
  BarChart2,
  Globe,
  Headphones,
  LineChart,
  ShieldCheck,
  TrendingUp,
  Zap,
  Crosshair,
  Briefcase
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const serverInfo = {
  name: "Trading Empire",
  tagline: "The #1 Trading Community on Discord",
  inviteLink: "https://discord.gg/tradingempire",
  id: "1234567890123456789"
};

export const statsData = [
  { label: "Active Traders", value: "45K+", icon: Activity },
  { label: "Daily Signals", value: "120+", icon: Zap },
  { label: "Success Rate", value: "84%", icon: Crosshair },
  { label: "Total Volume", value: "$2.4B", icon: BarChart2 }
];

export const featuresData = [
  {
    icon: Zap,
    title: "Real-Time Signals",
    description: "Institutional-grade trading signals delivered instantly by top-tier analysts. Actionable setups with entry, targets, and stop-loss."
  },
  {
    icon: Headphones,
    title: "Live Voice Trading",
    description: "Trade alongside experts on live voice every morning from the opening bell. Watch screens, hear the logic, take the trades."
  },
  {
    icon: Activity,
    title: "Algorithmic Bots",
    description: "Proprietary market scanning bots tracking momentum, whale wallets, and order flow 24/7. Never miss a setup."
  },
  {
    icon: Briefcase,
    title: "Premium Education",
    description: "A comprehensive library of trading strategies, technical analysis, and risk management. Learn to fish, don't just eat."
  }
];

export const pricingData = [
  {
    tier: "Basic Access",
    price: "Free",
    features: [
      "Public Trading Chat",
      "Weekly Watchlists",
      "Community Support",
      "Basic Educational Resources"
    ],
    isPopular: false,
  },
  {
    tier: "Empire Elite",
    price: "$99/mo",
    features: [
      "All Basic Features",
      "Real-Time Trade Alerts",
      "Live Morning Voice Sessions",
      "Proprietary Bot Access",
      "1-on-1 Mentorship",
      "Advanced Order Flow Data"
    ],
    isPopular: true,
  }
];

export const testimonialsData = [
  {
    name: "Alex_Trades",
    role: "Crypto Trader",
    content: "Since joining Trading Empire, my win rate skyrocketed. The live trading floor is incomparable to any other server. It's like having a team of analysts working for you.",
  },
  {
    name: "Marcus_FX",
    role: "Forex Specialist",
    content: "The institutional order flow bots alone are worth 10x the subscription. This isn't a group, it's an edge. If you're serious, you need to be here.",
  },
  {
    name: "Sarah_W",
    role: "Options Trader",
    content: "Professional, serious, and incredibly profitable. Trading Empire filtered out the noise so I could focus on real setups. Changed my entire career.",
  }
];