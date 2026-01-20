import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Create a lazy-initialized client to avoid build-time errors when env vars aren't set
let supabaseClient: SupabaseClient | null = null;

export const supabase = {
  get client() {
    if (!supabaseClient && supabaseUrl && supabaseAnonKey) {
      supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
    }
    return supabaseClient;
  },
  from(table: string) {
    if (!this.client) {
      throw new Error('Supabase not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables.');
    }
    return this.client.from(table);
  },
};

// Database types for Supabase tables
export interface Database {
  public: {
    Tables: {
      design_sessions: {
        Row: {
          id: string;
          location_lat: number;
          location_lng: number;
          location_address: string;
          property_type: string;
          amenity_tier: string;
          satellite_image_url: string | null;
          site_plan_image_url: string | null;
          amenities: unknown;
          status: string;
          created_at: string;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          location_lat: number;
          location_lng: number;
          location_address: string;
          property_type: string;
          amenity_tier: string;
          satellite_image_url?: string | null;
          site_plan_image_url?: string | null;
          amenities?: unknown;
          status?: string;
          created_at?: string;
          completed_at?: string | null;
        };
        Update: {
          id?: string;
          location_lat?: number;
          location_lng?: number;
          location_address?: string;
          property_type?: string;
          amenity_tier?: string;
          satellite_image_url?: string | null;
          site_plan_image_url?: string | null;
          amenities?: unknown;
          status?: string;
          created_at?: string;
          completed_at?: string | null;
        };
      };
      leads: {
        Row: {
          id: string;
          email: string;
          first_name: string;
          phone: string | null;
          session_id: string;
          property_address: string;
          property_type: string;
          amenity_tier: string;
          marketing_consent: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          first_name: string;
          phone?: string | null;
          session_id: string;
          property_address: string;
          property_type: string;
          amenity_tier: string;
          marketing_consent?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          first_name?: string;
          phone?: string | null;
          session_id?: string;
          property_address?: string;
          property_type?: string;
          amenity_tier?: string;
          marketing_consent?: boolean;
          created_at?: string;
        };
      };
    };
  };
}

// SQL to create the tables (run this in Supabase SQL editor):
/*
-- Design sessions table
CREATE TABLE design_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  location_lat DECIMAL(10, 7) NOT NULL,
  location_lng DECIMAL(10, 7) NOT NULL,
  location_address TEXT NOT NULL,
  property_type TEXT NOT NULL CHECK (property_type IN ('coastal', 'mountain', 'rural', 'urban')),
  amenity_tier TEXT NOT NULL CHECK (amenity_tier IN ('essential', 'competitive', 'luxury')),
  satellite_image_url TEXT,
  site_plan_image_url TEXT,
  amenities JSONB DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Leads table
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  first_name TEXT NOT NULL,
  phone TEXT,
  session_id UUID REFERENCES design_sessions(id),
  property_address TEXT NOT NULL,
  property_type TEXT NOT NULL,
  amenity_tier TEXT NOT NULL,
  marketing_consent BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_session_id ON leads(session_id);
CREATE INDEX idx_design_sessions_status ON design_sessions(status);

-- Enable RLS
ALTER TABLE design_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous access for creating sessions and leads (public lead magnet)
CREATE POLICY "Allow anonymous insert" ON design_sessions FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow anonymous select" ON design_sessions FOR SELECT TO anon USING (true);
CREATE POLICY "Allow anonymous update" ON design_sessions FOR UPDATE TO anon USING (true);

CREATE POLICY "Allow anonymous insert leads" ON leads FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow anonymous select leads" ON leads FOR SELECT TO anon USING (true);
*/
