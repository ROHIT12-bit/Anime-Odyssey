'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface FavoriteButtonProps {
  anime: {
    id: string;
    title: string;
    image: string;
    type: string;
    rating: number;
  };
}

export default function FavoriteButton({ anime }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkFavorite = async () => {
      try {
        const res = await fetch('/api/favorites');
        const favorites = await res.json();
        if (Array.isArray(favorites)) {
          const found = favorites.some((f: any) => f.animeId === anime.id.toString());
          setIsFavorite(found);
        }
      } catch (error) {
        console.error('Failed to check favorites', error);
      } finally {
        setLoading(false);
      }
    };
    checkFavorite();
  }, [anime.id]);

  const toggleFavorite = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          animeId: anime.id.toString(),
          title: anime.title,
          image: anime.image,
          type: anime.type,
          rating: anime.rating,
          action: isFavorite ? 'delete' : 'add',
        }),
      });

      if (res.ok) {
        setIsFavorite(!isFavorite);
      }
    } catch (error) {
      console.error('Failed to toggle favorite', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleFavorite}
      disabled={loading}
      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
        isFavorite
          ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20'
          : 'bg-white/10 text-white hover:bg-white/20'
      } disabled:opacity-50`}
    >
      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
      {isFavorite ? 'In Watchlist' : 'Add to Watchlist'}
    </motion.button>
  );
}
