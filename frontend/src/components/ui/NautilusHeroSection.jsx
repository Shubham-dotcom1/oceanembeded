import React, { useState } from 'react';
import { ArrowRight, Play, X, Sparkles } from 'lucide-react';
import Rotating3DEarth from '../three/Rotating3DEarth';

export default function NautilusHeroSection({ onOpenDashboard }) {
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <section id="home" className="relative w-full h-screen min-h-[680px] max-h-[1080px] bg-[#020b18] text-white overflow-hidden flex flex-col justify-between pt-24 pb-8 px-6 lg:px-16 select-none">
      
      {/* Ocean Deep Space Radial Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#0d64b6]/50 via-[#032049]/90 to-[#020b18] pointer-events-none z-0" />
      <div className="absolute top-0 right-0 w-[55vw] h-full bg-gradient-to-l from-cyan-400/10 via-sky-600/5 to-transparent pointer-events-none z-0" />

      {/* 3D EARTH CANVAS (Positioned low in the lower-right emerging from bottom) */}
      <div className="absolute inset-0 w-full h-full z-10 pointer-events-auto">
        


        {/* Photorealistic 3D Earth Component */}
        <Rotating3DEarth />
      </div>

      {/* Main Hero Content (Left Column Container with generous negative space) */}
      <div className="relative z-20 max-w-7xl mx-auto w-full h-full flex flex-col justify-center my-auto">
        <div className="max-w-xl lg:max-w-2xl space-y-7">
          
          {/* Category Tagline */}
          <div className="text-xs font-semibold tracking-[0.3em] text-slate-300 uppercase font-sans flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(0,242,255,1)]" />
            <span>THE OCEAN HOLDS MORE THAN WE SEE</span>
          </div>

          {/* Main Giant Title */}
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.94] font-sans">
            <span className="block text-white">See</span>
            <span className="block bg-gradient-to-r from-white via-cyan-100 to-sky-300 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(56,189,248,0.5)]">
              Deeper
            </span>
          </h1>

          {/* Subheadline Description */}
          <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed font-normal pt-1 max-w-lg">
            Transform satellite data into high-resolution 3D ocean intelligence for climate, research, and a more resilient future.
          </p>

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center gap-5 pt-3">
            {/* White Capsule Button */}
            <button
              onClick={onOpenDashboard}
              className="px-8 py-4 rounded-full bg-white hover:bg-cyan-50 text-[#021029] font-bold text-sm tracking-wide flex items-center gap-3 shadow-[0_0_35px_rgba(255,255,255,0.4)] transition-all hover:scale-105 active:scale-95 group"
            >
              <span>Explore the Ocean</span>
              <ArrowRight className="w-4 h-4 text-[#021029] group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Watch Video Button */}
            <button
              onClick={() => setShowVideoModal(true)}
              className="px-6 py-4 rounded-full bg-slate-900/40 hover:bg-white/10 text-white font-semibold text-sm tracking-wide flex items-center gap-3.5 backdrop-blur-md border border-white/20 hover:border-white/40 transition-all group shadow-lg"
            >
              <div className="w-9 h-9 rounded-full border border-white/80 flex items-center justify-center group-hover:border-white group-hover:bg-white/20 transition-all">
                <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
              </div>
              <span>Watch Video</span>
            </button>
          </div>

        </div>
      </div>

      {/* Hero Bottom Footer Elements */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex items-center justify-between pt-4 border-t border-white/15 text-xs font-mono text-slate-300">
        
        {/* Bottom Left Scroll Indicator */}
        <div className="flex items-center gap-3 tracking-[0.25em] text-slate-200 font-semibold uppercase">
          <span className="w-4 h-[2px] bg-cyan-400 inline-block shadow-[0_0_8px_rgba(0,242,255,1)]" />
          <span>SCROLL TO EXPLORE</span>
        </div>

        {/* Bottom Right Slide Indicators */}
        <div className="flex items-center gap-4 font-mono text-sm">
          <span className="text-white font-extrabold">01</span>
          <span className="w-10 h-[2px] bg-white inline-block rounded-full" />
          <span className="text-slate-400 hover:text-white cursor-pointer transition-colors">02</span>
          <span className="text-slate-400 hover:text-white cursor-pointer transition-colors">03</span>
        </div>

      </div>

      {/* Video Modal Preview */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="relative w-full max-w-4xl bg-slate-900 border border-cyan-500/40 rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-4 bg-slate-950 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase">
                <Sparkles className="w-4 h-4" />
                <span>NAUTILUS 3D OCEAN SATELLITE DEMO</span>
              </div>
              <button 
                onClick={() => setShowVideoModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="aspect-video bg-black flex items-center justify-center relative">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/FSOCVnYNot8?si=xu1oBGEYA4ZDC4Gd&autoplay=1"
                title="Nautilus Ocean Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
