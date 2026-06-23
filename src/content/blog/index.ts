import type { Locale } from "@/i18n/locale";

import { articlesAr } from "./articles/ar";
import { articlesEn } from "./articles/en";
import type { BlogArticle } from "./types";

const byLocale: Record<Locale, BlogArticle[]> = {
  ar: articlesAr,
  en: articlesEn,
};

export function getArticles(locale: Locale): BlogArticle[] {
  return [...byLocale[locale]].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getArticleBySlug(slug: string, locale: Locale): BlogArticle | undefined {
  return byLocale[locale].find((a) => a.slug === slug);
}

export function getRelatedArticles(article: BlogArticle, locale: Locale, limit = 3): BlogArticle[] {
  const all = byLocale[locale];
  return article.relatedSlugs
    .map((s) => all.find((a) => a.slug === s))
    .filter((a): a is BlogArticle => Boolean(a))
    .slice(0, limit);
}

export function searchArticles(locale: Locale, query: string, categoryId?: string): BlogArticle[] {
  const q = query.trim().toLowerCase();
  return getArticles(locale).filter((a) => {
    if (categoryId && a.categoryId !== categoryId) return false;
    if (!q) return true;
    return (
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });
}

export * from "./categories";
export * from "./types";
