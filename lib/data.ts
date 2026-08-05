import type {
  BlogPostItem,
  CollectionItem,
  FaqItem,
  MaterialItem,
  ProcessStep,
  Project,
  ServiceItem,
  TestimonialItem,
} from "@/lib/types";

/** Curated Unsplash photography — swap for LuxLayer shoots anytime */
export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2400&q=90",
  about: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2000&q=85",
  philosophy: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=85",
  og: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000&q=85",
  material: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1600&q=85",
  process: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=85",
  beforeAfterBefore:
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80",
  beforeAfterAfter:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=2000&q=85",
  hotel: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=2000&q=85",
  restaurant: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2000&q=85",
  villa: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2000&q=85",
  apartment: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=2000&q=85",
} as const;

export const PROJECTS: Project[] = [
  {
    id: "sarkhej-signature-villa",
    slug: "sarkhej-signature-villa",
    title: "Sarkhej Signature Villa",
    location: "Ahmedabad, Gujarat",
    category: "Villa",
    year: "2025",
    description:
      "A turnkey villa where Gujarati hospitality meets quiet contemporary restraint — stone, teak, and light in deliberate conversation.",
    image: IMAGES.villa,
    imageAlt: "Signature villa living room with stone and teak",
    requirement:
      "A multi-generational family home that felt timeless for elders and effortless for the next generation — without sacrificing warmth.",
    story:
      "In Sarkhej, we composed rooms that breathe with Ahmedabad’s light. Courtyards informed the palette; teak cabinetry and honed stone set the rhythm. Every threshold was designed as a pause — so arrival feels ceremonial, and living feels calm. Furniture was purpose-built for this floorplate. Nothing borrowed. Nothing loud. Only what belongs.",
    materials: [
      "Honed Italian marble",
      "Seasoned teak",
      "CenturyPly structural cores",
      "Hettich soft-close hardware",
      "Asian Paints luxury emulsion",
    ],
    gallery: [
      { src: IMAGES.villa, alt: "Villa living hall" },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=85",
        alt: "Bespoke cabinetry detail",
      },
      {
        src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2000&q=85",
        alt: "Primary suite in soft stone",
      },
      {
        src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=2000&q=85",
        alt: "Dining volume with brass accents",
      },
    ],
    beforeAfter: {
      before: IMAGES.beforeAfterBefore,
      after: IMAGES.villa,
      beforeAlt: "Villa shell before interiors",
      afterAlt: "Villa after LuxLayer turnkey execution",
    },
    testimonial: {
      quote:
        "We expected beautiful rooms. We received a home that feels inevitable — as if it always belonged to us.",
      attribution: "Private Client — Sarkhej, Ahmedabad",
    },
    relatedIds: ["bodakdev-apartment", "sg-highway-office"],
    featured: true,
    timeline: "18 weeks design to handover",
  },
  {
    id: "bodakdev-apartment",
    slug: "bodakdev-apartment",
    title: "Bodakdev Apartment",
    location: "Ahmedabad, Gujarat",
    category: "Apartment",
    year: "2025",
    description:
      "A 3 BHK reimagined as a luminous urban sanctuary — layered textures, custom joinery, and a palette that softens city intensity.",
    image: IMAGES.apartment,
    imageAlt: "Apartment living room with warm neutrals",
    requirement:
      "Maximize light and storage in a compact floorplate without making the home feel over-designed.",
    story:
      "Apartments demand discipline. We treated this Bodakdev residence as a study in proportion — low furniture lines, continuous stone, and joinery that disappears into walls. Brass catches light at dusk. Soft textiles absorb the city’s edge. The result is quiet luxury that performs daily.",
    materials: [
      "Greenlam laminates",
      "Merino laminates",
      "Hafele fittings",
      "Kajaria tiles",
      "Gyproc ceilings",
    ],
    gallery: [
      { src: IMAGES.apartment, alt: "Living lounge" },
      {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000&q=85",
        alt: "Seating composition",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=2000&q=85",
        alt: "Kitchen with stone counters",
      },
    ],
    testimonial: {
      quote:
        "LuxLayer made a standard apartment feel like a boutique residence. The detailing is extraordinary.",
      attribution: "N. Patel — Bodakdev",
    },
    relatedIds: ["sarkhej-signature-villa", "prahlad-nagar-penthouse"],
    featured: true,
    timeline: "14 weeks",
  },
  {
    id: "sg-highway-office",
    slug: "sg-highway-office",
    title: "SG Highway Corporate Office",
    location: "Ahmedabad, Gujarat",
    category: "Corporate",
    year: "2024",
    description:
      "A corporate workspace that signals authority without austerity — acoustic calm, branded materiality, and hospitality-grade reception.",
    image: IMAGES.office,
    imageAlt: "Corporate office reception with stone and wood",
    requirement:
      "An office that impresses clients on arrival and supports focused work for a growing team.",
    story:
      "We designed the SG Highway office as a brand environment first. Reception sets the tone with stone and brass; work zones prioritize acoustics and daylight. Meeting rooms feel like private lounges. Every material choice was selected for longevity under commercial use.",
    materials: [
      "Action TESA boards",
      "Schneider electrics",
      "Legrand switches",
      "Gyproc acoustic systems",
      "Berger professional coatings",
    ],
    gallery: [
      { src: IMAGES.office, alt: "Office reception" },
      {
        src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=2000&q=85",
        alt: "Open work floor",
      },
      {
        src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=2000&q=85",
        alt: "Meeting lounge",
      },
    ],
    relatedIds: ["caf-showroom", "heritage-hotel-suite"],
    featured: true,
    timeline: "16 weeks",
  },
  {
    id: "heritage-hotel-suite",
    slug: "heritage-hotel-suite",
    title: "Heritage Hotel Suite",
    location: "Jaipur, Rajasthan",
    category: "Hotel",
    year: "2024",
    description:
      "Guest suites that honor Rajasthani craft while delivering five-star operational durability.",
    image: IMAGES.hotel,
    imageAlt: "Luxury hotel suite interior",
    story:
      "Hospitality interiors must endure. We layered heritage references through texture and proportion, not pastiche — handcrafted details where guests pause, robust finishes where staff move. Lighting was tuned for evening arrival, the most important moment in a guest’s stay.",
    materials: [
      "Greenply marine plywood",
      "Jaquar sanitaryware",
      "Asian Paints",
      "Hettich hardware",
      "Custom textiles",
    ],
    gallery: [
      { src: IMAGES.hotel, alt: "Hotel suite" },
      {
        src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=2000&q=85",
        alt: "Suite seating",
      },
    ],
    relatedIds: ["fine-dining-restaurant", "sg-highway-office"],
    featured: true,
    timeline: "22 weeks",
  },
  {
    id: "fine-dining-restaurant",
    slug: "fine-dining-restaurant",
    title: "Fine Dining Restaurant",
    location: "Surat, Gujarat",
    category: "Restaurant",
    year: "2024",
    description:
      "An intimate dining room choreographed around light, acoustics, and the theatre of service.",
    image: IMAGES.restaurant,
    imageAlt: "Fine dining restaurant interior",
    story:
      "We designed for appetite and atmosphere equally. Banquettes carve privacy; lighting pools on tables; materials absorb sound so conversation feels close. The kitchen pass becomes a quiet stage — never a distraction.",
    materials: [
      "Fire-rated boards",
      "Commercial-grade laminates",
      "Acoustic gypsum",
      "Brushed brass lighting",
      "Stone flooring",
    ],
    gallery: [
      { src: IMAGES.restaurant, alt: "Dining room" },
      {
        src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=2000&q=85",
        alt: "Table setting detail",
      },
    ],
    relatedIds: ["heritage-hotel-suite", "caf-showroom"],
    featured: false,
    timeline: "12 weeks",
  },
  {
    id: "caf-showroom",
    slug: "caf-showroom",
    title: "Flagship Retail Showroom",
    location: "Ahmedabad, Gujarat",
    category: "Showroom",
    year: "2023",
    description:
      "A retail environment where product, light, and spatial rhythm convert browsing into desire.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=2000&q=85",
    imageAlt: "Luxury retail showroom",
    story:
      "Showrooms sell through sequence. We designed a journey — arrival, discovery, intimacy — with lighting calibrated to materials on display. Fixtures are flexible; architecture remains timeless.",
    materials: [
      "Merino display laminates",
      "LED track systems",
      "Polished concrete",
      "Custom metalwork",
      "Hafele display systems",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=2000&q=85",
        alt: "Showroom floor",
      },
    ],
    relatedIds: ["sg-highway-office", "fine-dining-restaurant"],
    featured: false,
    timeline: "10 weeks",
  },
  {
    id: "prahlad-nagar-penthouse",
    slug: "prahlad-nagar-penthouse",
    title: "Prahlad Nagar Penthouse",
    location: "Ahmedabad, Gujarat",
    category: "Residential",
    year: "2025",
    description:
      "A sky-level residence composed for panoramic light, bespoke furniture, and absolute quiet.",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=2000&q=85",
    imageAlt: "Penthouse living with city views",
    story:
      "Height demands humility. We kept the architecture open to the skyline and let materials do the speaking — walnut, linen, brass. Furniture was designed for this exact floorplate.",
    materials: [
      "American walnut",
      "Honed marble",
      "Belgian linen",
      "Brushed brass",
      "CenturyPly",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=2000&q=85",
        alt: "Penthouse lounge",
      },
    ],
    relatedIds: ["sarkhej-signature-villa", "bodakdev-apartment"],
    featured: true,
    timeline: "20 weeks",
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    slug: "essential",
    name: "Essential",
    tagline: "Refined foundations for thoughtful living.",
    story:
      "Essential is where LuxLayer begins — intelligent layouts, trusted brands, and finishes that feel considered rather than compromised. Designed for clients who value clarity, durability, and calm aesthetics.",
    lifestyle:
      "Morning light on stone counters. Soft-close drawers. Rooms that work hard without announcing themselves.",
    features: [
      "Space planning & 3D visualization",
      "Branded plywood & laminates",
      "Standard soft-close hardware",
      "Dedicated project manager",
      "Written workmanship warranty",
      "150+ quality checkpoints",
    ],
    materialStandard:
      "CenturyPly / Greenply cores, Merino & Greenlam laminates, Hettich essentials, Asian Paints emulsions.",
    warranty: "Written workmanship warranty with digital records.",
    recommendedProperty: "1 BHK · 2 BHK · Compact apartments",
    upgradePath: "Elevate to Premium for richer surfaces and deeper customization.",
    gallery: [
      { src: IMAGES.apartment, alt: "Essential collection living" },
      { src: IMAGES.material, alt: "Material finishes" },
    ],
    faqs: [
      {
        question: "Is Essential truly turnkey?",
        answer:
          "Yes. Design, materials, execution, and handover are managed end-to-end by LuxLayer.",
      },
      {
        question: "Can I upgrade later?",
        answer:
          "Many clients begin with Essential and expand scope into Premium zones — kitchens, primary suites, living volumes.",
      },
    ],
  },
  {
    slug: "premium",
    name: "Premium",
    tagline: "Elevated materials. Deeper personalization.",
    story:
      "Premium expands the palette — richer veneers, refined stone, and joinery details that reward a closer look. Ideal for families who want lasting luxury without excess.",
    lifestyle:
      "Host evenings that feel curated. Storage that disappears. Textures that invite touch.",
    features: [
      "Everything in Essential",
      "Premium veneers & stone accents",
      "Hafele / Hettich advanced fittings",
      "Enhanced lighting design",
      "Site visits with progress reviews",
      "Priority material sourcing",
    ],
    materialStandard:
      "Premium laminates & veneers, Hafele fittings, Kajaria select tiles, designer lighting layers.",
    warranty: "Extended workmanship coverage with digital warranty passport.",
    recommendedProperty: "2 BHK · 3 BHK · Mid-size villas",
    upgradePath: "Step into Luxury for statement materials and fully bespoke furniture.",
    gallery: [
      { src: IMAGES.hero, alt: "Premium living space" },
      { src: IMAGES.philosophy, alt: "Premium detailing" },
    ],
    faqs: [
      {
        question: "How does Premium differ from Essential?",
        answer:
          "Material grade, hardware specification, lighting depth, and the level of custom millwork.",
      },
    ],
  },
  {
    slug: "luxury",
    name: "Luxury",
    tagline: "Statement interiors for those who expect distinction.",
    story:
      "Luxury is composed for presence — signature materials, sculptural furniture, and rooms that photograph as beautifully as they live. Every detail is intentional.",
    lifestyle:
      "Spaces that feel editorial. Silence in the acoustics. Brass catching evening light.",
    features: [
      "Everything in Premium",
      "Signature material compositions",
      "Bespoke furniture pieces",
      "Art & styling consultation",
      "Senior design direction",
      "White-glove handover",
    ],
    materialStandard:
      "Imported stone accents, premium veneers, Jaquar luxury sanitary, Schneider / Legrand electrics.",
    warranty: "Comprehensive written warranty with after-sales maintenance options.",
    recommendedProperty: "3 BHK · 4 BHK · Villas · Penthouses",
    upgradePath: "Signature for collector-level craft and exclusive detailing.",
    gallery: [
      { src: IMAGES.villa, alt: "Luxury villa interior" },
      { src: IMAGES.hotel, alt: "Luxury suite quality" },
    ],
    faqs: [
      {
        question: "Do you show prices for Luxury?",
        answer:
          "We never publish fixed prices. Your consultation unlocks a transparent, scope-based proposal tailored to your property.",
      },
    ],
  },
  {
    slug: "signature",
    name: "Signature",
    tagline: "Collector-level craft under Trupal Panchal’s direction.",
    story:
      "Signature projects receive the director’s closest attention — rare materials, artisan collaborations, and compositions unique to your architecture.",
    lifestyle:
      "A home that could only be yours. Details guests remember years later.",
    features: [
      "Everything in Luxury",
      "Director-led design reviews",
      "Artisan & custom metalwork",
      "Exclusive material sourcing",
      "Styling to the final object",
      "Legacy documentation package",
    ],
    materialStandard:
      "Rare veneers, stone compositions, custom brass, museum-grade hardware where specified.",
    warranty: "Signature warranty with priority after-sales response.",
    recommendedProperty: "Villas · Farmhouses · Penthouses · Landmark residences",
    upgradePath: "Bespoke for fully unconstrained commissions.",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=2000&q=85",
        alt: "Signature penthouse",
      },
      { src: IMAGES.about, alt: "Signature materiality" },
    ],
    faqs: [
      {
        question: "Who leads Signature projects?",
        answer:
          "Mr. Trupal Panchal personally directs Signature commissions with the senior studio team.",
      },
    ],
  },
  {
    slug: "bespoke",
    name: "Bespoke",
    tagline: "Unconstrained. Singular. Entirely yours.",
    story:
      "Bespoke has no catalogue. We begin with your life, your architecture, and your ambition — then invent the language required. For clients who want one-of-one.",
    lifestyle:
      "A residence or commercial space that cannot be replicated — only experienced.",
    features: [
      "Blank-canvas design authorship",
      "Global material sourcing",
      "Custom furniture atelier",
      "Private presentation process",
      "Concierge project governance",
      "Lifetime relationship status",
    ],
    materialStandard: "Whatever the concept demands — sourced without compromise.",
    warranty: "Bespoke warranty with dedicated aftercare partnership.",
    recommendedProperty: "Landmark villas · Estates · Flagship commercial",
    upgradePath: "Bespoke is the highest expression — continuous refinement, not a ladder.",
    gallery: [
      { src: IMAGES.philosophy, alt: "Bespoke interior composition" },
      { src: IMAGES.process, alt: "Design process" },
    ],
    faqs: [
      {
        question: "How do Bespoke projects begin?",
        answer:
          "With a private consultation. We listen first — then propose a creative and execution framework unique to you.",
      },
    ],
  },
];

