import { getStreamingLinks } from '@/lib/consumet';
import VideoPlayer from '@/components/ui/VideoPlayer';
import { ChevronLeft, Info } from 'lucide-react';
import Link from 'next/link';

export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const streamingData = await getStreamingLinks(decodeURIComponent(id));

  if (!streamingData || !streamingData.sources || streamingData.sources.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 blur-[120px] rounded-full -z-10" />
        <div className="p-12 glass rounded-[2rem] flex flex-col items-center gap-6 max-w-2xl border-white/5 shadow-2xl">
          <div className="w-20 h-20 rounded-full bg-slate-900 flex items-center justify-center border border-white/10">
            <Info className="w-10 h-10 text-sky-400" />
          </div>
          <h2 className="text-4xl font-black text-white text-center tracking-tight">Stream Unavailable</h2>
          <p className="text-slate-400 text-center text-lg leading-relaxed">
            The void has consumed this episode. We tried multiple gateways, but the streaming links remain hidden in the shadows of the digital realm.
          </p>
          <div className="flex gap-4 mt-4">
            <Link href="/" className="premium-gradient px-10 py-4 rounded-full text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-sky-500/20">
              Return Home
            </Link>
            <Link href="/search" className="bg-white/5 hover:bg-white/10 px-10 py-4 rounded-full text-white font-bold transition-all border border-white/10 backdrop-blur-md">
              Search Others
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const defaultSource = streamingData.sources.find((s: any) => s.quality === 'default' || s.quality === 'auto') || streamingData.sources[0];

  if (!defaultSource) {
     return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6 px-4">
        <h2 className="text-3xl font-bold text-white text-center">Source not available</h2>
        <Link href="/" className="premium-gradient px-8 py-3 rounded-full text-white font-bold">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
          <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10">
            <ChevronLeft className="w-5 h-5" />
          </div>
          <span className="font-semibold">Back to Catalog</span>
        </Link>
        <div className="flex items-center gap-2 text-sky-400">
          <Info className="w-5 h-5" />
          <span className="text-sm font-medium">Currently watching EP: {id.split('-').pop()}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-grow">
          <VideoPlayer url={defaultSource.url} subtitles={streamingData.subtitles} />
          <div className="mt-8 p-6 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-white leading-tight">
              {decodeURIComponent(id).split('-').join(' ').toUpperCase()}
            </h1>
            <div className="flex gap-4">
               {streamingData.sources.map((s: any) => (
                 <span key={s.quality} className="bg-white/5 text-slate-400 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest border border-white/5">
                   {s.quality}
                 </span>
               ))}
            </div>
          </div>
        </div>

        <div className="lg:w-80 flex-shrink-0 flex flex-col gap-6">
          <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <div className="w-1 h-4 premium-gradient rounded-full" />
              Quick Actions
            </h3>
            <div className="flex flex-col gap-3">
              <button className="w-full bg-white/5 hover:bg-white/10 text-white p-3 rounded-xl text-sm font-medium transition-colors text-left">
                Download Episode
              </button>
              <button className="w-full bg-white/5 hover:bg-white/10 text-white p-3 rounded-xl text-sm font-medium transition-colors text-left">
                Report Issue
              </button>
            </div>
          </div>

          <div className="bg-sky-500/10 border border-sky-500/20 rounded-2xl p-6">
            <p className="text-sky-400 text-xs leading-relaxed font-medium">
              You are watching in high quality. If the video buffers, try a lower resolution from the player settings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
