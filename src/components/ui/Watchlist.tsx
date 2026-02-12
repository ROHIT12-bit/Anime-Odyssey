'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Watchlist() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await fetch('/api/favorites');
        const data = await res.json();
        if (Array.isArray(data)) {
          setFavorites(data);
        } else {
          setFavorites([]);
        }
      } catch (error) {
        console.error('Failed to fetch favorites', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  if (loading) return null;
  if (favorites.length === 0) return null;

  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 premium-gradient rounded-full" />
          <h2 className="text-3xl font-black text-white tracking-tight">Your Watchlist</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {favorites.map((anime: any, index: number) => (
          <motion.div
            key={anime.animeId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link href={`/anime/${anime.animeId}`} className="group relative block aspect-[2/3] rounded-2xl overflow-hidden bg-slate-900 border border-white/5 shadow-2xl">
              <img
                src={anime.image}
                alt={anime.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-[10px] font-bold text-white">{anime.rating}%</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <div className="text-[10px] font-bold text-sky-400 uppercase tracking-widest mb-1">{anime.type}</div>
                <h3 className="text-sm font-bold text-white line-clamp-2 leading-tight mb-3">
                  {anime.title}
                </h3>
                <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 group-hover:text-white transition-colors">
                  <PlayCircle className="w-4 h-4" />
                  <span>WATCH NOW</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
