import { motion } from 'framer-motion';
import { Person } from '@/lib/types';
import { getPlatformIcon } from './PlatformButton';
import { ExternalLink } from 'lucide-react';

interface PersonCardProps {
  person: Person;
  index?: number;
}

export function PersonCard({ person, index = 0 }: PersonCardProps) {
  const Icon = getPlatformIcon(person.primary_platform);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4, ease: [0.2, 0, 0, 1] }}
      className="rounded-4xl border border-border bg-card p-6 shadow-card"
    >
      <div className="mb-4 flex items-center gap-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-full font-syne text-sm font-extrabold text-primary-foreground"
          style={{ backgroundColor: person.avatar_color }}
        >
          {person.avatar_initials}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-syne text-base font-extrabold text-foreground">{person.name}</h3>
          <p className="truncate font-dm text-sm text-muted-foreground">{person.role}</p>
        </div>
      </div>

      <p className="mb-3 font-dm text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
        📍 {person.location}
      </p>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {person.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-border px-2.5 py-0.5 font-dm text-[11px] font-medium text-muted-foreground">
            {tag}
          </span>
        ))}
      </div>

      <motion.a
        href={person.profile_url}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={{ scale: 0.97 }}
        className="flex w-full items-center justify-center gap-2 rounded-[20px] bg-primary py-3 font-dm text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Icon className="h-4 w-4" />
        Connect on {person.primary_platform}
        <ExternalLink className="h-3 w-3" />
      </motion.a>
    </motion.div>
  );
}
