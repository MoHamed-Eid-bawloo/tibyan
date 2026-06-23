export interface BlogCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  level: 2 | 3;
  content: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  categoryId: string;
  publishedAt: string;
  updatedAt?: string;
  readTime: number;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  title: string;
  excerpt: string;
  sections: ArticleSection[];
  faq: { question: string; answer: string }[];
  relatedSlugs: string[];
  ctaServiceId?: string;
}
