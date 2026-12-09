import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Compass, MapPin } from "lucide-react";
import { LOCATION_LINKS } from "@/lib/site";

export type ServiceKey =
  | "masonry"
  | "concrete"
  | "kitchen"
  | "bathroom"
  | "pavers"
  | "home-remodeling"
  | "stonework"
  | "home-additions"
  | "general-contracting"
  | "commercial-construction";

const RELATED_SERVICES: Record<
  ServiceKey,
  Array<{ title: string; href: string; desc: string }>
> = {
  masonry: [
    { title: "Stone Work & Walls", href: "/services/stonework", desc: "Natural stone retaining walls, steps, and exterior stone veneer." },
    { title: "Concrete Contractor", href: "/services/concrete", desc: "Reinforced foundations, driveways, slabs, and entry steps." },
    { title: "Pavers & Driveways", href: "/services/pavers", desc: "Interlocking paver patios, walkways, and driveway installations." },
    { title: "Commercial Construction", href: "/services/commercial-construction", desc: "Commercial brick/CMU masonry and storefront facades." },
  ],
  concrete: [
    { title: "Pavers & Driveways", href: "/services/pavers", desc: "Interlocking paver patios, driveways, and pool decks." },
    { title: "Masonry Services", href: "/services/masonry", desc: "Brickwork, foundation block, chimneys, and structural masonry." },
    { title: "Stone Work & Walls", href: "/services/stonework", desc: "Retaining walls, natural stone steps, and decorative veneers." },
    { title: "Commercial Construction", href: "/services/commercial-construction", desc: "Commercial slabs, loading docks, curbing, and ADA ramps." },
  ],
  kitchen: [
    { title: "Bathroom Remodeling", href: "/services/bathroom", desc: "Custom tile showers, vanities, and modern bathroom renovations." },
    { title: "Home Remodeling & Renovation", href: "/services/home-remodeling", desc: "Open-concept floor plans, basements, and whole-home remodels." },
    { title: "Home Additions", href: "/services/home-additions", desc: "Kitchen bump-outs and structural living-space expansions." },
    { title: "General Contracting & Handyman", href: "/services/general-contracting", desc: "Turnkey project management, carpentry, and trade coordination." },
  ],
  bathroom: [
    { title: "Kitchen Remodeling", href: "/services/kitchen", desc: "Cabinetry, quartz islands, lighting, and layout updates." },
    { title: "Home Remodeling & Renovation", href: "/services/home-remodeling", desc: "Complete interior renovations and basement finishing." },
    { title: "Home Additions", href: "/services/home-additions", desc: "Primary suite additions and second-story expansions." },
    { title: "General Contracting & Handyman", href: "/services/general-contracting", desc: "Plumbing/electrical coordination, tile repairs, and trim work." },
  ],
  pavers: [
    { title: "Concrete Contractor", href: "/services/concrete", desc: "Concrete driveways, stamped patios, slabs, and walkways." },
    { title: "Stone Work & Walls", href: "/services/stonework", desc: "Retaining walls, stone steps, and outdoor seating walls." },
    { title: "Masonry Services", href: "/services/masonry", desc: "Brick borders, stoops, chimneys, and outdoor masonry features." },
    { title: "General Contracting & Handyman", href: "/services/general-contracting", desc: "Full exterior improvements and residential project management." },
  ],
  "home-remodeling": [
    { title: "Kitchen Remodeling", href: "/services/kitchen", desc: "Custom kitchen layouts, cabinetry, countertops, and flooring." },
    { title: "Bathroom Remodeling", href: "/services/bathroom", desc: "Walk-in showers, waterproofing, custom tile, and fixtures." },
    { title: "Home Additions", href: "/services/home-additions", desc: "Seamless room expansions and two-story home additions." },
    { title: "General Contracting & Handyman", href: "/services/general-contracting", desc: "Framing, drywall, finish carpentry, and punch-list coordination." },
  ],
  stonework: [
    { title: "Masonry Services", href: "/services/masonry", desc: "Brickwork, chimney rebuilds, mortar repointing, and facades." },
    { title: "Pavers & Driveways", href: "/services/pavers", desc: "Interlocking paver patios, walkways, and driveway borders." },
    { title: "Concrete Contractor", href: "/services/concrete", desc: "Poured retaining walls, reinforced footings, and concrete steps." },
    { title: "Commercial Construction", href: "/services/commercial-construction", desc: "Commercial stone facades, entryways, and site masonry." },
  ],
  "home-additions": [
    { title: "Home Remodeling & Renovation", href: "/services/home-remodeling", desc: "Whole-home interior transformations and basement finishing." },
    { title: "Concrete Contractor", href: "/services/concrete", desc: "Reinforced footings, frost walls, and addition foundations." },
    { title: "Kitchen Remodeling", href: "/services/kitchen", desc: "Expanded open-concept kitchens and dining areas." },
    { title: "General Contracting & Handyman", href: "/services/general-contracting", desc: "Single-source permit, framing, and finish coordination." },
  ],
  "general-contracting": [
    { title: "Home Remodeling & Renovation", href: "/services/home-remodeling", desc: "Full interior gut remodels and structural layout updates." },
    { title: "Masonry Services", href: "/services/masonry", desc: "Exterior brick, stone, chimney, and foundation work." },
    { title: "Concrete Contractor", href: "/services/concrete", desc: "Driveways, slabs, steps, sidewalks, and foundation pours." },
    { title: "Commercial Construction", href: "/services/commercial-construction", desc: "Retail fit-outs, offices, and commercial building updates." },
  ],
  "commercial-construction": [
    { title: "Concrete Contractor", href: "/services/concrete", desc: "Commercial warehouse slabs, curbing, sidewalks, and ADA ramps." },
    { title: "Masonry Services", href: "/services/masonry", desc: "Structural CMU block, commercial brickwork, and façade repairs." },
    { title: "Stone Work & Walls", href: "/services/stonework", desc: "Commercial retaining walls, stone veneers, and exterior entries." },
    { title: "General Contracting & Handyman", href: "/services/general-contracting", desc: "Turnkey commercial maintenance, framing, and build coordination." },
  ],
};

