export type VesselSegment = "capesize" | "panamax" | "supramax" | "container" | "tanker";

export type VesselStatus = "laden" | "ballast" | "anchored" | "in_port";

export interface VesselPosition {
  mmsi: string;
  name: string;
  lat: number;
  lng: number;
  heading: number;
  speed: number;
  segment: VesselSegment;
  status: VesselStatus;
  destination?: string;
  eta?: string;
  timestamp: string;
}

export interface VesselTrack {
  mmsi: string;
  positions: Array<{
    lat: number;
    lng: number;
    timestamp: string;
  }>;
}
