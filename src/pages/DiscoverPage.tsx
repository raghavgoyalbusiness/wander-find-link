import { useMemo } from 'react';
import { Search, Globe, Users, MapPin, Share2 } from 'lucide-react';
import { CommunityCard } from '@/components/CommunityCard';
import { FilterChips } from '@/components/FilterChips';
import { Category, Platform } from '@/lib/types';
import { motion } from 'framer-motion';
import { useCommunities } from '@/lib/queries';
import { useSearchParams } from 'react-router-dom';

export default function DiscoverPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const category = (searchParams.get('category') as Category | 'All') || 'All';
  const platform = (searchParams.get('platform') as Platform | 'All') || 'All';
  const { data: communities = [], isLoading } = useCommunities();

  const updateParam = (key: string, value: string) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (!value || value === 'All') next.delete(key);
      else next.set(key, value);
      return next;
    }, { replace: true });
  };

  const filtered = useMemo(() => {
    return communities.filter((c) => {
      const matchesSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.location.toLowerCase().includes(search.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = category === 'All' || c.category === category;
      const matchesPlatform = platform === 'All' || (
        (platform === 'LinkedIn' && c.linkedin_url) ||
        (platform === 'Instagram' && c.instagram_url) ||
        (platform === 'Facebook' && c.facebook_url) ||
        (platform === 'TikTok' && c.tiktok_url)
      );
      return matchesSearch && matchesCategory && matchesPlatform;
    });
  }, [search, category, platform, communities]);

  const totalMembers = communities.reduce((sum, c) => sum + c.member_count, 0);
  const totalCountries = new Set(communities.map((c) => c.country)).size;

  return (
    <div className="pb-24 md:pb-12">
      {/* Hero */}
      <section className="px-6 py-[12vh] text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="mx-auto max-w-3xl text-balance font-syne text-5xl font-extrabold tracking-[-0.04em] text-foreground md:text-6xl"
        >
          Find Your Tribe{' '}
          <span className="text-primary">Anywhere</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: [0.2, 0, 0, 1] }}
          className="mx-auto mt-5 max-w-xl font-dm text-lg leading-relaxed text-muted-foreground"
        >
          {communities.length}+ communities curated for the modern worker. From Canggu to Mexico City.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5, ease: [0.2, 0, 0, 1] }}
          className="mx-auto mt-8 max-w-xl"
        >
          <div className="flex items-center gap-3 rounded-[20px] border border-border bg-card px-5 py-3 shadow-card focus-within:ring-2 focus-within:ring-primary/20">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search communities, cities, or topics..."
              value={search}
              onChange={(e) => updateParam('search', e.target.value)}
              className="flex-1 bg-transparent font-dm text-sm text-foreground placeholder:text-muted-foreground outline-none"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="mx-auto mb-10 grid max-w-4xl grid-cols-2 gap-4 px-6 md:grid-cols-4">
        {[
          { icon: Globe, label: 'Communities', value: communities.length },
          { icon: MapPin, label: 'Countries', value: totalCountries },
          { icon: Users, label: 'Members', value: totalMembers.toLocaleString() },
          { icon: Share2, label: 'Platforms', value: 4 },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 rounded-3xl border border-border bg-card p-5 shadow-card">
            <stat.icon className="mb-1 h-5 w-5 text-primary" />
            <span className="font-syne text-2xl font-extrabold text-foreground">{stat.value}</span>
            <span className="font-dm text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Filters */}
      <section className="mx-auto mb-10 max-w-7xl px-6">
        <FilterChips
          activeCategory={category}
          activePlatform={platform}
          onCategoryChange={(c) => updateParam('category', c)}
          onPlatformChange={(p) => updateParam('platform', p)}
        />
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-6">
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="h-72 animate-pulse rounded-4xl bg-secondary" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="py-20 text-center font-dm text-muted-foreground">No communities found. Try adjusting your filters.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((community, i) => (
              <CommunityCard key={community.id} community={community} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
