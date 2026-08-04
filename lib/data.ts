import type {
  ProcessStep,
  Project,
  ProjectTypeGroup,
  Service,
  Testimonial,
} from "@/lib/types";

export const IMAGES = {
  hero: "/images/hero.jpg",
  about: "/images/about.jpg",
  philosophy: "/images/philosophy.jpg",
  og: "/images/hero.jpg",
  material: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1600&q=85",
  sketch: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=85",
} as const;

export const PROJECTS: Project[] = [
  {
    id: "modern-penthouse",
    slug: "modern-penthouse",
    title: "Modern Penthouse",
    location: "Mumbai, Maharashtra",
    category: "Residential",
    year: "2024",
    description:
      "A sky-high sanctuary where bespoke walnut, honed marble, and floor-to-ceiling glass define quiet urban luxury.",
    image: "/images/project-penthouse.jpg",
    imageAlt: "Modern Mumbai penthouse living room with city views",
    story:
      "Set above the Arabian Sea, this penthouse asked for restraint rather than spectacle. We composed a sequence of rooms that open toward light and skyline, using walnut cabinetry, honed marble, and linen textiles to soften the architecture. Every piece of furniture was designed for this floorplate — nothing borrowed, nothing generic. The result is a residence that feels inevitable: calm, precise, and deeply personal.",
    materials: [
      "Honed Italian marble",
      "American black walnut",
      "Belgian linen",
      "Brushed brass hardware",
      "Hand-finished teak",
    ],
    gallery: [
      {
        src: "/images/project-penthouse.jpg",
        alt: "Penthouse living area with marble and walnut",
      },
      {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000&q=85",
        alt: "Warm living space with sculptural lighting",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=85",
        alt: "Bespoke cabinetry detail in natural light",
      },
      {
        src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2000&q=85",
        alt: "Primary suite with soft stone palette",
      },
    ],
    beforeAfter: {
      before:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80",
      after: "/images/project-penthouse.jpg",
      beforeAlt: "Penthouse before renovation",
      afterAlt: "Penthouse after Lux Layer transformation",
    },
    testimonial: {
      quote:
        "Every detail feels intentional. The space does not shout — it simply belongs to us.",
      attribution: "A.R. — Penthouse Client, Mumbai",
    },
    relatedIds: ["urban-loft", "coastal-retreat"],
  },
  {
    id: "minimalist-villa",
    slug: "minimalist-villa",
    title: "Minimalist Villa",
    location: "Udaipur, Rajasthan",
    category: "Residential",
    year: "2023",
    description:
      "Custom-crafted furniture and neutral tones sculpt a serene lakeside estate where Rajasthani light and silence meet.",
    image: "/images/project-villa.jpg",
    imageAlt: "Minimalist villa interior with warm stone and arches",
    story:
      "This lakeside villa sits where water, stone, and sky already compose a quiet drama. Our role was to listen. We stripped away excess, elevated local craft, and designed furniture that feels carved from the architecture itself. Courtyards become rooms; thresholds become ceremonies. Materials were chosen for how they age — stone that softens, wood that deepens — so the house grows more beautiful with time.",
    materials: [
      "Local sandstone",
      "Hand-carved teak",
      "Lime plaster",
      "Natural jute",
      "Antique brass",
    ],
    gallery: [
      {
        src: "/images/project-villa.jpg",
        alt: "Villa living hall with arched openings",
      },
      {
        src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=2000&q=85",
        alt: "Ornate archway with soft natural light",
      },
      {
        src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=2000&q=85",
        alt: "Courtyard seating with stone flooring",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2000&q=85",
        alt: "Villa exterior and pool terrace",
      },
    ],
    testimonial: {
      quote:
        "They elevated our lakeside home beyond imagination. Craftsmanship at the highest level.",
      attribution: "G.M. — Estate Owner, Udaipur",
    },
    relatedIds: ["heritage-haveli", "coastal-retreat"],
  },
  {
    id: "luxury-hotel-suite",
    slug: "luxury-hotel-suite",
    title: "Luxury Hotel Suite",
    location: "Bengaluru, Karnataka",
    category: "Hospitality",
    year: "2024",
    description:
      "Hand-finished furnishings and warm ambient light create an intimate hospitality experience for discerning travellers.",
    image: "/images/project-hotel.jpg",
    imageAlt: "Luxury hotel suite with refined bed and soft lighting",
    story:
      "Hospitality interiors must feel both memorable and restful. For this signature suite, we designed a material language of smoked oak, soft stone, and low, sculptural lighting. Custom headboards, seating, and joinery were manufactured in our workshop to hotel durability standards without sacrificing tactility. Guests leave with a feeling — not a theme.",
    materials: [
      "Smoked oak",
      "Soft limestone",
      "Wool bouclé",
      "Muted brass",
      "Leather accents",
    ],
    gallery: [
      {
        src: "/images/project-hotel.jpg",
        alt: "Hotel suite bedroom with ambient lighting",
      },
      {
        src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=2000&q=85",
        alt: "Suite seating area with textured fabrics",
      },
      {
        src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=2000&q=85",
        alt: "Bathroom with stone finishes",
      },
      {
        src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=2000&q=85",
        alt: "Suite living lounge detail",
      },
    ],
    testimonial: {
      quote:
        "From concept furniture to finished suites, Lux Layer delivered a five-star experience.",
      attribution: "F.K. — Hospitality Developer, Bengaluru",
    },
    relatedIds: ["modern-penthouse", "urban-loft"],
  },
  {
    id: "coastal-retreat",
    slug: "coastal-retreat",
    title: "Coastal Retreat",
    location: "Goa, India",
    category: "Residential",
    year: "2023",
    description:
      "Arabian Sea views framed by teak and linen — a coastal residence where indoor calm meets the shoreline’s rhythm.",
    image:
      "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?w=2000&q=85",
    imageAlt: "Luxury Goan coastal living room with teak and natural light",
    story:
      "Salt air, monsoon light, and long horizons shaped every decision. Teak, linen, and pale plaster keep the interiors cool and unhurried. Furniture sits low; openings stay generous. We designed for life with the doors open — a home that feels like a breath held between sea and sky.",
    materials: [
      "Burma teak",
      "Natural linen",
      "Lime wash plaster",
      "Cane detailing",
      "Terrazzo accents",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?w=2000&q=85",
        alt: "Coastal living room with teak furniture",
      },
      {
        src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=2000&q=85",
        alt: "Bright interior with soft textiles",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=2000&q=85",
        alt: "Dining space opening to terrace",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=2000&q=85",
        alt: "Exterior terrace overlooking landscape",
      },
    ],
    relatedIds: ["minimalist-villa", "modern-penthouse"],
  },
  {
    id: "urban-loft",
    slug: "urban-loft",
    title: "Urban Loft",
    location: "Delhi, India",
    category: "Residential",
    year: "2025",
    description:
      "Industrial bones refined with bespoke cabinetry and sculptural lighting — a loft transformed into a gallery of living.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=85",
    imageAlt: "Contemporary Delhi loft with bespoke cabinetry",
    story:
      "Raw concrete and steel were assets, not problems. We introduced warm timber volumes, tailored storage, and a lighting plan that turns the loft into a gallery after dusk. Art, furniture, and architecture share the same quiet grammar — so the space feels curated without becoming precious.",
    materials: [
      "Exposed concrete",
      "Blackened steel",
      "White oak",
      "Polished concrete floors",
      "Linen drapery",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=85",
        alt: "Loft living area with custom cabinetry",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=2000&q=85",
        alt: "Open kitchen with industrial details",
      },
      {
        src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=2000&q=85",
        alt: "Bedroom with soft lighting",
      },
      {
        src: "https://images.unsplash.com/photo-1618221381711-42ca8ab6f7f7?w=2000&q=85",
        alt: "Reading corner with sculptural chair",
      },
    ],
    testimonial: {
      quote:
        "Rarely does a studio achieve this balance of warmth and precision. The result exceeds anything we imagined.",
      attribution: "S.L. — Art Collector, Delhi",
    },
    relatedIds: ["modern-penthouse", "luxury-hotel-suite"],
  },
  {
    id: "heritage-haveli",
    slug: "heritage-haveli",
    title: "Heritage Haveli",
    location: "Jaipur, India",
    category: "Restoration",
    year: "2022",
    description:
      "Centuries-old architecture honoured through hand-carved furniture and restored courtyards — heritage reimagined.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2000&q=85",
    imageAlt: "Heritage haveli courtyard and ornate interior in Jaipur",
    story:
      "Restoration here meant reverence. We worked with local artisans to repair plaster, revive courtyards, and introduce contemporary comfort without erasing history. New furniture echoes traditional joinery; modern systems remain invisible. The haveli lives again — not as a museum, but as a home.",
    materials: [
      "Restored fresco plaster",
      "Hand-carved sheesham",
      "Jaipur stone",
      "Handloom textiles",
      "Heritage brass",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2000&q=85",
        alt: "Haveli courtyard with arches",
      },
      {
        src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=2000&q=85",
        alt: "Ornate corridor with patterned floors",
      },
      {
        src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=2000&q=85",
        alt: "Heritage architectural detail",
      },
      {
        src: "/images/philosophy.jpg",
        alt: "Intimate interior seating within restored walls",
      },
    ],
    relatedIds: ["minimalist-villa", "coastal-retreat"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(project: Project): Project[] {
  return project.relatedIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p));
}

