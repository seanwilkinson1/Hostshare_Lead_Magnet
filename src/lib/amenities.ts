import type { PropertyType, AmenityTier, TierInfo, PropertyTypeInfo, Amenity } from './types';

export const PROPERTY_TYPES: PropertyTypeInfo[] = [
  {
    id: 'coastal',
    label: 'Coastal / Beach',
    icon: '🌴',
    description: 'Beachfront or coastal properties with ocean views',
  },
  {
    id: 'mountain',
    label: 'Mountain / Forest',
    icon: '🏔️',
    description: 'Mountain retreats and forest cabins',
  },
  {
    id: 'rural',
    label: 'Rural / Country',
    icon: '🌾',
    description: 'Farmhouses, ranches, and country estates',
  },
  {
    id: 'urban',
    label: 'Urban / City',
    icon: '🏙️',
    description: 'City apartments and urban townhomes',
  },
];

export const TIER_INFO: Record<AmenityTier, Omit<TierInfo, 'amenities'>> = {
  essential: {
    id: 'essential',
    label: 'Essential',
    subtitle: 'Guest-Ready Essentials',
    investmentRange: '$500 - $5,000',
    roiContext: '+25% revenue boost',
  },
  competitive: {
    id: 'competitive',
    label: 'Competitive',
    subtitle: 'Stand-Out Features',
    investmentRange: '$5,000 - $15,000',
    roiContext: '+32% RevPAR',
  },
  luxury: {
    id: 'luxury',
    label: 'Luxury',
    subtitle: 'Premium Experience',
    investmentRange: '$15,000+',
    roiContext: '+$58K annual revenue',
  },
};

