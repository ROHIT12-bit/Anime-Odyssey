import { getAnimeDetails } from '@/lib/anilist';
import { getAnimeEpisodes } from '@/lib/consumet';
import { Star, Clock, Calendar, Tv, Users, Play } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import FavoriteButton from '@/components/ui/FavoriteButton';

export default async function AnimeDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const animeData = await getAnimeDetails(parseInt(id));
  const anime = animeData?.Media;

  if (!anime) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6 px-4">
        <h2 className="text-3xl font-bold text-white text-center">Anime not found</h2>
        <Link href="/" className="premium-gradient px-8 py-3 rounded-full text-white font-bold">
          Back to Home
        </Link>
      </div>
    );
  }

  // Try to get episodes from Consumet (mapping AniList ID)
  const episodes = await getAnimeEpisodes(id);

  return (
    <div className="flex flex-col pb-20">
      {/* Banner */}
      <div className="relative h-[40vh] md:h-[50vh] w-full">
        <Image
          src={anime.bannerImage || anime.coverImage.extraLarge}
          alt={anime.title.userPreferred}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent relative z-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10 w-full">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Cover */}
          <div className="flex-shrink-0 w-48 md:w-64 mx-auto md:mx-0">
            <div className="relative w-full aspect-[2/3] rounded-2xl shadow-2xl border-4 border-slate-900 overflow-hidden">
              <Image
                src={anime.coverImage.extraLarge}
                alt={anime.title.userPreferred}
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <FavoriteButton anime={{
                id: id,
                title: anime.title.userPreferred,
                image: anime.coverImage.extraLarge,
                type: anime.format,
                rating: anime.averageScore
              }} />

              <div className="bg-slate-900/50 rounded-xl p-4 border border-white/5">
                <div className="text-xs text-slate-400 mb-1">Status</div>
                <div className="text-sm font-bold text-white capitalize">{anime.status.replace(/_/g, ' ')}</div>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-4 border border-white/5">
                <div className="text-xs text-slate-400 mb-1">Season</div>
                <div className="text-sm font-bold text-white capitalize">{anime.season} {anime.seasonYear}</div>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-4 border border-white/5">
                <div className="text-xs text-slate-400 mb-1">Studio</div>
                <div className="text-sm font-bold text-white">{anime.studios.nodes[0]?.name || 'Unknown'}</div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex-grow flex flex-col gap-6 pt-4">
            <div className="flex flex-col gap-4">
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                {anime.title.userPreferred}
              </h1>
              {episodes && episodes.length > 0 && (
                <div className="flex gap-4">
                  <Link
                    href={`/watch/${episodes[0].id}`}
                    className="premium-gradient px-8 py-3 rounded-full text-white font-bold flex items-center gap-2 w-fit hover:scale-105 transition-transform"
                  >
                    <Play className="fill-current w-5 h-5" /> WATCH EPISODE 1
                  </Link>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 items-center text-sm font-medium">
              <span className="flex items-center gap-1 text-yellow-400">
                <Star className="w-4 h-4 fill-current" /> {anime.averageScore}%
              </span>
              <span className="text-slate-500">•</span>
              <span className="flex items-center gap-1 text-slate-300">
                <Tv className="w-4 h-4" /> {anime.format}
              </span>
              <span className="text-slate-500">•</span>
              <span className="flex items-center gap-1 text-slate-300">
                <Clock className="w-4 h-4" /> {anime.duration}m
              </span>
              <span className="text-slate-500">•</span>
              <div className="flex gap-2">
                {anime.genres.slice(0, 3).map((genre: string) => (
                  <span key={genre} className="bg-sky-500/10 text-sky-400 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="text-slate-300 leading-relaxed text-lg"
              dangerouslySetInnerHTML={{
                __html: anime.description?.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "") || ""
              }}
            />

            {/* Episodes */}
            <div className="mt-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 premium-gradient rounded-full" />
                <h2 className="text-2xl font-bold text-white">Episodes</h2>
              </div>

              {episodes && episodes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {episodes.map((ep: any) => (
                    <Link
                      key={ep.id}
                      href={`/watch/${ep.id}`}
                      className="flex items-center gap-4 bg-slate-900/40 hover:bg-slate-900/80 border border-white/5 hover:border-sky-500/30 p-3 rounded-xl transition-all group"
                    >
                      <div className="relative flex-shrink-0 w-32 aspect-video bg-slate-800 rounded-lg overflow-hidden">
                        {ep.image && <img src={ep.image} alt={ep.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                          <Star className="w-6 h-6 text-sky-400 fill-current" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-bold text-sky-400">EPISODE {ep.number}</span>
                        <span className="text-sm font-semibold text-white line-clamp-2 leading-tight">
                          {ep.title || `Episode ${ep.number}`}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-slate-500 bg-slate-900/20 rounded-xl p-8 text-center border border-dashed border-white/10">
                  Episodes will be available soon or were not found.
                </div>
              )}
            </div>

            {/* Characters */}
            <div className="mt-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 premium-gradient rounded-full" />
                <h2 className="text-2xl font-bold text-white">Characters</h2>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {anime.characters.edges.map((char: any) => (
                  <div key={char.node.id} className="flex-shrink-0 w-24 flex flex-col gap-2">
                    <img
                      src={char.node.image.large}
                      alt={char.node.name.full}
                      className="w-full aspect-square object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-300"
                    />
                    <div className="text-[10px] text-center font-bold text-white line-clamp-1">{char.node.name.full}</div>
                    <div className="text-[9px] text-center text-slate-500 uppercase">{char.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
