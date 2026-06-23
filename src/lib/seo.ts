import { BASE_URL } from "@/i18n/paths";
import type { Locale } from "@/i18n/locale";
import { absoluteUrl } from "@/i18n/paths";

export interface SEOProps {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
  };
  noindex?: boolean;
  schemas?: object[];
}

export const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;

export function buildCanonical(locale: Locale, path = ""): string {
  return absoluteUrl(locale, path);
}

export function buildHreflang(path = "") {
  return [
    { hrefLang: "ar", href: absoluteUrl("ar", path) },
    { hrefLang: "en", href: absoluteUrl("en", path) },
    { hrefLang: "x-default", href: absoluteUrl("ar", path) },
  ];
}

export function localBusinessSchema(locale: Locale) {
  const isEn = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#organization`,
    name: isEn ? "Tibyan Certified Translation" : "شركة تبيان للترجمة المعتمدة",
    alternateName: isEn ? "Tibyan Translations Kuwait" : "تبيان للترجمة المعتمدة",
    description: isEn
      ? "Certified translation office in Kuwait offering legal, medical, academic, and business translation services."
      : "مكتب ترجمة معتمد في الكويت يقدم خدمات ترجمة قانونية وطبية وأكاديمية وتجارية.",
    url: BASE_URL,
    telephone: "+96596706588",
    email: "tibyan.trans@gmail.com",
    image: DEFAULT_OG_IMAGE,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: isEn
        ? "Al-Muthanna St, opposite Commercial Studies Institute"
        : "شارع المثنى - مقابل معهد الدراسات التجارية",
      addressLocality: isEn ? "Hawalli" : "حولي",
      addressRegion: isEn ? "Kuwait" : "الكويت",
      addressCountry: "KW",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 29.344009,
      longitude: 48.020741,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "21:00",
    },
    areaServed: { "@type": "Country", name: "Kuwait" },
    sameAs: ["https://wa.me/96594409352"],
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(opts: {
  locale: Locale;
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    image: opts.image ?? DEFAULT_OG_IMAGE,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: { "@type": "Organization", name: opts.author },
    publisher: {
      "@type": "Organization",
      name: opts.locale === "en" ? "Tibyan Certified Translation" : "تبيان للترجمة المعتمدة",
      logo: { "@type": "ImageObject", url: `${BASE_URL}/assets/logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": opts.url },
  };
}
