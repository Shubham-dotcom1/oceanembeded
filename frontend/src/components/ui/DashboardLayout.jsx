import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search, Bell, Compass, Box, Activity, Layers, BarChart3, Download,
  ChevronDown, ChevronRight, ArrowRight, Plus, Minus, Crosshair,
  Thermometer, Waves, Wind, Droplets, Play, Pause, ChevronLeft,
  Sparkles, CheckCircle2, ShieldCheck, Database, Calendar, Eye
} from 'lucide-react';
import { ResponsiveContainer, ComposedChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from 'recharts';
import MapLibreOceanMap from './MapLibreOceanMap';
import DepthProfileChart from './DepthProfileChart';
import GridCellVisualizer from './GridCellVisualizer';
import ARGOValidationModal from './ARGOValidationModal';
import { fetchReconstructionProfile } from '../../services/oceanApi';
import { generateOceanReportPDF } from '../../services/reportGenerator';

export default function DashboardLayout({ onBackToHome }) {
  // Navigation & View States
  const [activeSidebarTab, setActiveSidebarTab] = useState('observatory'); // 'observatory' | '3d' | 'timeseries' | 'layers' | 'analysis' | 'downloads'

  // Location & Telemetry States
  const [selectedLocation, setSelectedLocation] = useState(null);
  const mapRef = useRef(null);
  const [selectedDate, setSelectedDate] = useState('2020-01-01');
  const [selectedDepth, setSelectedDepth] = useState(0);
  const [activeMetric, setActiveMetric] = useState('temp'); // 'temp' | 'salinity' | 'density' | 'anomaly'
  const [activeLayer, setActiveLayer] = useState('sst'); // 'sst' | 'sss' | 'ssh' | 'winds' | 'chlorophyll'

  // Search & Modals
  const [searchInput, setSearchInput] = useState('');
  const [isGridCellOpen, setIsGridCellOpen] = useState(false);
  const [isArgoModalOpen, setIsArgoModalOpen] = useState(false);
  const [isRegionDropdownOpen, setIsRegionDropdownOpen] = useState(false);
  const [isMetricDropdownOpen, setIsMetricDropdownOpen] = useState(false);
  const [depthScaleMode, setDepthScaleMode] = useState('5m'); // '5m' (0 to 30m with 5m steps: 0, 5, 10, 15, 20, 25, 30) | '1000m'

  // Time Animation States
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeStepDays, setTimeStepDays] = useState(1);

  // Backend Inference Data States
  const [inferenceData, setInferenceData] = useState(null);
  const [isInferencing, setIsInferencing] = useState(false);

  // Fetch real AI inference on location/date changes
  useEffect(() => {
    if (selectedLocation && selectedLocation.isValid) {
      setIsInferencing(true);
      fetchReconstructionProfile({
        lat: selectedLocation.lat,
        lon: selectedLocation.lng,
        date: selectedDate
      })
        .then(data => {
          setInferenceData(data);
          setIsInferencing(false);
        })
        .catch(err => {
          console.error("Inference fetch error:", err);
          setIsInferencing(false);
        });
    } else {
      setInferenceData(null);
    }
  }, [selectedLocation?.lat, selectedLocation?.lng, selectedDate]);

  // Handle Search Input
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    const coordMatch = searchInput.match(/([+-]?\d*\.?\d+)\s*,\s*([+-]?\d*\.?\d+)/);
    const dateMatch = searchInput.match(/\b(20\d{2}-\d{2}-\d{2})\b/);

    if (coordMatch) {
      const lat = parseFloat(coordMatch[1]);
      const lng = parseFloat(coordMatch[2]);
      const isValid = lng >= 50 && lng <= 95 && lat >= 0 && lat <= 25;

      setSelectedLocation({
        lat: lat.toFixed(2),
        lng: lng.toFixed(2),
        isValid,
        region: lng > 80 ? 'Bay of Bengal' : 'Arabian Sea'
      });
    }

    if (dateMatch) {
      setSelectedDate(dateMatch[1]);
    }
  };

  // Map Click Handler from MapLibre
  const handleMapClick = (loc) => {
    const lat = parseFloat(loc.lat);
    const lng = parseFloat(loc.lng);
    let region = 'North Indian Ocean';
    if (lng > 80 && lat > 5) region = 'Bay of Bengal';
    else if (lng <= 80 && lat > 8) region = 'Arabian Sea';
    else region = 'Equatorial Indian Ocean';

    setSelectedLocation({
      ...loc,
      region
    });
  };

  // Play / Scrub Timeline Timer
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setSelectedDate(prev => {
        const d = new Date(prev);
        d.setDate(d.getDate() + timeStepDays);
        if (d.getFullYear() > 2023) return '2018-01-01';
        return d.toISOString().split('T')[0];
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [isPlaying, timeStepDays]);

  // Dynamic Profile Data for Chart with 5m interval interpolation
  const chartData = useMemo(() => {
    if (!inferenceData || !inferenceData.profile) return [];
    const rawProfile = inferenceData.profile;

    const getTempAt = (d) => {
      const match = rawProfile.find(p => p.depth === d);
      if (match) return match.aiTemp;
      for (let i = 0; i < rawProfile.length - 1; i++) {
        if (rawProfile[i].depth <= d && rawProfile[i + 1].depth >= d) {
          const span = rawProfile[i + 1].depth - rawProfile[i].depth;
          const r = span === 0 ? 0 : (d - rawProfile[i].depth) / span;
          return Number((rawProfile[i].aiTemp + r * (rawProfile[i + 1].aiTemp - rawProfile[i].aiTemp)).toFixed(2));
        }
      }
      return rawProfile[0]?.aiTemp || 28.0;
    };

    const targetDepths = depthScaleMode === '5m'
      ? [0, 5, 10, 15, 20, 25, 30]
      : [0, 5, 10, 20, 30, 50, 75, 100, 125, 150, 200, 300, 500, 700, 1000];

    return targetDepths.map(depth => {
      const temp = getTempAt(depth);
      const rawMatch = rawProfile.find(p => p.depth === depth);
      const uUpper = rawMatch?.uncertaintyUpper ?? Number((temp + 0.02 + depth * 0.0002).toFixed(2));
      const uLower = rawMatch?.uncertaintyLower ?? Number((temp - 0.02 - depth * 0.0002).toFixed(2));

      return {
        depth,
        temp,
        salinity: Number((34.2 + (30 - temp) * 0.06).toFixed(2)),
        density: Number((1021 + (30 - temp) * 0.22 + depth * 0.005).toFixed(2)),
        anomaly: Number((temp - 24.5).toFixed(2)),
        uncertaintyUpper: uUpper,
        uncertaintyLower: uLower
      };
    });
  }, [inferenceData, depthScaleMode]);

  // Current Depth Temperature for Callout
  const currentDepthTemp = useMemo(() => {
    if (!chartData.length) return '26.80';
    const point = chartData.find(d => d.depth === selectedDepth) || chartData[0];
    return point.temp?.toFixed(2) || '26.80';
  }, [chartData, selectedDepth]);

  return (
    <div className="min-h-screen w-full bg-[#020b18] text-white font-sans select-none flex flex-col">

      {/* ============================================================
          TOP NAVIGATION BAR
         ============================================================ */}
      <header className="h-16 border-b border-sky-900/40 bg-[#020b18]/90 backdrop-blur-md px-6 flex items-center justify-between z-40 relative">

        {/* Left: Nautilus Logo + Subtitle */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={onBackToHome}
        >
          <img
            src="/images/nautilus-logo.jpg"
            alt="NAUTILUS Logo"
            className="w-9 h-9 rounded-full object-cover shadow-[0_0_12px_rgba(56,189,248,0.5)] border border-sky-400/50 group-hover:scale-105 transition-transform"
          />
          <div>
            <div className="font-extrabold text-lg tracking-[0.2em] text-white font-sans uppercase leading-none">
              NAUTILUS
            </div>
            <div className="text-[10px] text-sky-300 font-sans tracking-tight mt-0.5 opacity-80">
              Deeper Insights. Brighter Tomorrows.
            </div>
          </div>
        </div>

        {/* Center: Global Search Bar */}
        <div className="max-w-md w-full mx-4">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <Search className="w-4 h-4 text-sky-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search location (lat, lng) or date..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full bg-[#06152d]/80 hover:bg-[#071c3d] focus:bg-[#08224a] border border-sky-500/30 focus:border-sky-400 rounded-full py-2 pl-10 pr-12 text-xs text-white placeholder:text-slate-400 outline-none transition-all"
            />
            <div className="absolute right-3 px-1.5 py-0.5 rounded bg-sky-900/50 border border-sky-500/30 text-[10px] font-mono text-sky-300">
              ⌘ K
            </div>
          </form>
        </div>

        {/* Right: Ocean Label */}
        <div className="flex flex-col text-right">
          <span className="text-[10px] font-bold tracking-[0.25em] text-white font-sans uppercase">
            OCEAN
          </span>
          <span className="text-[9px] font-medium tracking-[0.2em] text-cyan-300 font-sans uppercase mt-0.5">
            OUR SHARED HOME
          </span>
        </div>

      </header>

      {/* ============================================================
          MAIN DASHBOARD BODY: LEFT SIDEBAR + CONSOLE CONTENT
         ============================================================ */}
      <div className="flex-1 flex overflow-hidden">

        {/* ------------------------------------------------------------
            LEFT SIDEBAR NAVIGATION
           ------------------------------------------------------------ */}
        <aside className="w-48 bg-[#020b18] border-r border-sky-900/30 flex flex-col justify-between p-4 shrink-0 select-none">

          <div className="space-y-1.5">

            {/* 1. Observatory Tab (Active) */}
            <button
              onClick={() => setActiveSidebarTab('observatory')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-xs font-semibold transition-all ${activeSidebarTab === 'observatory'
                ? 'bg-[#bae6fd] text-[#02224d] shadow-[0_0_15px_rgba(186,230,253,0.3)]'
                : 'text-slate-300 hover:text-white hover:bg-sky-950/50'
                }`}
            >
              <Compass className="w-4 h-4" />
              <span>Observatory</span>
            </button>

            {/* 2. 3D Explorer Tab (Triggers 3D Grid Cell modal) */}
            <button
              onClick={() => {
                setActiveSidebarTab('3d');
                setIsGridCellOpen(true);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-xs font-semibold transition-all ${activeSidebarTab === '3d'
                ? 'bg-[#bae6fd] text-[#02224d]'
                : 'text-slate-300 hover:text-white hover:bg-sky-950/50'
                }`}
            >
              <Box className="w-4 h-4" />
              <span>3D Explorer</span>
            </button>



            {/* 5. Analysis Tab (ARGO validation) */}
            <button
              onClick={() => {
                setActiveSidebarTab('analysis');
                setIsArgoModalOpen(true);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-xs font-semibold transition-all ${activeSidebarTab === 'analysis'
                ? 'bg-[#bae6fd] text-[#02224d]'
                : 'text-slate-300 hover:text-white hover:bg-sky-950/50'
                }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Analysis</span>
            </button>

            {/* 6. Downloads Tab (PDF Report) */}
            <button
              onClick={() => {
                setActiveSidebarTab('downloads');
                if (!selectedLocation) {
                  alert("Please click and select any location on the map first to generate its scientific PDF report.");
                  return;
                }
                generateOceanReportPDF({
                  selectedLocation,
                  selectedDate,
                  inferenceData,
                  activeMetric
                });
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-xs font-semibold transition-all ${activeSidebarTab === 'downloads'
                ? 'bg-[#bae6fd] text-[#02224d]'
                : 'text-slate-300 hover:text-white hover:bg-sky-950/50'
                }`}
              title="Download Ocean Intelligence PDF Report"
            >
              <Download className="w-4 h-4" />
              <span>Downloads</span>
            </button>

          </div>

          {/* Bottom Motto & Version */}
          <div className="pt-4 border-t border-sky-900/30 text-[10px] font-mono tracking-widest text-slate-500 space-y-1 uppercase">
            <div>OBSERVE</div>
            <div>UNDERSTAND</div>
            <div>PREDICT</div>
            <div>PROTECT</div>
            <div className="pt-2 text-sky-400/80 font-normal">v1.0.0</div>
          </div>

        </aside>

        {/* ------------------------------------------------------------
            CENTER MAIN DASHBOARD CONSOLE (PAGES & WIDGETS)
           ------------------------------------------------------------ */}
        <main className="flex-1 overflow-y-auto p-6 space-y-5 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#082a5c]/20 via-[#020b18] to-[#020b18]">

          {/* ============================================================
              1. HEADER: SCIENTIFIC OCEAN OBSERVATORY & REGION TITLE
             ============================================================ */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-semibold tracking-[0.25em] text-sky-400 uppercase font-sans">
                SCIENTIFIC OCEAN OBSERVATORY
              </div>

              <div className="relative inline-block mt-0.5">
                <button
                  onClick={() => setIsRegionDropdownOpen(!isRegionDropdownOpen)}
                  className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans flex items-center gap-2 hover:text-sky-300 transition-colors"
                >
                  <span>North Indian Ocean</span>
                  <ChevronDown className="w-5 h-5 text-sky-400" />
                </button>

                {isRegionDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-[#061836] border border-sky-500/30 rounded-2xl p-2 shadow-2xl z-50 backdrop-blur-xl">
                    <button
                      onClick={() => {
                        setSelectedLocation({ lat: '16.43', lng: '84.47', isValid: true, region: 'Bay of Bengal' });
                        setIsRegionDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-sky-500/20 text-white transition-colors"
                    >
                      Bay of Bengal (16.43° N, 84.47° E)
                    </button>
                    <button
                      onClick={() => {
                        setSelectedLocation({ lat: '15.00', lng: '70.00', isValid: true, region: 'Arabian Sea' });
                        setIsRegionDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-sky-500/20 text-white transition-colors"
                    >
                      Arabian Sea (15.00° N, 70.00° E)
                    </button>
                  </div>
                )}
              </div>

              <div className="text-xs text-slate-400 font-sans mt-1 flex flex-wrap items-center gap-2">
                <span>Arabian Sea</span>
                <span className="text-slate-600">|</span>
                <span>Bay of Bengal</span>
                <span className="text-slate-600">|</span>
                <span className="text-sky-300 font-mono">
                  {selectedLocation ? `${selectedLocation.lat}° N, ${selectedLocation.lng}° E` : 'Select coordinate on map'}
                </span>
                <span className="text-slate-600">|</span>
                <span>Grid: 0.25° × 0.25°</span>
              </div>
            </div>

            {/* Back to Home Landing Button */}
            <button
              onClick={onBackToHome}
              className="self-start sm:self-auto px-4 py-2 rounded-full border border-sky-500/30 hover:border-sky-400 bg-sky-950/40 hover:bg-sky-900/60 text-xs font-sans font-semibold text-slate-200 hover:text-white transition-all shadow-md flex items-center gap-1.5"
            >
              <span>Back to Home</span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
            </button>
          </div>



          {/* ============================================================
              3. MIDDLE SECTION: INTERACTIVE MAP + RIGHT DETAILS & CHART
             ============================================================ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">

            {/* ------------------------------------------------------------
                LEFT / CENTER: LARGE OCEAN MAP CARD (8 cols)
               ------------------------------------------------------------ */}
            <div className="lg:col-span-8 rounded-3xl bg-[#061633]/80 border border-sky-500/25 overflow-hidden shadow-2xl relative flex flex-col min-h-[620px] h-full">

              {/* Floating Filter Pills on Top of Map */}
              <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <div className="flex flex-wrap items-center gap-2 pointer-events-auto">

                  {/* Pill 1: Variable Selector */}
                  <div className="relative">
                    <button
                      onClick={() => setActiveLayer(activeLayer === 'sst' ? 'sss' : 'sst')}
                      className="px-3.5 py-1.5 rounded-xl bg-[#040e22]/90 hover:bg-[#061836] border border-sky-500/30 text-xs font-sans font-medium text-white flex items-center gap-2 shadow-lg backdrop-blur-md"
                    >
                      <Thermometer className="w-3.5 h-3.5 text-sky-400" />
                      <span>{activeLayer === 'sst' ? 'Sea Surface Temperature' : 'Sea Surface Salinity'}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>

                  {/* Pill 2: Date Selector */}
                  <div className="relative">
                    <button className="px-3.5 py-1.5 rounded-xl bg-[#040e22]/90 hover:bg-[#061836] border border-sky-500/30 text-xs font-mono text-white flex items-center gap-2 shadow-lg backdrop-blur-md">
                      <Calendar className="w-3.5 h-3.5 text-sky-400" />
                      <span>{selectedDate}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>

                  {/* Pill 3: Layers */}
                  <div className="relative">
                    <button className="px-3.5 py-1.5 rounded-xl bg-[#040e22]/90 hover:bg-[#061836] border border-sky-500/30 text-xs font-sans font-medium text-white flex items-center gap-2 shadow-lg backdrop-blur-md">
                      <Layers className="w-3.5 h-3.5 text-sky-400" />
                      <span>Layers (5)</span>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>

                </div>


              </div>

              {/* Map Zoom Controls on Left Edge */}
              <div className="absolute top-20 left-4 z-20 flex flex-col gap-1.5 pointer-events-auto">
                <button
                  onClick={() => mapRef.current?.zoomIn()}
                  className="w-8 h-8 rounded-xl bg-[#040e22]/90 hover:bg-[#061836] border border-sky-500/30 text-white flex items-center justify-center shadow-lg backdrop-blur-md transition-colors"
                  title="Zoom In"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => mapRef.current?.zoomOut()}
                  className="w-8 h-8 rounded-xl bg-[#040e22]/90 hover:bg-[#061836] border border-sky-500/30 text-white flex items-center justify-center shadow-lg backdrop-blur-md transition-colors"
                  title="Zoom Out"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              {/* MapLibre Map Component Container */}
              <div className="w-full h-full relative">
                <MapLibreOceanMap
                  ref={mapRef}
                  selectedDepth={selectedDepth}
                  setSelectedDepth={setSelectedDepth}
                  onOpenArgoModal={() => setIsArgoModalOpen(true)}
                  onMapClick={handleMapClick}
                  selectedLocation={selectedLocation}
                />
              </div>




            </div>

            {/* ------------------------------------------------------------
                RIGHT SIDE STACK: LOCATION DETAILS & DEPTH PROFILE (4 cols)
               ------------------------------------------------------------ */}
            <div className="lg:col-span-4 flex flex-col gap-5 justify-between">

              {/* Top Card: LOCATION DETAILS */}
              <div className="rounded-3xl bg-[#061633]/80 border border-sky-500/25 p-5 backdrop-blur-md shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-white font-sans uppercase">
                      <Crosshair className="w-4 h-4 text-sky-400" />
                      <span>LOCATION DETAILS</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-semibold">
                      {selectedLocation ? 'ACTIVE POINT' : 'AWAITING SELECTION'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 items-center">

                    {/* Left: 4 Metadata stats */}
                    <div className="space-y-3 font-sans">
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Latitude</div>
                        <div className="text-sm font-bold text-white font-mono">{selectedLocation ? `${selectedLocation.lat}° N` : '--'}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Longitude</div>
                        <div className="text-sm font-bold text-white font-mono">{selectedLocation ? `${selectedLocation.lng}° E` : '--'}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Region</div>
                        <div className="text-xs font-semibold text-sky-200">{selectedLocation ? (selectedLocation.region || 'Indian Ocean') : 'Click map to select'}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Date</div>
                        <div className="text-xs font-semibold text-slate-200 font-mono">{selectedDate}</div>
                      </div>
                    </div>

                    {/* Right: Inset Mini-Map Satellite Thumbnail with Targeting Reticle */}
                    <div className="relative h-28 rounded-2xl overflow-hidden border border-sky-500/40 bg-[#020917] shadow-inner">
                      <img
                        src="/images/hero-ocean.jpg"
                        alt="Regional Satellite Inset"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                      {/* Reticle Box in center */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-cyan-400 bg-cyan-400/20 rounded shadow-[0_0_10px_rgba(0,242,255,0.6)] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                      </div>
                      <div className="absolute bottom-1 right-2 text-[8px] font-mono text-cyan-300">
                        INSET ZOOM
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Original Depth Profile Chart matching user's screenshot */}
              <div className="flex-1 flex flex-col">
                <DepthProfileChart 
                  selectedDepth={selectedDepth}
                  onSelectDepth={setSelectedDepth}
                  selectedLocation={selectedLocation}
                  activeMetric={activeMetric}
                  inferenceData={inferenceData}
                  isInferencing={isInferencing}
                />
              </div>

            </div>

          </div>

          {/* ============================================================
              4. BOTTOM ROW: TIME CONTROLS + MODEL OUTPUT + SATELLITE INPUTS
             ============================================================ */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {/* ------------------------------------------------------------
                CARD 1: TIME CONTROLS
               ------------------------------------------------------------ */}
            <div className="rounded-3xl bg-[#061633]/80 border border-sky-500/25 p-5 backdrop-blur-md shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-white font-sans uppercase mb-3">
                  <Calendar className="w-4 h-4 text-sky-400" />
                  <span>TIME CONTROLS</span>
                </div>

                {/* Date Display */}
                <div className="text-sm font-bold text-white font-mono mb-2">
                  {selectedDate}
                </div>

                {/* Scrubber & Play/Pause Controls */}
                <div className="flex items-center gap-3 mb-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-sky-500 flex items-center justify-center text-slate-950 font-bold shadow-[0_0_15px_rgba(56,189,248,0.4)] hover:scale-105 transition-transform shrink-0"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-slate-950" /> : <Play className="w-4 h-4 fill-slate-950 ml-0.5" />}
                  </button>

                  {/* Slider Track */}
                  <div className="flex-1 relative flex items-center">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={selectedDate === '2020-01-01' ? 40 : 65}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        const year = 2018 + Math.floor((val / 100) * 5);
                        setSelectedDate(`${year}-05-15`);
                      }}
                      className="w-full h-1.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-cyan-400"
                    />
                  </div>

                  {/* Step Buttons */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        const d = new Date(selectedDate);
                        d.setDate(d.getDate() - 1);
                        setSelectedDate(d.toISOString().split('T')[0]);
                      }}
                      className="p-1.5 rounded-lg bg-[#040e22] hover:bg-[#061836] border border-sky-500/30 text-slate-300 hover:text-white transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        const d = new Date(selectedDate);
                        d.setDate(d.getDate() + 1);
                        setSelectedDate(d.toISOString().split('T')[0]);
                      }}
                      className="p-1.5 rounded-lg bg-[#040e22] hover:bg-[#061836] border border-sky-500/30 text-slate-300 hover:text-white transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Step Interval Dropdown */}
                  <div className="px-2 py-1 rounded-lg bg-[#040e22] border border-sky-500/30 text-[10px] font-mono text-slate-300 flex items-center gap-1">
                    <span>1 day</span>
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                  </div>
                </div>
              </div>

              {/* Subtext */}
              <div className="text-[10px] text-slate-400 font-sans pt-2 border-t border-sky-900/30">
                Temporal Resolution: <span className="text-slate-300 font-semibold">Daily</span> &nbsp;|&nbsp; Available: <span className="text-slate-300 font-semibold">2018 – 2023</span>
              </div>
            </div>

            {/* ------------------------------------------------------------
                CARD 2: MODEL OUTPUT
               ------------------------------------------------------------ */}
            <div className="rounded-3xl bg-[#061633]/80 border border-sky-500/25 p-5 backdrop-blur-md shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-white font-sans uppercase">
                    <Box className="w-4 h-4 text-sky-400" />
                    <span>MODEL OUTPUT</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    HIGH RELIABILITY
                  </span>
                </div>

                {/* 3 Metrics Row */}
                <div className="grid grid-cols-3 gap-2 text-center pt-2">
                  <div>
                    <div className="text-[10px] text-slate-400 font-sans leading-tight">
                      Predicted Temperature<br />(0 m)
                    </div>
                    <div className="text-2xl font-extrabold text-white font-mono mt-2">
                      {isInferencing ? '...' : `${currentDepthTemp} °C`}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-slate-400 font-sans leading-tight">
                      Uncertainty (±)
                    </div>
                    <div className="text-2xl font-extrabold text-cyan-400 font-mono mt-2">
                      {isInferencing ? '...' : (
                        (() => {
                          const pt = chartData.find(d => d.depth === selectedDepth) || chartData[0];
                          if (pt && pt.uncertaintyUpper) {
                            return `± ${Math.abs(pt.uncertaintyUpper - pt.temp).toFixed(2)} °C`;
                          }
                          return '± 0.02 °C';
                        })()
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-slate-400 font-sans leading-tight">
                      Confidence
                    </div>
                    <div className="text-2xl font-extrabold text-sky-300 font-mono mt-2">
                      {isInferencing ? '...' : (inferenceData?.reliability ? `${inferenceData.reliability}%` : '97.7%')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 font-sans pt-2 border-t border-sky-900/30">
                Inference Model: <span className="text-slate-300 font-semibold">PINN 3D Deep Ocean</span>
              </div>
            </div>

            {/* ------------------------------------------------------------
                CARD 3: SATELLITE INPUTS
               ------------------------------------------------------------ */}
            <div className="rounded-3xl bg-[#061633]/80 border border-sky-500/25 p-5 backdrop-blur-md shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-white font-sans uppercase">
                    <Layers className="w-4 h-4 text-sky-400" />
                    <span>SATELLITE INPUTS</span>
                  </div>
                  <span className="text-[10px] font-mono text-sky-300 bg-sky-950/80 border border-sky-500/30 px-2.5 py-0.5 rounded-full font-bold">
                    7 CHANNELS
                  </span>
                </div>

                {/* 6 Quick Channel Buttons with live backend values */}
                <div className="grid grid-cols-6 gap-2 pt-2">
                  <button
                    onClick={() => setActiveLayer('sst')}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${activeLayer === 'sst'
                      ? 'bg-sky-500/30 border-sky-400 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                      : 'bg-[#040e22] border-sky-500/20 text-slate-300 hover:text-white hover:bg-[#061836]'
                      }`}
                  >
                    <Thermometer className="w-4 h-4 text-amber-400 mb-1" />
                    <span className="text-[9px] font-mono font-semibold">SST</span>
                    <span className="text-[10px] font-mono text-amber-300 font-bold mt-0.5">
                      {isInferencing ? '...' : inferenceData?.inputs?.sst ? `${Number(inferenceData.inputs.sst).toFixed(1)}°` : '28.5°'}
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveLayer('sss')}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${activeLayer === 'sss'
                      ? 'bg-sky-500/30 border-sky-400 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                      : 'bg-[#040e22] border-sky-500/20 text-slate-300 hover:text-white hover:bg-[#061836]'
                      }`}
                  >
                    <Droplets className="w-4 h-4 text-cyan-400 mb-1" />
                    <span className="text-[9px] font-mono font-semibold">SSS</span>
                    <span className="text-[10px] font-mono text-cyan-300 font-bold mt-0.5">
                      {isInferencing ? '...' : inferenceData?.inputs?.sss ? `${Number(inferenceData.inputs.sss).toFixed(1)}` : '36.4'}
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveLayer('ssh')}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${activeLayer === 'ssh'
                      ? 'bg-sky-500/30 border-sky-400 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                      : 'bg-[#040e22] border-sky-500/20 text-slate-300 hover:text-white hover:bg-[#061836]'
                      }`}
                  >
                    <Waves className="w-4 h-4 text-blue-400 mb-1" />
                    <span className="text-[9px] font-mono font-semibold">SSH</span>
                    <span className="text-[10px] font-mono text-blue-300 font-bold mt-0.5">
                      {isInferencing ? '...' : inferenceData?.inputs?.ssh ? `${Number(inferenceData.inputs.ssh).toFixed(2)}m` : '0.35m'}
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveLayer('winds')}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${activeLayer === 'winds'
                      ? 'bg-sky-500/30 border-sky-400 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                      : 'bg-[#040e22] border-sky-500/20 text-slate-300 hover:text-white hover:bg-[#061836]'
                      }`}
                  >
                    <Wind className="w-4 h-4 text-teal-400 mb-1" />
                    <span className="text-[9px] font-mono font-semibold">Winds</span>
                    <span className="text-[10px] font-mono text-teal-300 font-bold mt-0.5">
                      {isInferencing ? '...' : inferenceData?.inputs?.u_wind ? `${Math.hypot(Number(inferenceData.inputs.u_wind), Number(inferenceData.inputs.v_wind)).toFixed(1)}` : '2.7'}
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveLayer('chlorophyll')}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${activeLayer === 'chlorophyll'
                      ? 'bg-sky-500/30 border-sky-400 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                      : 'bg-[#040e22] border-sky-500/20 text-slate-300 hover:text-white hover:bg-[#061836]'
                      }`}
                  >
                    <Sparkles className="w-4 h-4 text-emerald-400 mb-1" />
                    <span className="text-[8px] font-mono font-semibold">Chloro</span>
                    <span className="text-[10px] font-mono text-emerald-300 font-bold mt-0.5">
                      0.28
                    </span>
                  </button>

                  <button
                    onClick={() => { }}
                    className="flex flex-col items-center justify-center p-2 rounded-xl border bg-[#040e22] border-sky-500/20 text-slate-400 hover:text-white hover:bg-[#061836] transition-all"
                  >
                    <Compass className="w-4 h-4 text-indigo-400 mb-1" />
                    <span className="text-[9px] font-mono font-semibold">Current</span>
                    <span className="text-[10px] font-mono text-indigo-300 font-bold mt-0.5">
                      {isInferencing ? '...' : inferenceData?.inputs?.u_curr ? `${Math.hypot(Number(inferenceData.inputs.u_curr), Number(inferenceData.inputs.v_curr)).toFixed(2)}` : '0.19'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 font-sans pt-2 border-t border-sky-900/30">
                Active Ingestion: <span className="text-slate-300 font-semibold">Sentinel-3 & Sentinel-6</span>
              </div>
            </div>

          </div>

        </main>

      </div>

      {/* ============================================================
          MODALS & FULLSCREEN OVERLAYS
         ============================================================ */}
      {/* 3D Grid Cell Visualizer Overlay */}
      {isGridCellOpen && (
        <GridCellVisualizer
          onClose={() => setIsGridCellOpen(false)}
          inferenceData={inferenceData}
          selectedLocation={selectedLocation}
          selectedDate={selectedDate}
        />
      )}

      {/* ARGO Float In-situ Validation Modal */}
      <ARGOValidationModal
        isOpen={isArgoModalOpen}
        onClose={() => setIsArgoModalOpen(false)}
        inferenceData={inferenceData}
        selectedLocation={selectedLocation}
        selectedDate={selectedDate}
      />

    </div>
  );
}
