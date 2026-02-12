'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Play } from 'lucide-react';
import { Anime } from '@/types';

interface AnimeCardProps {
  anime: Anime;
  index?: number;
}

export default function AnimeCard({ anime, index = 0 }: AnimeCardProps) {
  return (
    <Link href={`/anime/${anime.id}`} className="group block relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -5 }}
        className="flex flex-col gap-2"
      >
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800 anime-card-shadow">
          <Image
            src={anime.coverImage.extraLarge || anime.coverImage.large}
            alt={anime.title.userPreferred}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
            <div className="w-12 h-12 rounded-full premium-gradient flex items-center justify-center shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-75">
              <Play className="text-white fill-current w-6 h-6 ml-1" />
            </div>
          </div>

          {anime.averageScore && (
            <div className="absolute top-2 right-2 glass px-2 py-1 rounded-md flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-current" />
              <span className="text-[10px] font-bold text-white">{anime.averageScore / 10}</span>
            </div>
          )}

          {anime.format && (
            <div className="absolute bottom-2 left-2 bg-sky-500 px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-wider">
              {anime.format}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1 px-1">
          <h3 className="text-sm font-semibold text-white line-clamp-1 group-hover:text-sky-400 transition-colors">
            {anime.title.userPreferred}
          </h3>
          <p className="text-[11px] text-slate-400">
            {anime.status === 'RELEASING' ? `Ep ${anime.nextAiringEpisode?.episode ? anime.nextAiringEpisode.episode - 1 : anime.episodes || '?'}` : `${anime.episodes || '?'} Episodes`}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
