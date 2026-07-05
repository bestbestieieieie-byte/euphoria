import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: "Euphoria's Art Corner",
  description:
    'A cozy 20k member art server for sharing sketches, commissions, and cute aesthetics.',
  keywords: ['Discord', 'Art', 'Community', 'Euphoria', "Euphoria's Art Corner"],
  authors: [{ name: 'Euphoria Team' }],

  themeColor: '#ec4899', // Pink embed color hint

  openGraph: {
    title: "Euphoria's Art Corner",
    description:
      'Join a safe, kawaii-styled Discord home for artists, commissions, and inspiration.',
    type: 'website',
  },

  other: {
    'theme-color': '#ec4899', // Extra compatibility for Discord
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
