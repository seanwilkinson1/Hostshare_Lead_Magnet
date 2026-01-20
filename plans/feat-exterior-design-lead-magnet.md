# feat: Hostshare Exterior Design Lead Magnet

## Implementation Status

**Status:** ✅ Core Implementation Complete
**Committed:** 2026-01-20 (commit `575ea50`)
**Files:** 28 files, 11,239 lines of code

### What's Built
- [x] Landing page with value proposition and social proof
- [x] Address input with Google Places Autocomplete
- [x] Satellite view confirmation with zoom controls
- [x] Property type selection (Coastal, Mountain, Rural, Urban)
- [x] Amenity tier selection (Essential, Competitive, Luxury)
- [x] Processing page with SSE-based progress updates
- [x] Lead gate with email capture and bot prevention
- [x] Results display with amenity legend and ROI data
- [x] CTA section for consultation booking
- [x] API routes for generation and lead capture
- [x] Supabase integration for data storage
- [x] Gemini API integration for AI generation

### Remaining (Phase 2)
- [ ] PDF download functionality
- [ ] Regenerate with different tier (no re-gate)
- [ ] Returning user detection (skip lead gate)
- [ ] Rate limiting (3 per email per 24 hours)
- [ ] Analytics integration
- [ ] Production monitoring

---

## Overview

An interactive web tool for hostshare.co that helps short-term rental property owners visualize exterior/landscape improvements that could increase their booking rates and revenue. Users enter their property address, the system pulls an aerial satellite view from Google Maps, and then generates **architectural-style site plan drawings** showing their property transformed with profitable outdoor amenities—complete with labeled callouts identifying each feature.

**Lead magnet strategy**: Interactive image generation tools convert at 40-70% (vs 2.8% for static forms). By delivering immediate, personalized visual value based on their actual property, this tool captures qualified leads who are actively considering property improvements.

---

## Problem Statement / Motivation

**For property owners:**
- Visualizing exterior improvements is difficult and expensive (architects, designers)
- Unclear which amenities have the best ROI for their specific property type
- No easy way to "see" what their property could look like with upgrades

**For Hostshare:**
- Need qualified leads who are actively considering property improvements
- Want to establish authority in STR optimization space
- Traditional lead magnets (PDFs, guides) have low conversion rates

**Market opportunity:**
- Hot tubs increase RevPAR by 32%
- Fire pits provide 25% revenue boost
- Pickleball courts add $58,970 annual revenue
- Property owners are actively seeking competitive advantages in a saturated STR market

---

## Proposed Solution

### User Flow

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   1. Landing    │────▶│  2. Enter       │────▶│  3. Confirm     │
│   (Value prop)  │     │   Address       │     │   Aerial View   │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                                                         │
         ┌───────────────────────────────────────────────┘
         ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  4. Select      │────▶│  5. Select      │────▶│  6. Processing  │
│   Property Type │     │   Amenity Tier  │     │   (30-60 sec)   │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                                                         │
         ┌───────────────────────────────────────────────┘
         ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  7. Lead Gate   │────▶│  8. Results:    │────▶│  9. CTA:        │
│  (Email + Name) │     │   Site Plan     │     │  Book Consult   │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### Step-by-Step Breakdown

#### Step 1: Landing Page
- Hero with example architectural site plan transformation
- Clear value prop: "See your property transformed with revenue-boosting amenities"
- Social proof (number of designs generated, testimonials)
- Single CTA: "Enter Your Property Address"

#### Step 2: Address Input
- Google Places Autocomplete for address entry
- User types address, selects from autocomplete suggestions
- System validates address and fetches coordinates

#### Step 3: Confirm Aerial View
- Display Google Maps satellite image of the property
- User confirms "Yes, this is my property" or adjusts pin location
- Option to zoom/pan to ensure property boundaries are captured
- Guidance: "Make sure your entire property is visible in the frame"

#### Step 4: Property Type Selection
- Visual cards with icons:
  - **Coastal/Beach** (palm tree icon)
  - **Mountain/Forest** (mountain icon)
  - **Rural/Country** (barn icon)
  - **Urban/City** (building icon)
- Each type influences amenity recommendations and AI prompts

#### Step 5: Amenity Tier Selection
Three tiers with expandable details showing included amenities:

