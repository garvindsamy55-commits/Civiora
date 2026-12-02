import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { CivicIssue } from '../data/mockCivicData';

interface CivicMapProps {
  issues: CivicIssue[];
  height?: string;
  interactiveSelect?: boolean;
  selectedCoords?: { lat: number; lng: number } | null;
  onSelectCoords?: (coords: { lat: number; lng: number }) => void;
}

const SEVERITY_COLORS: Record<string, string> = {
  critical: '#FF756E',
  high: '#FFB547',
  medium: '#39BDF8',
  low: '#64D99A',
};

export const CivicMap: React.FC<CivicMapProps> = ({
  issues,
  height = '380px',
  interactiveSelect = false,
  selectedCoords,
  onSelectCoords,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const markersLayer = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current, {
      center: [28.6139, 77.209],
      zoom: 13,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    markersLayer.current = L.layerGroup().addTo(map);
    mapInstance.current = map;

    if (interactiveSelect && onSelectCoords) {
      map.on('click', (e: L.LeafletMouseEvent) => {
        onSelectCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
      });
    }

    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      clearTimeout(resizeTimer);
      map.remove();
      mapInstance.current = null;
    };
  }, [interactiveSelect, onSelectCoords]);

  useEffect(() => {
    if (!markersLayer.current) return;
    markersLayer.current.clearLayers();

    issues.forEach((issue) => {
      const color = SEVERITY_COLORS[issue.severity] || '#13C6B0';
      const marker = L.circleMarker([issue.lat, issue.lng], {
        radius: issue.severity === 'critical' ? 10 : 8,
        fillColor: color,
        color: '#FFFFFF',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9,
      });

      marker.bindPopup(`
        <div style="font-family: Inter, sans-serif; min-width: 180px;">
          <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; color: ${color}; margin-bottom: 4px;">
            ${issue.severity} • ${issue.id}
          </div>
          <div style="font-weight: 600; font-size: 13px; margin-bottom: 4px; color: #10152B;">
            ${issue.title}
          </div>
          <div style="font-size: 11px; color: #475569;">
            ${issue.location}
          </div>
        </div>
      `);

      marker.addTo(markersLayer.current!);
    });

    if (selectedCoords) {
      const pin = L.circleMarker([selectedCoords.lat, selectedCoords.lng], {
        radius: 11,
        fillColor: '#13C6B0',
        color: '#FFFFFF',
        weight: 3,
        opacity: 1,
        fillOpacity: 1,
      });
      pin.bindPopup('<b>Selected Issue Location</b>').openPopup();
      pin.addTo(markersLayer.current!);
      mapInstance.current?.setView([selectedCoords.lat, selectedCoords.lng], 15, { animate: true });
    }
  }, [issues, selectedCoords]);

  return (
    <div
      ref={mapRef}
      style={{ height, width: '100%' }}
      className="rounded-2xl overflow-hidden border border-[var(--glass-border)] shadow-lg"
    />
  );
};