const RELATED_GUIDES: Record<ServiceKey, Array<{ title: string; slug: string }>> = {
  masonry: [
    { title: "Brick Masonry vs. Stone Masonry", slug: "brick-masonry-vs-stone-masonry" },
    { title: "Natural Stone vs. Manufactured Stone Veneer", slug: "natural-stone-vs-manufactured-stone-veneer" },
    { title: "Concrete Steps vs. Stone Steps", slug: "concrete-steps-vs-stone-steps" },
  ],
  concrete: [
    { title: "Concrete Driveway vs. Asphalt Driveway", slug: "concrete-driveway-vs-asphalt-driveway" },
    { title: "Concrete Driveway Repair vs. Full Replacement", slug: "concrete-driveway-repair-vs-full-replacement" },
    { title: "Pavers vs. Stamped Concrete Patio", slug: "pavers-vs-stamped-concrete-patio" },
    { title: "Concrete Foundation vs. Alternative Foundations", slug: "concrete-foundation-vs-alternative-foundation-systems" },
  ],
  kitchen: [
    { title: "Kitchen Remodeling vs. Kitchen Renovation", slug: "kitchen-remodeling-vs-kitchen-renovation" },
    { title: "Full Home Renovation vs. Partial Home Renovation", slug: "full-home-renovation-vs-partial-home-renovation" },
    { title: "Home Addition vs. Moving to a New Home", slug: "home-addition-vs-moving-to-a-new-home" },
  ],
  bathroom: [
    { title: "Bathroom Remodel vs. Bathroom Renovation", slug: "bathroom-remodel-vs-bathroom-renovation" },
    { title: "Full Home Renovation vs. Partial Home Renovation", slug: "full-home-renovation-vs-partial-home-renovation" },
    { title: "Kitchen Remodeling vs. Kitchen Renovation", slug: "kitchen-remodeling-vs-kitchen-renovation" },
  ],
  pavers: [
    { title: "Pavers vs. Stamped Concrete Patio", slug: "pavers-vs-stamped-concrete-patio" },
    { title: "Concrete Patio vs. Paver Patio", slug: "concrete-patio-vs-paver-patio" },
    { title: "Interlocking Pavers vs. Traditional Concrete", slug: "interlocking-pavers-vs-traditional-concrete" },
    { title: "Custom Patio vs. Standard Concrete Patio", slug: "custom-patio-vs-standard-concrete-patio" },
  ],
  "home-remodeling": [
    { title: "Full Home Renovation vs. Partial Home Renovation", slug: "full-home-renovation-vs-partial-home-renovation" },
    { title: "Kitchen Remodeling vs. Kitchen Renovation", slug: "kitchen-remodeling-vs-kitchen-renovation" },
    { title: "Bathroom Remodel vs. Bathroom Renovation", slug: "bathroom-remodel-vs-bathroom-renovation" },
  ],
  stonework: [
    { title: "Retaining Wall Blocks vs. Poured Concrete", slug: "retaining-wall-blocks-vs-poured-concrete" },
    { title: "Natural Stone vs. Manufactured Stone Veneer", slug: "natural-stone-vs-manufactured-stone-veneer" },
    { title: "Concrete Steps vs. Stone Steps", slug: "concrete-steps-vs-stone-steps" },
    { title: "Brick Masonry vs. Stone Masonry", slug: "brick-masonry-vs-stone-masonry" },
  ],
  "home-additions": [
    { title: "Home Addition vs. Moving to a New Home", slug: "home-addition-vs-moving-to-a-new-home" },
    { title: "Concrete Foundation vs. Alternative Foundations", slug: "concrete-foundation-vs-alternative-foundation-systems" },
    { title: "Full Home Renovation vs. Partial Home Renovation", slug: "full-home-renovation-vs-partial-home-renovation" },
  ],
  "general-contracting": [
    { title: "Full Home Renovation vs. Partial Home Renovation", slug: "full-home-renovation-vs-partial-home-renovation" },
    { title: "Home Addition vs. Moving to a New Home", slug: "home-addition-vs-moving-to-a-new-home" },
    { title: "Concrete Driveway Repair vs. Full Replacement", slug: "concrete-driveway-repair-vs-full-replacement" },
  ],
  "commercial-construction": [
    { title: "Concrete Foundation vs. Alternative Foundations", slug: "concrete-foundation-vs-alternative-foundation-systems" },
    { title: "Retaining Wall Blocks vs. Poured Concrete", slug: "retaining-wall-blocks-vs-poured-concrete" },
    { title: "Brick Masonry vs. Stone Masonry", slug: "brick-masonry-vs-stone-masonry" },
  ],
};

