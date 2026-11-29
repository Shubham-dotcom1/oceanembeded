import React from 'react';
import { ShieldAlert, Activity, Atom, Anchor, ArrowUpRight, Globe, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';

export default function ImpactBenefitsSection({ onOpenDashboard }) {
  const impacts = [
    {
      id: 'climate',
      domain: 'DOMAIN 01',
      title: 'Climate Science & Heat Dynamics',
      subtitle: 'Deciphering Deep Ocean Thermodynamics',
      icon: Atom,
      stat: '90%+',
      statLabel: 'PLANETARY HEAT ABSORBED',
      description: 'Provides continuous, physics-informed 3D subsurface temperature and salinity distributions down to 1,000m to quantify heat storage, Indian Ocean Dipole (IOD) events, and monsoon precipitation cycles.',
      highlights: ['Subsurface heat anomaly tracking', 'El Niño & IOD phase prediction', 'Long-term decadal stratification']
    },
    {
      id: 'ecology',
      domain: 'DOMAIN 02',
      title: 'Marine Ecological Preservation',
      subtitle: 'Early Detection of Marine Heatwaves',
      icon: ShieldAlert,
      stat: '14 Days',
      statLabel: 'EARLIER THERMAL WARNING',
      description: 'Reveals subsurface thermal stress layers before they breach surface levels, giving marine biologists, coral conservationists, and coastal fisheries early alerts to mitigate catastrophic bleaching events.',
      highlights: ['Deep thermocline heatwave alerts', 'Coral reef thermal stress indices', 'Fishery biomass boundary tracking']
    },
    {
      id: 'maritime',
      domain: 'DOMAIN 03',
      title: 'Maritime Navigation & Defense',
      subtitle: 'Acoustic Sound Channel Modeling',
      icon: Anchor,
      stat: '1,000 m',
      statLabel: 'CONTINUOUS SOUND SPEED',
      description: 'Accurately maps the underwater sound velocity profile (SOFAR channel) from inferred temperature and density fields, crucial for acoustic sensor propagation, naval security, and underwater navigation.',
      highlights: ['Sound velocity profile (SVP) derivation', 'Subsurface density shadow zones', 'Safe autonomous submersible routes']
    },
    {
      id: 'sensors',
      domain: 'DOMAIN 04',
      title: 'Smart Autonomous Observatories',
      subtitle: 'Optimizing Global Sensor Networks',
      icon: Activity,
      stat: '4,000+',
      statLabel: 'ARGO FLOATS HARMONIZED',
      description: 'Identifies high-uncertainty regions across oceanic basins, enabling oceanographic research vessels and autonomous gliders to conduct targeted surveys and maximize observational ROI.',
      highlights: ['Uncertainty-guided float deployment', 'Satellite and in-situ synergy', 'Zero-latency digital twin feeds']
    }
  ];

  return (
    <section id="impact" className="relative w-full bg-[#020b18] text-white py-24 px-6 lg:px-16 overflow-hidden select-none border-t border-sky-900/40">
      
      {/* Background Atmosphere Radial Glows */}
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-sky-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Eyebrow Label */}
        <div className="text-xs font-semibold tracking-[0.28em] text-slate-400 uppercase font-sans mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>OUR IMPACT & MISSION</span>
        </div>

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight leading-[1.15] font-sans">
              Transforming ocean satellite data into{' '}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                tangible impact
              </span>{' '}
              for planet, climate, and society.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pl-6">
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              From global climate modeling to localized marine conservation, NAUTILUS provides actionable 3D intelligence where traditional ocean observations fall short.
            </p>
          </div>
        </div>

        {/* 4 Impact Domain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {impacts.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id}
                onClick={onOpenDashboard}
                className="group cursor-pointer rounded-3xl bg-[#06152d]/70 hover:bg-[#071d40]/90 border border-sky-500/25 hover:border-sky-400/60 p-8 backdrop-blur-xl transition-all duration-300 shadow-xl shadow-black/40 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Icon + Domain Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-cyan-300 group-hover:scale-105 group-hover:bg-cyan-500/25 transition-all">
                      <Icon className="w-6 h-6 text-sky-400 group-hover:text-cyan-200" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-sky-400 bg-sky-950/80 px-3 py-1 rounded-full border border-sky-500/30 font-bold">
                      {item.domain}
                    </span>
                  </div>

                  {/* Subtitle & Title */}
                  <div className="text-xs font-mono text-cyan-400 font-semibold mb-1">
                    {item.subtitle}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 font-sans group-hover:text-cyan-200 transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed font-sans mb-6">
                    {item.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2 mb-6">
                    {item.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-sans text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Metric Bar */}
                <div className="pt-6 border-t border-sky-500/20 flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-black text-white font-mono tracking-tight group-hover:text-cyan-300 transition-colors">
                      {item.stat}
                    </div>
                    <div className="text-[9px] font-mono tracking-wider text-slate-400 uppercase mt-0.5">
                      {item.statLabel}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-mono text-cyan-400 group-hover:text-white transition-colors">
                    <span>EXPLORE DATA</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Strategic Impact Highlight Banner */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-sky-950/80 via-[#06152d]/90 to-cyan-950/80 border border-sky-500/30 p-8 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
              <Sparkles className="w-6 h-6 text-cyan-300" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white font-sans">
                Unified Indian Ocean Intelligence Digital Twin
              </h4>
              <p className="text-xs text-slate-300 font-sans mt-0.5">
                Validated against 4,000+ real-time ARGO floats with 98.2% physics-informed accuracy across 0–1,000m.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenDashboard}
            className="px-6 py-3 rounded-full bg-white hover:bg-cyan-50 text-[#021029] font-bold text-xs font-mono tracking-wider flex items-center gap-2 shadow-lg transition-all hover:scale-105 shrink-0"
          >
            <span>OPEN MAP OBSERVATORY</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
