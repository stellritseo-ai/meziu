import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BUSINESS } from "@/lib/site";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    buildPageHead({
      title: "Privacy Policy | MEZIU CONSTRUCTION LLC",
      description:
        "How MEZIU CONSTRUCTION LLC handles information submitted through estimate requests and website contact forms in Cliffwood, NJ.",
      path: "/privacy",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy" },
      ],
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="container-x flex-1 py-16 lg:py-24">
        <Link to="/" className="text-sm font-semibold text-primary hover:underline">
          ← Back to Home
        </Link>
        <h1 className="mt-6 font-display text-4xl font-bold text-foreground">Privacy Policy</h1>
        <div className="mt-8 max-w-2xl space-y-5 text-sm leading-relaxed text-muted-foreground">
          <p>
            MEZIU CONSTRUCTION LLC collects only the information you choose to provide through our
            estimate request, contact, and review forms — such as your name, phone number, email
            address, property city, and project details.
          </p>
          <p>
            That information is used solely to respond to your inquiry, schedule on-site estimates,
            and discuss your construction or remodeling project. We do not sell, trade, or rent
            customer personal information to third parties.
          </p>
          <p>
            We may use privacy-safe website analytics to measure general page performance and
            estimate-request button activity without sending personal contact information to
            analytics providers.
          </p>
          <p>
            To request removal or updating of your information, email{" "}
            <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-primary hover:underline">
              {BUSINESS.email}
            </a>{" "}
            or call{" "}
            <a href={BUSINESS.phoneHref} className="font-semibold text-primary hover:underline">
              {BUSINESS.phone}
            </a>{" "}
            during business hours ({BUSINESS.hours}).
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