export function ServiceCrossLinks({ serviceKey }: { serviceKey: ServiceKey }) {
  const services = RELATED_SERVICES[serviceKey];
  const guides = RELATED_GUIDES[serviceKey];

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200/80">
      <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Related Services */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#E56E1A] mb-1">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Related Construction Trades</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                Complementary Services by MEZIU CONSTRUCTION LLC
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#E56E1A] hover:underline"
            >
              <span>View Completed NJ Projects</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((svc) => (
              <Link
                key={svc.href}
                to={svc.href as "/services/masonry"}
                className="group rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:border-[#E56E1A]/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm font-extrabold text-slate-950 group-hover:text-[#E56E1A] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{svc.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-[#E56E1A]">
                  <span>Learn More</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Comparison Guides & Local NJ City Pages */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Helpful Comparison Guides */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#E56E1A]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>NJ Homeowner Comparison Guides</span>
              </div>
              <Link
                to="/guides"
                className="text-xs font-bold text-slate-600 hover:text-[#E56E1A]"
              >
                All 15 Guides →
              </Link>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Compare materials, durability in New Jersey freeze-thaw climates, and maintenance considerations before planning your project:
            </p>
            <ul className="space-y-2.5">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    to="/guides/$slug"
                    params={{ slug: guide.slug }}
                    className="group flex items-center justify-between gap-3 rounded-xl bg-slate-50 hover:bg-orange-50/70 border border-slate-200/80 hover:border-orange-200 px-4 py-3 text-xs sm:text-sm font-bold text-slate-900 transition-colors"
                  >
                    <span className="group-hover:text-[#E56E1A] transition-colors">{guide.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#E56E1A] shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Local Service Area Landing Pages */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#E56E1A]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Local NJ Communities We Serve</span>
              </div>
              <Link
                to="/service-areas"
                className="text-xs font-bold text-slate-600 hover:text-[#E56E1A]"
              >
                Full Coverage →
              </Link>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Based in Cliffwood, NJ, our crew handles residential and commercial projects across Monmouth County, Middlesex County, and a 40-mile NJ service radius:
            </p>
            <div className="flex flex-wrap gap-2">
              {LOCATION_LINKS.map((loc) => (
                <Link
                  key={loc.slug}
                  to="/locations/$slug"
                  params={{ slug: loc.slug }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-orange-300 px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:text-[#E56E1A] transition-colors"
                >
                  <MapPin className="w-3 h-3 text-[#E56E1A]" aria-hidden="true" />
                  <span>{loc.name}</span>
                </Link>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold text-slate-700 border-t border-slate-100">
              <Link to="/reviews" className="hover:text-[#E56E1A] transition-colors">
                Read Client Reviews →
              </Link>
              <Link to="/about" className="hover:text-[#E56E1A] transition-colors">
                About Luan Meziu →
              </Link>
              <Link to="/contact" className="hover:text-[#E56E1A] transition-colors">
                Contact Our Team →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
