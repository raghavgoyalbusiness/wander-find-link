import { motion } from 'framer-motion';
import { Community } from '@/lib/types';
import { PlatformButton } from './PlatformButton';
import { Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CommunityCardProps {
  community: Community;
  index?: number;
}

const activityColor = {
  High: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  Medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  Low: 'bg-muted text-muted-foreground',
};

export function CommunityCard({ community, index = 0 }: CommunityCardProps) {
  const platforms = [
    community.linkedin_url && { platform: 'LinkedIn' as const, url: community.linkedin_url },
    community.instagram_url && { platform: 'Instagram' as const, url: community.instagram_url },
    community.facebook_url && { platform: 'Facebook' as const, url: community.facebook_url },
    community.tiktok_url && { platform: 'TikTok' as const, url: community.tiktok_url },
  ].filter(Boolean) as { platform: 'LinkedIn' | 'Instagram' | 'Facebook' | 'TikTok'; url: string }[];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.2, 0, 0, 1] }}
      whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.25, ease: [0.2, 0, 0, 1] } }}
      whileTap={{ scale: 0.98 }}
      className="group rounded-4xl border border-border bg-card p-8 shadow-card transition-[box-shadow,border-color] duration-300 hover:shadow-card-hover hover:border-primary/20 cursor-pointer"
    >
      {/* Top: Location */}
      <div className="mb-3 flex items-center gap-2">
        <span className="text-lg">{community.flag}</span>
        <span className="font-dm text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
          {community.location}
        </span>
      </div>

      {/* Title */}
      <Link to={`/community/${community.id}`}>
        <h3 className="mb-2 text-xl font-extrabold leading-tight text-foreground group-hover:text-primary transition-colors duration-200">
          {community.name}
        </h3>
      </Link>

      {/* Category + Activity */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-primary/10 px-3 py-1 font-dm text-xs font-semibold text-primary">
          {community.category}
        </span>
        <span className={`rounded-full px-3 py-1 font-dm text-xs font-semibold ${activityColor[community.activity_level]}`}>
          <Zap className="mr-1 inline h-3 w-3" />
          {community.activity_level}
        </span>
      </div>

      {/* Description */}
      <p className="mb-4 line-clamp-3 font-dm text-sm leading-relaxed text-muted-foreground">
        {community.description}
      </p>

      {/* Tags */}
      <div className="mb-5 flex flex-wrap gap-2">
        {community.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-border px-3 py-1 font-dm text-[11px] font-medium text-muted-foreground">
            {tag}
          </span>
        ))}
      </div>

      {/* Bottom: Members + Platforms */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Users className="h-4 w-4" />
          <span className="font-dm text-sm font-medium">{community.member_count.toLocaleString()}</span>
        </div>
        <div className="flex gap-2">
          {platforms.map((p) => (
            <PlatformButton key={p.platform} platform={p.platform} url={p.url} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
