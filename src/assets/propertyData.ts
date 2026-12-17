export interface PropertyMetric {
  label: string;
  value: string;
  detail: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  fallbackGradient: string;
  caption: string;
  aspectClass: string;
}

export interface FloorPlanZone {
  code: string;
  name: string;
  dimensions: string;
  areaSqM: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface FloorPlanLevel {
  id: 'ground' | 'upper' | 'lower';
  label: string;
  elevation: string;
  totalArea: string;
  zones: FloorPlanZone[];
}

export const ESTATE_METADATA = {
  brand: 'LUXORA',
  agency: 'ZEVAR',
  estateName: 'Villa Aurelia — Coastal Ridge Pavilion',
  location: 'Big Sur Coastal Escarpment (Fictional Concept)',
  disclaimer:
    'All architectural specifications, dimensions, and estate figures presented below are fictional concept data created for the LUXORA flagship demonstration.',
  overviewLead:
    'Conceived as a serene dialogue between honed basalt, cantilevered limestone, and low-iron coastal glazing, Villa Aurelia is an architectural study in shadow, proportion, and horizon.',
};

export const PROPERTY_METRICS: PropertyMetric[] = [
  {
    label: 'Architecture',
    value: '1,480 m²',
    detail: 'Cantilevered travertine, dark charcoal structural steel & low-iron glazing (Fictional)',
  },
  {
    label: 'Bedrooms',
    value: '6 Suites',
    detail: 'Primary ocean-facing sanctuary plus five private en-suite guest pavilions (Fictional)',
  },
  {
    label: 'Bathrooms',
    value: '8 Baths',
    detail: 'Monolithic carved travertine soaking basins and steam wellness spa (Fictional)',
  },
  {
    label: 'Garage',
    value: '8 Vehicles',
    detail: 'Climate-controlled subterranean basalt gallery with museum cove lighting (Fictional)',
  },
  {
    label: 'Infinity Pool',
    value: '28 Meters',
    detail: 'Heated zero-edge basalt lap pool cantilevered above coastal cliffs (Fictional)',
  },
  {
    label: 'Site Acreage',
    value: '4.2 Acres',
    detail: 'Gated ridge promontory with native cypress procession and terraced gardens (Fictional)',
  },
];

export const ARCHITECTURAL_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Cantilevered Limestone & Steel',
    body: 'Deep post-tensioned structural cantilevers project the living pavilion 6.5 meters over the cliff line, keeping perimeter columns unobtrusive so glass walls dissolve into the dusk horizon.',
  },
  {
    index: '02',
    title: 'Acoustically Isolated Private Wing',
    body: 'A glazed bridge gallery separates the double-height reception salon from the east bedroom wing, culinary atelier, and private Atmos screening room.',
  },
  {
    index: '03',
    title: 'Subterranean Collector Gallery',
    body: 'Engineered with honed basalt slabs, linear ceiling light coves, and low-reflectance glass partitions so prized automobiles read like sculptural installations.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'exterior-twilight',
    title: 'Cantilevered Ridge Facade',
    category: 'Exterior · Twilight Study',
    image: '/src/assets/images/luxora_hero_exterior_1797534928414.jpg',
    fallbackGradient: 'from-[#0E1525] via-[#171A21] to-[#0B0C0E]',
    caption:
      'Cantilevered limestone slab and dark steel structural eaves glowing warmly above the coastal reflecting pool.',
    aspectClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'approach-driveway',
    title: 'Cypress Motor Court',
    category: 'Arrival · Basalt & Landscape',
    image: '/src/assets/images/luxora_approach_driveway_1797535646630.jpg',
    fallbackGradient: 'from-[#0F141D] via-[#14171F] to-[#0B0C0E]',
    caption:
      'Honed basalt stone drive lined with manicured cypress trees and warm recessed linear edge lighting.',
    aspectClass: 'md:col-span-1',
  },
  {
    id: 'grand-entrance',
    title: 'Smoked Walnut Pivot Portal',
    category: 'Threshold · Main Entrance',
    image: '/src/assets/images/luxora_grand_entrance_1797535647245.jpg',
    fallbackGradient: 'from-[#1B1712] via-[#13151B] to-[#0B0C0E]',
    caption:
      'Monumental walnut and brushed bronze pivot door beneath a cantilevered concrete canopy.',
    aspectClass: 'md:col-span-1',
  },
  {
    id: 'grand-living',
    title: 'Double-Height Salon',
    category: 'Interior · Living Pavilion',
    image: '/src/assets/images/luxora_living_room_1797534928748.jpg',
    fallbackGradient: 'from-[#1C1814] via-[#14171F] to-[#0B0C0E]',
    caption:
      'Full-height vein-cut travertine hearth, dark walnut millwork, and pocket glazing opening onto the ocean terrace.',
    aspectClass: 'md:col-span-1',
  },
  {
    id: 'collector-garage',
    title: 'Collector’s Auto Gallery',
    category: 'Vault · 8-Car Pavilion',
    image: '/src/assets/images/luxora_luxury_garage_1797534929260.jpg',
    fallbackGradient: 'from-[#16181D] via-[#0E1117] to-[#0B0C0E]',
    caption:
      'Board-formed architectural concrete, honed basalt floor, and gallery glass framing the collector bay.',
    aspectClass: 'md:col-span-1',
  },
  {
    id: 'luxury-kitchen',
    title: 'Nero Marquina Culinary Atelier',
    category: 'Interior · Kitchen Pavilion',
    image: '/src/assets/images/luxora_luxury_kitchen_1797535646903.jpg',
    fallbackGradient: 'from-[#171614] via-[#101319] to-[#0B0C0E]',
    caption:
      'Cantilevered black marble island, champagne brass suspension luminaire, and floor-to-ceiling twilight glazing.',
    aspectClass: 'md:col-span-1',
  },
  {
    id: 'master-sanctuary',
    title: 'East Wing Master Sanctuary',
    category: 'Private Wing · Suite 01',
    image: '/src/assets/images/luxora_master_suite_1797534931554.jpg',
    fallbackGradient: 'from-[#1B1712] via-[#12151C] to-[#0B0C0E]',
    caption:
      'Smoked oak ceiling beams, indirect architectural coves, and wrap-around corner glass overlooking the cypress garden.',
    aspectClass: 'md:col-span-1',
  },
  {
    id: 'cinema-hall',
    title: 'Acoustic Screening Hall',
    category: 'Lower Level · Atmos Theater',
    image: '/src/assets/images/luxora_cinema_room_1797535647822.jpg',
    fallbackGradient: 'from-[#181512] via-[#0D0F14] to-[#0B0C0E]',
    caption:
      'Fluted walnut acoustic walls, tiered suede lounge seating, and warm recessed amber step illumination.',
    aspectClass: 'md:col-span-1',
  },
  {
    id: 'infinity-terrace',
    title: 'Zero-Edge Infinity Terrace',
    category: 'Landscape · Water & Stone',
    image: '/src/assets/images/luxora_infinity_pool_1797534930656.jpg',
    fallbackGradient: 'from-[#0D1627] via-[#10141C] to-[#0B0C0E]',
    caption:
      '28-meter cantilevered lap pool illuminated with warm submerged champagne fixtures at dusk.',
    aspectClass: 'md:col-span-1',
  },
];

