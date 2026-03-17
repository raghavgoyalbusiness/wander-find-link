import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCities, useCommunities } from '@/lib/queries';

export default function MapPage() {
  const { data: cities = [], isLoading: citiesLoading } = useCities();
  const { data: communities = [] } = useCommunities();

  const sortedCities = [...cities].sort((a, b) => b.community_count - a.community_count);

  return (
    <div className="pb-24 md:pb-12">
      <section className="px-6 py-[8vh] text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
          className="font-syne text-4xl font-extrabold tracking-[-0.04em] text-foreground md:text-5xl"
        >
          Nomad <span className="text-primary">Hotspots</span>
        </motion.h1>
        <p className="mx-auto mt-3 max-w-md font-dm text-base text-muted-foreground">
          {cities.length} cities. {communities.length} communities. One global network.
        </p>
      </section>

      {/* World Map Visual */}
      <section className="mx-auto mb-12 max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-4xl border border-border bg-card p-8 shadow-card" style={{ aspectRatio: '2/1' }}>
          <svg viewBox="0 0 1000 500" className="absolute inset-0 h-full w-full opacity-[0.07]" fill="currentColor">
            <ellipse cx="500" cy="250" rx="480" ry="230" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M150,120 Q200,100 250,130 Q280,150 260,180 Q240,210 200,200 Q160,190 150,160 Z" />
            <path d="M220,230 Q240,220 260,240 Q270,280 250,310 Q230,320 220,300 Q210,270 220,230 Z" />
            <path d="M420,100 Q480,80 540,100 Q560,130 540,160 Q520,180 480,170 Q440,160 420,130 Z" />
            <path d="M440,170 Q520,160 580,200 Q600,250 560,300 Q520,330 480,310 Q440,280 420,230 Q430,190 440,170 Z" />
            <path d="M580,80 Q680,60 780,100 Q820,150 780,200 Q740,230 680,220 Q620,200 600,150 Q580,120 580,80 Z" />
            <path d="M760,280 Q800,260 840,290 Q850,320 820,340 Q790,340 770,320 Q760,300 760,280 Z" />
          </svg>

          {cities.map((city) => {
            const x = ((city.longitude + 180) / 360) * 100;
            const y = ((90 - city.latitude) / 180) * 100;
            const memberCount = communities.filter(c => c.location.includes(city.name)).reduce((sum, c) => sum + c.member_count, 0);

            return (
              <Link
                key={city.id}
                to={`/?search=${encodeURIComponent(city.name)}`}
                className="group absolute"
                style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <motion.div whileHover={{ scale: 1.3 }} className="relative">
                  <div className="h-4 w-4 rounded-full bg-primary shadow-lg ring-4 ring-primary/20" />
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-foreground px-3 py-1.5 font-dm text-xs font-semibold text-background opacity-0 transition-opacity group-hover:opacity-100">
                    {city.flag} {city.name} · {memberCount.toLocaleString()}
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* City Rankings */}
      <section className="mx-auto max-w-3xl px-6">
        <h2 className="mb-6 font-syne text-2xl font-extrabold text-foreground">Top Cities</h2>
        {citiesLoading ? (
          <div className="space-y-3">
            {[1,2,3].map(i => <div key={i} className="h-20 animate-pulse rounded-3xl bg-secondary" />)}
          </div>
        ) : (
          <div className="space-y-3">
            {sortedCities.map((city, i) => {
              const memberCount = communities.filter(c => c.location.includes(city.name)).reduce((sum, c) => sum + c.member_count, 0);
              return (
                <motion.div
                  key={city.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4, ease: [0.2, 0, 0, 1] }}
                >
                  <Link
                    to={`/?search=${encodeURIComponent(city.name)}`}
                    className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-syne text-sm font-extrabold text-primary">
                      {i + 1}
                    </span>
                    <span className="text-2xl">{city.flag}</span>
                    <div className="flex-1">
                      <p className="font-syne text-base font-extrabold text-foreground">{city.name}</p>
                      <p className="font-dm text-xs text-muted-foreground">{city.country}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-syne text-lg font-extrabold text-foreground">{city.community_count}</p>
                      <p className="font-dm text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">communities</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span className="font-dm text-sm">{memberCount.toLocaleString()}</span>
                      </div>
                      <p className="font-dm text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">members</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