const serviceFaqs = (name: string) => [
  {
    question: `How long does a ${name} project take?`,
    answer:
      "Timelines depend on scope and site readiness. After consultation, we share a committed schedule with weekly tracking.",
  },
  {
    question: "Do you handle turnkey execution?",
    answer:
      "Yes. LuxLayer manages design, materials, craftsmanship, and handover as a single accountable team.",
  },
  {
    question: "Can I choose a collection?",
    answer:
      "Absolutely. We recommend Essential through Bespoke based on your property and aspirations — never with published prices.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "1-bhk",
    name: "1 BHK Interiors",
    category: "Residential",
    tagline: "Compact living, composed with intention.",
    description:
      "Smart planning and premium finishes for 1 BHK homes that feel larger, calmer, and unmistakably considered.",
    heroImage: IMAGES.apartment,
    features: [
      "Maximized storage architecture",
      "Light-forward layouts",
      "Turnkey kitchen & wardrobe",
      "Collection-matched finishes",
    ],
    gallery: [{ src: IMAGES.apartment, alt: "1 BHK living" }],
    collectionSlug: "essential",
    faqs: serviceFaqs("1 BHK"),
  },
  {
    slug: "2-bhk",
    name: "2 BHK Interiors",
    category: "Residential",
    tagline: "Balanced luxury for growing households.",
    description:
      "2 BHK residences designed for daily ease and evening elegance — with joinery that anticipates how you live.",
    heroImage: IMAGES.hero,
    features: [
      "Zoning for work and rest",
      "Premium kitchen systems",
      "Acoustic soft finishes",
      "Dedicated project manager",
    ],
    gallery: [{ src: IMAGES.hero, alt: "2 BHK interior" }],
    collectionSlug: "premium",
    faqs: serviceFaqs("2 BHK"),
  },
  {
    slug: "3-bhk",
    name: "3 BHK Interiors",
    category: "Residential",
    tagline: "Family homes with editorial presence.",
    description:
      "Spacious 3 BHK interiors where living volumes, suites, and hospitality areas receive equal design attention.",
    heroImage: IMAGES.apartment,
    features: [
      "Statement living compositions",
      "Primary suite sanctuaries",
      "Guest-ready detailing",
      "Luxury material options",
    ],
    gallery: [{ src: IMAGES.apartment, alt: "3 BHK living" }],
    collectionSlug: "luxury",
    faqs: serviceFaqs("3 BHK"),
  },
  {
    slug: "4-bhk",
    name: "4 BHK Interiors",
    category: "Residential",
    tagline: "Scale handled with quiet authority.",
    description:
      "4 BHK homes demand orchestration — circulation, light, and hierarchy composed so grandeur never feels empty.",
    heroImage: IMAGES.villa,
    features: [
      "Multi-zone planning",
      "Bespoke millwork",
      "Layered lighting design",
      "Senior design oversight",
    ],
    gallery: [{ src: IMAGES.villa, alt: "4 BHK residence" }],
    collectionSlug: "luxury",
    faqs: serviceFaqs("4 BHK"),
  },
  {
    slug: "5-bhk",
    name: "5 BHK Interiors",
    category: "Residential",
    tagline: "Grand residences, meticulously edited.",
    description:
      "For expansive floorplates, we design with museum-like discipline — every room purposeful, every material deliberate.",
    heroImage: IMAGES.villa,
    features: [
      "Estate-scale planning",
      "Signature material stories",
      "Private lounge & suite design",
      "White-glove handover",
    ],
    gallery: [{ src: IMAGES.villa, alt: "5 BHK home" }],
    collectionSlug: "signature",
    faqs: serviceFaqs("5 BHK"),
  },
  {
    slug: "villa",
    name: "Villa Interiors",
    category: "Residential",
    tagline: "Architecture and interiors in one language.",
    description:
      "Villa interiors that honor structure, landscape, and lifestyle — turnkey from threshold to terrace.",
    heroImage: IMAGES.villa,
    features: [
      "Indoor–outdoor continuity",
      "Custom furniture atelier",
      "Landscape-aware palettes",
      "Director-level reviews",
    ],
    gallery: [{ src: IMAGES.villa, alt: "Villa interior" }],
    collectionSlug: "signature",
    faqs: serviceFaqs("villa"),
  },
  {
    slug: "bungalow",
    name: "Bungalow Interiors",
    category: "Residential",
    tagline: "Grounded luxury with lasting character.",
    description:
      "Bungalows receive warm, architectural interiors — stone, wood, and light composed for generations.",
    heroImage: IMAGES.about,
    features: [
      "Heritage-sensitive detailing",
      "Durable luxury finishes",
      "Family-centric planning",
      "Full turnkey execution",
    ],
    gallery: [{ src: IMAGES.about, alt: "Bungalow living" }],
    collectionSlug: "luxury",
    faqs: serviceFaqs("bungalow"),
  },
  {
    slug: "farmhouse",
    name: "Farmhouse Interiors",
    category: "Residential",
    tagline: "Retreat living with cultivated ease.",
    description:
      "Farmhouse interiors that feel restorative — natural materials, generous volumes, and hospitality built in.",
    heroImage: IMAGES.philosophy,
    features: [
      "Resort-grade ambience",
      "Weather-aware materials",
      "Entertainment zones",
      "Bespoke outdoor adjacency",
    ],
    gallery: [{ src: IMAGES.philosophy, alt: "Farmhouse interior" }],
    collectionSlug: "bespoke",
    faqs: serviceFaqs("farmhouse"),
  },
  {
    slug: "penthouse",
    name: "Penthouse Interiors",
    category: "Residential",
    tagline: "Sky-level living, composed for silence and view.",
    description:
      "Penthouses designed around panorama, privacy, and furniture made for the exact floorplate.",
    heroImage:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=2000&q=85",
    features: [
      "View-first compositions",
      "Acoustic luxury",
      "Bespoke furniture",
      "Signature materiality",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=2000&q=85",
        alt: "Penthouse",
      },
    ],
    collectionSlug: "signature",
    faqs: serviceFaqs("penthouse"),
  },
  {
    slug: "apartments",
    name: "Apartment Interiors",
    category: "Residential",
    tagline: "Urban residences refined to the millimeter.",
    description:
      "Apartment interiors across India — planned for storage, light, and a luxury feel within real constraints.",
    heroImage: IMAGES.apartment,
    features: [
      "Society-compliant execution",
      "Optimized storage",
      "Fast-track options",
      "Transparent scope",
    ],
    gallery: [{ src: IMAGES.apartment, alt: "Apartment" }],
    collectionSlug: "premium",
    faqs: serviceFaqs("apartment"),
  },
  {
    slug: "corporate-office",
    name: "Corporate Offices",
    category: "Commercial",
    tagline: "Workplaces that signal trust on arrival.",
    description:
      "Corporate interiors engineered for brand presence, acoustics, and long-term operational performance.",
    heroImage: IMAGES.office,
    features: [
      "Brand-led reception",
      "Acoustic work zones",
      "Meeting hospitality",
      "Commercial durability",
    ],
    gallery: [{ src: IMAGES.office, alt: "Corporate office" }],
    collectionSlug: "luxury",
    faqs: serviceFaqs("corporate office"),
  },
  {
    slug: "retail-showroom",
    name: "Retail Showrooms",
    category: "Commercial",
    tagline: "Spatial storytelling that converts.",
    description:
      "Showrooms choreographed as journeys — light, product, and desire in precise sequence.",
    heroImage:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=2000&q=85",
    features: [
      "Customer journey design",
      "Flexible display systems",
      "Lighting for merchandise",
      "Fast execution cycles",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=2000&q=85",
        alt: "Showroom",
      },
    ],
    collectionSlug: "premium",
    faqs: serviceFaqs("showroom"),
  },
  {
    slug: "restaurant",
    name: "Restaurants",
    category: "Commercial",
    tagline: "Dining rooms designed for appetite and atmosphere.",
    description:
      "Restaurant interiors tuned for service theatre, acoustics, and finishes that survive the rush.",
    heroImage: IMAGES.restaurant,
    features: [
      "Service-flow planning",
      "Acoustic comfort",
      "Commercial-grade finishes",
      "Mood lighting systems",
    ],
    gallery: [{ src: IMAGES.restaurant, alt: "Restaurant" }],
    collectionSlug: "luxury",
    faqs: serviceFaqs("restaurant"),
  },
  {
    slug: "hotel",
    name: "Hotels",
    category: "Commercial",
    tagline: "Hospitality interiors that endure beautifully.",
    description:
      "Hotel suites and public areas designed for guest emotion and operator durability.",
    heroImage: IMAGES.hotel,
    features: [
      "Guest arrival sequences",
      "FF&E coordination",
      "Durable luxury specs",
      "Brand standard alignment",
    ],
    gallery: [{ src: IMAGES.hotel, alt: "Hotel suite" }],
    collectionSlug: "signature",
    faqs: serviceFaqs("hotel"),
  },
  {
    slug: "clinic",
    name: "Clinics",
    category: "Commercial",
    tagline: "Clinical clarity with human warmth.",
    description:
      "Clinic interiors that reduce anxiety — hygienic materials, calm light, and dignified waiting.",
    heroImage:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=2000&q=85",
    features: [
      "Hygiene-forward materials",
      "Patient flow design",
      "Calm lighting",
      "Compliant detailing",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=2000&q=85",
        alt: "Clinic",
      },
    ],
    collectionSlug: "premium",
    faqs: serviceFaqs("clinic"),
  },
  {
    slug: "salon",
    name: "Salons",
    category: "Commercial",
    tagline: "Beauty spaces with brand magnetism.",
    description:
      "Salon interiors that photograph well, work hard, and make every client feel considered.",
    heroImage:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=2000&q=85",
    features: [
      "Station ergonomics",
      "Mirror & light design",
      "Brand identity spatialized",
      "Easy-maintain finishes",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=2000&q=85",
        alt: "Salon",
      },
    ],
    collectionSlug: "premium",
    faqs: serviceFaqs("salon"),
  },
  {
    slug: "hospital",
    name: "Hospitals",
    category: "Commercial",
    tagline: "Institutional scale with humane interiors.",
    description:
      "Hospital interiors balancing clinical requirements with dignity, wayfinding, and durable calm.",
    heroImage:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=2000&q=85",
    features: [
      "Wayfinding clarity",
      "Medical-grade finishes",
      "Family waiting comfort",
      "Phased execution support",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=2000&q=85",
        alt: "Hospital interior",
      },
    ],
    collectionSlug: "luxury",
    faqs: serviceFaqs("hospital"),
  },
];

