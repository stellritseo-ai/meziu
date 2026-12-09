import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BookOpen, ChevronRight, Phone, Sparkles } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BUSINESS } from "@/lib/site";
import { COMPARISON_GUIDES, type GuideCategory } from "@/data/guides";
import { buildPageHead, SITE_URL } from "@/lib/seo";

const CATEGORIES: Array<"All" | GuideCategory> = [
  "All",
  "Concrete & Driveways",
  "Patios & Pavers",
  "Masonry & Stone",
  "Remodeling & Additions",
];

const TITLE = "NJ Construction & Material Comparison Guides | MEZIU CONSTRUCTION LLC";
const DESCRIPTION =
  "Balanced New Jersey homeowner comparison guides covering concrete vs. asphalt, pavers vs. stamped concrete, brick vs. stone masonry, retaining walls, kitchens & additions.";

export const Route = createFileRoute("/guides/")({
  head: () =>
    buildPageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/guides",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides" },
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/guides#webpage`,
          url: `${SITE_URL}/guides`,
          name: "New Jersey Construction & Material Comparison Guides",
          description: DESCRIPTION,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: COMPARISON_GUIDES.map((g, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: g.title,
              url: `${SITE_URL}/guides/${g.slug}`,
            })),
          },
        },
      ],
    }),
  component: GuidesHubPage,
});

function GuidesHubPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | GuideCategory>("All");

  const visibleGuides =
    selectedCategory === "All"
      ? COMPARISON_GUIDES
      : COMPARISON_GUIDES.filter((g) => g.category === selectedCategory);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-orange-50/30 to-white pt-10 pb-14 border-b border-slate-200/80">
          <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Link to="/" className="hover:text-[#E56E1A] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span className="text-[#E56E1A] font-bold">Construction Guides</span>
            </nav>

            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 border border-orange-200 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#B85008]">
                <BookOpen className="w-3.5 h-3.5 text-[#E56E1A]" aria-hidden="true" />
                <span>NJ Homeowner Resource Center • {COMPARISON_GUIDES.length} Guides</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-slate-950 leading-[1.1]">
                Construction &amp; Material{" "}
                <span className="text-[#E56E1A]">Comparison Guides</span> for NJ Homeowners
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Honest, side-by-side comparisons written for Cliffwood, Monmouth County, and Middlesex County property owners—covering durability in New Jersey freeze-thaw winters, maintenance, cost factors, and best-fit applications.
              </p>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer border ${
                      selectedCategory === cat
                        ? "bg-[#E56E1A] text-white border-[#E56E1A] shadow-md"
                        : "bg-white text-slate-700 border-slate-200 hover:border-[#E56E1A]/60 hover:text-[#E56E1A]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 bg-white">
          <div className="container-x mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visibleGuides.map((guide) => (
                <article
                  key={guide.slug}
                  className="group rounded-3xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-[#E56E1A]/60 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
                >
                  <Link
                    to="/guides/$slug"
                    params={{ slug: guide.slug }}
                    className="block relative h-48 overflow-hidden bg-slate-200"
                  >
                    <img
                      src={guide.image}
                      alt={guide.imageAlt}
                      loading="lazy"
                      decoding="async"
                      width={640}
                      height={360}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#B85008] shadow-sm">
                      {guide.category}
                    </span>
                  </Link>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                        <span>By {BUSINESS.owner}</span>
                        <span>•</span>
                        <span>{guide.readTime}</span>
                      </div>

                      <h2 className="font-display text-lg font-black text-slate-950 group-hover:text-[#E56E1A] transition-colors leading-snug">
                        <Link to="/guides/$slug" params={{ slug: guide.slug }}>
                          {guide.shortTitle}
                        </Link>
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {guide.quickAnswer}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between">
                      <Link
                        to="/guides/$slug"
                        params={{ slug: guide.slug }}
                        className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#E56E1A] hover:underline"
                      >
                        <span>Read Full Comparison</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Estimate CTA */}
        <section className="py-14 bg-slate-950 text-white">
          <div className="container-x mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E56E1A]/20 border border-[#E56E1A]/40 px-4 py-1 text-xs font-black uppercase tracking-wider text-amber-300">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Need Advice Specific to Your Property?</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black">
              Schedule a Free On-Site Consultation in Monmouth or Middlesex County
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Every yard, soil grade, and structure is different. Founder Luan Meziu will walk your property in Cliffwood or surrounding NJ towns and give you a straight, written comparison for your exact project.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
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
                <span>Call {BUSINESS.phone}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
