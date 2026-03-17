import { useParams, Link } from 'react-router-dom';
import { PlatformButton } from '@/components/PlatformButton';
import { PersonCard } from '@/components/PersonCard';
import { ArrowLeft, Users, Zap, Bookmark, BookmarkCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCommunities, usePeople, useSavedCommunities, useToggleSave } from '@/lib/queries';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

export default function CommunityDetailPage() {
  const { id } = useParams();
  const { data: communities = [] } = useCommunities();
  const { data: people = [] } = usePeople();
  const { data: savedSet } = useSavedCommunities();
  const toggleSave = useToggleSave();
  const { user } = useAuth();
  const { toast } = useToast();

  const community = communities.find((c) => c.id === id);

  if (!community) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-dm text-muted-foreground">Community not found.</p>
      </div>
    );
  }

  const isSaved = savedSet?.has(community.id) ?? false;
  const cityName = community.location.split(',')[0].trim();
  const relatedPeople = people.filter((p) => p.location.toLowerCase().includes(cityName.toLowerCase())).slice(0, 4);

  const platforms = [
    community.linkedin_url && { platform: 'LinkedIn' as const, url: community.linkedin_url },
    community.instagram_url && { platform: 'Instagram' as const, url: community.instagram_url },
    community.facebook_url && { platform: 'Facebook' as const, url: community.facebook_url },
    community.tiktok_url && { platform: 'TikTok' as const, url: community.tiktok_url },
  ].filter(Boolean) as { platform: 'LinkedIn' | 'Instagram' | 'Facebook' | 'TikTok'; url: string }[];

  const handleSave = () => {
    if (!user) {
      toast({ title: 'Sign in required', description: 'Please sign in to save communities.', variant: 'destructive' });
      return;
    }
    toggleSave.mutate({ communityId: community.id, isSaved });
  };

  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-8 md:pb-12">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 font-dm text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Discover
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
      >
        <div className="mb-4 flex items-center gap-2">
          <span className="text-2xl">{community.flag}</span>
          <span className="font-dm text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
            {community.location}
          </span>
        </div>

        <h1 className="mb-4 font-syne text-4xl font-extrabold tracking-[-0.04em] text-foreground md:text-5xl">
          {community.name}
        </h1>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-primary/10 px-4 py-1.5 font-dm text-sm font-semibold text-primary">
            {community.category}
          </span>
          <span className="flex items-center gap-1.5 font-dm text-sm text-muted-foreground">
            <Users className="h-4 w-4" /> {community.member_count.toLocaleString()} members
          </span>
          <span className="flex items-center gap-1.5 font-dm text-sm text-muted-foreground">
            <Zap className="h-4 w-4" /> {community.activity_level} activity
          </span>
        </div>

        <div className="mb-8 rounded-3xl border border-border bg-card p-8 shadow-card">
          <p className="font-dm text-base leading-relaxed text-foreground">
            {community.description}
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {community.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-border px-4 py-1.5 font-dm text-sm font-medium text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>

        <div className="mb-8">
          <h2 className="mb-4 font-syne text-xl font-extrabold text-foreground">Find them on</h2>
          <div className="flex gap-3">
            {platforms.map((p) => (
              <PlatformButton key={p.platform} platform={p.platform} url={p.url} />
            ))}
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSave}
          disabled={toggleSave.isPending}
          className={`mb-12 flex w-full items-center justify-center gap-2 rounded-[20px] border py-4 font-dm text-sm font-semibold shadow-card transition-colors ${
            isSaved
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border bg-card text-foreground hover:bg-secondary'
          }`}
        >
          {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
          {isSaved ? 'Saved' : 'Save Community'}
        </motion.button>

        {relatedPeople.length > 0 && (
          <div>
            <h2 className="mb-6 font-syne text-xl font-extrabold text-foreground">Nomads in {cityName}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedPeople.map((person, i) => (
                <PersonCard key={person.id} person={person} index={i} />
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
