import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { useComplaints } from '../context/ComplaintContext';
import { Complaint } from '../types';
import { AlertTriangle, MapPin, Eye, ThumbsUp, CheckCircle, Info, Layers } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix leaflet default icon issue
const iconUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png';
const shadowUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: iconUrl,
  shadowUrl: shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom colored markers for civic categories
const createCustomMarker = (category: string) => {
  let color = '#10b981'; // Default Emerald
  let iconEmoji = '📍';

  if (category.toLowerCase().includes('pothole') || category.toLowerCase().includes('road')) {
    color = '#ef4444'; // Red for potholes
    iconEmoji = '🚧';
  } else if (category.toLowerCase().includes('garbage') || category.toLowerCase().includes('waste') || category.toLowerCase().includes('sanitation') || category.toLowerCase().includes('dumping')) {
    color = '#f97316'; // Orange for garbage
    iconEmoji = '🗑️';
  } else if (category.toLowerCase().includes('water') || category.toLowerCase().includes('leak')) {
    color = '#06b6d4'; // Cyan for water leak
    iconEmoji = '💧';
  } else if (category.toLowerCase().includes('light') || category.toLowerCase().includes('electricity')) {
    color = '#eab308'; // Yellow for lights
    iconEmoji = '💡';
  } else if (category.toLowerCase().includes('park') || category.toLowerCase().includes('tree') || category.toLowerCase().includes('green')) {
    color = '#10b981'; // Green for parks
    iconEmoji = '🌳';
  } else {
    color = '#8b5cf6'; // Purple for others
    iconEmoji = '📍';
  }

  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${color}; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);"><span style="color: white; font-size: 14px; font-weight: bold;">${iconEmoji}</span></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

