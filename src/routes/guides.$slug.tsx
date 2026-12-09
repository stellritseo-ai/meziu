import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CloudSnow,
  MapPin,
  Phone,
  Scale,
  UserCheck,
  XCircle,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BUSINESS, LOCATION_LINKS } from "@/lib/site";
import { COMPARISON_GUIDES, getGuideBySlug } from "@/data/guides";
import {
  absoluteUrl,
  buildFaqSchema,
  buildPageHead,
  DEFAULT_OG_IMAGE,
  SITE_URL,
} from "@/lib/seo";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const guide = getGuideBySlug(params.slug);
    if (!guide) {
      throw notFound();
    }
    return guide;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return buildPageHead({
        title: "Guide Not Found | MEZIU CONSTRUCTION LLC",
        description: "Browse New Jersey construction comparison guides from MEZIU CONSTRUCTION LLC.",
        path: "/guides",
        noindex: true,
      });
    }
    const path = `/guides/${loaderData.slug}`;
    return buildPageHead({
      title: loaderData.metaTitle,
      description: loaderData.metaDescription,
      path,
      ogType: "article",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides" },
        { name: loaderData.shortTitle, path },
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${SITE_URL}${path}#article`,
          headline: loaderData.title,
          description: loaderData.metaDescription,
          image: DEFAULT_OG_IMAGE,
          datePublished: loaderData.publishedDate,
          dateModified: loaderData.publishedDate,
          mainEntityOfPage: absoluteUrl(path),
          author: {
            "@type": "Person",
            "@id": `${SITE_URL}/about#luan-meziu`,
            name: BUSINESS.owner,
            jobTitle: "Owner & Master Contractor",
            url: `${SITE_URL}/about`,
            worksFor: { "@id": `${SITE_URL}/#organization` },
          },
          publisher: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: BUSINESS.name,
            logo: {
              "@type": "ImageObject",
              url: `${SITE_URL}/favicon.png`,
            },
          },
        },
        buildFaqSchema(loaderData.faqs),
      ],
    });
  },
  component: GuideDetailPage,
});

