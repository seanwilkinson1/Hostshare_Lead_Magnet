import { z } from 'zod';

// Property type and amenity tier enums
export const propertyTypeSchema = z.enum(['coastal', 'mountain', 'rural', 'urban']);
export const amenityTierSchema = z.enum(['essential', 'competitive', 'luxury']);

// Generate request validation
export const generateRequestSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  address: z.string().min(1).max(500),
  zoom: z.number().int().min(17).max(21).default(19),
  propertyType: propertyTypeSchema,
  amenityTier: amenityTierSchema,
});

export type GenerateRequestInput = z.infer<typeof generateRequestSchema>;

// Lead request validation
export const leadRequestSchema = z.object({
  email: z.string().email('Invalid email address').max(254),
  firstName: z.string().min(1).max(100).trim(),
  phone: z.string().max(20).optional(),
  sessionId: z.string().uuid('Invalid session ID'),
  propertyAddress: z.string().min(1).max(500),
  propertyType: propertyTypeSchema,
  amenityTier: amenityTierSchema,
  marketingConsent: z.boolean().default(false),
});

export type LeadRequestInput = z.infer<typeof leadRequestSchema>;

// Helper to format Zod errors
export function formatZodError(error: z.ZodError): string {
  return error.issues.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ');
}
