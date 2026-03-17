import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { PersonCard } from '@/components/PersonCard';
import { motion } from 'framer-motion';
import { usePeople } from '@/lib/queries';

export default function PeoplePage() {
  const [search, setSearch] = useState('');
  const { data: people = [], isLoading } = usePeople();

  const filtered = useMemo(() => {
    if (!search) return people;
    const q = search.toLowerCase();
    return people.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }, [search, people]);

  return (
    <div className="pb-24 md:pb-12">
      <section className="px-6 py-[8vh] text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
          className="font-syne text-4xl font-extrabold tracking-[-0.04em] text-foreground md:text-5xl"
        >
          Connect with <span className="text-primary">Nomads</span>
        </motion.h1>
        <p className="mx-auto mt-3 max-w-md font-dm text-base text-muted-foreground">
          {people.length}+ nomads across {new Set(people.map(p => p.location)).size} cities. Find your next collaborator.
        </p>

        <div className="mx-auto mt-6 max-w-md">
          <div className="flex items-center gap-3 rounded-[20px] border border-border bg-card px-5 py-3 shadow-card focus-within:ring-2 focus-within:ring-primary/20">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, skill, or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent font-dm text-sm text-foreground placeholder:text-muted-foreground outline-none"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-56 animate-pulse rounded-4xl bg-secondary" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="py-20 text-center font-dm text-muted-foreground">No nomads found matching your search.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((person, i) => (
              <PersonCard key={person.id} person={person} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
