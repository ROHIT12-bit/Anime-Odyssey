'use client';

import Link from 'next/link';
import { Search, Compass, Home, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled
        ? 'glass border-b border-white/10 py-3 shadow-2xl'
        : 'bg-gradient-to-b from-slate-950/80 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-1.5 bg-sky-500/20 rounded-full blur-sm group-hover:bg-sky-500/40 transition-colors"
                />
                <div className="relative w-9 h-9 premium-gradient rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.3)] group-hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] transition-all">
                  <Sparkles className="text-white w-5 h-5" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter text-white leading-none">
                  ANIME<span className="text-sky-400">ODYSSEY</span>
                </span>
                <span className="text-[9px] font-bold text-sky-500/70 tracking-[0.25em] leading-none mt-1">
                  PREMIUM STREAMING
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                <Home className="w-4 h-4" /> Home
              </Link>
              <Link href="/search" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                <Compass className="w-4 h-4" /> Browse
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/search" className="p-2 text-gray-300 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