export const FLOOR_PLAN_LEVELS: FloorPlanLevel[] = [
  {
    id: 'ground',
    label: 'Main Pavilion Level',
    elevation: 'Datum +0.00 m (Fictional)',
    totalArea: '780 m² Enclosed · 420 m² Terrace',
    zones: [
      {
        code: '01',
        name: 'Arrival Threshold & Pivot Foyer',
        dimensions: '12.0 × 6.5 m',
        areaSqM: '78 m²',
        x: 240,
        y: 30,
        w: 160,
        h: 75,
      },
      {
        code: '02',
        name: 'Grand Double-Height Salon',
        dimensions: '16.0 × 10.5 m',
        areaSqM: '168 m²',
        x: 210,
        y: 115,
        w: 220,
        h: 135,
      },
      {
        code: '03',
        name: 'Collector’s Auto Gallery',
        dimensions: '14.5 × 9.0 m',
        areaSqM: '130 m²',
        x: 35,
        y: 105,
        w: 160,
        h: 155,
      },
      {
        code: '04',
        name: 'Culinary Atelier & Scullery',
        dimensions: '11.0 × 7.5 m',
        areaSqM: '82 m²',
        x: 445,
        y: 115,
        w: 165,
        h: 95,
      },
      {
        code: '05',
        name: 'Master Sanctuary Suite',
        dimensions: '11.0 × 8.0 m',
        areaSqM: '88 m²',
        x: 445,
        y: 220,
        w: 165,
        h: 105,
      },
      {
        code: '06',
        name: 'Infinity Pool & Slate Terrace',
        dimensions: '28.0 × 8.5 m',
        areaSqM: '238 m²',
        x: 110,
        y: 270,
        w: 320,
        h: 85,
      },
    ],
  },
  {
    id: 'upper',
    label: 'Upper Ridge Suites',
    elevation: 'Datum +4.40 m (Fictional)',
    totalArea: '390 m² Enclosed · 110 m² Loggia',
    zones: [
      {
        code: '07',
        name: 'Mezzanine Library Bridge',
        dimensions: '14.0 × 4.5 m',
        areaSqM: '63 m²',
        x: 220,
        y: 80,
        w: 200,
        h: 65,
      },
      {
        code: '08',
        name: 'Guest Suite Pavilion II',
        dimensions: '9.0 × 7.0 m',
        areaSqM: '63 m²',
        x: 60,
        y: 100,
        w: 145,
        h: 130,
      },
      {
        code: '09',
        name: 'Guest Suite Pavilion III',
        dimensions: '9.0 × 7.0 m',
        areaSqM: '63 m²',
        x: 435,
        y: 100,
        w: 145,
        h: 130,
      },
      {
        code: '10',
        name: 'Private Study & Horizon Loggia',
        dimensions: '12.0 × 6.5 m',
        areaSqM: '78 m²',
        x: 220,
        y: 160,
        w: 200,
        h: 110,
      },
    ],
  },
  {
    id: 'lower',
    label: 'Lower Wellness & Cinema',
    elevation: 'Datum -3.80 m (Fictional)',
    totalArea: '310 m² Enclosed',
    zones: [
      {
        code: '11',
        name: 'Acoustic Screening Hall (Cinema)',
        dimensions: '12.5 × 8.0 m',
        areaSqM: '100 m²',
        x: 110,
        y: 95,
        w: 210,
        h: 140,
      },
      {
        code: '12',
        name: 'Thermal Spa & Steam Vault',
        dimensions: '10.0 × 7.5 m',
        areaSqM: '75 m²',
        x: 335,
        y: 95,
        w: 185,
        h: 140,
      },
      {
        code: '13',
        name: 'Subterranean Wine Cellar',
        dimensions: '8.0 × 5.0 m',
        areaSqM: '40 m²',
        x: 220,
        y: 250,
        w: 195,
        h: 75,
      },
    ],
  },
];
