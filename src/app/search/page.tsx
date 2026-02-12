import { searchAnime } from '@/lib/anilist';
import AnimeCard from '@/components/ui/AnimeCard';
import { Search as SearchIcon } from 'lucide-react';

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const query = q || '';
  let results = [];

  if (query) {
    const data = await searchAnime(query);
    results = data.Page.media;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12 min-h-[70vh]">
      <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full text-center">
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">Browse <span className="text-sky-400">Library</span></h1>
        <form action="/search" method="GET" className="relative group">
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="Search for anime..."
            className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 pl-14 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 transition-all"
          />
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-sky-400 transition-colors w-5 h-5" />
        </form>
      </div>

      {query && (
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 premium-gradient rounded-full" />
            <h2 className="text-2xl font-bold text-white tracking-tight">Search Results for "{query}"</h2>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {results.map((anime: any, i: number) => (
                <AnimeCard key={anime.id} anime={anime} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-900/20 rounded-3xl border border-dashed border-white/10">
              <p className="text-slate-400 text-lg">No anime found matching your search.</p>
            </div>
          )}
        </div>
      )}

      {!query && (
        <div className="text-center py-20 bg-slate-900/20 rounded-3xl border border-dashed border-white/10">
          <p className="text-slate-400 text-lg">Start typing to search through our massive database.</p>
        </div>
      )}
    </div>
  );
}