export const SERVICES: Service[] = [
  {
    id: "luxury-interior-design",
    title: "Luxury Interior Design",
    description:
      "Bespoke spatial narratives for residences and estates — composed from concept through completion.",
  },
  {
    id: "bespoke-furniture-design",
    title: "Bespoke Furniture Design",
    description:
      "Original pieces designed to harmonize with architecture, proportion, and the rituals of daily life.",
  },
  {
    id: "custom-furniture-manufacturing",
    title: "Custom Manufacturing",
    description:
      "Master craftsmanship in our own workshop — every joint, finish, and surface built to exacting standards.",
  },
  {
    id: "architectural-spatial-design",
    title: "Architectural & Spatial Design",
    description:
      "Structural vision aligned with aesthetic intent — environments that endure beyond season and trend.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discovery",
    step: 1,
    title: "Discovery",
    description: "Listening to how you live, and what the architecture already wants to become.",
  },
  {
    id: "design",
    step: 2,
    title: "Design",
    description: "Material, light, and proportion composed into a clear spatial narrative.",
  },
  {
    id: "craft",
    step: 3,
    title: "Craft",
    description: "Furniture and finishes made with patience in our workshop.",
  },
  {
    id: "deliver",
    step: 4,
    title: "Deliver",
    description: "Installation with quiet precision — every detail resolved.",
  },
];

