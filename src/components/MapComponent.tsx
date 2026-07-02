import React, { useState, useMemo } from 'react';
import { Complaint } from '../types';
import { useComplaints } from '../context/ComplaintContext';
import { MapPin, Filter, Search, Eye, AlertCircle, RefreshCw, Layers, Globe } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';
import { Link } from 'react-router-dom';
import { APIProvider, Map as GoogleMap, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const GOOGLE_MAPS_API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(GOOGLE_MAPS_API_KEY) && 
  GOOGLE_MAPS_API_KEY !== 'YOUR_API_KEY' && 
  GOOGLE_MAPS_API_KEY !== 'MY_GOOGLE_MAPS_KEY' && 
  GOOGLE_MAPS_API_KEY.trim() !== '';

export const MapComponent: React.FC = () => {
  const { complaints } = useComplaints();
  const [mapMode, setMapMode] = useState<'vector' | 'google' | 'satellite'>('vector');

  
  // Filter states
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(complaints[0] || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [nearbyOnly, setNearbyOnly] = useState(false);

  // Map boundaries representing Delhi NCR / Dwarka Coordinates
  const mapCenterLat = 28.575;
  const mapCenterLng = 77.065;
  const latRange = 0.08; // Latitude height
  const lngRange = 0.16; // Longitude width

  // Filter complaints
  const filteredComplaints = useMemo(() => {
    return complaints.filter(c => {
      if (statusFilter !== 'all' && c.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
      if (priorityFilter !== 'all' && c.priority !== priorityFilter) return false;
      
      if (nearbyOnly) {
        // Mock nearby check: within 0.02 deg
        const dist = Math.sqrt(Math.pow(c.latitude - mapCenterLat, 2) + Math.pow(c.longitude - mapCenterLng, 2));
        if (dist > 0.025) return false;
      }

      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = c.title.toLowerCase().includes(query);
        const matchesLocation = c.location.toLowerCase().includes(query);
        const matchesDesc = c.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLocation && !matchesDesc) return false;
      }

      return true;
    });
  }, [complaints, statusFilter, categoryFilter, priorityFilter, nearbyOnly, searchQuery]);

  // Convert lat/lng coordinates to percentage offsets for positioning markers
  const getMarkerPosition = (lat: number, lng: number) => {
    // Standard linear scaling to SVG 100% canvas
    const x = ((lng - (mapCenterLng - lngRange / 2)) / lngRange) * 100;
    const y = (1 - (lat - (mapCenterLat - latRange / 2)) / latRange) * 100; // Invert Y
    return { 
      left: `${Math.min(92, Math.max(8, x))}%`, 
      top: `${Math.min(92, Math.max(8, y))}%` 
    };
  };

  // Get emoji based on category
  const getEmoji = (category: string, status: string) => {
    if (status === 'Resolved') return '✅';
    switch (category) {
      case 'Pothole':
      case 'Road Damage':
        return '🕳️';
      case 'Garbage / Waste Management':
        return '🗑️';
      case 'Water Leakage':
        return '💧';
      case 'Streetlight / Electricity':
        return '🚦';
      case 'Sewage / Drainage':
        return '🚧';
      case 'Public Safety':
        return '⚠️';
      default:
        return '⚠️';
    }
  };

  // Marker border color based on priority
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Emergency':
        return 'ring-4 ring-red-500 animate-pulse bg-red-100';
      case 'High':
        return 'ring-2 ring-orange-400 bg-orange-50';
      case 'Medium':
        return 'ring-2 ring-yellow-400 bg-yellow-50';
      case 'Low':
        return 'ring-2 ring-slate-300 bg-slate-50';
      default:
        return 'ring-2 ring-[#09A1A1] bg-[#E9FFFF]';
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col lg:flex-row h-[620px]">
      
      {/* Side Filters & Issue List */}
      <div className="w-full lg:w-80 border-r border-slate-200 flex flex-col h-1/2 lg:h-full bg-slate-50">
        
        {/* Search */}
        <div className="p-3 border-b border-slate-200 bg-white">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search map location/title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 pl-9 pr-3 py-2 rounded-lg text-sm border-0 focus:ring-2 focus:ring-[#09A1A1] focus:bg-white transition"
            />
          </div>
        </div>

        {/* Filters Select */}
        <div className="p-4 border-b border-slate-200 space-y-3 bg-white">
          <div className="flex items-center justify-between text-xs text-slate-500 uppercase font-bold tracking-wider">
            <span className="flex items-center gap-1"><Filter className="w-3.5 h-3.5" /> Map Filters</span>
            <button 
              onClick={() => {
                setStatusFilter('all');
                setCategoryFilter('all');
                setPriorityFilter('all');
                setNearbyOnly(false);
                setSearchQuery('');
              }}
              className="text-[#09A1A1] hover:underline capitalize"
            >
              Reset
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-md p-1 bg-slate-50 focus:bg-white"
              >
                <option value="all">All Statuses</option>
                <option value="Submitted">Submitted</option>
                <option value="Assigned to Department">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected / Fake">Fake/Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-md p-1 bg-slate-50 focus:bg-white"
              >
                <option value="all">All Categories</option>
                <option value="Road Damage">Road Damage</option>
                <option value="Garbage / Waste Management">Garbage</option>
                <option value="Water Leakage">Water Leakage</option>
                <option value="Sewage / Drainage">Sewage</option>
                <option value="Streetlight / Electricity">Streetlight</option>
                <option value="Public Safety">Public Safety</option>
              </select>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="text-xs text-slate-600 font-semibold cursor-pointer flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={nearbyOnly}
                  onChange={(e) => setNearbyOnly(e.target.checked)}
                  className="rounded text-[#09A1A1] focus:ring-[#09A1A1]"
                />
                Nearby Only (Radius 1.5km)
              </label>
            </div>
          </div>
        </div>

        {/* Mini Issue Results List */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 bg-slate-50">
          <div className="p-3 text-xs text-slate-400 font-bold tracking-wide border-b border-slate-100 uppercase">
            Showing {filteredComplaints.length} Issues
          </div>

          {filteredComplaints.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              <AlertCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              No complaints match the filter.
            </div>
          ) : (
            filteredComplaints.map(comp => (
              <button
                key={comp.id}
                onClick={() => setSelectedComplaint(comp)}
                className={`w-full text-left p-3.5 flex items-start gap-2.5 transition ${
                  selectedComplaint?.id === comp.id ? 'bg-white border-l-4 border-[#09A1A1] shadow-sm' : 'hover:bg-slate-100'
                }`}
              >
                <span className="text-lg flex-shrink-0 mt-0.5">{getEmoji(comp.category, comp.status)}</span>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-800 truncate">{comp.title}</h4>
                  <p className="text-[10px] text-slate-500 truncate flex items-center gap-0.5 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" /> {comp.location}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className={`text-[9px] font-extrabold px-1 rounded uppercase ${
                      comp.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {comp.status}
                    </span>
                    <span className="text-[9px] font-semibold text-[#09A1A1]">👍 {comp.upvotes}</span>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Interactive Vector GIS Canvas */}
      <div className="flex-1 h-1/2 lg:h-full relative overflow-hidden bg-slate-100">
        
        {/* Floating Map Mode Selector */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-xs p-1 rounded-lg shadow-md border border-slate-200 z-30 flex gap-1">
          <button
            type="button"
            onClick={() => setMapMode('vector')}
            className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition cursor-pointer ${
              mapMode === 'vector' ? 'bg-[#09A1A1] text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Vector Grid
          </button>
          <button
            type="button"
            onClick={() => setMapMode('google')}
            className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition cursor-pointer ${
              mapMode === 'google' ? 'bg-[#09A1A1] text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Google Map
          </button>
          <button
            type="button"
            onClick={() => setMapMode('satellite')}
            className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition cursor-pointer ${
              mapMode === 'satellite' ? 'bg-[#09A1A1] text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Satellite View
          </button>
        </div>

        {/* Custom Decorative Vector Grid Map Background */}
        {mapMode === 'vector' && (
          <div className="absolute inset-0 pointer-events-none opacity-40">
            {/* Street lines */}
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <rect width="100%" height="100%" fill="#f1f5f9" />
              
              {/* Expressways */}
              <path d="M 0,200 L 900,200" stroke="#cbd5e1" strokeWidth="18" fill="none" />
              <path d="M 450,0 L 450,600" stroke="#cbd5e1" strokeWidth="18" fill="none" />
              
              {/* Secondary roads */}
              <path d="M 0,100 L 900,100" stroke="#e2e8f0" strokeWidth="8" fill="none" />
              <path d="M 0,400 L 900,400" stroke="#e2e8f0" strokeWidth="8" fill="none" />
              <path d="M 200,0 L 200,600" stroke="#e2e8f0" strokeWidth="8" fill="none" />
              <path d="M 700,0 L 700,600" stroke="#e2e8f0" strokeWidth="8" fill="none" />
              
              {/* Park regions */}
              <rect x="50" y="250" width="120" height="120" rx="10" fill="#dcfce7" />
              <rect x="550" y="50" width="100" height="90" rx="10" fill="#dcfce7" />
              <rect x="750" y="450" width="120" height="120" rx="10" fill="#dcfce7" />

              {/* University Block */}
              <rect x="500" y="280" width="140" height="100" rx="8" fill="#dbeafe" />
            </svg>
          </div>
        )}

        {/* Live Google Maps / Satellite Container */}
        {mapMode !== 'vector' && (
          <div className="absolute inset-0 z-10 w-full h-full">
            {!hasValidKey ? (
              <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
                <AlertCircle className="w-12 h-12 text-[#09A1A1] mb-3 animate-pulse" />
                <h3 className="text-sm font-black text-slate-800">Google Maps API Key Required</h3>
                <p className="text-[11px] text-slate-500 max-w-xs mt-1.5 leading-relaxed">
                  To view real-time maps or satellite imagery, please configure your Google Maps API key.
                </p>
                <div className="mt-4 p-3 bg-white border border-slate-200 rounded-lg text-left text-[10px] text-slate-600 space-y-1.5 max-w-sm">
                  <p><strong>Step 1:</strong> <a href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" target="_blank" rel="noopener noreferrer" className="text-[#09A1A1] underline">Get an API Key</a></p>
                  <p><strong>Step 2:</strong> Open **Settings** (⚙️ gear icon, top-right) &rarr; **Secrets**.</p>
                  <p><strong>Step 3:</strong> Save your key as <code>GOOGLE_MAPS_PLATFORM_KEY</code>.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMapMode('vector')}
                  className="mt-4 bg-[#09A1A1] hover:bg-[#078888] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition shadow-sm cursor-pointer"
                >
                  Return to Vector Grid View
                </button>
              </div>
            ) : (
              <APIProvider apiKey={GOOGLE_MAPS_API_KEY} version="weekly">
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  defaultZoom={11}
                  center={selectedComplaint ? { lat: selectedComplaint.latitude, lng: selectedComplaint.longitude } : { lat: mapCenterLat, lng: mapCenterLng }}
                  style={{ width: '100%', height: '100%' }}
                  mapTypeId={mapMode === 'satellite' ? 'satellite' : 'roadmap'}
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                >
                  {filteredComplaints.map(comp => {
                    const isSelected = selectedComplaint?.id === comp.id;
                    return (
                      <AdvancedMarker
                        key={comp.id}
                        position={{ lat: comp.latitude, lng: comp.longitude }}
                        onClick={() => setSelectedComplaint(comp)}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-lg shadow-lg border-2 border-white transition-all duration-300 hover:scale-125 cursor-pointer ${
                          isSelected ? 'ring-4 ring-[#09A1A1] scale-110 bg-[#E9FFFF]' : 'bg-white'
                        }`}>
                          <span>{getEmoji(comp.category, comp.status)}</span>
                        </div>
                      </AdvancedMarker>
                    );
                  })}
                </GoogleMap>
              </APIProvider>
            )}
          </div>
        )}

        {/* Grid Label Details */}
        {mapMode === 'vector' && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-lg shadow-xs text-[10px] font-bold text-slate-500 uppercase tracking-wide border border-slate-200">
            🌎 GIS Coordinate: Dwarka Sector Grid (New Delhi)
          </div>
        )}

        <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-xs p-2.5 rounded-lg shadow-md border border-slate-200 text-[10px] space-y-1 z-20">
          <p className="font-extrabold text-slate-600 mb-1">LEGEND</p>
          <div className="flex items-center gap-1.5"><span className="text-sm">🕳️</span> <span>Road Potholes</span></div>
          <div className="flex items-center gap-1.5"><span className="text-sm">🗑️</span> <span>Garbage Pile</span></div>
          <div className="flex items-center gap-1.5"><span className="text-sm">💧</span> <span>Water Pipe Leaks</span></div>
          <div className="flex items-center gap-1.5"><span className="text-sm">✅</span> <span>Resolved Complaints</span></div>
        </div>

        {/* Live Markers for Vector Map */}
        {mapMode === 'vector' && filteredComplaints.map(comp => {
          const pos = getMarkerPosition(comp.latitude, comp.longitude);
          const isSelected = selectedComplaint?.id === comp.id;

          return (
            <button
              key={comp.id}
              onClick={() => setSelectedComplaint(comp)}
              style={{ left: pos.left, top: pos.top }}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-xl shadow-lg border-2 border-white transition-all duration-300 hover:scale-125 hover:z-30 cursor-pointer ${
                isSelected ? 'ring-4 ring-[#09A1A1] scale-120 z-20 bg-[#E9FFFF]' : getPriorityColor(comp.priority)
              }`}
            >
              <span className="relative z-10">{getEmoji(comp.category, comp.status)}</span>
              {/* Pulsing indicator for emergency */}
              {comp.priority === 'Emergency' && (
                <span className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-25"></span>
              )}
            </button>
          );
        })}

        {/* Floating Detail Drawer Popup */}
        {selectedComplaint && (
          <div className="absolute bottom-4 left-4 right-4 lg:right-auto lg:w-[380px] bg-white border border-slate-200 p-4 rounded-xl shadow-xl z-20 flex items-start gap-3 animate-slideUp">
            <span className="text-3xl flex-shrink-0 mt-1">
              {getEmoji(selectedComplaint.category, selectedComplaint.status)}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                <StatusBadge status={selectedComplaint.status} />
                {selectedComplaint.priority !== 'Unassigned' && (
                  <PriorityBadge priority={selectedComplaint.priority} />
                )}
              </div>
              <h3 className="font-extrabold text-sm text-slate-800 truncate mb-0.5">
                {selectedComplaint.title}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2 mb-2">
                {selectedComplaint.description}
              </p>
              
              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-semibold mb-3">
                <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                <span className="truncate">{selectedComplaint.location}</span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
                <span className="text-xs font-bold text-slate-700">👍 {selectedComplaint.upvotes} Upvotes</span>
                <Link
                  to={`/user/complaint/${selectedComplaint.id}`}
                  className="bg-[#09A1A1] hover:bg-[#078888] text-white font-bold text-[11px] px-3 py-1.5 rounded-lg shadow-sm transition"
                >
                  Inspect details
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};