export const AMENITY_MATRIX: Record<PropertyType, Record<AmenityTier, Amenity[]>> = {
  coastal: {
    essential: [
      {
        id: 'coastal-fire-pit',
        name: 'Beach Fire Pit',
        description: 'Fire pit with comfortable beach seating area',
        roiImpact: '+25% booking rate',
        costRange: '$500 - $2,000',
      },
      {
        id: 'coastal-outdoor-shower',
        name: 'Outdoor Shower',
        description: 'Rinse off sand and saltwater before entering',
        roiImpact: '+15% guest satisfaction',
        costRange: '$300 - $1,500',
      },
      {
        id: 'coastal-tiki-torches',
        name: 'Tiki Torches & Lighting',
        description: 'Atmospheric coastal lighting for evening ambiance',
        roiImpact: '+10% booking rate',
        costRange: '$200 - $800',
      },
      {
        id: 'coastal-hammock',
        name: 'Hammock Station',
        description: 'Relaxing hammock with palm tree views',
        roiImpact: '+12% guest satisfaction',
        costRange: '$150 - $500',
      },
      {
        id: 'coastal-bbq',
        name: 'BBQ Area',
        description: 'Quality grill with prep station for outdoor cooking',
        roiImpact: '+18% booking rate',
        costRange: '$400 - $2,000',
      },
    ],
    competitive: [
      {
        id: 'coastal-hot-tub',
        name: 'Hot Tub with Ocean View',
        description: 'Premium hot tub with elevated deck for ocean views',
        roiImpact: '+32% RevPAR',
        costRange: '$5,000 - $12,000',
      },
      {
        id: 'coastal-cabana',
        name: 'Covered Cabana',
        description: 'Shaded lounge area with comfortable seating',
        roiImpact: '+20% booking rate',
        costRange: '$3,000 - $8,000',
      },
      {
        id: 'coastal-outdoor-kitchen',
        name: 'Outdoor Kitchen',
        description: 'Full outdoor cooking station with bar seating',
        roiImpact: '+25% RevPAR',
        costRange: '$5,000 - $15,000',
      },
      {
        id: 'coastal-landscaping',
        name: 'Coastal Landscaping',
        description: 'Tropical plants, palm trees, and native coastal flora',
        roiImpact: '+15% curb appeal',
        costRange: '$2,000 - $8,000',
      },
    ],
    luxury: [
      {
        id: 'coastal-infinity-pool',
        name: 'Infinity Pool',
        description: 'Stunning infinity pool with ocean horizon views',
        roiImpact: '+45% RevPAR',
        costRange: '$30,000 - $80,000',
      },
      {
        id: 'coastal-pool-house',
        name: 'Pool House with Bar',
        description: 'Covered pool house with wet bar and seating',
        roiImpact: '+35% RevPAR',
        costRange: '$20,000 - $50,000',
      },
      {
        id: 'coastal-bocce',
        name: 'Bocce Court',
        description: 'Professional bocce ball court for group entertainment',
        roiImpact: '+18% group bookings',
        costRange: '$8,000 - $20,000',
      },
      {
        id: 'coastal-beach-path',
        name: 'Private Beach Path',
        description: 'Landscaped walkway to private beach access',
        roiImpact: '+40% premium pricing',
        costRange: '$5,000 - $25,000',
      },
    ],
  },
  mountain: {
    essential: [
      {
        id: 'mountain-fire-pit',
        name: 'Fire Pit with Adirondack Chairs',
        description: 'Cozy fire pit surrounded by classic mountain seating',
        roiImpact: '+25% booking rate',
        costRange: '$800 - $2,500',
      },
      {
        id: 'mountain-string-lights',
        name: 'String Lights',
        description: 'Ambient string lighting throughout outdoor spaces',
        roiImpact: '+12% guest satisfaction',
        costRange: '$200 - $600',
      },
      {
        id: 'mountain-bbq',
        name: 'BBQ Area',
        description: 'Quality grill for mountain cooking',
        roiImpact: '+18% booking rate',
        costRange: '$400 - $2,000',
      },
      {
        id: 'mountain-stargazing',
        name: 'Stargazing Deck',
        description: 'Elevated deck with reclined seating for night sky viewing',
        roiImpact: '+22% unique experience rating',
        costRange: '$1,500 - $4,000',
      },
    ],
    competitive: [
      {
        id: 'mountain-hot-tub',
        name: 'Hot Tub',
        description: 'Premium hot tub for après-ski relaxation',
        roiImpact: '+32% RevPAR',
        costRange: '$5,000 - $12,000',
      },
      {
        id: 'mountain-covered-patio',
        name: 'Covered Patio with Fireplace',
        description: 'Year-round outdoor living with built-in fireplace',
        roiImpact: '+28% RevPAR',
        costRange: '$8,000 - $20,000',
      },
      {
        id: 'mountain-sauna',
        name: 'Outdoor Sauna',
        description: 'Traditional or infrared sauna for wellness experience',
        roiImpact: '+25% premium bookings',
        costRange: '$4,000 - $12,000',
      },
      {
        id: 'mountain-furniture',
        name: 'Snow-Friendly Furniture',
        description: 'All-weather furniture that withstands mountain conditions',
        roiImpact: '+15% year-round appeal',
        costRange: '$2,000 - $6,000',
      },
    ],
    luxury: [
      {
        id: 'mountain-heated-pool',
        name: 'Heated Pool',
        description: 'Year-round heated pool with mountain views',
        roiImpact: '+50% RevPAR',
        costRange: '$40,000 - $100,000',
      },
      {
        id: 'mountain-cold-plunge',
        name: 'Cold Plunge',
        description: 'Invigorating cold plunge pool for contrast therapy',
        roiImpact: '+20% wellness bookings',
        costRange: '$8,000 - $25,000',
      },
      {
        id: 'mountain-outdoor-kitchen',
        name: 'Outdoor Kitchen',
        description: 'Full outdoor cooking and entertaining space',
        roiImpact: '+25% RevPAR',
        costRange: '$15,000 - $40,000',
      },
      {
        id: 'mountain-gear-shed',
        name: 'Ski/Gear Storage Shed',
        description: 'Heated storage for skis, boots, and outdoor gear',
        roiImpact: '+15% winter bookings',
        costRange: '$5,000 - $15,000',
      },
    ],
  },
  rural: {
    essential: [
      {
        id: 'rural-fire-pit',
        name: 'Fire Pit',
        description: 'Classic fire pit for evening gatherings',
        roiImpact: '+25% booking rate',
        costRange: '$500 - $2,000',
      },
      {
        id: 'rural-picnic',
        name: 'Picnic Area',
        description: 'Spacious picnic tables and outdoor dining space',
        roiImpact: '+15% family bookings',
        costRange: '$500 - $2,000',
      },
      {
        id: 'rural-games',
        name: 'Cornhole & Games Area',
        description: 'Dedicated space for lawn games and activities',
        roiImpact: '+18% group bookings',
        costRange: '$300 - $1,000',
      },
      {
        id: 'rural-bbq',
        name: 'BBQ Station',
        description: 'Large capacity grill for farm-to-table cooking',
        roiImpact: '+20% booking rate',
        costRange: '$500 - $2,500',
      },
    ],
    competitive: [
      {
        id: 'rural-hot-tub',
        name: 'Hot Tub',
        description: 'Relaxing hot tub under the stars',
        roiImpact: '+32% RevPAR',
        costRange: '$5,000 - $12,000',
      },
      {
        id: 'rural-porch',
        name: 'Covered Porch Extension',
        description: 'Expanded covered porch for all-weather enjoyment',
        roiImpact: '+22% booking rate',
        costRange: '$8,000 - $20,000',
      },
      {
        id: 'rural-outdoor-kitchen',
        name: 'Outdoor Kitchen',
        description: 'Country-style outdoor cooking and prep area',
        roiImpact: '+25% RevPAR',
        costRange: '$6,000 - $15,000',
      },
      {
        id: 'rural-dog-area',
        name: 'Fenced Dog Area',
        description: 'Secure fenced area for pets to roam freely',
        roiImpact: '+30% pet-friendly bookings',
        costRange: '$2,000 - $6,000',
      },
    ],
    luxury: [
      {
        id: 'rural-pool',
        name: 'Swimming Pool',
        description: 'Large pool for hot summer days',
        roiImpact: '+45% RevPAR',
        costRange: '$30,000 - $70,000',
      },
      {
        id: 'rural-pickleball',
        name: 'Pickleball Court',
        description: 'Professional pickleball court for active guests',
        roiImpact: '+$58K annual revenue',
        costRange: '$15,000 - $40,000',
      },
      {
        id: 'rural-pavilion',
        name: 'Event Space / Pavilion',
        description: 'Covered pavilion for events and large gatherings',
        roiImpact: '+40% event bookings',
        costRange: '$20,000 - $50,000',
      },
      {
        id: 'rural-pond',
        name: 'Pond with Dock',
        description: 'Scenic pond with dock for fishing and relaxation',
        roiImpact: '+35% unique experience rating',
        costRange: '$15,000 - $50,000',
      },
    ],
  },
  urban: {
    essential: [
      {
        id: 'urban-furniture',
        name: 'Rooftop/Patio Furniture',
        description: 'Stylish outdoor furniture for city living',
        roiImpact: '+15% booking rate',
        costRange: '$1,000 - $4,000',
      },
      {
        id: 'urban-lights',
        name: 'String Lights',
        description: 'Ambient lighting for evening ambiance',
        roiImpact: '+12% guest satisfaction',
        costRange: '$200 - $600',
      },
      {
        id: 'urban-garden',
        name: 'Container Garden',
        description: 'Potted plants and herbs for urban greenery',
        roiImpact: '+10% aesthetic appeal',
        costRange: '$300 - $1,000',
      },
      {
        id: 'urban-grill',
        name: 'Small Grill',
        description: 'Compact grill suitable for balcony or rooftop',
        roiImpact: '+15% booking rate',
        costRange: '$200 - $800',
      },
    ],
    competitive: [
      {
        id: 'urban-hot-tub',
        name: 'Rooftop Hot Tub',
        description: 'Private hot tub with city skyline views',
        roiImpact: '+35% RevPAR',
        costRange: '$6,000 - $15,000',
      },
      {
        id: 'urban-pergola',
        name: 'Pergola with Privacy Screens',
        description: 'Shaded pergola with privacy for urban retreat feel',
        roiImpact: '+22% booking rate',
        costRange: '$4,000 - $12,000',
      },
      {
        id: 'urban-vertical-garden',
        name: 'Vertical Garden Wall',
        description: 'Living wall with plants for natural beauty',
        roiImpact: '+18% unique appeal',
        costRange: '$3,000 - $10,000',
      },
    ],
    luxury: [
      {
        id: 'urban-plunge',
        name: 'Rooftop Pool/Plunge',
        description: 'Private plunge pool with panoramic city views',
        roiImpact: '+50% RevPAR',
        costRange: '$25,000 - $80,000',
      },
      {
        id: 'urban-outdoor-kitchen',
        name: 'Outdoor Kitchen',
        description: 'Full outdoor kitchen for rooftop entertaining',
        roiImpact: '+30% RevPAR',
        costRange: '$15,000 - $40,000',
      },
      {
        id: 'urban-cabana',
        name: 'Lounge Cabana',
        description: 'Private covered lounge with daybed seating',
        roiImpact: '+25% luxury bookings',
        costRange: '$8,000 - $20,000',
      },
      {
        id: 'urban-fire-feature',
        name: 'City View Fire Feature',
        description: 'Modern fire table or fireplace with skyline backdrop',
        roiImpact: '+22% booking rate',
        costRange: '$3,000 - $10,000',
      },
    ],
  },
};

export function getAmenitiesForSelection(
  propertyType: PropertyType,
  amenityTier: AmenityTier
): Amenity[] {
  return AMENITY_MATRIX[propertyType][amenityTier];
}

export function getTierInfo(tier: AmenityTier): TierInfo {
  const info = TIER_INFO[tier];
  // Get sample amenities from coastal (as default display)
  const amenities = AMENITY_MATRIX.coastal[tier].map((a) => a.name);
  return { ...info, amenities };
}

export function getPropertyTypeInfo(type: PropertyType): PropertyTypeInfo {
  return PROPERTY_TYPES.find((p) => p.id === type)!;
}
