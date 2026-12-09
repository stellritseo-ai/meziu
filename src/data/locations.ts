export interface LocationFaq {
  q: string;
  a: string;
}

export interface LocationPageData {
  slug: string;
  name: string;
  shortName: string;
  county: string;
  zipCodes: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSummary: string;
  localIntro: string;
  propertyContextTitle: string;
  propertyContext: string[];
  weatherAndPermitsTitle: string;
  weatherAndPermits: string;
  priorityServices: Array<{
    title: string;
    href: string;
    localNote: string;
  }>;
  nearbySlugs: string[];
  recommendedGuides: Array<{ title: string; slug: string }>;
  faqs: LocationFaq[];
}

export const LOCATIONS_DATA: LocationPageData[] = [
  {
    slug: "cliffwood-nj",
    name: "Cliffwood, NJ",
    shortName: "Cliffwood",
    county: "Monmouth County (Aberdeen Township)",
    zipCodes: "07721",
    metaTitle: "General Contractor in Cliffwood, NJ | Masonry, Concrete & Remodeling | MEZIU",
    metaDescription:
      "MEZIU CONSTRUCTION LLC is headquartered in Cliffwood, NJ (07721). Licensed general contractor for masonry, concrete driveways, pavers, kitchen & bath remodeling since 2009.",
    heroEyebrow: "Headquarters • Cliffwood, NJ 07721",
    heroHeadline: "General Contractor, Masonry & Concrete Services in Cliffwood, NJ",
    heroSummary:
      "Based right here in Cliffwood, NJ, MEZIU CONSTRUCTION LLC delivers owner-supervised masonry, concrete flatwork, paver patios, home remodeling, and commercial construction across Cliffwood and Cliffwood Beach.",
    localIntro:
      "Cliffwood sits on the northern edge of Monmouth County along Route 35 and the Raritan Bayshore, combining established residential neighborhoods, mid-century ranches and colonials, and active commercial corridors. Being headquartered in Cliffwood allows founder Luan Meziu and our crew to provide rapid on-site estimates, attentive daily jobsite supervision, and construction methods tailored specifically to local coastal soils and New Jersey freeze-thaw conditions.",
    propertyContextTitle: "Built for Cliffwood & Bayshore Properties",
    propertyContext: [
      "Coastal salt-air exposure near Cliffwood Beach accelerates mortar erosion, brick spalling, and unsealed concrete scaling—making air-entrained 4,000+ PSI concrete mixes, proper flashing, and breathable masonry sealers essential.",
      "Older concrete driveways, front steps, and foundation walls along established Cliffwood streets often require deep crushed-stone base reconstruction and proper pitch grading to move storm runoff away from basements.",
      "Interior kitchen, bathroom, and basement renovations in mid-century Cliffwood homes frequently involve opening load-bearing walls, upgrading subfloors, and coordinating modern electrical and plumbing layouts.",
    ],
    weatherAndPermitsTitle: "Local Permitting & Site Planning in Cliffwood (Aberdeen Township)",
    weatherAndPermits:
      "Structural additions, masonry walls above municipal height thresholds, major interior renovations, and new commercial build-outs in Cliffwood are reviewed through Aberdeen Township's Construction Office and Zoning Department. Before construction begins, we walk your property, confirm grading and setback considerations, and coordinate required inspections so your project moves cleanly from start to finish.",
    priorityServices: [
      {
        title: "Masonry Services",
        href: "/services/masonry",
        localNote: "Brick steps, chimney repointing, stone veneer facades, and coastal-durable mortar repairs in Cliffwood.",
      },
      {
        title: "Concrete Contractor",
        href: "/services/concrete",
        localNote: "Reinforced concrete driveways, stamped patios, garage slabs, sidewalks, and foundation footings.",
      },
      {
        title: "Pavers & Driveways",
        href: "/services/pavers",
        localNote: "Interlocking paver driveways, front walkways, and backyard patios engineered against frost heave.",
      },
      {
        title: "Kitchen & Bathroom Remodeling",
        href: "/services/kitchen",
        localNote: "Complete kitchen layouts, quartz countertops, custom walk-in showers, and tile work for Cliffwood homes.",
      },
      {
        title: "Home Remodeling & Additions",
        href: "/services/home-remodeling",
        localNote: "Whole-home interior renovations, basement finishing, and structural room expansions.",
      },
      {
        title: "Commercial Construction",
        href: "/services/commercial-construction",
        localNote: "Storefront build-outs, commercial masonry, concrete pads, and ADA walkways along Route 35 and surrounding corridors.",
      },
    ],
    nearbySlugs: ["aberdeen-nj", "matawan-nj", "keyport-nj", "old-bridge-nj", "monmouth-county-nj"],
    recommendedGuides: [
      { title: "Concrete Driveway vs. Asphalt Driveway", slug: "concrete-driveway-vs-asphalt-driveway" },
      { title: "Pavers vs. Stamped Concrete Patio", slug: "pavers-vs-stamped-concrete-patio" },
      { title: "Concrete Driveway Repair vs. Full Replacement", slug: "concrete-driveway-repair-vs-full-replacement" },
    ],
    faqs: [
      {
        q: "Where is MEZIU CONSTRUCTION LLC located?",
        a: "MEZIU CONSTRUCTION LLC is headquartered in Cliffwood, NJ (07721), serving residential and commercial clients across Monmouth County, Middlesex County, and a 40-mile New Jersey service radius.",
      },
      {
        q: "How quickly can I schedule an on-site estimate in Cliffwood, NJ?",
        a: "Because our team is based directly in Cliffwood, we can typically arrange an on-site consultation quickly during regular business hours (Monday–Friday, 7:00 AM–6:00 PM). Call (201) 844-2427 or submit our online estimate form.",
      },
      {
        q: "Do you handle both small masonry repairs and full home renovations in Cliffwood?",
        a: "Yes. We take on targeted structural repairs—such as concrete front steps, brick repointing, and driveway replacements—as well as complete kitchen remodels, bathroom renovations, home additions, and commercial build-outs.",
      },
      {
        q: "Why does coastal Bayshore weather matter for Cliffwood concrete and masonry?",
        a: "Freeze-thaw cycles combined with winter de-icing salts and coastal humidity quickly degrade under-compacted bases and porous concrete. We use properly compacted aggregate bases, rebar reinforcement, and freeze-thaw-rated concrete and mortar.",
      },
    ],
  },
  {
    slug: "aberdeen-nj",
    name: "Aberdeen, NJ",
    shortName: "Aberdeen",
    county: "Monmouth County",
    zipCodes: "07747, 07721, 07735",
    metaTitle: "General Contractor & Masonry in Aberdeen, NJ | MEZIU CONSTRUCTION LLC",
    metaDescription:
      "Trusted general contractor, concrete, masonry, paver & remodeling specialist serving Aberdeen Township, NJ. Licensed, insured & family-owned since 2009. Free estimates.",
    heroEyebrow: "Monmouth County • Aberdeen Township, NJ",
    heroHeadline: "General Contracting, Concrete & Remodeling in Aberdeen, NJ",
    heroSummary:
      "From Strathmore colonials and split-levels to Oakshades and Freneau properties, MEZIU CONSTRUCTION LLC provides licensed general contracting, masonry, concrete, pavers, and interior remodeling throughout Aberdeen, NJ.",
    localIntro:
      "Aberdeen Township features diverse residential sections—including Strathmore, Cliffwood, Oakshades, and neighborhoods bordering Matawan—where homeowners regularly invest in modernizing original 1960s–1980s kitchens, baths, driveways, and outdoor patios. Working minutes from Aberdeen neighborhoods, our family-owned crew delivers clean jobsites, clear written scopes, and structural craftsmanship built for decades.",
    propertyContextTitle: "Common Construction Projects Across Aberdeen Homes",
    propertyContext: [
      "Split-level and bi-level homes in Strathmore and surrounding Aberdeen sections often benefit from open-concept kitchen wall removals, refreshed lower-level family rooms, and modernized tiled bathrooms.",
      "Aging asphalt driveways and settling front stoops are frequently upgraded to reinforced concrete driveways, interlocking paver walkways, or natural stone entry steps that elevate curb appeal.",
      "Sloped backyard lots near Matawan Creek and Route 34 require properly drained retaining walls and level paver or stamped concrete patios to expand usable outdoor entertaining space.",
    ],
    weatherAndPermitsTitle: "Aberdeen Township Construction Code & Drainage Awareness",
    weatherAndPermits:
      "Aberdeen Township requires zoning review and construction permits for home additions, structural wall modifications, new retaining walls, and major electrical or plumbing remodeling. We review impervious coverage limits, yard grading, and drainage runoff early in the estimate process so homeowners understand every requirement upfront.",
    priorityServices: [
      {
        title: "Home Remodeling & Renovation",
        href: "/services/home-remodeling",
        localNote: "Split-level interior updates, basement finishing, flooring, and whole-home renovations in Aberdeen.",
      },
      {
        title: "Kitchen Remodeling",
        href: "/services/kitchen",
        localNote: "Open-concept kitchen layouts, custom cabinets, islands, and quartz countertops.",
      },
      {
        title: "Concrete Contractor",
        href: "/services/concrete",
        localNote: "Driveway replacements, front concrete steps, walkways, garage slabs, and stamped patios.",
      },
      {
        title: "Pavers & Driveways",
        href: "/services/pavers",
        localNote: "Interlocking paver patios, fire pit zones, and decorative front walkways.",
      },
      {
        title: "Stone Work & Retaining Walls",
        href: "/services/stonework",
        localNote: "Engineered block and natural stone retaining walls with gravel drainage backfill.",
      },
      {
        title: "Bathroom Remodeling",
        href: "/services/bathroom",
        localNote: "Walk-in tile showers, modern vanities, waterproofing, and fixture upgrades.",
      },
    ],
    nearbySlugs: ["cliffwood-nj", "matawan-nj", "keyport-nj", "hazlet-nj", "old-bridge-nj"],
    recommendedGuides: [
      { title: "Kitchen Remodeling vs. Kitchen Renovation", slug: "kitchen-remodeling-vs-kitchen-renovation" },
      { title: "Retaining Wall Blocks vs. Poured Concrete", slug: "retaining-wall-blocks-vs-poured-concrete" },
      { title: "Concrete Patio vs. Paver Patio", slug: "concrete-patio-vs-paver-patio" },
    ],
    faqs: [
      {
        q: "Does MEZIU CONSTRUCTION LLC serve all neighborhoods in Aberdeen Township?",
        a: "Yes. We serve Strathmore, Cliffwood, Cliffwood Beach, Oakshades, River Gardens, and all residential and commercial properties throughout Aberdeen Township.",
      },
      {
        q: "Can you remodel a split-level kitchen or bathroom in Aberdeen, NJ?",
        a: "Yes. We regularly update mid-century Aberdeen split-levels and colonials—handling demolition, structural beams where needed, cabinetry, tile, plumbing/electrical coordination, and finish carpentry.",
      },
      {
        q: "Do you install both concrete and paver driveways in Aberdeen?",
        a: "Yes. We install reinforced poured concrete driveways as well as interlocking concrete paver driveways, and we help you compare durability, drainage, and long-term maintenance during your free on-site visit.",
      },
      {
        q: "Are your estimates for Aberdeen homeowners free?",
        a: "Yes. All on-site consultations and written project estimates in Aberdeen, NJ are free and carry zero obligation.",
      },
    ],
  },
  {
    slug: "matawan-nj",
    name: "Matawan, NJ",
    shortName: "Matawan",
    county: "Monmouth County",
    zipCodes: "07747",
    metaTitle: "General Contractor & Masonry Contractor in Matawan, NJ | MEZIU",
    metaDescription:
      "Licensed general contractor, masonry, concrete, pavers & home remodeling in Matawan, NJ (07747). Brick repair, chimneys, kitchens, baths & patios. Free on-site estimates.",
    heroEyebrow: "Monmouth County • Matawan Borough, NJ",
    heroHeadline: "Masonry, Concrete & Remodeling Contractor in Matawan, NJ",
    heroSummary:
      "Serving historic Main Street properties, Lake Lefferts neighborhoods, and commercial storefronts across Matawan, NJ with respectful masonry craftsmanship, concrete flatwork, and turnkey interior renovations.",
    localIntro:
      "Matawan combines historic 19th- and early-20th-century homes near Main Street and Lake Lefferts with established suburban neighborhoods and busy local businesses. Maintaining and upgrading Matawan properties requires a contractor comfortable with both classic brick and stone masonry restoration and modern interior kitchen, bath, and structural remodeling.",
    propertyContextTitle: "Tailored Craftsmanship for Matawan Homes & Storefronts",
    propertyContext: [
      "Older Matawan homes frequently feature brick chimneys, masonry porch piers, and stone foundations that need sympathetic tuckpointing, flashing repair, and structural stabilization rather than hasty patching.",
      "Lake-adjacent and sloped Matawan lots benefit from well-engineered retaining walls, permeable or well-pitched paver patios, and waterproofed entry steps.",
      "Homeowners updating classic Matawan interiors rely on experienced general contracting to blend modern kitchens, bathrooms, and additions seamlessly with existing architectural trim and framing.",
    ],
    weatherAndPermitsTitle: "Working Within Matawan Borough Requirements",
    weatherAndPermits:
      "Matawan Borough maintains construction permitting, historic district sensitivity along older corridors, and municipal sidewalk/curb standards. Our team plans work cleanly around tight lot lines, established landscaping, and local inspection checkpoints.",
    priorityServices: [
      {
        title: "Masonry Services",
        href: "/services/masonry",
        localNote: "Brick chimney rebuilds, mortar repointing, porch steps, and brick/stone restoration in Matawan.",
      },
      {
        title: "Stone Work & Walls",
        href: "/services/stonework",
        localNote: "Natural stone retaining walls, decorative veneer facades, and durable stone front steps.",
      },
      {
        title: "Kitchen & Bathroom Remodeling",
        href: "/services/kitchen",
        localNote: "Thoughtful kitchen and bath remodels tailored to both historic and modern Matawan homes.",
      },
      {
        title: "Concrete Contractor",
        href: "/services/concrete",
        localNote: "Sidewalks, concrete steps, reinforced driveways, garage slabs, and structural footings.",
      },
      {
        title: "Home Additions",
        href: "/services/home-additions",
        localNote: "Seamless room expansions, family room additions, and second-story suites.",
      },
      {
        title: "Commercial Construction",
        href: "/services/commercial-construction",
        localNote: "Retail storefront masonry, office build-outs, and tenant renovations in Matawan.",
      },
    ],
    nearbySlugs: ["aberdeen-nj", "cliffwood-nj", "old-bridge-nj", "hazlet-nj", "holmdel-nj"],
    recommendedGuides: [
      { title: "Brick Masonry vs. Stone Masonry", slug: "brick-masonry-vs-stone-masonry" },
      { title: "Concrete Steps vs. Stone Steps", slug: "concrete-steps-vs-stone-steps" },
      { title: "Full Home Renovation vs. Partial Home Renovation", slug: "full-home-renovation-vs-partial-home-renovation" },
    ],
    faqs: [
      {
        q: "Do you repair older brick chimneys and front porches in Matawan, NJ?",
        a: "Yes. We specialize in brick repointing, chimney crown and flue-exterior masonry repairs, porch step reconstruction, and stone foundation repairs for older Matawan properties.",
      },
      {
        q: "Can MEZIU CONSTRUCTION handle both exterior hardscaping and interior remodeling?",
        a: "Yes. Because we are a full-service general contractor with dedicated masonry, concrete, and remodeling experience, you can coordinate exterior steps, patios, and interior kitchen or bath upgrades with one local team.",
      },
      {
        q: "How far is MEZIU CONSTRUCTION from Matawan, NJ?",
        a: "We are headquartered right next door in Cliffwood (just minutes from Matawan), making on-site estimates, material coordination, and daily owner supervision fast and convenient.",
      },
      {
        q: "Do you offer commercial remodeling or concrete work in Matawan?",
        a: "Yes. We work with Matawan business owners and property managers on storefront renovations, commercial concrete sidewalks and slabs, masonry repairs, and interior tenant fit-outs.",
      },
    ],
  },
  {
    slug: "old-bridge-nj",
    name: "Old Bridge, NJ",
    shortName: "Old Bridge",
    county: "Middlesex County",
    zipCodes: "08857, 08859, 07747",
    metaTitle: "General Contractor, Concrete & Remodeling in Old Bridge, NJ | MEZIU",
    metaDescription:
      "Licensed general contractor serving Old Bridge, NJ (Middlesex County). Concrete driveways, paver patios, kitchen & bath remodeling, home additions & masonry. Free estimates.",
    heroEyebrow: "Middlesex County • Old Bridge Township, NJ",
    heroHeadline: "General Contractor, Concrete & Remodeling in Old Bridge, NJ",
    heroSummary:
      "Serving Laurence Harbor, Cheesequake, Madison Park, Browntown, and Route 9 corridors in Old Bridge, NJ with durable concrete, pavers, masonry, home additions, and full residential remodeling.",
    localIntro:
      "Directly adjacent to our Cliffwood headquarters across the Monmouth–Middlesex border, Old Bridge Township is one of our most active service areas. From coastal Laurence Harbor and Cheesequake neighborhoods to spacious single-family communities off Route 9 and Route 18, Old Bridge homeowners count on MEZIU CONSTRUCTION LLC for honest estimates and durable workmanship.",
    propertyContextTitle: "Why Old Bridge Homeowners Choose MEZIU CONSTRUCTION",
    propertyContext: [
      "Old Bridge's mix of suburban colonials, ranches, and townhomes creates strong demand for full kitchen remodels, modern walk-in bathroom showers, finished basements, and second-story or rear room additions.",
      "Clay-heavy pockets and seasonal water tables in Middlesex County make compacted stone sub-bases, perimeter drainage, and reinforced concrete slabs critical for long-lasting driveways and foundations.",
      "Backyard entertaining spaces—combining interlocking paver patios, sitting walls, stone veneer, and concrete walkways—add lasting functionality and resale appeal across Old Bridge neighborhoods.",
    ],
    weatherAndPermitsTitle: "Old Bridge Township Building Standards & Site Preparation",
    weatherAndPermits:
      "Old Bridge Township enforces clear zoning and Uniform Construction Code (UCC) permit guidelines for additions, structural renovations, driveways/aprons, and retaining walls. We plan excavation depths, frost footings (below NJ's 36-inch frost line), and municipal inspection milestones directly into your project timeline.",
    priorityServices: [
      {
        title: "Concrete Contractor",
        href: "/services/concrete",
        localNote: "Reinforced concrete driveways, sidewalks, front steps, garage slabs, and stamped patios in Old Bridge.",
      },
      {
        title: "Pavers & Driveways",
        href: "/services/pavers",
        localNote: "Custom interlocking paver patios, backyard fire pit zones, and paver driveway borders.",
      },
      {
        title: "Kitchen Remodeling",
        href: "/services/kitchen",
        localNote: "Complete kitchen redesigns, custom cabinetry, quartz countertops, islands, and lighting.",
      },
      {
        title: "Bathroom Remodeling",
        href: "/services/bathroom",
        localNote: "Frameless glass showers, custom tile installations, double vanities, and waterproofed wet zones.",
      },
      {
        title: "Home Additions",
        href: "/services/home-additions",
        localNote: "Room extensions, family room additions, and primary suites engineered from foundation to finish.",
      },
      {
        title: "Masonry Services",
        href: "/services/masonry",
        localNote: "Brickwork, stone veneer, chimney repairs, and structural block foundations.",
      },
    ],
    nearbySlugs: ["cliffwood-nj", "aberdeen-nj", "matawan-nj", "middlesex-county-nj", "keyport-nj"],
    recommendedGuides: [
      { title: "Home Addition vs. Moving to a New Home", slug: "home-addition-vs-moving-to-a-new-home" },
      { title: "Pavers vs. Stamped Concrete Patio", slug: "pavers-vs-stamped-concrete-patio" },
      { title: "Bathroom Remodel vs. Bathroom Renovation", slug: "bathroom-remodel-vs-bathroom-renovation" },
    ],
    faqs: [
      {
        q: "Does MEZIU CONSTRUCTION LLC work across all of Old Bridge Township?",
        a: "Yes. We serve Laurence Harbor, Cheesequake, Madison Park, Browntown, Old Bridge center, and surrounding Middlesex County neighborhoods within minutes of our Cliffwood headquarters.",
      },
      {
        q: "What concrete thickness and reinforcement do you recommend for Old Bridge driveways?",
        a: "Residential concrete driveways in New Jersey typically require a properly compacted crushed stone sub-base, 4-inch minimum (or thicker apron/heavy-load) 4,000+ PSI air-entrained concrete, steel rebar or wire mesh reinforcement, and properly spaced control joints.",
      },
      {
        q: "Do you handle home additions and basement renovations in Old Bridge, NJ?",
        a: "Yes. We manage home additions (footings, frost walls, framing, exterior siding/masonry tie-in, and interior finishes) as well as full basement remodeling and whole-home renovations.",
      },
      {
        q: "Do you offer bilingual English and Spanish service in Old Bridge?",
        a: "Yes! Founder Luan Meziu and our team are fluent in both English and Spanish (Hablamos Español), making project planning clear and comfortable.",
      },
    ],
  },
  {
    slug: "hazlet-nj",
    name: "Hazlet, NJ",
    shortName: "Hazlet",
    county: "Monmouth County",
    zipCodes: "07730",
    metaTitle: "General Contractor, Concrete & Pavers in Hazlet, NJ | MEZIU CONSTRUCTION",
    metaDescription:
      "Licensed general contractor serving Hazlet, NJ (07730). Concrete driveways, paver patios, stone steps, masonry, kitchen & bathroom remodeling. Call (201) 844-2427.",
    heroEyebrow: "Monmouth County • Hazlet Township, NJ",
    heroHeadline: "General Contracting, Pavers & Concrete in Hazlet, NJ",
    heroSummary:
      "Upgrading Hazlet ranches, colonials, and bi-level homes with reinforced concrete driveways, custom paver patios, brick and stone masonry, and turnkey kitchen and bathroom renovations.",
    localIntro:
      "Located just east of Cliffwood along Route 35, Route 36, and the Garden State Parkway, Hazlet Township is a vibrant Monmouth County residential community with strong pride of homeownership. Many Hazlet homes built in the 1950s–1970s are prime candidates for exterior curb-appeal upgrades, foundation and step masonry repairs, and modern open-concept interior remodeling.",
    propertyContextTitle: "High-Impact Upgrades for Hazlet Properties",
    propertyContext: [
      "Replacing cracked concrete aprons, settling walkways, and aging front steps with reinforced concrete or stone-clad entryways dramatically improves both safety and curb appeal on Hazlet streets.",
      "Interlocking paver patios and retaining walls transform modest suburban yards into organized, low-maintenance outdoor living areas.",
      "Kitchen and bathroom renovations modernize original floor plans with updated cabinetry, waterproofed tile showers, improved lighting, and durable flooring.",
    ],
    weatherAndPermitsTitle: "Hazlet Township Permitting & Coastal Storm Durability",
    weatherAndPermits:
      "Proximity to the Raritan Bay means Hazlet properties experience heavy coastal rainstorms, winter freeze-thaw cycles, and summer humidity. Proper surface pitching away from foundations, quality base compaction, and compliance with Hazlet Township Construction Department permit requirements protect your investment long term.",
    priorityServices: [
      {
        title: "Pavers & Driveways",
        href: "/services/pavers",
        localNote: "Interlocking paver patios, walkways, driveway ribbons, and custom outdoor borders in Hazlet.",
      },
      {
        title: "Concrete Contractor",
        href: "/services/concrete",
        localNote: "Concrete driveways, municipal sidewalks, front steps, garage floors, and stamped concrete.",
      },
      {
        title: "Masonry Services",
        href: "/services/masonry",
        localNote: "Brick stoops, stone veneer facades, chimney repairs, and foundation masonry.",
      },
      {
        title: "Kitchen Remodeling",
        href: "/services/kitchen",
        localNote: "Modernized Hazlet kitchen layouts, cabinetry, quartz counters, and backsplashes.",
      },
      {
        title: "Bathroom Remodeling",
        href: "/services/bathroom",
        localNote: "Walk-in tile showers, tub replacements, vanities, and moisture-resistant finishes.",
      },
      {
        title: "General Contracting & Handyman",
        href: "/services/general-contracting",
        localNote: "Dependable structural repairs, carpentry, drywall, and multi-trade home improvements.",
      },
    ],
    nearbySlugs: ["keyport-nj", "holmdel-nj", "middletown-nj", "aberdeen-nj", "cliffwood-nj"],
    recommendedGuides: [
      { title: "Interlocking Pavers vs. Traditional Concrete", slug: "interlocking-pavers-vs-traditional-concrete" },
      { title: "Concrete Steps vs. Stone Steps", slug: "concrete-steps-vs-stone-steps" },
      { title: "Natural Stone vs. Manufactured Stone Veneer", slug: "natural-stone-vs-manufactured-stone-veneer" },
    ],
    faqs: [
      {
        q: "Can you replace my cracked sidewalk or front concrete steps in Hazlet, NJ?",
        a: "Yes. We demolish deteriorated concrete sidewalks, aprons, and steps, rebuild the compacted stone base, install steel reinforcement, and pour clean, slip-resistant concrete built to last through NJ winters.",
      },
      {
        q: "Should I choose pavers or stamped concrete for a backyard patio in Hazlet?",
        a: "Pavers resist freeze-thaw cracking better and allow spot repairs if ground shifts, while stamped concrete offers a seamless surface with lower initial installation cost. We explain both options on site based on your yard's drainage and slope.",
      },
      {
        q: "Do you handle both interior remodeling and exterior masonry in Hazlet?",
        a: "Yes. MEZIU CONSTRUCTION LLC is a full-service licensed general contractor handling kitchens, bathrooms, home additions, concrete, pavers, and stone/brick masonry.",
      },
      {
        q: "How do I schedule a free estimate in Hazlet, NJ?",
        a: "Call (201) 844-2427 or use our online Free Estimate form. Luan Meziu will visit your Hazlet property to measure, discuss materials, and provide a written estimate.",
      },
    ],
  },
  {
    slug: "holmdel-nj",
    name: "Holmdel, NJ",
    shortName: "Holmdel",
    county: "Monmouth County",
    zipCodes: "07733",
    metaTitle: "General Contractor, Masonry & Hardscaping in Holmdel, NJ | MEZIU",
    metaDescription:
      "Experienced general contractor serving Holmdel, NJ (07733). Custom stone masonry, retaining walls, paver patios, driveways, home additions & kitchen remodeling. Free estimates.",
    heroEyebrow: "Monmouth County • Holmdel Township, NJ",
    heroHeadline: "Custom Masonry, Hardscaping & Remodeling in Holmdel, NJ",
    heroSummary:
      "Delivering architectural stonework, multi-level retaining walls, expansive paver patios, concrete driveways, home additions, and refined kitchen & bathroom remodeling for Holmdel properties.",
    localIntro:
      "Known for rolling hills, generous residential lots, and custom estates across Monmouth County, Holmdel Township places a premium on architectural workmanship and site engineering. Whether stabilizing a sloped backyard with a natural stone retaining wall, installing an expansive paver driveway, or executing a full kitchen and primary suite renovation, MEZIU CONSTRUCTION LLC brings direct owner oversight to every detail.",
    propertyContextTitle: "Engineered for Holmdel's Sloped Lots & Custom Homes",
    propertyContext: [
      "Holmdel's hilly terrain frequently demands structural poured concrete or engineered retaining walls with proper geo-grid reinforcement, clean stone backfill, and perforated drainage piping.",
      "Larger Holmdel properties often combine interlocking paver driveways, natural stone front steps, stone veneer accents, and multi-zone outdoor patios with seating walls.",
      "Interior remodeling projects in Holmdel focus on spacious custom kitchens, spa-style walk-in showers, expanded family rooms, and seamless two-story or in-law suite home additions.",
    ],
    weatherAndPermitsTitle: "Lot Grading, Impervious Coverage & Holmdel Permits",
    weatherAndPermits:
      "Holmdel Township closely evaluates lot grading, stormwater runoff, setbacks, and engineering requirements for taller retaining walls and residential additions. We plan every masonry, concrete, and remodeling project around proper drainage management and municipal inspection compliance.",
    priorityServices: [
      {
        title: "Stone Work & Retaining Walls",
        href: "/services/stonework",
        localNote: "Natural stone walls, structural retaining walls, erosion control, and stone veneer facades for Holmdel lots.",
      },
      {
        title: "Pavers & Driveways",
        href: "/services/pavers",
        localNote: "Custom interlocking paver driveways, expansive backyard patios, pool decks, and walkways.",
      },
      {
        title: "Home Additions",
        href: "/services/home-additions",
        localNote: "Primary suites, sunrooms, family room expansions, and structural two-story additions.",
      },
      {
        title: "Kitchen Remodeling",
        href: "/services/kitchen",
        localNote: "Large-format kitchen islands, custom cabinetry, quartz countertops, and architectural lighting.",
      },
      {
        title: "Bathroom Remodeling",
        href: "/services/bathroom",
        localNote: "Spa-inspired walk-in glass showers, porcelain/stone tile, and double-vanity layouts.",
      },
      {
        title: "Masonry Services",
        href: "/services/masonry",
        localNote: "Custom brickwork, stone pillars, chimney restorations, and structural masonry.",
      },
    ],
    nearbySlugs: ["hazlet-nj", "middletown-nj", "matawan-nj", "aberdeen-nj", "monmouth-county-nj"],
    recommendedGuides: [
      { title: "Retaining Wall Blocks vs. Poured Concrete", slug: "retaining-wall-blocks-vs-poured-concrete" },
      { title: "Natural Stone vs. Manufactured Stone Veneer", slug: "natural-stone-vs-manufactured-stone-veneer" },
      { title: "Custom Patio vs. Standard Concrete Patio", slug: "custom-patio-vs-standard-concrete-patio" },
    ],
    faqs: [
      {
        q: "Can you build structural retaining walls for sloped yards in Holmdel, NJ?",
        a: "Yes. We build both poured concrete retaining walls (including stone-veneer-clad concrete walls) and modular block retaining walls with compacted stone bases, weep drainage, and proper backfill for Holmdel's rolling terrain.",
      },
      {
        q: "Do you work with natural stone as well as manufactured stone veneer?",
        a: "Yes. We install both natural quarry stone and architectural manufactured stone veneer on facades, entry columns, steps, chimneys, and outdoor walls, and help you weigh aesthetics, weight, and budget.",
      },
      {
        q: "Does Luan Meziu personally oversee remodeling projects in Holmdel?",
        a: "Yes. As a family-owned business founded in 2009, Luan Meziu personally evaluates each project during the estimate and remains directly involved in site supervision through final walkthrough.",
      },
      {
        q: "What commercial or residential concrete work do you handle in Holmdel?",
        a: "We pour residential foundations for home additions, garage slabs, driveways, walkways, decorative stamped patios, and commercial flatwork across Holmdel and Monmouth County.",
      },
    ],
  },
  {
    slug: "middletown-nj",
    name: "Middletown, NJ",
    shortName: "Middletown",
    county: "Monmouth County",
    zipCodes: "07748, 07701, 07718, 07737, 07758",
    metaTitle: "General Contractor, Concrete & Masonry in Middletown, NJ | MEZIU",
    metaDescription:
      "Licensed general contractor serving Middletown, NJ (Lincroft, Belford, Navesink & Route 35). Concrete, masonry, pavers, kitchen & bath remodeling, additions. Free estimates.",
    heroEyebrow: "Monmouth County • Middletown Township, NJ",
    heroHeadline: "General Contractor, Masonry & Concrete in Middletown, NJ",
    heroSummary:
      "Serving residential neighborhoods and commercial corridors across Middletown—including Lincroft, New Monmouth, Belford, Port Monmouth, and Navesink—with full-service construction and masonry.",
    localIntro:
      "As one of Monmouth County's largest and most geographically varied townships, Middletown spans coastal Bayshore neighborhoods like Belford and Port Monmouth, suburban sections like New Monmouth and Harmony, and wooded residential areas like Lincroft and Navesink. MEZIU CONSTRUCTION LLC adapts materials, drainage, and structural methods to each Middletown micro-environment.",
    propertyContextTitle: "Built for Both Coastal & Inland Middletown Properties",
    propertyContext: [
      "Coastal sections of Middletown require salt-resistant exterior masonry, sealed concrete flatwork, elevated or reinforced footings, and thorough waterproofing around steps and foundations.",
      "Established inland neighborhoods in Lincroft and New Monmouth frequently invest in kitchen and bath renovations, whole-home remodeling, home additions, and custom backyard paver patios.",
      "Commercial properties along Route 35 and Route 36 rely on dependable concrete sidewalks, ADA-compliant ramps, masonry facade repairs, and retail tenant fit-outs.",
    ],
    weatherAndPermitsTitle: "Middletown Township Construction & Site Planning",
    weatherAndPermits:
      "Depending on the neighborhood, Middletown projects may involve township construction permits, grading/drainage checks, or coastal/flood-zone structural standards. We evaluate site conditions during your free on-site consultation and provide a transparent written scope before scheduling work.",
    priorityServices: [
      {
        title: "Concrete Contractor",
        href: "/services/concrete",
        localNote: "Concrete driveways, footings, slabs, steps, sidewalks, and stamped patios across Middletown.",
      },
      {
        title: "Masonry Services",
        href: "/services/masonry",
        localNote: "Brickwork, stone veneer, chimney repair, repointing, and structural foundation masonry.",
      },
      {
        title: "Pavers & Driveways",
        href: "/services/pavers",
        localNote: "Interlocking paver patios, driveways, pool surrounds, and front walkways.",
      },
      {
        title: "Home Remodeling & Renovation",
        href: "/services/home-remodeling",
        localNote: "Whole-home interior remodels, basement renovations, framing, and custom finishes.",
      },
      {
        title: "Home Additions",
        href: "/services/home-additions",
        localNote: "Room additions, second-story expansions, and primary suites for growing Middletown households.",
      },
      {
        title: "Commercial Construction",
        href: "/services/commercial-construction",
        localNote: "Route 35/36 storefront build-outs, commercial masonry, concrete pads, and ADA walkways.",
      },
    ],
    nearbySlugs: ["hazlet-nj", "holmdel-nj", "keyport-nj", "monmouth-county-nj", "cliffwood-nj"],
    recommendedGuides: [
      { title: "Concrete Foundation vs. Alternative Foundation Systems", slug: "concrete-foundation-vs-alternative-foundation-systems" },
      { title: "Concrete Driveway vs. Asphalt Driveway", slug: "concrete-driveway-vs-asphalt-driveway" },
      { title: "Home Addition vs. Moving to a New Home", slug: "home-addition-vs-moving-to-a-new-home" },
    ],
    faqs: [
      {
        q: "Which sections of Middletown, NJ do you serve?",
        a: "We serve all Middletown neighborhoods, including Lincroft, New Monmouth, Belford, Port Monmouth, Leonardo, Atlantic Highlands border areas, Chapel Hill, and Navesink.",
      },
      {
        q: "Can you repair concrete driveways or steps damaged by winter freeze-thaw cycles?",
        a: "Yes. We inspect whether structural crack repair/resurfacing is viable or if full removal and reinforced replacement will deliver better long-term value.",
      },
      {
        q: "Do you handle commercial construction along Route 35 in Middletown?",
        a: "Yes. We handle commercial storefronts, office and retail tenant fit-outs, commercial concrete flatwork, curbing, ADA ramps, and structural masonry.",
      },
      {
        q: "How do I get an estimate for a remodeling or masonry project in Middletown?",
        a: "Call (201) 844-2427 or submit our Free Estimate form online to schedule an on-site visit with Luan Meziu.",
      },
    ],
  },
  {
    slug: "keyport-nj",
    name: "Keyport, NJ",
    shortName: "Keyport",
    county: "Monmouth County",
    zipCodes: "07735",
    metaTitle: "General Contractor & Masonry Contractor in Keyport, NJ | MEZIU",
    metaDescription:
      "Licensed general contractor serving Keyport, NJ (07735). Coastal masonry repair, concrete steps & driveways, paver patios, home remodeling & storefronts. Free estimates.",
    heroEyebrow: "Monmouth County • Keyport Borough, NJ",
    heroHeadline: "Masonry, Concrete & General Contracting in Keyport, NJ",
    heroSummary:
      "Minutes from our Cliffwood headquarters, we help Keyport homeowners and waterfront business owners restore brickwork, rebuild steps and driveways, and modernize classic coastal interiors.",
    localIntro:
      "Bordering Cliffwood directly along Raritan Bay, Keyport is a historic waterfront borough known for Victorian and early-20th-century homes, compact walkable blocks, and a lively West Front Street commercial district. Working in Keyport requires careful logistics on tight lots and construction materials selected to withstand bayfront salt air and moisture.",
    propertyContextTitle: "Specialized Care for Keyport's Historic & Bayfront Properties",
    propertyContext: [
      "Salt humidity and coastal wind exposure along Raritan Bay accelerate mortar joint deterioration on brick chimneys, front porches, and foundation walls—making timely repointing and masonry restoration vital.",
      "Compact Keyport yards shine with custom-fitted interlocking paver patios, stone entry steps, and well-pitched concrete sidewalks that manage rainwater efficiently.",
      "Historic Keyport homes often benefit from respectful kitchen and bathroom remodeling that upgrades plumbing, waterproofing, tile, and cabinetry while preserving neighborhood character.",
    ],
    weatherAndPermitsTitle: "Bayfront Durability & Keyport Borough Compliance",
    weatherAndPermits:
      "Keyport's close-set lots and coastal proximity mean proper drainage pitching, neighbor-conscious site management, and local Borough Construction Office permitting are essential. Our crew maintains clean, orderly jobsites and builds to New Jersey code.",
    priorityServices: [
      {
        title: "Masonry Services",
        href: "/services/masonry",
        localNote: "Historic brick repointing, chimney repairs, masonry porch piers, and coastal foundation work.",
      },
      {
        title: "Concrete Contractor",
        href: "/services/concrete",
        localNote: "Reinforced front entry steps, municipal sidewalks, driveways, and foundation repairs in Keyport.",
      },
      {
        title: "Pavers & Driveways",
        href: "/services/pavers",
        localNote: "Walkways, courtyard paver patios, and compact driveway upgrades built for drainage.",
      },
      {
        title: "Kitchen & Bathroom Remodeling",
        href: "/services/bathroom",
        localNote: "Waterproofed tile showers, updated kitchens, and modern layouts for older Keyport homes.",
      },
      {
        title: "General Contracting & Handyman",
        href: "/services/general-contracting",
        localNote: "Structural carpentry, framing repairs, drywall, trim, and turnkey home maintenance.",
      },
      {
        title: "Commercial Construction",
        href: "/services/commercial-construction",
        localNote: "Downtown Keyport retail storefront improvements, masonry facades, and interior build-outs.",
      },
    ],
    nearbySlugs: ["cliffwood-nj", "aberdeen-nj", "hazlet-nj", "matawan-nj", "middletown-nj"],
    recommendedGuides: [
      { title: "Brick Masonry vs. Stone Masonry", slug: "brick-masonry-vs-stone-masonry" },
      { title: "Concrete Steps vs. Stone Steps", slug: "concrete-steps-vs-stone-steps" },
      { title: "Concrete Driveway Repair vs. Full Replacement", slug: "concrete-driveway-repair-vs-full-replacement" },
    ],
    faqs: [
      {
        q: "How close is MEZIU CONSTRUCTION LLC to Keyport, NJ?",
        a: "Our headquarters in Cliffwood borders Keyport directly—just a few minutes away—allowing fast on-site estimates and responsive project scheduling.",
      },
      {
        q: "Can you repair crumbling brick steps or masonry foundations in older Keyport homes?",
        a: "Yes. We specialize in brick and block foundation repairs, tuckpointing, front stoop rebuilds, and stone or concrete step replacements designed for coastal New Jersey moisture.",
      },
      {
        q: "Do you work on small commercial storefronts in downtown Keyport?",
        a: "Yes. We handle commercial masonry repairs, concrete sidewalks and entryways, interior tenant improvements, and general contracting for local businesses.",
      },
      {
        q: "Are your Keyport estimates free?",
        a: "Yes. Contact us at (201) 844-2427 or online to schedule a free on-site property evaluation in Keyport.",
      },
    ],
  },
  {
    slug: "monmouth-county-nj",
    name: "Monmouth County, NJ",
    shortName: "Monmouth County",
    county: "Monmouth County (Primary Market)",
    zipCodes: "07721, 07747, 07730, 07733, 07735, 07748 & surrounding",
    metaTitle: "General Contractor & Masonry in Monmouth County, NJ | MEZIU CONSTRUCTION",
    metaDescription:
      "Family-owned general contractor headquartered in Monmouth County, NJ (Cliffwood). Masonry, concrete, pavers, remodeling, additions & commercial builds since 2009.",
    heroEyebrow: "Primary County • Monmouth County, New Jersey",
    heroHeadline: "Licensed General Contractor Serving Monmouth County, NJ",
    heroSummary:
      "Headquartered in Cliffwood, MEZIU CONSTRUCTION LLC serves homeowners and commercial property owners across northern and central Monmouth County—from the Bayshore to Holmdel, Middletown, Marlboro, and Red Bank.",
    localIntro:
      "Monmouth County spans coastal Bayshore boroughs, historic downtowns, suburban neighborhoods, and hillside residential estates. Headquartered right in northern Monmouth County since 2009, MEZIU CONSTRUCTION LLC brings 15+ years of regional masonry, concrete, hardscaping, remodeling, and commercial contracting experience directly to your property.",
    propertyContextTitle: "Full-Spectrum Construction Across Monmouth County",
    propertyContext: [
      "Direct local coverage across Cliffwood, Aberdeen, Matawan, Keyport, Hazlet, Holmdel, Middletown, Marlboro, Colts Neck, Red Bank, Freehold, and surrounding Monmouth County towns.",
      "Deep familiarity with coastal freeze-thaw durability, air-entrained concrete flatwork, retaining wall drainage, and municipal permitting workflows across Monmouth County townships.",
      "Single-source accountability for multi-trade projects—from exterior driveways, masonry, and patios to complete kitchens, bathrooms, home additions, and commercial renovations.",
    ],
    weatherAndPermitsTitle: "NJ Code Compliance & Four-Season Structural Durability",
    weatherAndPermits:
      "Every Monmouth County municipality administers its own zoning setbacks, grading review, and Uniform Construction Code inspections. Our licensed, insured, and bonded crew builds to NJ structural standards with frost-depth footings, proper reinforcement, and transparent communication from start to finish.",
    priorityServices: [
      {
        title: "General Contracting & Handyman",
        href: "/services/general-contracting",
        localNote: "Turnkey residential and commercial project management throughout Monmouth County.",
      },
      {
        title: "Masonry Services",
        href: "/services/masonry",
        localNote: "Brickwork, stone veneer, chimneys, walkways, and structural masonry restoration.",
      },
      {
        title: "Concrete Contractor",
        href: "/services/concrete",
        localNote: "Driveways, stamped patios, slabs, foundations, reinforced steps, and concrete repair.",
      },
      {
        title: "Pavers & Driveways",
        href: "/services/pavers",
        localNote: "Interlocking paver driveways, backyard patios, pool decks, and fire pit areas.",
      },
      {
        title: "Kitchen & Bathroom Remodeling",
        href: "/services/kitchen",
        localNote: "Complete kitchen and bathroom transformations with custom tile, cabinetry, and fixtures.",
      },
      {
        title: "Commercial Construction",
        href: "/services/commercial-construction",
        localNote: "Storefront build-outs, commercial masonry, concrete pads, and ADA walkways.",
      },
    ],
    nearbySlugs: ["cliffwood-nj", "aberdeen-nj", "matawan-nj", "hazlet-nj", "holmdel-nj", "middletown-nj", "keyport-nj", "middlesex-county-nj"],
    recommendedGuides: [
      { title: "Pavers vs. Stamped Concrete Patio", slug: "pavers-vs-stamped-concrete-patio" },
      { title: "Concrete Driveway vs. Asphalt Driveway", slug: "concrete-driveway-vs-asphalt-driveway" },
      { title: "Full Home Renovation vs. Partial Home Renovation", slug: "full-home-renovation-vs-partial-home-renovation" },
    ],
    faqs: [
      {
        q: "Which Monmouth County towns does MEZIU CONSTRUCTION LLC serve?",
        a: "From our Cliffwood headquarters, we serve Aberdeen, Matawan, Keyport, Hazlet, Holmdel, Middletown, Marlboro, Red Bank, Freehold, Colts Neck, and all Monmouth County communities within our 40-mile radius.",
      },
      {
        q: "Are you licensed and insured to work on both residential and commercial projects in Monmouth County?",
        a: "Yes. MEZIU CONSTRUCTION LLC is licensed, insured, and bonded in New Jersey and handles both residential home improvements and commercial construction projects.",
      },
      {
        q: "What makes MEZIU CONSTRUCTION different from out-of-area contractors?",
        a: "We are a family-owned Monmouth County business founded by Luan Meziu in 2009. You work directly with the owner on estimates, material selection, and jobsite supervision—with fluent English and Spanish communication.",
      },
      {
        q: "Can you coordinate both exterior hardscaping and interior home remodeling?",
        a: "Yes. Many Monmouth County homeowners hire us for multi-phase upgrades—combining concrete or paver work outside with kitchen, bathroom, basement, or addition work inside.",
      },
    ],
  },
  {
    slug: "middlesex-county-nj",
    name: "Middlesex County, NJ",
    shortName: "Middlesex County",
    county: "Middlesex County (Primary Market)",
    zipCodes: "08857, 08859, 08872, 08879, 08816, 08817 & surrounding",
    metaTitle: "General Contractor, Concrete & Remodeling in Middlesex County, NJ | MEZIU",
    metaDescription:
      "Licensed general contractor serving Middlesex County, NJ (Old Bridge, Sayreville, South Amboy, Woodbridge, Edison & East Brunswick). Concrete, masonry & remodeling.",
    heroEyebrow: "Primary County • Middlesex County, New Jersey",
    heroHeadline: "General Contractor, Concrete & Remodeling in Middlesex County, NJ",
    heroSummary:
      "Positioned right on the Middlesex–Monmouth border in Cliffwood, MEZIU CONSTRUCTION LLC delivers fast-response masonry, concrete flatwork, pavers, interior remodeling, and commercial construction throughout Middlesex County.",
    localIntro:
      "Our Cliffwood headquarters sits just minutes from Old Bridge, Sayreville, South Amboy, Woodbridge, Edison, and East Brunswick—putting our crew in the heart of eastern and central Middlesex County. From residential driveway replacements and kitchen remodels to commercial concrete slabs and masonry repairs, we deliver code-compliant craftsmanship with transparent pricing.",
    propertyContextTitle: "Dependable Construction Across Middlesex County Communities",
    propertyContext: [
      "Immediate service coverage across Old Bridge, Sayreville, South Amboy, Parlin, Woodbridge, Perth Amboy, East Brunswick, Edison, Piscataway, and surrounding Middlesex County municipalities.",
      "Clay-rich soils and high seasonal moisture in many Middlesex County neighborhoods require properly excavated aggregate bases, drainage grading, and reinforced concrete or segmental wall engineering.",
      "Strong residential and commercial capabilities—handling single-family renovations, additions, and hardscapes alongside retail plazas, warehouses, and office build-outs along Routes 9, 18, 35, and 1.",
    ],
    weatherAndPermitsTitle: "Middlesex County Permitting & Structural Standards",
    weatherAndPermits:
      "Each Middlesex County municipality maintains specific zoning, impervious surface, and UCC inspection procedures. We evaluate site access, drainage, and structural scope during your free on-site consultation so estimates are clear, realistic, and built to pass inspection.",
    priorityServices: [
      {
        title: "Concrete Contractor",
        href: "/services/concrete",
        localNote: "Residential driveways, garage slabs, steps, sidewalks, and commercial warehouse concrete in Middlesex County.",
      },
      {
        title: "Home Remodeling & Renovation",
        href: "/services/home-remodeling",
        localNote: "Whole-house renovations, basement finishing, open-concept layouts, and carpentry.",
      },
      {
        title: "Kitchen & Bathroom Remodeling",
        href: "/services/kitchen",
        localNote: "Full kitchen remodels, custom tile bathrooms, quartz countertops, and fixture upgrades.",
      },
      {
        title: "Pavers & Driveways",
        href: "/services/pavers",
        localNote: "Interlocking paver patios, front walkways, and driveway installations built for NJ winters.",
      },
      {
        title: "Masonry & Stone Work",
        href: "/services/masonry",
        localNote: "Brickwork, stone veneer, chimney repair, retaining walls, and foundation masonry.",
      },
      {
        title: "Commercial Construction",
        href: "/services/commercial-construction",
        localNote: "Retail fit-outs, commercial masonry, concrete pads, curbing, and ADA accessibility upgrades.",
      },
    ],
    nearbySlugs: ["old-bridge-nj", "cliffwood-nj", "aberdeen-nj", "matawan-nj", "monmouth-county-nj"],
    recommendedGuides: [
      { title: "Concrete Driveway vs. Asphalt Driveway", slug: "concrete-driveway-vs-asphalt-driveway" },
      { title: "Kitchen Remodeling vs. Kitchen Renovation", slug: "kitchen-remodeling-vs-kitchen-renovation" },
      { title: "Concrete Foundation vs. Alternative Foundation Systems", slug: "concrete-foundation-vs-alternative-foundation-systems" },
    ],
    faqs: [
      {
        q: "Which towns in Middlesex County does MEZIU CONSTRUCTION LLC serve?",
        a: "We serve Old Bridge, Sayreville, Parlin, South Amboy, Woodbridge, East Brunswick, Edison, Metuchen, Piscataway, and surrounding Middlesex County communities within our 40-mile radius.",
      },
      {
        q: "Do you handle commercial concrete and masonry projects in Middlesex County?",
        a: "Yes. We provide commercial concrete slabs, loading areas, curbing, ADA ramps, CMU/brick masonry, and storefront or office renovations across Middlesex County.",
      },
      {
        q: "Can I get a free on-site estimate in Old Bridge, Sayreville, or Edison?",
        a: "Yes. All on-site consultations and written project estimates across Middlesex County are completely free and no-obligation.",
      },
      {
        q: "What hours is MEZIU CONSTRUCTION available for Middlesex County projects?",
        a: "We operate Monday through Friday from 7:00 AM to 6:00 PM, with emergency masonry or structural repair service available during regular business hours. Call (201) 844-2427.",
      },
    ],
  },
];

export function getLocationBySlug(slug: string): LocationPageData | undefined {
  return LOCATIONS_DATA.find((loc) => loc.slug === slug);
}
