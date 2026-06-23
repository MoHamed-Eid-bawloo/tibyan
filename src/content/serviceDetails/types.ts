export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceStep {
  title: string;
  desc: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  image: string;
  heroSubtitle: string;
  introHTML: string;
  features: string[];
  process: ServiceStep[];
  whyUs: string[];
  faq: ServiceFAQ[];
  relatedServices: string[];
  keywords: string[];
}
