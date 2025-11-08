/**
 * Shared TypeScript types for BottlesYo frontend
 */

export type PinStatus = 'available' | 'claimed' | 'picked_up' | 'completed';

export interface Location {
  lat: number;
  lng: number;
  address?: string;
}

export interface Pin {
  pinId: string;
  creatorId: string;
  collectorId?: string;
  location: Location;
  bottleCount: number;
  estimatedValue: number;
  imageUrl?: string;
  status: PinStatus;
  claimExpiry?: number; // Unix timestamp
  createdAt: number;
  completedAt?: number;
}

export interface User {
  userId: string;
  name: string;
  phoneNumber?: string;
  reputation: number; // 0-5 stars
  totalPickups: number;
  createdAt: number;
}

export interface CreatePinRequest {
  bottleCount: number;
  location: Location;
  imageUrl?: string;
}

export interface NearbyPinsRequest {
  lat: number;
  lng: number;
  radius: number; // in meters
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
