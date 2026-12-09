import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Hammer,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BUSINESS } from "@/lib/site";
import { getLocationBySlug, LOCATIONS_DATA } from "@/data/locations";
import {
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
  SITE_URL,
} from "@/lib/seo";

export const Route = createFileRoute("/locations/$slug")({
  loader: ({ params }) => {
    const location = getLocationBySlug(params.slug);
    if (!location) {
      throw notFound();
    }
    return location;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return buildPageHead({
        title: "Service Area Not Found | MEZIU CONSTRUCTION LLC",
        description: "Explore New Jersey construction service areas covered by MEZIU CONSTRUCTION LLC.",
        path: "/service-areas",
        noindex: true,
      });
    }
    const path = `/locations/${loaderData.slug}`;
    return buildPageHead({
      title: loaderData.metaTitle,
      description: loaderData.metaDescription,
      path,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Service Areas", path: "/service-areas" },
        { name: loaderData.name, path },
      ],
      schemas: [
        buildServiceSchema({
          name: `General Contractor, Masonry & Remodeling in ${loaderData.name}`,
          serviceType: "General Contracting, Masonry, Concrete & Remodeling",
          description: loaderData.metaDescription,
          path,
          areaServed: [loaderData.name, loaderData.county],
          offers: loaderData.priorityServices.map((s) => `${s.title} in ${loaderData.name}`),
        }),
        buildFaqSchema(loaderData.faqs),
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}${path}#webpage`,
          url: `${SITE_URL}${path}`,
          name: loaderData.heroHeadline,
          description: loaderData.metaDescription,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    });
  },
  component: LocationDetailPage,
});