export const MATERIALS: MaterialItem[] = [
  {
    slug: "centuryply",
    brand: "CenturyPly",
    category: "Plywood",
    description:
      "India’s trusted plywood for structural integrity — moisture-resistant cores that form the backbone of lasting interiors.",
    whyWeUse:
      "We specify CenturyPly where longevity and dimensional stability matter most: kitchens, wardrobes, and structural carcasses.",
  },
  {
    slug: "greenply",
    brand: "Greenply",
    category: "Plywood",
    description:
      "Premium plywood engineered for consistency — ideal for refined joinery and commercial-grade installations.",
    whyWeUse:
      "Greenply gives us reliable performance across residential and hospitality projects with demanding timelines.",
  },
  {
    slug: "action-tesa",
    brand: "Action TESA",
    category: "Boards",
    description:
      "High-performance boards for contemporary cabinetry and commercial interiors requiring uniform surfaces.",
    whyWeUse:
      "Action TESA supports clean modern volumes — precise edges, stable panels, efficient fabrication.",
  },
  {
    slug: "merino",
    brand: "Merino",
    category: "Laminates",
    description:
      "Extensive laminate library spanning textures that mimic stone, wood, and fabric with remarkable fidelity.",
    whyWeUse:
      "Merino expands design freedom without compromising durability — especially in high-touch zones.",
  },
  {
    slug: "greenlam",
    brand: "Greenlam",
    category: "Laminates",
    description:
      "Design-forward laminates with robust wear resistance for kitchens, offices, and retail.",
    whyWeUse:
      "Greenlam’s palette lets us achieve editorial looks that survive daily use.",
  },
  {
    slug: "asian-paints",
    brand: "Asian Paints",
    category: "Paints",
    description:
      "India’s definitive paint systems — from luxury emulsions to specialized coatings.",
    whyWeUse:
      "Color accuracy and finish quality matter. Asian Paints delivers both at scale across India.",
  },
  {
    slug: "berger",
    brand: "Berger",
    category: "Paints",
    description:
      "Professional coatings trusted for commercial and residential environments.",
    whyWeUse:
      "Berger systems support project-specific performance — scrub resistance, sheen control, longevity.",
  },
  {
    slug: "hettich",
    brand: "Hettich",
    category: "Hardware",
    description:
      "German-engineered hardware — hinges, runners, and systems that define the feel of every drawer and door.",
    whyWeUse:
      "Soft-close precision is a luxury you feel daily. Hettich is non-negotiable in our premium specs.",
  },
  {
    slug: "hafele",
    brand: "Hafele",
    category: "Hardware",
    description:
      "Architectural fittings and kitchen systems that elevate function into choreography.",
    whyWeUse:
      "Hafele unlocks advanced storage and appliance integration for Luxury and Signature projects.",
  },
  {
    slug: "kajaria",
    brand: "Kajaria",
    category: "Tiles",
    description:
      "Premium tiles for floors and walls — from large-format stone looks to refined ceramics.",
    whyWeUse:
      "Kajaria offers the visual weight of stone with practical maintenance for Indian homes.",
  },
  {
    slug: "jaquar",
    brand: "Jaquar",
    category: "Bath",
    description:
      "Luxury sanitaryware and fittings that complete the bath as a private spa.",
    whyWeUse:
      "Jaquar’s design language and service network make it our preferred bath partner PAN India.",
  },
  {
    slug: "legrand",
    brand: "Legrand",
    category: "Electrical",
    description:
      "Elegant switchgear and electrical systems that disappear into refined interiors.",
    whyWeUse:
      "Details include switches. Legrand keeps the tactile interface as considered as the cabinetry.",
  },
  {
    slug: "schneider",
    brand: "Schneider",
    category: "Electrical",
    description:
      "Trusted electrical infrastructure for safety and commercial-grade reliability.",
    whyWeUse:
      "Behind beautiful walls, Schneider protects what matters — especially in offices and hospitality.",
  },
  {
    slug: "anchor",
    brand: "Anchor",
    category: "Electrical",
    description:
      "Reliable switches and accessories for dependable everyday performance.",
    whyWeUse:
      "Anchor remains a solid specification for Essential and high-volume residential packages.",
  },
  {
    slug: "gyproc",
    brand: "Gyproc",
    category: "Ceilings",
    description:
      "Gypsum systems for seamless ceilings, coves, and acoustic comfort.",
    whyWeUse:
      "Gyproc lets us sculpt light and silence — essential to luxury spatial experience.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Private Consultation",
    description:
      "We listen — to your property, lifestyle, and ambition. No templates. No rush.",
  },
  {
    number: "02",
    title: "Concept & Collection",
    description:
      "Mood, materials, and the right LuxLayer collection are composed into a clear creative direction.",
  },
  {
    number: "03",
    title: "Design & Detailing",
    description:
      "3D visualizations, working drawings, and specifications locked before a single board is cut.",
  },
  {
    number: "04",
    title: "Transparent Proposal",
    description:
      "Scope, timeline, and investment presented with clarity — so trust precedes craftsmanship.",
  },
  {
    number: "05",
    title: "Turnkey Execution",
    description:
      "A dedicated project manager orchestrates site, materials, and artisans with weekly transparency.",
  },
  {
    number: "06",
    title: "Quality & Handover",
    description:
      "150+ checks, digital warranty, and a home (or workspace) ready to be lived — not finished later.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "LuxLayer did not decorate our villa — they composed it. Every morning feels intentional.",
    attribution: "Private Client",
    location: "Sarkhej, Ahmedabad",
    rating: 5,
  },
  {
    quote:
      "From first meeting to handover, communication was precise. The finish quality exceeds what we saw in larger metros.",
    attribution: "N. Patel",
    location: "Bodakdev",
    rating: 5,
  },
  {
    quote:
      "Our office reception now does half our brand storytelling. Clients notice before we say a word.",
    attribution: "Managing Director",
    location: "SG Highway",
    rating: 5,
  },
  {
    quote:
      "Transparent process, beautiful materials, and a team that respects both time and taste.",
    attribution: "Homeowners",
    location: "Prahlad Nagar",
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Do you take projects outside Ahmedabad?",
    answer:
      "Yes. LuxLayer Interiors serves clients PAN India. Ahmedabad is our studio base; execution travels with our project governance.",
    category: "general",
  },
  {
    question: "Why don’t you publish prices?",
    answer:
      "Luxury interiors are scope-driven. Published prices mislead. We recommend a collection, then share a transparent proposal after understanding your property.",
    category: "general",
  },
  {
    question: "What does turnkey include?",
    answer:
      "Design, material specification, fabrication, site execution, quality checks, and handover — coordinated by a dedicated project manager.",
    category: "process",
  },
  {
    question: "Is EMI available?",
    answer:
      "Yes. Flexible payment structures including EMI options can be discussed during consultation.",
    category: "general",
  },
  {
    question: "What warranty do you provide?",
    answer:
      "Written workmanship warranty with digital records. Material warranties follow manufacturer terms — we help you claim when needed.",
    category: "warranty",
  },
  {
    question: "How do I book a consultation?",
    answer:
      "Use the enquiry form, call +91 9714646592, or message us on WhatsApp. We typically respond within one business day.",
    category: "general",
  },
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    slug: "quiet-luxury-interiors-ahmedabad",
    title: "Quiet Luxury Interiors: What Ahmedabad Homes Are Choosing Now",
    excerpt:
      "Less spectacle, more substance — how discerning homeowners in Gujarat are redefining premium living.",
    content: `Quiet luxury is not a trend in Ahmedabad; it is a return to judgment. Clients ask for rooms that feel inevitable — materials that age with dignity, joinery that disappears into architecture, and light that does the announcing.

At LuxLayer, we translate that desire into turnkey execution. Stone that is honed rather than polished. Brass that is brushed, not mirrored. Palettes drawn from Gujarati light: warm white, stone, charcoal.

If you are planning a villa in Sarkhej or an apartment in Bodakdev, begin with how you want mornings to feel. The rest — collections, materials, timelines — follows from that clarity.`,
    coverImage: IMAGES.hero,
    category: "Design Philosophy",
    publishedAt: "2025-11-12",
  },
  {
    slug: "turnkey-vs-piece-meal-interiors",
    title: "Turnkey vs Piece-Meal Interiors: Why Accountability Matters",
    excerpt:
      "Beautiful moodboards fail when no one owns the site. Here’s why unified execution protects your investment.",
    content: `Piece-meal interiors scatter responsibility. The carpenter blames the electrician; the painter waits on the ply; timelines dissolve.

Turnkey means one studio owns the outcome — LuxLayer. Design intent survives fabrication. Material brands are locked before work begins. A project manager reports progress weekly.

For PAN India clients, that accountability is the difference between a finished home and an unfinished argument.`,
    coverImage: IMAGES.process,
    category: "Process",
    publishedAt: "2025-12-03",
  },
  {
    slug: "choosing-materials-that-last",
    title: "Choosing Materials That Last in Indian Homes",
    excerpt:
      "From CenturyPly to Hettich — how we specify brands that perform in real Indian conditions.",
    content: `India asks a lot of interiors: heat, humidity, daily hospitality, and years of family living. We specify CenturyPly and Greenply for cores, Hettich and Hafele for the feel of every door, Asian Paints and Berger for color that holds, Kajaria and Jaquar for surfaces that welcome guests.

Luxury is not a logo. It is performance you stop noticing — because nothing fails.`,
    coverImage: IMAGES.material,
    category: "Materials",
    publishedAt: "2026-01-18",
  },
];

export const WHY_POINTS = [
  {
    title: "Director-Led Design",
    body: "Mr. Trupal Panchal sets the creative standard — every project reflects the same editorial discipline.",
  },
  {
    title: "Turnkey Accountability",
    body: "One team designs and executes. No fragmented vendors. No diluted intent.",
  },
  {
    title: "Branded Materials Only",
    body: "CenturyPly, Hettich, Hafele, Greenlam, Jaquar, and peers — specified with written clarity.",
  },
  {
    title: "150+ Quality Checks",
    body: "Before handover, we inspect what most studios hope you will not notice.",
  },
  {
    title: "Transparent Process",
    body: "Scope, timeline, and communication you can trust — including EMI options.",
  },
  {
    title: "PAN India Delivery",
    body: "Ahmedabad-rooted. Nationally capable. Local craftsmanship with studio governance.",
  },
];

export const QUALITY_CHECKS = [
  "Material verification on delivery",
  "Moisture & site readiness audit",
  "Carcass alignment & level checks",
  "Hardware soft-close calibration",
  "Edge-banding finish inspection",
  "Paint sheen & coverage review",
  "Electrical point verification",
  "Plumbing & sanitary function test",
  "Ceiling alignment & cove finish",
  "Final styling & snag list closure",
];
