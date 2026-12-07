import type { Metadata } from "next";

import { ALTERNATE_NAMES, BASE_URL, LEGAL_NAME, PROFILE_LINKS, SITE_NAME } from "@/lib/site";

const DEFAULT_IMAGE = `${BASE_URL}/og-default.jpg`;

interface SEOConfig {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
}

export function buildMetadata({
  title,
  description,
  path = "",
  image = DEFAULT_IMAGE,
  keywords = [],
}: SEOConfig): Metadata {
  const url = `${BASE_URL}${path}`;
  const fullTitle = path === "" ? `${SITE_NAME} — ${title}` : `${title} | ${SITE_NAME}`;

  return {
    title: { absolute: fullTitle },
    description,
    keywords: [
      "PlayGame Horizon",
      "game development Pakistan",
      "Lahore game studio",
      "mobile game development Pakistan",
      "indie game studio",
      "SECP registered game company",
      ...keywords,
    ],
    authors: [{ name: SITE_NAME, url: BASE_URL }],
    creator: SITE_NAME,
    publisher: LEGAL_NAME,
    metadataBase: new URL(BASE_URL),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        image === DEFAULT_IMAGE
          ? { url: image, width: 1200, height: 630, alt: fullTitle }
          : { url: image, alt: fullTitle },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

const ORGANIZATION_ID = `${BASE_URL}/#organization`;

export const organizationRef = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: BASE_URL,
};

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  };
}

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      legalName: LEGAL_NAME,
      alternateName: ALTERNATE_NAMES,
      url: BASE_URL,
      logo: { "@type": "ImageObject", url: `${BASE_URL}/logo-icon.png`, width: 512, height: 512 },
      description:
        "PlayGame Horizon is a game development studio in Lahore, Pakistan, making Android games and building games for clients.",
      foundingDate: "2026-06",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Main Bazar, Old Anarkali",
        addressLocality: "Lahore",
        addressCountry: "PK",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "info@playgamehorizon.com",
          telephone: "+92-335-6507151",
          availableLanguage: ["English", "Urdu"],
        },
      ],
      sameAs: PROFILE_LINKS.map((p) => p.href),
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ALTERNATE_NAMES,
      url: BASE_URL,
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};
