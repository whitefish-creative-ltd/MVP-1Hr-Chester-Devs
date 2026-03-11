"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("@/components/Map"), { ssr: false });

interface MapBeach {
  id: number;
  name: string;
  slug: string;
  latitude: number;
  longitude: number;
  region: string;
  location: string;
}

interface MapWrapperProps {
  beaches: MapBeach[];
  center?: [number, number];
  zoom?: number;
  className?: string;
  singleBeach?: boolean;
}

export default function MapWrapper(props: MapWrapperProps) {
  return <Map {...props} />;
}
