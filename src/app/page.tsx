import { getTrending, getPopular, getTopRated, searchAnime, findAnimeIdByTitle } from '@/lib/anilist';
import { getLatestReleases } from '@/lib/rss';
import AnimeCard from '@/components/ui/AnimeCard';
import Watchlist from '@/components/ui/Watchlist';
import { Play, Calendar, Star, Zap, Activity } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default async function Home() {
  const [trendingData, popularData, topRatedData, latestReleases] = await Promise.all([
    getTrending(1, 12),
    getPopular(1, 12),
    getTopRated(1, 12),
    getLatestReleases(),
  ]);

  const trending = trendingData?.Page?.media || [];
  const topRated = topRatedData?.Page?.media || [];
  const popular = popularData?.Page?.media || [];
  const heroAnime = trending[0];

  const latestWithIds = await Promise.all(
    (latestReleases || []).slice(0, 6).map(async (release: any) => {
      const id = await findAnimeIdByTitle(release.parsed.animeTitle);
      return { ...release, animeId: id };
    })
  );

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      {heroAnime && (
        <section className="relative h-[80vh] w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <Image
              src={heroAnime.bannerImage || heroAnime.coverImage?.extraLarge}
              alt={heroAnime.title?.userPreferred}
              fill
              className="object-cover opacity-40"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="bg-sky-500/20 text-sky-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-current" /> TRENDING #1
                </span>
                {heroAnime.averageScore && (
                  <span className="flex items-center gap-1 text-slate-400 text-sm">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" /> {heroAnime.averageScore}%
                  </span>
                )}
              </div>

              <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter">
                {heroAnime.title?.userPreferred || heroAnime.title?.romaji}
              </h1>

              <p className="text-slate-300 text-lg line-clamp-3" dangerouslySetInnerHTML={{ __html: heroAnime.description || '' }} />

              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href={`/anime/${heroAnime.id}`}
                  className="premium-gradient text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  <Play className="fill-current w-5 h-5" /> WATCH NOW
                </Link>
                <Link
                  href={`/anime/${heroAnime.id}`}
                  className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold backdrop-blur-md transition-colors"
                >
                  MORE INFO
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Latest Releases from RSS - Enhanced mapping */}
      {latestWithIds && latestWithIds.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-8 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
              <h2 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
                <Activity className="text-emerald-500 w-6 h-6 animate-pulse" /> Latest Simulcasts
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestWithIds.map((release: any, i: number) => (
              <Link
                key={i}
                href={release.animeId ? `/anime/${release.animeId}` : `/search?q=${encodeURIComponent(release.parsed.animeTitle)}`}
                className="group relative bg-slate-900/40 border border-white/5 rounded-2xl p-5 hover:bg-slate-900/60 hover:border-emerald-500/40 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Zap className="w-16 h-16 text-emerald-500" />
                </div>
                <div className="flex flex-col gap-4 relative z-10">
                   <div className="flex justify-between items-center">
                     <div className="flex gap-2">
                        <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest border border-emerald-500/20">
                          {release.parsed.resolution}
                        </span>
                        <span className="bg-sky-500/20 text-sky-400 text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest border border-sky-500/20">
                          SUB
                        </span>
                     </div>
                     <span className="text-slate-500 text-xs font-bold flex items-center gap-1" suppressHydrationWarning>
                       <Calendar className="w-3 h-3" /> {new Date(release.pubDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                     </span>
                   </div>
                   <div className="flex flex-col gap-1">
                     <h3 className="text-lg font-bold text-white line-clamp-1 group-hover:text-emerald-400 transition-colors">
                       {release.parsed.animeTitle}
                     </h3>
                     <p className="text-slate-400 text-sm font-medium">Episode {release.parsed.episode}</p>
                   </div>
                   <div className="flex items-center justify-between mt-2 pt-4 border-t border-white/5">
                     <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">SubsPlease RSS</span>
                     <div className="flex items-center gap-1.5 text-emerald-400 text-sm font-bold group-hover:translate-x-1 transition-transform">
                       Stream Now <Play className="w-3 h-3 fill-current" />
                     </div>
                   </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Watchlist Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20">
        <Watchlist />
      </div>

      {/* Trending Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 premium-gradient rounded-full" />
            <h2 className="text-3xl font-bold text-white tracking-tight">Trending Now</h2>
          </div>
          <Link href="/search" className="text-sky-400 hover:text-sky-300 text-sm font-semibold">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {trending.map((anime: any, i: number) => (
            <AnimeCard key={anime.id} anime={anime} index={i} />
          ))}
        </div>
      </section>

      {/* Top Rated Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 premium-gradient rounded-full" />
            <h2 className="text-3xl font-bold text-white tracking-tight">Top Rated</h2>
          </div>
          <Link href="/search" className="text-sky-400 hover:text-sky-300 text-sm font-semibold">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {topRated.map((anime: any, i: number) => (
            <AnimeCard key={anime.id} anime={anime} index={i} />
          ))}
        </div>
      </section>

      {/* Popular Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 premium-gradient rounded-full" />
            <h2 className="text-3xl font-bold text-white tracking-tight">All Time Popular</h2>
          </div>
          <Link href="/search" className="text-sky-400 hover:text-sky-300 text-sm font-semibold">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {popular.map((anime: any, i: number) => (
            <AnimeCard key={anime.id} anime={anime} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
