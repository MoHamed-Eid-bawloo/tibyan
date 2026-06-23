import { Link } from "react-router-dom";

import { getCategoryById } from "@/content/blog";
import type { BlogArticle } from "@/content/blog/types";
import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";

export function BlogCard({ article }: { article: BlogArticle }) {
  const { locale, t } = useLocale();
  const ui = getUI(locale);
  const category = getCategoryById(article.categoryId, locale);

  return (
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl transition-transform hover:-translate-y-1">
      <div className="border-b border-border/50 bg-[var(--color-surface)]/50 px-6 py-4">
        <span className="inline-flex rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
          {category?.name}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <time className="text-xs text-muted-foreground" dateTime={article.publishedAt}>
          {new Date(article.publishedAt).toLocaleDateString(locale === "ar" ? "ar-KW" : "en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
          {" · "}
          {article.readTime} {ui.blog.minRead}
        </time>
        <h2 className="mt-3 text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-[var(--color-gold)] md:text-2xl">
          <Link to={t(`/blog/${article.slug}`)}>{article.title}</Link>
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
          {article.excerpt}
        </p>
        <Link
          to={t(`/blog/${article.slug}`)}
          className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-[var(--color-gold)]"
        >
          {ui.blog.readMore} →
        </Link>
      </div>
    </article>
  );
}