| Tier | Label | Investment Range | Key Amenities | ROI Context |
|------|-------|------------------|---------------|-------------|
| **Essential** | "Guest-Ready Essentials" | $500-$5,000 | Fire pit, outdoor furniture, string lights, BBQ, basic landscaping | +25% revenue boost |
| **Competitive** | "Stand-Out Features" | $5,000-$15,000 | Hot tub, covered patio, outdoor kitchen, fenced yard, sauna | +32% RevPAR |
| **Luxury** | "Premium Experience" | $15,000+ | Pool, pickleball court, cabana, sports court, cold plunge | +$58K annual revenue |

#### Step 6: Processing
- Animated progress with estimated time (30-60 seconds)
- Engaging content during wait:
  - "Did you know? Hot tubs increase booking rates by 32%"
  - "Properties with fire pits see a 25% revenue boost"
  - Rotating tips and stats

#### Step 7: Lead Gate (After Processing)
- Shows blurred/watermarked preview of results (teaser approach)
- Form fields:
  - Email (required)
  - First Name (required)
  - Phone (optional)
- Privacy consent checkbox
- Submit unlocks full results

#### Step 8: Results Display
Two deliverables:

**1. Architectural Site Plan Drawing**
- Bird's-eye view based on the actual Google Maps aerial image
- Architectural drawing style with clean lines and professional aesthetics
- Labeled callouts identifying each amenity with numbered legend
- Property boundaries clearly marked
- Amenity placements positioned logically based on actual property layout
- Generated using Gemini with the satellite image as reference

**2. Amenity Legend & ROI Card**
- Numbered list matching callouts on the site plan
- Each amenity includes:
  - Name and description
  - Expected ROI impact (e.g., "+32% RevPAR")
  - Typical installation cost range
  - Booking rate improvement data

**3. Before/After Comparison**
- Side-by-side: Original aerial view vs. architectural site plan
- Toggle or slider to compare

#### Step 9: CTA / Next Steps
- Primary: "Book a Free Consultation with Hostshare"
- Secondary: "Download Your Design Package" (PDF with all visuals)
- Tertiary: "Try Another Design" (different tier/type)

---

## Technical Approach

### Tech Stack

| Component | Technology | Rationale |
|-----------|------------|-----------|
| **Frontend** | Next.js 14 + React | Fast, SEO-friendly, great DX |
| **Styling** | Tailwind CSS | Rapid prototyping, responsive |
| **Address Input** | Google Places Autocomplete API | Reliable address validation |
| **Aerial Imagery** | Google Maps Static API (satellite view) | High-quality satellite imagery |
| **AI Generation** | Gemini 2.5 Flash Image API | Image-to-image transformation |
| **Lead Capture** | Custom form → CRM webhook | Flexibility, data ownership |
| **Hosting** | Vercel | Easy deployment, edge functions |

### Google Maps Integration

**Step 1: Address Autocomplete**
```typescript
// Use Google Places Autocomplete for address entry
const autocomplete = new google.maps.places.Autocomplete(inputElement, {
  types: ['address'],
  componentRestrictions: { country: 'us' },
});

autocomplete.addListener('place_changed', () => {
  const place = autocomplete.getPlace();
  const lat = place.geometry.location.lat();
  const lng = place.geometry.location.lng();
});
```

**Step 2: Fetch Satellite Image**
```typescript
// Google Maps Static API - Satellite view
const mapUrl = `https://maps.googleapis.com/maps/api/staticmap?`
  + `center=${lat},${lng}`
  + `&zoom=19`           // Close zoom for property detail
  + `&size=800x800`      // Square format for site plan
  + `&maptype=satellite` // Aerial satellite view
  + `&key=${GOOGLE_MAPS_API_KEY}`;
```

**Zoom Level Guidelines:**
- Zoom 19-20: Individual property (best for single-family homes)
- Zoom 18: Property with surrounding context (larger lots)
- Zoom 17: Estate properties or large rural plots

### AI Generation Strategy

**Architectural Site Plan Generation:**
```
Model: gemini-2.5-flash-image
Mode: Image editing (satellite image input + architectural transformation)

Prompt template:
"Transform this satellite aerial view of a {property_type} property into a
professional architectural site plan drawing.

PRESERVE: The exact property boundaries, building footprint, and driveway locations
visible in the satellite image.

ADD these labeled amenities in logical positions:
{amenity_list_with_descriptions}

STYLE:
- Clean architectural line drawing aesthetic
- White/cream background with dark line work
- Each amenity labeled with numbered callout (①, ②, ③, etc.)
- Property boundary clearly marked with dashed line
- Existing structures shown as solid outlines
- New amenities shown with detailed icons/symbols
- Include a simple north arrow and scale reference
- Professional landscape architecture presentation quality