const MapView: React.FC = () => {
  const { complaints, addVote, verifyComplaint } = useComplaints();
  const [mapType, setMapType] = useState<'street' | 'satellite'>('street');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [mapCenter, setMapCenter] = useState<[number, number]>([28.4595, 77.0266]); // Gurugram / Delhi NCR fallback default

  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const categories = Array.from(new Set(complaints.map(c => c.category)));
  const statuses = Array.from(new Set(complaints.map(c => c.status)));

  const filteredComplaints = complaints.filter(c => {
    const matchesCat = filterCategory === 'all' || c.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchesCat && matchesStatus;
  });

  const handleSelectComplaint = (c: Complaint) => {
    setSelectedComplaint(c);
    setMapCenter([c.location.lat, c.location.lng]);
  };

  // 1. Initialize Map ONCE on mount
  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // Cleanup if any exists
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }
    if ((container as any)._leaflet_id) {
      delete (container as any)._leaflet_id;
    }
    container.innerHTML = '';

    const map = L.map(container).setView(mapCenter, 13);
    mapRef.current = map;

    // Create a markers group layer
    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []); // Only on mount

  // 2. Handle mapType changes
  useEffect(() => {
    if (!mapRef.current) return;

    // Remove existing tile layer if present
    if (tileLayerRef.current) {
      tileLayerRef.current.remove();
    }

    const urlTemplate = mapType === 'satellite'
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
      : 'https://{s}.tile.openstreetmap.org/{z}/{y}/{x}.png';

    const attribution = mapType === 'satellite'
      ? 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
      : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

    const tileLayer = L.tileLayer(urlTemplate, { attribution });
    tileLayer.addTo(mapRef.current);
    tileLayerRef.current = tileLayer;
  }, [mapType]);

  // 3. Pan map when mapCenter changes
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setView(mapCenter, mapRef.current.getZoom());
    }
  }, [mapCenter]);

  // 4. Update markers layer when complaints list changes
  useEffect(() => {
    if (!mapRef.current || !markersLayerRef.current) return;

    const markersLayer = markersLayerRef.current;
    markersLayer.clearLayers();

    filteredComplaints.forEach(c => {
      const marker = L.marker([c.location.lat, c.location.lng], {
        icon: createCustomMarker(c.category)
      }).addTo(markersLayer);

      const popupDiv = document.createElement('div');
      popupDiv.className = 'custom-leaflet-popup p-1 max-w-[280px]';
      
      const isVideo = c.imageUrl && (c.imageUrl.startsWith('data:video/') || c.imageUrl.endsWith('.mp4') || c.imageUrl.endsWith('.webm'));

      popupDiv.innerHTML = `
        <div class="p-1 max-w-[280px]">
          <div class="flex justify-between items-start gap-2 mb-1.5" style="display: flex; justify-content: space-between; align-items: start; gap: 8px; margin-bottom: 6px;">
            <span class="text-[10px] uppercase font-bold tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded" style="font-size: 10px; text-transform: uppercase; font-weight: bold; color: #059669; background-color: #ecfdf5; padding: 2px 6px; border-radius: 4px;">
              ${c.category}
            </span>
            <span class="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded" style="font-size: 10px; font-weight: 800; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; ${
              c.status === 'Resolved' ? 'background-color: #d1fae5; color: #065f46;' :
              c.status === 'In Progress' ? 'background-color: #eff6ff; color: #1e40af;' :
              'background-color: #ecfdf5; color: #065f46;'
            }">
              ${c.status}
            </span>
          </div>

          <h3 class="font-bold text-sm text-slate-800 leading-tight mb-1" style="font-weight: bold; font-size: 14px; color: #1e293b; line-height: 1.25; margin-bottom: 4px;">${c.title}</h3>
          <p class="text-xs text-slate-500 mb-2 line-clamp-3" style="font-size: 12px; color: #64748b; margin-bottom: 8px; max-height: 72px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;">${c.description}</p>

          ${c.imageUrl ? (
            isVideo ? `
              <video
                src="${c.imageUrl}"
                muted
                autoplay
                loop
                playsinline
                style="width: 100%; height: 96px; object-fit: cover; border-radius: 8px; margin-bottom: 10px; border: 1px solid #f1f5f9;"
              ></video>
            ` : `
              <img
                src="${c.imageUrl}"
                alt="Issue proof"
                referrerpolicy="no-referrer"
                style="width: 100%; height: 96px; object-fit: cover; border-radius: 8px; margin-bottom: 10px; border: 1px solid #f1f5f9;"
              />
            `
          ) : ''}

          <div class="text-[11px] text-slate-400 font-medium mb-2.5 flex items-center gap-1" style="font-size: 11px; color: #94a3b8; font-weight: 500; margin-bottom: 10px; display: flex; align-items: center; gap: 4px;">
            📍 <span class="truncate" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 180px;">${c.location.address}</span>
          </div>

          <!-- Quick interactive controls -->
          <div class="flex items-center gap-2 border-t border-slate-100 pt-2 shrink-0" style="display: flex; gap: 8px; border-top: 1px solid #f1f5f9; padding-top: 8px;">
            <button
              id="upvote-btn-${c.id}"
              class="flex-1 flex items-center justify-center gap-1 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-600 transition-colors py-1 rounded text-xs text-slate-600 font-semibold"
              style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 4px; background-color: #f8fafc; border: none; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; color: #475569; cursor: pointer;"
            >
              👍 <span>Upvote (${c.upvotes})</span>
            </button>
            <button
              id="verify-btn-${c.id}"
              class="flex-1 flex items-center justify-center gap-1 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-600 transition-colors py-1 rounded text-xs text-slate-600 font-semibold"
              style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 4px; background-color: #f8fafc; border: none; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; color: #475569; cursor: pointer;"
            >
              ✅ <span>Verify (${Object.keys(c.verifiedUsers).length})</span>
            </button>
          </div>
        </div>
      `;

      marker.bindPopup(popupDiv);

      marker.on('popupopen', () => {
        const upvoteBtn = document.getElementById(`upvote-btn-${c.id}`);
        const verifyBtn = document.getElementById(`verify-btn-${c.id}`);

        if (upvoteBtn) {
          upvoteBtn.onclick = (e) => {
            e.stopPropagation();
            addVote(c.id, 'up');
          };
        }

        if (verifyBtn) {
          verifyBtn.onclick = (e) => {
            e.stopPropagation();
            verifyComplaint(c.id);
          };
        }
      });
    });
  }, [filteredComplaints, addVote, verifyComplaint]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)] min-h-[500px]">
      {/* Sidebar Controls & Issues List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col h-full overflow-hidden">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-red-500" />
          Interactive Map Explorer
        </h2>

        {/* Filters */}
        <div className="space-y-3 mb-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">Filter Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 outline-none focus:border-emerald-500 transition-all"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">Filter Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 outline-none focus:border-emerald-500 transition-all"
            >
              <option value="all">All Statuses</option>
              {statuses.map(st => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>
        </div>

        {/* List of filtered complaints */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Complaints on Map ({filteredComplaints.length})
          </p>
          {filteredComplaints.map(c => {
            const isSelected = selectedComplaint?.id === c.id;
            return (
              <div
                key={c.id}
                onClick={() => handleSelectComplaint(c)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/40 shadow-sm'
                    : 'border-slate-100 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200'
                }`}
              >
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h4 className="font-semibold text-sm text-slate-800 line-clamp-1">{c.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase shrink-0 ${
                    c.priority === 'critical' ? 'bg-red-100 text-red-700' :
                    c.priority === 'high' ? 'bg-amber-100 text-amber-700' :
                    c.priority === 'medium' ? 'bg-blue-100 text-blue-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {c.priority}
                  </span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 mb-2">{c.description}</p>
                <div className="flex justify-between items-center text-[11px] text-slate-400">
                  <span className="truncate max-w-[150px]">📍 {c.location.address}</span>
                  <span className="font-bold text-emerald-600 shrink-0">{c.status}</span>
                </div>
              </div>
            );
          })}
          {filteredComplaints.length === 0 && (
            <div className="text-center py-8 text-slate-400 text-sm">
              No matching issues found on the map.
            </div>
          )}
        </div>
      </div>

      {/* Map Display Column */}
      <div className="lg:col-span-2 relative bg-slate-100 rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
        {/* Layer Toggler */}
        <div className="absolute top-4 right-4 z-[1000] flex gap-1 bg-white p-1 rounded-xl shadow-md border border-slate-100">
          <button
            onClick={() => setMapType('street')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
              mapType === 'street' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Street View
          </button>
          <button
            onClick={() => setMapType('satellite')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
              mapType === 'satellite' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Satellite View
          </button>
        </div>

        {/* Leaflet Map */}
        <div ref={containerRef} className="flex-1 w-full h-full z-[1]" />
      </div>
    </div>
  );
};

export default MapView;
