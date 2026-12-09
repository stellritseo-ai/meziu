export const BUSINESS = {
  name: "MEZIU CONSTRUCTION LLC",
  owner: "Luan Meziu",
  phone: "(201) 844-2427",
  phoneHref: "tel:+12018442427",
  email: "meziullc@gmail.com",
  city: "Cliffwood",
  state: "NJ",
  zip: "07721",
  county: "Monmouth County",
  url: "https://www.meziuconstructionllc.com",
  hours: "Monday–Friday · 7:00 AM–6:00 PM",
  radius: "40 miles",
  foundedYear: 2009,
} as const;

export const PRIMARY_SERVICE_AREAS = [
  "Cliffwood, NJ",
  "Aberdeen, NJ",
  "Matawan, NJ",
  "Old Bridge, NJ",
  "Hazlet, NJ",
  "Holmdel, NJ",
  "Middletown, NJ",
  "Keyport, NJ",
  "Monmouth County, NJ",
  "Middlesex County, NJ",
] as const;

export const LOCATION_LINKS = [
  { name: "Cliffwood, NJ", slug: "cliffwood-nj", county: "Monmouth County (HQ)", href: "/locations/cliffwood-nj" },
  { name: "Aberdeen, NJ", slug: "aberdeen-nj", county: "Monmouth County", href: "/locations/aberdeen-nj" },
  { name: "Matawan, NJ", slug: "matawan-nj", county: "Monmouth County", href: "/locations/matawan-nj" },
  { name: "Old Bridge, NJ", slug: "old-bridge-nj", county: "Middlesex County", href: "/locations/old-bridge-nj" },
  { name: "Hazlet, NJ", slug: "hazlet-nj", county: "Monmouth County", href: "/locations/hazlet-nj" },
  { name: "Holmdel, NJ", slug: "holmdel-nj", county: "Monmouth County", href: "/locations/holmdel-nj" },
  { name: "Middletown, NJ", slug: "middletown-nj", county: "Monmouth County", href: "/locations/middletown-nj" },
  { name: "Keyport, NJ", slug: "keyport-nj", county: "Monmouth County", href: "/locations/keyport-nj" },
  { name: "Monmouth County, NJ", slug: "monmouth-county-nj", county: "Primary County", href: "/locations/monmouth-county-nj" },
  { name: "Middlesex County, NJ", slug: "middlesex-county-nj", county: "Primary County", href: "/locations/middlesex-county-nj" },
] as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Projects", href: "/projects" },
  { label: "Guides", href: "/guides" },
  { label: "Reviews", href: "/reviews" },
  { label: "Free Estimate", href: "/free-estimate" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES_SUBMENU = [
  {
    title: "Masonry Services",
    desc: "Brickwork, stone veneer, chimneys, and structural masonry",
    href: "/services/masonry",
    icon: "Layers",
  },
  {
    title: "Concrete Contractor",
    desc: "Engineered slabs, reinforced steps, driveways, footings, and stamped concrete",
    href: "/services/concrete",
    icon: "Grid",
  },
  {
    title: "Kitchen Remodeling",
    desc: "Custom cabinetry, quartz countertops, and full kitchen design",
    href: "/services/kitchen",
    icon: "Utensils",
  },
  {
    title: "Bathroom Remodeling",
    desc: "Walk-in glass showers, luxury tile work, and modern fixtures",
    href: "/services/bathroom",
    icon: "Bath",
  },
  {
    title: "Pavers & Driveways",
    desc: "Interlocking paver driveways, custom patios, and walkways",
    href: "/services/pavers",
    icon: "Compass",
  },
  {
    title: "Home Remodeling & Renovation",
    desc: "Full interior gut remodels, basements, and whole-home transformations",
    href: "/services/home-remodeling",
    icon: "Home",
  },
  {
    title: "Stone Work & Walls",
    desc: "Natural stone retaining walls, erosion control, and facades",
    href: "/services/stonework",
    icon: "ShieldCheck",
  },
  {
    title: "Home Additions",
    desc: "Two-story additions, primary suites, and structural room expansions",
    href: "/services/home-additions",
    icon: "Maximize2",
  },
  {
    title: "General Contracting & Handyman",
    desc: "Turnkey project management, framing, drywall, and repairs",
    href: "/services/general-contracting",
    icon: "Wrench",
  },
  {
    title: "Commercial Construction",
    desc: "Storefront build-outs, commercial masonry, and tenant fit-outs",
    href: "/services/commercial-construction",
    icon: "Building2",
  },
] as const;

export const FAQS = [
  {
    q: "Who is a reliable general contractor in Cliffwood, NJ?",
    a: "MEZIU CONSTRUCTION LLC is a family-owned residential and commercial general contractor headquartered in Cliffwood, NJ, founded by Luan Meziu in 2009. We are licensed, insured, and bonded in New Jersey, providing direct owner supervision on masonry, concrete, pavers, kitchen and bathroom remodeling, home additions, and commercial construction across Monmouth County, Middlesex County, and a 40-mile NJ radius.",
  },
  {
    q: "What areas in New Jersey does MEZIU CONSTRUCTION LLC serve?",
    a: "From our headquarters in Cliffwood, NJ, we primarily serve Aberdeen, Matawan, Old Bridge, Hazlet, Holmdel, Middletown, Keyport, and communities throughout Monmouth County and Middlesex County, along with extended residential and commercial coverage within a 40-mile New Jersey radius.",
  },
  {
    q: "How do I find a masonry contractor in Monmouth County, NJ?",
    a: "Look for a licensed, insured local masonry contractor with verifiable New Jersey experience in brick masonry, stone veneer, chimney repair, retaining walls, and freeze-thaw resistant mortar work. MEZIU CONSTRUCTION LLC provides on-site masonry inspections and written estimates across Cliffwood, Matawan, Aberdeen, Holmdel, Middletown, and all of Monmouth County.",
  },
  {
    q: "What factors affect concrete driveway cost in New Jersey?",
    a: "Concrete driveway pricing in New Jersey depends on total square footage, demolition and haul-away of existing asphalt or concrete, crushed stone sub-base depth, rebar or wire mesh reinforcement, concrete mix strength (4,000+ PSI air-entrained mixes for freeze-thaw protection), site grading, and decorative finishes such as stamped borders or exposed aggregate. Request an on-site visit for an accurate written quote.",
  },
  {
    q: "Is a paver patio better than stamped concrete in New Jersey?",
    a: "Interlocking paver patios handle New Jersey freeze-thaw ground movement well because flexible joints resist cracking and individual pavers can be replaced if damaged. Stamped concrete offers a seamless, lower-upfront-cost surface with wide pattern variety, though it requires periodic resealing and can develop hairline cracks over time. The best choice depends on your yard drainage, budget, and preferred style.",
  },
  {
    q: "What does a general contractor handle during a home renovation?",
    a: "A general contractor coordinates the entire project from scope planning and scheduling to demolition, framing, masonry, concrete, electrical, plumbing, tile, finish carpentry, municipal inspections, and final walkthroughs—giving homeowners one accountable point of contact.",
  },
  {
    q: "How long does a kitchen or bathroom renovation typically take?",
    a: "Timelines depend on layout changes, custom cabinet or tile lead times, and municipal inspections. Standard bathroom remodels generally take 2 to 4 weeks, while full kitchen renovations often run 4 to 8 weeks once materials are on site. We provide a clear project schedule before work begins.",
  },
  {
    q: "What is the difference between concrete repair and full concrete replacement?",
    a: "Concrete repair (crack injection, spall patching, leveling, or resurfacing) works well when the underlying base is stable and damage is limited to surface scaling or isolated cracks. Full replacement is recommended when slabs have severe structural cracking, frost heave, drainage pitch failures, or widespread crumbling.",
  },
  {
    q: "Are you licensed, insured, and available for commercial properties?",
    a: "Yes. MEZIU CONSTRUCTION LLC is licensed, insured, and bonded for both residential and commercial construction projects across New Jersey. We work Monday through Friday from 7:00 AM to 6:00 PM (with emergency service available during regular business hours) and offer bilingual English and Spanish communication.",
  },
  {
    q: "How do I request a free construction estimate in Cliffwood, NJ?",
    a: "Call MEZIU CONSTRUCTION LLC directly at (201) 844-2427, email meziullc@gmail.com, or complete our online Free Estimate form. Luan Meziu will schedule an on-site consultation to review your property and provide a detailed, no-obligation written estimate.",
  },
] as const;
