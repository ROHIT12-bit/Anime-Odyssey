import { Github, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-xl font-bold tracking-tighter text-white mb-2">
              ANIME<span className="text-sky-400">ODYSSEY</span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs">
              Experience the future of anime streaming with premium quality and seamless animations.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-[10px] font-bold text-sky-400 uppercase tracking-[0.2em]">Premium Experience</span>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-6">
              <a href="https://github.com/Rioshin2025" target="_blank" className="text-slate-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <div className="text-sm text-slate-500">
              Designed & Built with ❤️ by <a href="https://github.com/Rioshin2025" target="_blank" className="text-sky-400 hover:underline">Rioshin</a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Anime Odyssey. This site does not store any files on its server. All contents are provided by non-affiliated third parties.
        </div>
      </div>
    </footer>
  );
}
