import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BUSINESS } from "@/lib/site";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    buildPageHead({
      title: "Terms of Use | MEZIU CONSTRUCTION LLC",
      description:
        "Terms covering use of the MEZIU CONSTRUCTION LLC website, estimates, and construction service information in New Jersey.",
      path: "/terms",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Terms of Use", path: "/terms" },
      ],
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="container-x flex-1 py-16 lg:py-24">
        <Link to="/" className="text-sm font-semibold text-primary hover:underline">
          ← Back to Home
        </Link>
        <h1 className="mt-6 font-display text-4xl font-bold text-foreground">Terms of Use</h1>
        <div className="mt-8 max-w-2xl space-y-5 text-sm leading-relaxed text-muted-foreground">
          <p>
            Content on this website — including service descriptions, material comparison guides,
            and FAQs — is provided for general informational purposes about MEZIU CONSTRUCTION LLC
            and does not constitute a binding contract or fixed price quote.
          </p>
          <p>
            Written estimates are provided after an on-site property evaluation and may vary based
            on site grading, soil conditions, structural findings, material selection, and local
            municipal permitting requirements.
          </p>
          <p>
            Service availability covers Cliffwood, Monmouth County, Middlesex County, and
            surrounding New Jersey communities within approximately a 40-mile radius. Questions?
            Call{" "}
            <a href={BUSINESS.phoneHref} className="font-semibold text-primary hover:underline">
              {BUSINESS.phone}
            </a>{" "}
            or{" "}
            <Link to="/contact" className="font-semibold text-primary hover:underline">
              contact us online
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
