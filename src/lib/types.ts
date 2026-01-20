export type PropertyType = 'coastal' | 'mountain' | 'rural' | 'urban';

export type AmenityTier = 'essential' | 'competitive' | 'luxury';

export interface PropertyLocation {
  lat: number;
  lng: number;
  address: string;
  placeId?: string;
}

export interface DesignSession {
  id: string;
  location: PropertyLocation;
  propertyType: PropertyType;
  amenityTier: AmenityTier;
  satelliteImageUrl?: string;
  sitePlanImageUrl?: string;
  amenities: Amenity[];
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  completedAt?: string;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  roiImpact: string;
  costRange: string;
  icon?: string;
}

export interface Lead {
  id: string;
  email: string;
  firstName: string;
  phone?: string;
  sessionId: string;
  propertyAddress: string;
  propertyType: PropertyType;
  amenityTier: AmenityTier;
  createdAt: string;
  marketingConsent: boolean;
}

export interface ProcessingStatus {
  stage: 'analyzing' | 'designing' | 'adding_amenities' | 'finalizing' | 'complete' | 'error';
  progress: number;
  message?: string;
  resultId?: string;
  error?: string;
}

export interface TierInfo {
  id: AmenityTier;
  label: string;
  subtitle: string;
  investmentRange: string;
  roiContext: string;
  amenities: string[];
}

export interface PropertyTypeInfo {
  id: PropertyType;
  label: string;
  icon: string;
  description: string;
}

// API Response types
export interface GenerateResponse {
  success: boolean;
  sessionId?: string;
  error?: string;
}

export interface LeadResponse {
  success: boolean;
  leadId?: string;
  error?: string;
}
