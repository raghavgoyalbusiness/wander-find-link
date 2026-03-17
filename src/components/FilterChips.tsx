import { motion } from 'framer-motion';
import { Category, Platform } from '@/lib/types';

const categories: Category[] = ['Entrepreneurs', 'Tech', 'Design', 'Marketing', 'Finance', 'Creators', 'Wellness'];
const platforms: Platform[] = ['LinkedIn', 'Instagram', 'Facebook', 'TikTok'];

interface FilterChipsProps {
  activeCategory: Category | 'All';
  activePlatform: Platform | 'All';
  onCategoryChange: (c: Category | 'All') => void;
  onPlatformChange: (p: Platform | 'All') => void;
}

export function FilterChips({ activeCategory, activePlatform, onCategoryChange, onPlatformChange }: FilterChipsProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Chip active={activeCategory === 'All'} onClick={() => onCategoryChange('All')}>All</Chip>
        {categories.map((c) => (
          <Chip key={c} active={activeCategory === c} onClick={() => onCategoryChange(c)}>{c}</Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Chip active={activePlatform === 'All'} onClick={() => onPlatformChange('All')} variant="platform">All Platforms</Chip>
        {platforms.map((p) => (
          <Chip key={p} active={activePlatform === p} onClick={() => onPlatformChange(p)} variant="platform">{p}</Chip>
        ))}
      </div>
    </div>
  );
}

function Chip({ children, active, onClick, variant }: { children: React.ReactNode; active: boolean; onClick: () => void; variant?: 'platform' }) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`rounded-full px-4 py-2 font-dm text-sm font-semibold transition-colors duration-200 ${
        active
          ? 'bg-primary text-primary-foreground'
          : variant === 'platform'
            ? 'border border-border bg-card text-foreground hover:bg-secondary'
            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
      }`}
    >
      {children}
    </motion.button>
  );
}
