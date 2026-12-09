import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, Minus, CheckCircle2, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { FAQS } from "@/lib/site";

import welcomeVideo from "@/assets/gallery/AQOHLqwFZEsmhgLa8-hIuoXIfcCRoeXOJmKhRmXqaDMwSWljspmz7MtZHsJMyX7zlZbWasfwuC9FdqBnX5okvTstZUyamX0xwj-_-Q0.mp4";
import renovation from "@/assets/renovation.jpg";

const FAQ_CATEGORIES = [
  "Local Contractor",
  "Service Areas",
  "Masonry",
  "Concrete Cost",
  "Pavers vs Concrete",
  "Renovations",
  "Timelines",
  "Repair vs Replace",
  "Licensing & Commercial",
  "Free Estimates",
] as const;

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-[60px] bg-background border-b border-border/40 overflow-hidden">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-40 right-10 w-[500px] h-[350px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-x">
        {/* Single responsive layout (eliminates duplicate headings & duplicate videos in DOM) */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
          {/* Left Column: sticky header + showcase video */}
          <Reveal className="lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span>Frequently Asked Questions</span>
            </div>

            <h2 className="text-foreground leading-tight tracking-tight font-extrabold text-[22px] sm:text-[26px] mt-0 mb-3">
              Clear Answers For Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-500 to-primary">
                New Jersey Construction
              </span>{" "}
              Project
            </h2>

            <p className="text-muted-foreground text-sm font-medium leading-relaxed mb-6">
              Direct, practical answers about general contracting, masonry, concrete driveways, paver patios, and remodeling in Cliffwood, Monmouth County, and Middlesex County, NJ.
            </p>

            {/* Video Showcase Card */}
            <div className="rounded-2xl lg:rounded-3xl bg-slate-950 border border-border/80 shadow-2xl overflow-hidden relative group h-[220px] lg:h-[360px] w-full mb-5">
              <video
                src={welcomeVideo}
                poster={renovation}
                preload="none"
                muted
                loop
                playsInline
                controls
                width={800}
                height={450}
                className="w-full h-full object-cover"
              />
              <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md border border-white/20 text-white rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Our Craftsmanship In Action</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/guides"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-primary hover:underline"
              >
                <span>Read Material Comparison Guides</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Right Column: Accessible Accordion List synchronized with Homepage FAQPage JSON-LD */}
          <Reveal delay={100} className="space-y-2.5">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const numStr = (index + 1).toString().padStart(2, "0");
              const category = FAQ_CATEGORIES[index] ?? "Construction";

              return (
                <div
                  key={faq.q}
                  className={`relative rounded-xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-card border-primary/60 shadow-md shadow-primary/5"
                      : "bg-card/70 border-border/80 hover:border-primary/40 hover:bg-card shadow-sm"
                  }`}
                >
                  {isOpen && (
                    <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-primary via-amber-500 to-primary rounded-r-full" />
                  )}

                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => toggleFaq(index)}
                      className="w-full py-3.5 px-4 lg:px-5 text-left flex items-center justify-between gap-3 cursor-pointer lg:pl-6"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1 pr-2">
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-black shrink-0 transition-all duration-300 ${
                            isOpen
                              ? "bg-primary text-primary-foreground shadow-sm"
                              : "bg-primary/10 text-primary border border-primary/20"
                          }`}
                        >
                          {numStr}
                        </span>

                        <span className="space-y-0.5 min-w-0 block">
                          <span className="inline-flex items-center text-[9px] font-black uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                            {category}
                          </span>
                          <span className="block font-extrabold text-foreground text-xs sm:text-sm leading-snug mt-0.5">
                            {faq.q}
                          </span>
                        </span>
                      </div>

                      <span
                        className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-primary border-primary text-primary-foreground shadow-sm"
                            : "bg-muted border-border text-muted-foreground"
                        }`}
                      >
                        {isOpen ? <Minus className="w-3.5 h-3.5" aria-hidden="true" /> : <Plus className="w-3.5 h-3.5" aria-hidden="true" />}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${index}`}
                    hidden={!isOpen}
                    className="px-4 lg:px-6 pb-4 pt-0 border-t border-border/40"
                  >
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed font-medium pt-3">
                      {faq.a}
                    </p>
                    <div className="mt-3 pt-3 border-t border-border/40 flex flex-wrap items-center gap-3 text-[11px] font-bold text-foreground">
                      <div className="flex items-center gap-1 text-primary">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Cliffwood, NJ Headquarters</span>
                      </div>
                      <div className="flex items-center gap-1 text-emerald-500">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Free Written On-Site Estimates</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