The result should look like a professional landscape architect's conceptual site plan."
```

**Alternative: Two-Step Generation (if single prompt quality is insufficient)**
1. Generate base architectural line drawing from satellite
2. Overlay amenity placements with separate generation or programmatic overlay

### Amenity × Property Type Matrix

```typescript
const AMENITY_MATRIX = {
  coastal: {
    essential: ['fire pit with beach seating', 'outdoor shower', 'tiki torches', 'hammock', 'BBQ area'],
    competitive: ['hot tub with ocean view deck', 'covered cabana', 'outdoor kitchen', 'coastal landscaping'],
    luxury: ['infinity pool', 'pool house with bar', 'bocce court', 'private path to beach'],
  },
  mountain: {
    essential: ['fire pit with Adirondack chairs', 'string lights', 'BBQ area', 'stargazing deck'],
    competitive: ['hot tub', 'covered patio with fireplace', 'outdoor sauna', 'snow-friendly furniture'],
    luxury: ['heated pool', 'cold plunge', 'outdoor kitchen', 'ski/gear storage shed'],
  },
  rural: {
    essential: ['fire pit', 'picnic area', 'cornhole/games area', 'BBQ station'],
    competitive: ['hot tub', 'covered porch extension', 'outdoor kitchen', 'fenced dog area'],
    luxury: ['pool', 'pickleball court', 'event space/pavilion', 'pond with dock'],
  },
  urban: {
    essential: ['rooftop/patio furniture', 'string lights', 'container garden', 'small grill'],
    competitive: ['rooftop hot tub', 'pergola with privacy screens', 'vertical garden wall'],
    luxury: ['rooftop pool/plunge', 'outdoor kitchen', 'lounge cabana', 'city view fire feature'],
  },
};
```

### File Structure

```
/app
  /page.tsx                    # Landing page
  /address/page.tsx            # Address input step
  /confirm/page.tsx            # Confirm aerial view step
  /configure/page.tsx          # Property type + tier selection
  /processing/page.tsx         # Loading/generation state
  /gate/page.tsx               # Lead capture gate
  /results/[id]/page.tsx       # Results display
  /api
    /geocode/route.ts          # Address → coordinates
    /satellite/route.ts        # Fetch Google Maps satellite image
    /generate/route.ts         # Trigger AI generation
    /lead/route.ts             # Capture lead data
/components
  /AddressAutocomplete.tsx     # Google Places autocomplete input
  /SatellitePreview.tsx        # Satellite image with pin adjustment
  /PropertyTypeSelector.tsx
  /AmenityTierSelector.tsx
  /ProcessingAnimation.tsx
  /BeforeAfterComparison.tsx   # Original satellite vs site plan
  /SitePlanViewer.tsx          # Zoomable site plan display
  /AmenityLegend.tsx           # Numbered amenity list with ROI
  /LeadCaptureModal.tsx
  /ResultsCard.tsx
/lib
  /google-maps.ts              # Google Maps API wrapper
  /gemini.ts                   # Gemini API wrapper
  /prompts.ts                  # Prompt templates
  /amenities.ts                # Amenity matrix data
/types
  /index.ts                    # TypeScript types
