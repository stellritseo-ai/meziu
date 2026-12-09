import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Portfolio } from "@/components/site/Portfolio";
import { WhyUs } from "@/components/site/WhyUs";
import { CtaBand } from "@/components/site/CtaBand";
import { Reviews } from "@/components/site/Reviews";
import { ServiceArea } from "@/components/site/ServiceArea";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FAQS } from "@/lib/site";
import { buildFaqSchema, buildPageHead, SITE_URL } from "@/lib/seo";

const TITLE = "General Contractor in Cliffwood, NJ | MEZIU CONSTRUCTION LLC";
const DESCRIPTION =
  "Family-owned general contractor in Cliffwood, NJ serving Monmouth & Middlesex County since 2009. Masonry, concrete, pavers, kitchen & bathroom remodeling, additions, and commercial construction. Free estimates.";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: TITLE,
          description: DESCRIPTION,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en-US",
        },
        buildFaqSchema(FAQS),
      ],
    }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background">
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <CtaBand />
        <Process />
        <WhyUs />
        <Portfolio />
        <Reviews />
        <ServiceArea />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
