import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { getArticles, getCategories, searchArticles } from "@/content/blog";
import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";
import { SEOHead } from "@/components/seo/SEOHead";
import { localBusinessSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BlogCard } from "./BlogCard";

export function BlogListingPage() {
  const { locale } = useLocale();
  const ui = getUI(locale);
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const categories = getCategories(locale);

  const articles = useMemo(
    () => searchArticles(locale, query, categoryId || undefined),
    [locale, query, categoryId],
  );

  const isEn = locale === "en";

  return (
    <>
      <SEOHead
        locale={locale}
        path="/blog"
        title={
          isEn
            ? "Translation Blog Kuwait | Certified Translation Tips & Guides — Tibyan"
            : "مدونة الترجمة المعتمدة | نصائح وأدلة — تبيان الكويت"
        }
        description={
          isEn
            ? "Expert articles on certified translation in Kuwait — legal, medical, academic documents, embassy requirements and translation tips."
            : "مقالات متخصصة حول الترجمة المعتمدة في الكويت — مستندات قانونية وطبية وأكاديمية ومتطلبات السفارات."
        }
        keywords={
          isEn
            ? ["translation blog", "certified translation tips", "Kuwait translation guide"]
            : ["مدونة ترجمة", "نصائح ترجمة معتمدة", "دليل الترجمة الكويت"]
        }
        schemas={[localBusinessSchema(locale)]}
      />

      <Breadcrumbs
        items={[
          { label: ui.nav.home, href: "/" },
          { label: ui.blog.title },
        ]}
      />

      <section className="blog-hero mx-auto max-w-7xl px-4 pb-8 pt-4 md:px-8 md:pb-12">
        <div className="glass-card rounded-3xl px-6 py-12 text-center md:px-12 md:py-16">
          <h1 className="text-3xl font-extrabold text-foreground md:text-5xl">{ui.blog.title}</h1>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
          <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
            {ui.blog.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-8 md:pb-24">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground ltr:left-3 rtl:right-3" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.blog.search}
              className="w-full rounded-xl border border-border bg-card/60 py-3 text-sm text-foreground backdrop-blur-sm ltr:pl-10 ltr:pr-4 rtl:pl-4 rtl:pr-10 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)]/50"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategoryId("")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                !categoryId
                  ? "bg-[var(--color-gold)] text-[oklch(0.22_0.06_264)]"
                  : "border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {ui.blog.allCategories}
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategoryId(c.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  categoryId === c.id
                    ? "bg-[var(--color-gold)] text-[oklch(0.22_0.06_264)]"
                    : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {articles.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <BlogCard key={a.id} article={a} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-muted-foreground">{ui.blog.noResults}</p>
        )}
      </section>
    </>
  );
}