export const PROJECT_TYPE_GROUPS: ProjectTypeGroup[] = [
  {
    label: "Residential",
    options: [
      "1 BHK Apartment",
      "2 BHK Apartment",
      "3 BHK Apartment",
      "4 BHK Apartment",
      "Villa",
      "Bungalow",
      "Penthouse",
      "Farmhouse",
    ],
  },
  {
    label: "Commercial",
    options: [
      "Office",
      "Retail Store",
      "Showroom",
      "Restaurant & Cafe",
      "Salon & Spa",
      "Clinic",
      "Hotel",
      "Co-working Space",
    ],
  },
  {
    label: "Interior Services",
    options: [
      "Modular Kitchen",
      "Living Room",
      "Bedroom",
      "Bathroom",
      "Home Renovation",
      "Office Renovation",
      "Turnkey Interior Project",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Lux Layer transformed our penthouse with interiors that feel utterly inevitable. Every detail is intentional.",
    attribution: "A.R. — Penthouse Client, Mumbai",
  },
  {
    id: "2",
    quote:
      "Their bespoke furniture and spatial design elevated our lakeside home beyond imagination.",
    attribution: "G.M. — Estate Owner, Udaipur",
  },
  {
    id: "3",
    quote:
      "From concept furniture to finished suites, they delivered a hospitality experience that feels truly five-star.",
    attribution: "F.K. — Hospitality Developer, Bengaluru",
  },
  {
    id: "4",
    quote:
      "Rarely does a studio achieve this balance of warmth and precision. The result exceeds anything we imagined.",
    attribution: "S.L. — Art Collector, Delhi",
  },
];

export const PHILOSOPHY = [
  {
    title: "Restraint",
    text: "Luxury is knowing what to leave out. We design with fewer gestures, each one resolved.",
  },
  {
    title: "Material Honesty",
    text: "Stone, wood, metal, and textile are allowed to age with dignity — never disguised.",
  },
  {
    title: "Light as Architecture",
    text: "We compose with daylight first. Artificial light only completes what the sun begins.",
  },
];
