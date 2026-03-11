"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface MapBeach {
  id: number;
  name: string;
  slug: string;
  latitude: number;
  longitude: number;
  region: string;
  location: string;
}

interface MapProps {
  beaches: MapBeach[];
  center?: [number, number];
  zoom?: number;
  className?: string;
  singleBeach?: boolean;
}

export default function Map({
  beaches,
  center = [55.3, -3.5],
  zoom = 5.5,
  className = "h-[500px] w-full rounded-xl",
  singleBeach = false,
}: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView(center, zoom);
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    const seaGlassIcon = L.divIcon({
      className: "sea-glass-marker",
      html: `<div style="
        width: 28px;
        height: 28px;
        background: linear-gradient(135deg, #0ea5e9, #06b6d4);
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      "></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14],
    });

    for (const beach of beaches) {
      const marker = L.marker([beach.latitude, beach.longitude], {
        icon: seaGlassIcon,
      }).addTo(map);

      if (singleBeach) {
        marker.bindPopup(`<strong>${beach.name}</strong><br/>${beach.location}`);
      } else {
        marker.bindPopup(
          `<a href="/beach/${beach.slug}" style="text-decoration:none;color:#0ea5e9;font-weight:600;font-size:14px;">${beach.name}</a><br/><span style="color:#666;font-size:12px;">${beach.location}</span>`
        );
      }
    }

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [beaches, center, zoom, singleBeach]);

  return <div ref={mapRef} className={className} />;
}
