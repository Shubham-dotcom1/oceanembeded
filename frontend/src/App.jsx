import React, { useState } from 'react';
import NautilusHeader from './components/ui/NautilusHeader';
import NautilusHeroSection from './components/ui/NautilusHeroSection';
import PlanetDataGridSection from './components/ui/PlanetDataGridSection';
import PlanetBannerSection from './components/ui/PlanetBannerSection';
import ImpactBenefitsSection from './components/ui/ImpactBenefitsSection';
import PlanetTestimonialsSection from './components/ui/PlanetTestimonialsSection';
import PlanetCTASection from './components/ui/PlanetCTASection';
import DashboardLayout from './components/ui/DashboardLayout';

export default function App() {
  const [activeMode, setActiveMode] = useState('landing'); // 'landing' | 'dashboard'

  return (
    <div className="min-h-screen w-full bg-[#020b18] text-slate-100 font-sans select-none relative overflow-x-hidden">
      {/* Scanline texture overlay for scientific aesthetic */}
      <div className="scanline-overlay fixed inset-0 z-10 pointer-events-none opacity-20" />

      {/* Top Floating Nautilus Navigation Header on Landing View */}
      {activeMode === 'landing' && (
        <NautilusHeader 
          activeMode={activeMode}
          setActiveMode={setActiveMode}
        />
      )}

      {/* Main Content Area */}
      {activeMode === 'landing' ? (
        <main className="relative z-20">
          {/* Photorealistic 3D Rotating Earth Nautilus Hero Section */}
          <NautilusHeroSection 
            onOpenDashboard={() => setActiveMode('dashboard')}
          />

          {/* 3 High-Resolution Interactive Cards */}
          <PlanetDataGridSection 
            onOpenDashboard={() => setActiveMode('dashboard')}
          />

          {/* High-Impact Transformative Benefits Section */}
          <ImpactBenefitsSection 
            onOpenDashboard={() => setActiveMode('dashboard')}
          />

          {/* Full-Width Feature Banner */}
          <PlanetBannerSection 
            onOpenDashboard={() => setActiveMode('dashboard')}
          />

          {/* Partner & Customer Testimonials Section */}
          <PlanetTestimonialsSection />

          {/* Bottom Conversion Section */}
          <PlanetCTASection 
            onOpenDashboard={() => setActiveMode('dashboard')}
          />
        </main>
      ) : (
        /* Scientific Map Observatory Full Console Dashboard View */
        <DashboardLayout onBackToHome={() => setActiveMode('landing')} />
      )}
    </div>
  );
}
