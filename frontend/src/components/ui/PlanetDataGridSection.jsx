import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function PlanetDataGridSection({ onOpenDashboard }) {
  return (
    <section id="technology" className="relative w-full bg-[#020b18] text-white py-24 px-6 lg:px-16 overflow-hidden select-none">
      
      {/* Background Atmosphere Horizon Glow (Right Edge) */}
      <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-gradient-to-l from-sky-500/15 via-cyan-500/5 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-48 right-0 w-[800px] h-[500px] bg-gradient-to-t from-sky-600/10 via-[#032049]/40 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Category Label */}
        <div className="text-xs font-semibold tracking-[0.28em] text-slate-400 uppercase font-sans mb-4">
          OUR TECHNOLOGY
        </div>

        {/* Section Header Grid: Headline on left, Explanatory block on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Main Headline */}
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.18] font-sans">
              Harness the power of multidimensional Earth & Ocean insights to look{' '}
              <span className="text-sky-400">broader</span> with daily resolution, a{' '}
              <span className="text-sky-400">closer</span> with high-resolution detail, and{' '}
              <span className="text-sky-400">deeper</span> with derived 3D physics.
            </h2>
          </div>

          {/* Right Explanatory Tagline Block */}
          <div className="lg:col-span-4 lg:pl-6 space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              From satellite signals to subsurface intelligence, NAUTILUS unifies data, physics, and AI to reveal a clearer, more complete picture of the Indian Ocean.
            </p>
            <div className="w-12 h-[1.5px] bg-sky-400/80" />
            <div className="text-xs font-semibold tracking-[0.22em] text-slate-400 uppercase font-sans leading-relaxed">
              SAME OCEAN.<br />
              A DEEPER PERSPECTIVE.
            </div>
          </div>

        </div>

        {/* 3 Multidimensional Technology Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* ============================================================
              CARD 01: LOOK BROADER
             ============================================================ */}
          <div 
            onClick={onOpenDashboard}
            className="group cursor-pointer rounded-2xl bg-[#06152d]/70 hover:bg-[#071c3d]/85 border border-sky-500/25 hover:border-sky-400/60 p-6 backdrop-blur-xl transition-all duration-300 shadow-xl shadow-black/40 flex flex-col justify-between"
          >
            <div>
              {/* Card Top Bar: Number + Title + Learn more */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-sky-400 font-mono text-sm font-semibold">01</span>
                  <h3 className="text-lg font-bold text-white font-sans">Look Broader</h3>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onOpenDashboard(); }}
                  className="text-xs text-slate-300 group-hover:text-white flex items-center gap-1.5 font-sans font-medium transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Graphic: Elliptical Earth Map with Graticule Grid Lines */}
              <div className="relative h-52 rounded-xl overflow-hidden bg-[#030e20] border border-sky-500/20 mb-6 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 320 200" fill="none">
                  {/* Space / Background tint */}
                  <rect width="320" height="200" fill="#020917" />
                  
                  {/* Radial glow */}
                  <radialGradient id="card1Glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0284c7" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#020917" stopOpacity="0" />
                  </radialGradient>
                  <circle cx="160" cy="100" r="100" fill="url(#card1Glow)" />

                  {/* Elliptical Globe Outline */}
                  <ellipse cx="160" cy="100" rx="130" ry="78" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.8" />

                  {/* Earth Atmosphere Rim Glow */}
                  <ellipse cx="160" cy="100" rx="132" ry="80" stroke="#00f2ff" strokeWidth="2" strokeOpacity="0.25" />

                  {/* Latitudinal Graticule Lines */}
                  <ellipse cx="160" cy="100" rx="130" ry="26" stroke="#38bdf8" strokeWidth="0.75" strokeOpacity="0.35" strokeDasharray="3 3" />
                  <ellipse cx="160" cy="100" rx="130" ry="52" stroke="#38bdf8" strokeWidth="0.75" strokeOpacity="0.35" strokeDasharray="3 3" />
                  <line x1="30" y1="100" x2="290" y2="100" stroke="#38bdf8" strokeWidth="0.75" strokeOpacity="0.45" />

                  {/* Longitudinal Graticule Arcs */}
                  <ellipse cx="160" cy="100" rx="42" ry="78" stroke="#38bdf8" strokeWidth="0.75" strokeOpacity="0.35" strokeDasharray="3 3" />
                  <ellipse cx="160" cy="100" rx="86" ry="78" stroke="#38bdf8" strokeWidth="0.75" strokeOpacity="0.35" strokeDasharray="3 3" />
                  <line x1="160" y1="22" x2="160" y2="178" stroke="#38bdf8" strokeWidth="0.75" strokeOpacity="0.45" />

                  {/* Stylized Indian Subcontinent & Coastlines */}
                  <path 
                    d="M152,65 Q158,78 160,86 Q162,94 158,102 Q154,108 152,114 Q156,118 162,112 Q166,104 168,96 Q174,90 182,92 Q190,95 198,105 Q185,116 172,122 Q162,125 150,120 Q138,112 135,95 Q140,80 152,65 Z" 
                    fill="#1e3a8a" 
                    fillOpacity="0.55" 
                    stroke="#38bdf8" 
                    strokeWidth="1.2" 
                    strokeOpacity="0.9"
                  />
                  {/* Sri Lanka */}
                  <circle cx="165" cy="116" r="2.5" fill="#38bdf8" fillOpacity="0.8" />

                  {/* Southeast Asia / Indonesia Islands */}
                  <path 
                    d="M188,110 Q196,115 204,118 Q215,124 228,126" 
                    stroke="#38bdf8" 
                    strokeWidth="1.5" 
                    strokeOpacity="0.75" 
                    strokeLinecap="round" 
                  />
                  <path 
                    d="M192,125 Q205,130 220,135" 
                    stroke="#38bdf8" 
                    strokeWidth="1.5" 
                    strokeOpacity="0.75" 
                    strokeLinecap="round" 
                  />

                  {/* Arabian Peninsula & Horn of Africa */}
                  <path 
                    d="M125,80 Q134,88 135,100 Q128,106 122,104 Q116,95 120,85 Z" 
                    fill="#1e3a8a" 
                    fillOpacity="0.45" 
                    stroke="#38bdf8" 
                    strokeWidth="1" 
                    strokeOpacity="0.8" 
                  />

                  {/* Satellite Track Beam Curve */}
                  <path 
                    d="M50,70 Q160,110 270,80" 
                    stroke="#00f2ff" 
                    strokeWidth="1.2" 
                    strokeDasharray="4 4" 
                    strokeOpacity="0.7" 
                  />
                  <circle cx="210" cy="94" r="3.5" fill="#ffffff" />
                  <circle cx="210" cy="94" r="7" stroke="#00f2ff" strokeWidth="1" strokeOpacity="0.8" />
                </svg>
              </div>

              {/* Metric Stats Row (3 Columns with Dividers) */}
              <div className="grid grid-cols-3 gap-2 border-t border-sky-500/20 pt-4 pb-4">
                <div>
                  <div className="text-xl font-bold text-white font-sans">7+</div>
                  <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                    SATELLITE SOURCES
                  </div>
                </div>
                <div className="border-l border-sky-500/20 pl-2.5">
                  <div className="text-xl font-bold text-white font-sans">DAILY</div>
                  <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                    TEMPORAL RESOLUTION
                  </div>
                </div>
                <div className="border-l border-sky-500/20 pl-2.5">
                  <div className="text-base sm:text-lg font-bold text-white font-sans leading-tight">LARGE-SCALE</div>
                  <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                    SPATIAL COVERAGE
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Card Summary Text */}
            <p className="text-xs text-slate-300 leading-relaxed font-sans pt-1">
              Integrate multi-sensor satellite observations to capture a comprehensive view of the ocean surface and its dynamic changes.
            </p>
          </div>

          {/* ============================================================
              CARD 02: LOOK CLOSER
             ============================================================ */}
          <div 
            onClick={onOpenDashboard}
            className="group cursor-pointer rounded-2xl bg-[#06152d]/70 hover:bg-[#071c3d]/85 border border-sky-500/25 hover:border-sky-400/60 p-6 backdrop-blur-xl transition-all duration-300 shadow-xl shadow-black/40 flex flex-col justify-between"
          >
            <div>
              {/* Card Top Bar: Number + Title + Learn more */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-sky-400 font-mono text-sm font-semibold">02</span>
                  <h3 className="text-lg font-bold text-white font-sans">Look Closer</h3>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onOpenDashboard(); }}
                  className="text-xs text-slate-300 group-hover:text-white flex items-center gap-1.5 font-sans font-medium transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Graphic: High-Resolution Coastal Current Eddies + Coordinate Reticle */}
              <div className="relative h-52 rounded-xl overflow-hidden bg-[#020b18] border border-sky-500/20 mb-6 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 320 200" fill="none">
                  {/* Background Ocean Depth Gradient */}
                  <rect width="320" height="200" fill="#031533" />
                  
                  {/* Swirling Eddy Streamlines (Vibrant Cyan & Teal Currents) */}
                  <path d="M0,50 Q80,20 160,70 T320,60" stroke="#0284c7" strokeWidth="2.5" strokeOpacity="0.4" fill="none" />
                  <path d="M-20,90 Q90,60 170,110 T340,90" stroke="#00f2ff" strokeWidth="2" strokeOpacity="0.6" fill="none" />
                  <path d="M10,130 Q110,90 190,140 T320,120" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.5" fill="none" />
                  <path d="M-10,160 Q70,140 180,170 T330,150" stroke="#0ea5e9" strokeWidth="1.8" strokeOpacity="0.4" fill="none" />

                  {/* Meso-scale Ocean Eddy Vortex Circles */}
                  <ellipse cx="140" cy="110" rx="60" ry="36" stroke="#00f2ff" strokeWidth="1.5" strokeOpacity="0.75" fill="none" strokeDasharray="6 4" />
                  <ellipse cx="140" cy="110" rx="42" ry="25" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.85" fill="none" />
                  <ellipse cx="140" cy="110" rx="24" ry="14" stroke="#e0f2fe" strokeWidth="1.2" strokeOpacity="0.9" fill="none" />

                  {/* Coastal Terrain Silhouette (India East Coast & Sri Lanka) */}
                  <path 
                    d="M230,10 Q225,40 235,70 Q242,95 248,110 Q258,135 264,150 L320,150 L320,0 Z" 
                    fill="#0f2b1d" 
                    stroke="#10b981" 
                    strokeWidth="1.2" 
                    strokeOpacity="0.7" 
                  />
                  {/* Sri Lanka Landmass */}
                  <path 
                    d="M255,120 Q265,115 272,130 Q270,148 260,152 Q252,142 255,120 Z" 
                    fill="#0f2b1d" 
                    stroke="#34d399" 
                    strokeWidth="1" 
                    strokeOpacity="0.8" 
                  />

                  {/* Coordinate Reticle Box in center of Bay */}
                  <g transform="translate(130, 80)">
                    {/* Corner 1: Top-Left */}
                    <path d="M-30,-16 L-38,-16 L-38,-8" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
                    {/* Corner 2: Top-Right */}
                    <path d="M30,-16 L38,-16 L38,-8" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
                    {/* Corner 3: Bottom-Left */}
                    <path d="M-30,22 L-38,22 L-38,14" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
                    {/* Corner 4: Bottom-Right */}
                    <path d="M30,22 L38,22 L38,14" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
                    
                    {/* Center Coordinates Text */}
                    <text x="0" y="-1" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                      16.43° N
                    </text>
                    <text x="0" y="14" fill="#38bdf8" fontSize="9.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                      84.47° E
                    </text>
                  </g>
                </svg>
              </div>

              {/* Metric Stats Row (3 Columns with Dividers) */}
              <div className="grid grid-cols-3 gap-2 border-t border-sky-500/20 pt-4 pb-4">
                <div>
                  <div className="text-xl font-bold text-white font-sans">0.25°</div>
                  <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                    SPATIAL RESOLUTION
                  </div>
                </div>
                <div className="border-l border-sky-500/20 pl-2.5">
                  <div className="text-xl font-bold text-white font-sans">DAILY</div>
                  <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                    UPDATE CYCLE
                  </div>
                </div>
                <div className="border-l border-sky-500/20 pl-2.5">
                  <div className="text-xl font-bold text-white font-sans">7</div>
                  <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                    SURFACE VARIABLES
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Card Summary Text */}
            <p className="text-xs text-slate-300 leading-relaxed font-sans pt-1">
              Resolve fine-scale ocean features with high-resolution data,{' '}
              <span className="text-sky-300 font-medium">uncovering patterns, eddies, and coastal dynamics.</span>
            </p>
          </div>

          {/* ============================================================
              CARD 03: LOOK DEEPER
             ============================================================ */}
          <div 
            onClick={onOpenDashboard}
            className="group cursor-pointer rounded-2xl bg-[#06152d]/70 hover:bg-[#071c3d]/85 border border-sky-500/25 hover:border-sky-400/60 p-6 backdrop-blur-xl transition-all duration-300 shadow-xl shadow-black/40 flex flex-col justify-between"
          >
            <div>
              {/* Card Top Bar: Number + Title + Learn more */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="text-sky-400 font-mono text-sm font-semibold">03</span>
                  <h3 className="text-lg font-bold text-white font-sans">Look Deeper</h3>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onOpenDashboard(); }}
                  className="text-xs text-slate-300 group-hover:text-white flex items-center gap-1.5 font-sans font-medium transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Graphic: 3D Subsurface Cube with Depth Ticks & Thermal Colorbar */}
              <div className="relative h-52 rounded-xl overflow-hidden bg-[#020b18] border border-sky-500/20 mb-6 flex items-center justify-between px-3 py-2">
                
                {/* Left Depth Axis (0m - 1000m) */}
                <div className="flex flex-col justify-between h-[85%] text-[9px] font-mono text-slate-400 text-right pr-2 select-none">
                  <span>0 m</span>
                  <span>200 m</span>
                  <span>400 m</span>
                  <span>600 m</span>
                  <span>800 m</span>
                  <span>1000 m</span>
                </div>

                {/* Center 3D Isometric Thermocline Volume Visual */}
                <div className="flex-1 h-full flex items-center justify-center">
                  <svg className="w-full h-full max-w-[190px]" viewBox="0 0 200 160" fill="none">
                    {/* Isometric Cube Wireframe Lines */}
                    <g stroke="#38bdf8" strokeWidth="0.8" strokeOpacity="0.4">
                      {/* Back vertical edges */}
                      <line x1="30" y1="45" x2="30" y2="125" strokeDasharray="2 2" />
                      <line x1="170" y1="45" x2="170" y2="125" />
                      
                      {/* Front vertical edges */}
                      <line x1="100" y1="75" x2="100" y2="155" />

                      {/* Bottom isometric base */}
                      <line x1="30" y1="125" x2="100" y2="155" />
                      <line x1="100" y1="155" x2="170" y2="125" />
                    </g>

                    {/* Subsurface Internal Thermocline Gradient Fill (Isometric Left & Right Faces) */}
                    {/* Left vertical slice */}
                    <path 
                      d="M30,45 L100,75 L100,155 L30,125 Z" 
                      fill="url(#leftSliceGradient)" 
                      opacity="0.85" 
                    />
                    {/* Right vertical slice */}
                    <path 
                      d="M100,75 L170,45 L170,125 L100,155 Z" 
                      fill="url(#rightSliceGradient)" 
                      opacity="0.75" 
                    />

                    {/* Top Surface Wavy Thermal Contour Mesh */}
                    <path 
                      d="M100,20 L170,45 L100,75 L30,45 Z" 
                      fill="url(#topSurfaceGradient)" 
                      stroke="#fbbf24" 
                      strokeWidth="1.2" 
                    />
                    {/* Warm Sea Surface Temp Wave Crests */}
                    <path 
                      d="M60,35 Q100,42 140,55" 
                      stroke="#ef4444" 
                      strokeWidth="1.5" 
                      strokeOpacity="0.8" 
                    />
                    <path 
                      d="M45,40 Q95,50 155,62" 
                      stroke="#f59e0b" 
                      strokeWidth="1.5" 
                      strokeOpacity="0.8" 
                    />

                    {/* Gradients */}
                    <defs>
                      {/* Top Surface Temperature (Warm Red-Yellow) */}
                      <linearGradient id="topSurfaceGradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#ef4444" />
                        <stop offset="40%" stopColor="#f59e0b" />
                        <stop offset="75%" stopColor="#eab308" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>

                      {/* Left Face Thermocline Depth Gradient (28°C down to 4°C) */}
                      <linearGradient id="leftSliceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="25%" stopColor="#06b6d4" />
                        <stop offset="55%" stopColor="#0284c7" />
                        <stop offset="85%" stopColor="#1e3a8a" />
                        <stop offset="100%" stopColor="#0b132b" />
                      </linearGradient>

                      {/* Right Face Depth Gradient */}
                      <linearGradient id="rightSliceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#eab308" />
                        <stop offset="30%" stopColor="#0284c7" />
                        <stop offset="65%" stopColor="#1e3a8a" />
                        <stop offset="100%" stopColor="#050c1e" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Right Colorbar Scale (28°C to 4°C) */}
                <div className="flex items-center gap-1.5 h-[80%] pl-1">
                  {/* Vertical Gradient Bar */}
                  <div className="w-2.5 h-full rounded-full bg-gradient-to-b from-[#ef4444] via-[#eab308] via-[#06b6d4] to-[#1e3a8a] shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                  
                  {/* Labels */}
                  <div className="flex flex-col justify-between h-full text-[9px] font-mono text-slate-300 select-none">
                    <span>28°C</span>
                    <span>20°C</span>
                    <span>12°C</span>
                    <span>4°C</span>
                  </div>
                </div>

              </div>

              {/* Metric Stats Row (3 Columns with Dividers) */}
              <div className="grid grid-cols-3 gap-2 border-t border-sky-500/20 pt-4 pb-4">
                <div>
                  <div className="text-xl font-bold text-white font-sans">3D</div>
                  <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                    SUBSURFACE RECONSTRUCTION
                  </div>
                </div>
                <div className="border-l border-sky-500/20 pl-2.5">
                  <div className="text-xl font-bold text-white font-sans">15</div>
                  <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                    STANDARD DEPTHS
                  </div>
                </div>
                <div className="border-l border-sky-500/20 pl-2.5">
                  <div className="text-base sm:text-lg font-bold text-white font-sans leading-tight">PHYSICS-AI</div>
                  <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                    HYBRID MODELING
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Card Summary Text */}
            <p className="text-xs text-slate-300 leading-relaxed font-sans pt-1">
              Reconstruct the ocean's subsurface structure using physics-informed AI, revealing temperature, salinity, and currents down to 1,000 meters.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
