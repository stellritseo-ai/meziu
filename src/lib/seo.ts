import { BUSINESS, PRIMARY_SERVICE_AREAS } from "./site";

export const SITE_URL = "https://www.meziuconstructionllc.com";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;
export const GOOGLE_SITE_VERIFICATION =
  "RvTkWSiFa8GtzbKKaCRWGypHYdyua2JBL3djIwtwDLA";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageHeadOptions {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  ogImage?: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Record<string, unknown>[];
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `${SITE_URL}/` : `${SITE_URL}${clean}`;
}

export function buildGeneralContractorEntity(extraAreaServed?: string[]) {
  const areas = extraAreaServed ?? [...PRIMARY_SERVICE_AREAS];
  return {
    "@type": "GeneralContractor",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.png`,
    image: DEFAULT_OG_IMAGE,
    telephone: "+1-201-844-2427",
    email: BUSINESS.email,
    foundingDate: "2009-01-09",
    founder: {
      "@type": "Person",
      "@id": `${SITE_URL}/about#luan-meziu`,
      name: BUSINESS.owner,
      jobTitle: "Owner & Master Contractor",
      knowsLanguage: ["English", "Spanish"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cliffwood",
      addressRegion: "NJ",
      postalCode: "07721",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 40.4426,
      longitude: -74.2238,
    },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: 40.4426,
          longitude: -74.2238,
        },
        geoRadius: 64374,
      },
      ...areas.map((place) => ({
        "@type": place.includes("County") ? "AdministrativeArea" : "City",
        name: place.includes("NJ") ? place : `${place}, NJ`,
      })),
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "18:00",
      },
    ],
    knowsLanguage: ["en", "es"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-201-844-2427",
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: ["English", "Spanish"],
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function buildServiceSchema(opts: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  areaServed?: string[];
  offers?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: {
      "@type": "GeneralContractor",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS.name,
      telephone: "+1-201-844-2427",
      url: `${SITE_URL}/`,
    },
    areaServed: (opts.areaServed ?? [...PRIMARY_SERVICE_AREAS]).map((place) => ({
      "@type": place.includes("County") ? "AdministrativeArea" : "City",
      name: place.includes("NJ") ? place : `${place}, NJ`,
    })),
    ...(opts.offers && opts.offers.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${opts.name} Services`,
            itemListElement: opts.offers.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item,
              },
            })),
          },
        }
      : {}),
  };
}

export function buildPageHead(options: PageHeadOptions) {
  const canonical = absoluteUrl(options.path);
  const ogImage = options.ogImage ? absoluteUrl(options.ogImage) : DEFAULT_OG_IMAGE;
  const ogType = options.ogType ?? "website";

  const meta: Array<Record<string, string>> = [
    { title: options.title },
    { name: "description", content: options.description },
    { property: "og:title", content: options.title },
    { property: "og:description", content: options.description },
    { property: "og:type", content: ogType },
    { property: "og:url", content: canonical },
    { property: "og:image", content: ogImage },
    { property: "og:site_name", content: BUSINESS.name },
    { property: "og:locale", content: "en_US" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: options.title },
    { name: "twitter:description", content: options.description },
    { name: "twitter:image", content: ogImage },
  ];

  if (options.noindex) {
    meta.push({ name: "robots", content: "noindex, follow" });
  }

  const allSchemas: Record<string, unknown>[] = [];
  if (options.breadcrumbs && options.breadcrumbs.length > 0) {
    allSchemas.push(buildBreadcrumbSchema(options.breadcrumbs));
  }
  if (options.schemas) {
    allSchemas.push(...options.schemas);
  }

  return {
    meta,
    links: [{ rel: "canonical", href: canonical }],
    scripts: allSchemas.map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  };
}