```

---

## Acceptance Criteria

### Functional Requirements

- [ ] Users can enter property address via Google Places Autocomplete
- [ ] System fetches satellite aerial image from Google Maps Static API
- [ ] Users can confirm/adjust the aerial view to ensure property is captured
- [ ] Users select from 4 property types: Coastal, Mountain, Rural, Urban
- [ ] Users select from 3 amenity tiers: Essential, Competitive, Luxury
- [ ] System generates architectural site plan drawing within 60 seconds
- [ ] Site plan includes numbered callouts for each amenity
- [ ] Results include amenity legend with ROI data for each item
- [ ] Lead gate captures email and first name before showing full results
- [ ] Results include before/after comparison (satellite vs site plan)
- [ ] Results include downloadable PDF package
- [ ] Users can regenerate with different options (same session, no re-gate)
- [ ] Returning users (by email) skip lead gate

### Non-Functional Requirements

- [ ] Mobile-responsive design (mobile-first)
- [ ] Address autocomplete works on mobile keyboards
- [ ] Processing feedback every 5 seconds during generation
- [ ] Page load < 3 seconds
- [ ] Works on Chrome, Safari, Firefox, Edge (latest 2 versions)
- [ ] WCAG 2.1 AA accessibility compliance

### Quality Gates

- [ ] AI generation success rate > 90%
- [ ] Lead capture conversion rate trackable via analytics
- [ ] Error states for all failure modes (address not found, API failure, generation timeout)
- [ ] Rate limiting: 3 generations per email per 24 hours
- [ ] Google Maps API usage monitored for cost control

---

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Landing → Address Entry | >60% | Analytics funnel |
| Address Entry → Configuration | >70% | Analytics funnel |
| Configuration → Processing | >80% | Analytics funnel |
| Lead capture conversion | >25% | Form submissions / processing starts |
| Results → Consultation booking | >5% | CTA clicks |
| Email deliverability | >95% | Email service metrics |
| Average processing time | <45 seconds | Server logs |
| Site plan quality (user satisfaction) | >4/5 stars | Optional feedback prompt |

---

## Dependencies & Risks

### Dependencies

- **Google Maps Platform APIs:**
  - Places API (address autocomplete)
  - Static Maps API (satellite imagery)
  - Geocoding API (address → coordinates)
- **Gemini API** access and rate limits (Tier 1 minimum required)
- CRM integration for lead delivery (specify which CRM)
- Design assets (icons, branding) from Hostshare

### API Cost Estimates

| API | Cost | Volume Estimate | Monthly Cost |
|-----|------|-----------------|--------------|
| Google Places Autocomplete | $2.83/1000 | 5,000 sessions | ~$14 |
| Google Static Maps | $2.00/1000 | 3,000 generations | ~$6 |
| Gemini Image Generation | ~$0.04/image | 3,000 generations | ~$120 |
| **Total** | | | **~$140/month** |

### Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| AI generates poor quality site plans | Medium | High | Quality threshold checks, easy regeneration, prompt tuning |
| Gemini API rate limiting | Medium | Medium | Implement queue system, upgrade tier if needed |
| Google Maps satellite image quality varies | Medium | Medium | Allow zoom adjustment, handle low-quality gracefully |
| Address not found / rural areas | Medium | Low | Manual lat/lng entry fallback, clear error messaging |
| Long processing times frustrate users | Medium | High | Engaging wait content, clear time estimates |
| Lead form friction too high | Low | High | A/B test form fields, start with email only |
| Google Maps API costs spike | Low | Medium | Rate limiting per user, usage monitoring alerts |

---

## Future Considerations

1. **Interior Design Mode**: Phase 2 - same flow for interior spaces
2. **Specific Amenity Selection**: Let users pick exact amenities vs. tier
3. **Cost Calculator Integration**: Show estimated costs for each amenity
4. **Contractor Matching**: Connect users with local installers
5. **Saved Designs**: User accounts to save and compare multiple designs
6. **Social Sharing**: Shareable result links for viral distribution

---

## Open Questions

1. **CRM Integration**: Which CRM should leads flow into? (HubSpot, Salesforce, etc.)
2. **Analytics**: What analytics platform? (GA4, Mixpanel, PostHog?)
3. **Email Delivery**: In-house or service like SendGrid/Resend for result delivery?
4. **A/B Testing**: Need infrastructure for testing lead gate timing?
5. **Domain/Subdomain**: Where does this live? (design.hostshare.co? hostshare.co/design?)

---

## References

### Internal
- CLAUDE.md (project instructions)

### External Documentation
- [Gemini Image Generation API](https://ai.google.dev/gemini-api/docs/image-generation)
- [Gemini 2.5 Flash Image Prompting Guide](https://developers.googleblog.com/en/how-to-prompt-gemini-2-5-flash-image-generation-for-the-best-results/)
- [Google Maps Static API](https://developers.google.com/maps/documentation/maps-static/overview)
- [Google Places Autocomplete](https://developers.google.com/maps/documentation/javascript/place-autocomplete)
- [Google Maps Platform Pricing](https://developers.google.com/maps/billing-and-pricing/pricing)

### Industry Research
- [AirDNA: Short-Term Rental Trends 2025](https://www.airdna.co/blog/short-term-rental-trends) - Hot tubs +32% RevPAR
- [Evolve: Most-Booked Amenities](https://evolve.com/blog/homeowner-tips/best-vacation-rental-amenities) - Regional amenity data
- [Host Genie: Pickleball Court ROI](https://blog.hostgenie.ai/the-impact-of-pickleball-courts) - +$58,970 annual revenue
- [Outgrow: Interactive Lead Magnet Benchmarks](https://outgrow.co/blog/interactive-forms-lead-generation-2025/) - 40-70% conversion rates