function GuideDetailPage() {
  const guide = Route.useLoaderData();
  const relatedGuides = COMPARISON_GUIDES.filter(
    (g) => g.slug !== guide.slug && g.category === guide.category
  ).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        <article>
          {/* Article Header */}
          <header className="bg-gradient-to-b from-slate-50 via-orange-50/25 to-white pt-10 pb-12 border-b border-slate-200/80">
            <div className="container-x mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                <Link to="/" className="hover:text-[#E56E1A] transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <Link to="/guides" className="hover:text-[#E56E1A] transition-colors">Guides</Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span className="text-[#E56E1A] font-bold">{guide.shortTitle}</span>
              </nav>

              <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-[#B85008]">
                  <Scale className="w-3.5 h-3.5 text-[#E56E1A]" aria-hidden="true" />
                  <span>{guide.category}</span>
                </span>
                <span className="text-slate-500">{guide.readTime}</span>
                <span className="text-slate-300">•</span>
                <time dateTime={guide.publishedDate} className="text-slate-500">
                  Updated December 2026
                </time>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-slate-950 leading-[1.12]">
                {guide.title}
              </h1>

              {/* Author & Reviewer Trust Attribution */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200/80 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-orange-100 text-[#E56E1A] flex items-center justify-center">
                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-bold text-slate-900">
                      Reviewed by{" "}
                      <Link to="/about" className="text-[#E56E1A] hover:underline">
                        {BUSINESS.owner}
                      </Link>
                      , Owner &amp; Master Contractor
                    </div>
                    <div className="text-slate-500">
                      {BUSINESS.name} • Cliffwood, NJ (Est. 2009)
                    </div>
                  </div>
                </div>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-1.5 font-extrabold text-[#E56E1A] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Questions? Call {BUSINESS.phone}</span>
                </a>
              </div>

              {/* Direct AI-Citable Quick Answer Box */}
              <div className="rounded-2xl bg-white border-l-4 border-[#E56E1A] border-y border-r border-slate-200 p-5 sm:p-6 shadow-sm space-y-2">
                <div className="text-[11px] font-black uppercase tracking-wider text-[#E56E1A]">
                  Quick Comparison Summary
                </div>
                <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                  {guide.quickAnswer}
                </p>
              </div>
            </div>
          </header>

          {/* Main Article Body */}
          <div className="container-x mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            {/* Hero Project Figure */}
            <figure className="space-y-2.5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-md">
                <img
                  src={guide.image}
                  alt={guide.imageAlt}
                  fetchPriority="high"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="w-full h-64 sm:h-80 object-cover"
                />
              </div>
              <figcaption className="text-xs text-slate-500 font-medium">
                {guide.imageCaption}
              </figcaption>
            </figure>

            {/* Context Intro */}
            <section className="space-y-4">
              <p className="text-base text-slate-700 leading-relaxed">{guide.intro}</p>
            </section>

            {/* Side-by-Side Comparison Table */}
            <section className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                Side-by-Side Comparison: {guide.optionAName} vs. {guide.optionBName}
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-950 text-white">
                      <th scope="col" className="p-4 font-black uppercase tracking-wider w-1/4">
                        Comparison Factor
                      </th>
                      <th scope="col" className="p-4 font-black uppercase tracking-wider text-amber-300 w-[37.5%]">
                        {guide.optionAName}
                      </th>
                      <th scope="col" className="p-4 font-black uppercase tracking-wider text-sky-300 w-[37.5%]">
                        {guide.optionBName}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {guide.comparisonRows.map((row, idx) => (
                      <tr key={row.factor} className={idx % 2 === 1 ? "bg-slate-50/70" : ""}>
                        <th scope="row" className="p-4 font-extrabold text-slate-900 align-top">
                          {row.factor}
                        </th>
                        <td className="p-4 text-slate-700 leading-relaxed align-top">
                          {row.optionA}
                        </td>
                        <td className="p-4 text-slate-700 leading-relaxed align-top">
                          {row.optionB}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Pros & Cons Grid */}
            <section className="space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                Advantages &amp; Trade-Offs
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Option A */}
                <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 space-y-4">
                  <h3 className="font-display text-xl font-black text-slate-950">
                    {guide.optionAName}
                  </h3>
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                      Advantages
                    </div>
                    <ul className="space-y-2">
                      {guide.optionAPros.map((pro) => (
                        <li key={pro} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-slate-200">
                    <div className="text-[11px] font-black uppercase tracking-wider text-rose-700">
                      Trade-Offs
                    </div>
                    <ul className="space-y-2">
                      {guide.optionACons.map((con) => (
                        <li key={con} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Option B */}
                <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 space-y-4">
                  <h3 className="font-display text-xl font-black text-slate-950">
                    {guide.optionBName}
                  </h3>
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                      Advantages
                    </div>
                    <ul className="space-y-2">
                      {guide.optionBPros.map((pro) => (
                        <li key={pro} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-slate-200">
                    <div className="text-[11px] font-black uppercase tracking-wider text-rose-700">
                      Trade-Offs
                    </div>
                    <ul className="space-y-2">
                      {guide.optionBCons.map((con) => (
                        <li key={con} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* NJ Climate & Regional Factors */}
            <section className="rounded-3xl bg-orange-50/70 border border-orange-200/80 p-6 sm:p-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#B85008]">
                <CloudSnow className="w-4 h-4 text-[#E56E1A]" aria-hidden="true" />
                <span>New Jersey Climate, Soil &amp; Code Considerations</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-slate-950">
                What Matters Most in Monmouth &amp; Middlesex County
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {guide.njConsiderations}
              </p>
            </section>

            {/* Which Option Fits Your Property */}
            <section className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                Which Option Fits Your Property Best?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
                  <h3 className="text-base font-black text-[#E56E1A]">
                    When {guide.optionAName} Makes Sense
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{guide.bestFitOptionA}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
                  <h3 className="text-base font-black text-slate-950">
                    When {guide.optionBName} Makes Sense
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{guide.bestFitOptionB}</p>
                </div>
              </div>
            </section>

            {/* Contextual Links to Related MEZIU Services */}
            <section className="rounded-3xl bg-slate-950 text-white p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="text-xs font-black uppercase tracking-wider text-[#E56E1A]">
                  Ready for an Honest On-Site Evaluation?
                </div>
                <h2 className="font-display text-2xl font-black">
                  Explore Related {BUSINESS.name} Services
                </h2>
                <p className="text-sm text-slate-300">
                  Based in Cliffwood, NJ, our crew installs and compares these systems across Monmouth County, Middlesex County, and a 40-mile NJ radius.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {guide.relatedServices.map((svc) => (
                  <Link
                    key={svc.href}
                    to={svc.href as "/services/concrete"}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#E56E1A] border border-white/20 px-4 py-2 text-xs font-bold text-white transition"
                  >
                    <span>{svc.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                <Link
                  to="/free-estimate"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#E56E1A] hover:bg-[#d66212] px-6 text-xs font-black uppercase tracking-wider text-white transition"
                >
                  <span>Request Free On-Site Estimate</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white text-slate-950 hover:bg-slate-100 px-6 text-xs font-black uppercase tracking-wider transition"
                >
                  <Phone className="w-4 h-4 text-[#E56E1A]" aria-hidden="true" />
                  <span>Call {BUSINESS.phone}</span>
                </a>
              </div>
            </section>

            {/* Guide FAQs */}
            <section className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-950">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {guide.faqs.map((faq, idx) => (
                  <details
                    key={faq.q}
                    open={idx === 0}
                    className="group rounded-2xl border border-slate-200 bg-slate-50/70 open:bg-white open:border-[#E56E1A]/50 open:shadow-sm transition-all"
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
            </section>

            {/* Related Guides & Local Service Areas */}
            <section className="pt-8 border-t border-slate-200 space-y-8">
              {relatedGuides.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-black text-slate-950">
                      Related Comparison Guides
                    </h2>
                    <Link to="/guides" className="text-xs font-bold text-[#E56E1A] hover:underline">
                      View All {COMPARISON_GUIDES.length} Guides →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {relatedGuides.map((rel) => (
                      <Link
                        key={rel.slug}
                        to="/guides/$slug"
                        params={{ slug: rel.slug }}
                        className="group rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-[#E56E1A]/50 p-4 transition"
                      >
                        <h3 className="text-sm font-extrabold text-slate-950 group-hover:text-[#E56E1A] transition-colors">
                          {rel.shortTitle}
                        </h3>
                        <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#E56E1A]">
                          <span>Read Guide</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Local NJ Service Areas Covered by MEZIU CONSTRUCTION LLC
                </h2>
                <div className="flex flex-wrap gap-2">
                  {LOCATION_LINKS.map((loc) => (
                    <Link
                      key={loc.slug}
                      to="/locations/$slug"
                      params={{ slug: loc.slug }}
                      className="inline-flex items-center gap-1 rounded-full bg-slate-100 hover:bg-orange-50 border border-slate-200 hover:border-orange-300 px-3 py-1 text-xs font-bold text-slate-700 hover:text-[#E56E1A] transition"
                    >
                      <MapPin className="w-3 h-3 text-[#E56E1A]" aria-hidden="true" />
                      <span>{loc.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
