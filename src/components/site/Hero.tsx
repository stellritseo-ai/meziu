import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, MapPin, Phone, ShieldCheck, Award } from "lucide-react";
import { BUSINESS } from "@/lib/site";
import heroPoster from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-svh overflow-hidden bg-slate-950">
      {/* Background Video with instant local poster for strong LCP */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={heroPoster}
        width={1920}
        height={1080}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover scale-105 transition-transform duration-1000"
      >
        <source
          src="https://res.cloudinary.com/ki6vfkhw/video/upload/v1787688557/hero.mov"
          type="video/quicktime"
        />
      </video>

      {/* Premium Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.12_0.008_60/0.85)_0%,oklch(0.14_0.008_60/0.65)_50%,oklch(0.16_0.008_60/0.22)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30 pointer-events-none"
      />

      {/* Main Content Container */}
      <div className="container-x relative flex min-h-svh flex-col justify-end sm:justify-center pb-20 pt-20 sm:pb-24 sm:pt-28 lg:pt-32">
        <div className="max-w-3xl space-y-6 mt-4 sm:mt-8">
          {/* Glassmorphic Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-white backdrop-blur-md shadow-lg shadow-black/10">
            <ShieldCheck className="h-4 w-4 text-[#E56E1A]" aria-hidden="true" />
            <span>Family Owned • Licensed, Insured &amp; Bonded NJ Contractor</span>
          </div>

          {/* Primary SEO-Aligned Headline */}
          <h1 className="font-bold text-[30px] sm:text-[40px] lg:text-[50px] leading-[36px] sm:leading-[48px] lg:leading-[55px] mb-[10px] tracking-tight text-white drop-shadow-md">
            General Contractor in Cliffwood, NJ —
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#E56E1A] via-[#FF8A3D] to-[#E56E1A]">
              Built One Brick at a Time.
            </span>
          </h1>

          {/* Subtitle Description */}
          <p className="max-w-2xl text-sm sm:text-base lg:text-[18px] font-normal leading-[28px] sm:leading-[32px] lg:leading-[37px] text-white drop-shadow-sm">
            Trusted residential and commercial general contractors serving Cliffwood, Monmouth County, and Middlesex County since 2009. Experts in masonry, concrete, pavers, kitchen &amp; bathroom remodeling, home additions, and commercial construction.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/free-estimate"
              className="flex h-11 sm:h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E56E1A] via-[#ED741D] to-[#E56E1A] px-6 text-xs sm:text-[13px] font-extrabold uppercase tracking-wider text-white shadow-md shadow-orange-500/25 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/35 hover:-translate-y-0.5 active:translate-y-0 group"
            >
              <span>Get a Free Estimate</span>
              <ArrowRight className="h-3.5 w-3.5 text-white transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="flex h-11 sm:h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-xs sm:text-[13px] font-extrabold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:border-white/50 hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
            >
              <Phone className="h-3.5 w-3.5 text-[#E56E1A] fill-current" aria-hidden="true" />
              <span>Call {BUSINESS.phone}</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-slate-200/90">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span className="text-white font-extrabold">Licensed, Insured &amp; Bonded</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="h-4 w-4 text-[#E56E1A]" aria-hidden="true" />
              <span>Family-Owned Since 2009</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#E56E1A]" aria-hidden="true" />
              <span>Monmouth &amp; Middlesex County, NJ</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Scroll Hint */}
      <a
        href="#stats"
        aria-label="Scroll to next section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/70 hover:text-white transition-colors sm:block"
      >
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] uppercase font-bold tracking-widest text-white/60">Scroll</span>
          <ChevronDown
            className="h-5 w-5 animate-bounce text-[#E56E1A]"
            aria-hidden="true"
          />
        </div>
      </a>
    </section>
  );
}