function LocationDetailPage() {
  const loc = Route.useLoaderData();
  const nearbyLocations = loc.nearbySlugs
    .map((slug) => LOCATIONS_DATA.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-orange-50/30 to-white pt-10 pb-16 border-b border-slate-200/80">
          <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <Link to="/" className="hover:text-[#E56E1A] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <Link to="/service-areas" className="hover:text-[#E56E1A] transition-colors">Service Areas</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span className="text-[#E56E1A] font-bold">{loc.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 border border-orange-200 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#B85008]">
                  <MapPin className="w-3.5 h-3.5 text-[#E56E1A]" aria-hidden="true" />
                  <span>{loc.heroEyebrow}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-slate-950 leading-[1.1]">
                  {loc.heroHeadline}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {loc.heroSummary}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to="/free-estimate"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#E56E1A] to-[#F17B24] px-7 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-orange-500/20 hover:opacity-95 transition"
                  >
                    <span>Get Free {loc.shortName} Estimate</span>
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

              {/* Local Quick Facts Card */}
              <aside className="lg:col-span-4 rounded-3xl bg-slate-950 text-white p-6 space-y-4 shadow-xl">
                <div className="text-xs font-black uppercase tracking-wider text-[#E56E1A]">
                  Local Dispatch Details
                </div>
                <dl className="space-y-3 text-xs">
                  <div className="flex justify-between gap-2 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-400">Service Area</dt>
                    <dd className="font-bold text-right">{loc.name}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-400">County</dt>
                    <dd className="font-bold text-right">{loc.county}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-400">ZIP Coverage</dt>
                    <dd className="font-bold text-right">{loc.zipCodes}</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-400">HQ Distance</dt>
                    <dd className="font-bold text-right">Cliffwood, NJ Based</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-400">Hours</dt>
                    <dd className="font-bold text-right">Mon–Fri, 7 AM–6 PM</dd>
                  </div>
                </dl>
                <div className="pt-2 flex items-center gap-2 text-[11px] font-semibold text-emerald-400">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Licensed, Insured &amp; Bonded • English &amp; Español</span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Local Context & NJ Conditions */}
        <section className="py-16 bg-white">
          <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                {loc.propertyContextTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {loc.localIntro}
              </p>
              <ul className="space-y-3">
                {loc.propertyContext.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-sm text-slate-700 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#E56E1A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-orange-50/70 border border-orange-200/80 p-6 sm:p-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#B85008]">
                  <Hammer className="w-4 h-4 text-[#E56E1A]" aria-hidden="true" />
                  <span>Permitting &amp; Weather Readiness</span>
                </div>
                <h2 className="font-display text-xl font-black text-slate-950">
                  {loc.weatherAndPermitsTitle}
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {loc.weatherAndPermits}
                </p>
              </div>

              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#E56E1A]">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Helpful Planning Guides</span>
                </div>
                <ul className="space-y-2">
                  {loc.recommendedGuides.map((g) => (
                    <li key={g.slug}>
                      <Link
                        to="/guides/$slug"
                        params={{ slug: g.slug }}
                        className="flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-200 hover:border-orange-300 px-4 py-3 text-xs sm:text-sm font-bold text-slate-900 hover:text-[#E56E1A] transition-colors"
                      >
                        <span>{g.title}</span>
                        <ArrowRight className="w-4 h-4 text-[#E56E1A] shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Priority Services in This Town */}
        <section className="py-16 bg-slate-50 border-y border-slate-200/80">
          <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                Construction &amp; Remodeling Services in {loc.name}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Explore our core residential and commercial trades available across {loc.name} and surrounding {loc.county} neighborhoods:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loc.priorityServices.map((svc) => (
                <Link
                  key={svc.title}
                  to={svc.href as "/services/masonry"}
                  className="group rounded-3xl bg-white border border-slate-200 hover:border-[#E56E1A]/60 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display text-lg font-black text-slate-950 group-hover:text-[#E56E1A] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {svc.localNote}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#E56E1A]">
                    <span>Explore {svc.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Local FAQs using native accessible <details>/<summary> */}
        <section className="py-16 bg-white">
          <div className="container-x mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                Frequently Asked Questions — {loc.name}
              </h2>
              <p className="text-sm text-slate-600">
                Direct answers for homeowners and commercial property managers in {loc.name}.
              </p>
            </div>

            <div className="space-y-3">
              {loc.faqs.map((faq, idx) => (
                <details
                  key={faq.q}
                  open={idx === 0}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/70 open:bg-white open:border-[#E56E1A]/50 open:shadow-md transition-all"
                >
                  <summary className="cursor-pointer list-none px-5 py-4 font-bold text-sm sm:text-base text-slate-950 flex items-center justify-between gap-4">
                    <span>{faq.q}</span>
                    <span className="text-[#E56E1A] font-black text-lg leading-none group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Nearby Service Areas & Conversion CTA */}
        <section className="py-14 bg-slate-950 text-white">
          <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-10">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#E56E1A]">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>{BUSINESS.hours}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-black">
                  Ready to Plan Your {loc.shortName} Construction Project?
                </h2>
                <p className="text-sm text-slate-300">
                  Schedule a free on-site walkthrough with owner Luan Meziu for honest recommendations and a clear written estimate.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/free-estimate"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#E56E1A] hover:bg-[#d66212] px-7 text-xs font-black uppercase tracking-wider text-white transition"
                >
                  <span>Request Free Estimate</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-6 text-xs font-black uppercase tracking-wider text-white transition"
                >
                  <Phone className="w-4 h-4 text-[#E56E1A]" aria-hidden="true" />
                  <span>{BUSINESS.phone}</span>
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
                Nearby New Jersey Communities We Also Serve
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {nearbyLocations.map((near) => (
                  <Link
                    key={near.slug}
                    to="/locations/$slug"
                    params={{ slug: near.slug }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/5 hover:bg-[#E56E1A]/20 border border-white/15 px-4 py-1.5 text-xs font-bold text-slate-200 hover:text-white transition"
                  >
                    <MapPin className="w-3 h-3 text-[#E56E1A]" aria-hidden="true" />
                    <span>{near.name}</span>
                  </Link>
                ))}
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 px-4 py-1.5 text-xs font-bold text-amber-300 transition"
                >
                  <span>View Completed NJ Projects →</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
