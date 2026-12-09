import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BUSINESS, SERVICES_SUBMENU } from "@/lib/site";
import { LOCATIONS_DATA } from "@/data/locations";
import { buildPageHead, SITE_URL } from "@/lib/seo";

const TITLE = "NJ Service Areas | Cliffwood, Monmouth & Middlesex County | MEZIU";
const DESCRIPTION =
  "MEZIU CONSTRUCTION LLC serves Cliffwood, Aberdeen, Matawan, Old Bridge, Hazlet, Holmdel, Middletown, Keyport, Monmouth County, Middlesex County & a 40-mile NJ radius.";

export const Route = createFileRoute("/service-areas")({
  head: () =>
    buildPageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/service-areas",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Service Areas", path: "/service-areas" },
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/service-areas#webpage`,
          url: `${SITE_URL}/service-areas`,
          name: "New Jersey Construction Service Areas — MEZIU CONSTRUCTION LLC",
          description: DESCRIPTION,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: LOCATIONS_DATA.map((loc, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: loc.name,
              url: `${SITE_URL}/locations/${loc.slug}`,
            })),
          },
        },
      ],
    }),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-orange-50/30 to-white pt-10 pb-16 border-b border-slate-200/80">
          <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Link to="/" className="hover:text-[#E56E1A] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span className="text-[#E56E1A] font-bold">Service Areas</span>
            </nav>

            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 border border-orange-200 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#B85008]">
                <MapPin className="w-3.5 h-3.5 text-[#E56E1A]" aria-hidden="true" />
                <span>Cliffwood HQ • 40-Mile New Jersey Radius</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-slate-950 leading-[1.1]">
                New Jersey Communities Served by{" "}
                <span className="text-[#E56E1A]">MEZIU CONSTRUCTION LLC</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Headquartered in Cliffwood, NJ since 2009, we provide licensed residential and commercial general contracting, masonry, concrete, pavers, and remodeling across Monmouth County, Middlesex County, and surrounding NJ communities within approximately 40 miles.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/free-estimate"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#E56E1A] to-[#F17B24] px-7 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-orange-500/20 hover:opacity-95 transition"
                >
                  <span>Request Free On-Site Estimate</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-slate-200 bg-white px-6 text-xs font-black uppercase tracking-wider text-slate-900 hover:border-[#E56E1A] hover:text-[#E56E1A] transition"
                >
                  <Phone className="w-4 h-4 text-[#E56E1A]" aria-hidden="true" />
                  <span>Call {BUSINESS.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Location Pages Grid */}
        <section className="py-16 bg-white">
          <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                Primary Monmouth &amp; Middlesex County Locations
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Select your city or county below to view local construction considerations, permitting context, available trades, and local FAQs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LOCATIONS_DATA.map((loc) => (
                <Link
                  key={loc.slug}
                  to="/locations/$slug"
                  params={{ slug: loc.slug }}
                  className="group rounded-3xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-[#E56E1A]/60 p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100/80 px-3 py-1 text-[11px] font-bold text-[#B85008]">
                        <MapPin className="w-3 h-3 text-[#E56E1A]" aria-hidden="true" />
                        <span>{loc.county}</span>
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">{loc.zipCodes.split(",")[0]}</span>
                    </div>

                    <h3 className="font-display text-xl font-black text-slate-950 group-hover:text-[#E56E1A] transition-colors">
                      {loc.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {loc.heroSummary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-black uppercase tracking-wider text-[#E56E1A]">
                    <span>View {loc.shortName} Services</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Core Services Available Across Every Location */}
        <section className="py-16 bg-slate-50 border-t border-slate-200/80">
          <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                  Services Available Across Our NJ Territory
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Licensed, insured, and bonded residential &amp; commercial trades under one local contractor.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3.5 py-1.5">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Direct Owner Supervision • Since 2009</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {SERVICES_SUBMENU.map((svc) => (
                <Link
                  key={svc.href}
                  to={svc.href as "/services/masonry"}
                  className="group rounded-2xl bg-white border border-slate-200 hover:border-[#E56E1A]/50 p-4 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E56E1A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-xs font-extrabold text-slate-950 group-hover:text-[#E56E1A] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{svc.desc}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
