import { Linkedin, Instagram, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';
import { Platform } from '@/lib/types';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48v-7.15a8.16 8.16 0 005.58 2.18v-3.44a4.85 4.85 0 01-1-.19z" />
  </svg>
);

export function getPlatformIcon(platform: Platform) {
  switch (platform) {
    case 'LinkedIn': return Linkedin;
    case 'Instagram': return Instagram;
    case 'Facebook': return Facebook;
    case 'TikTok': return TikTokIcon;
  }
}

interface PlatformButtonProps {
  platform: Platform;
  url: string;
}

export function PlatformButton({ platform, url }: PlatformButtonProps) {
  const Icon = getPlatformIcon(platform);

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground hover:border-primary"
      title={platform}
    >
      <Icon className="h-4 w-4" />
    </motion.a>
  );
}
