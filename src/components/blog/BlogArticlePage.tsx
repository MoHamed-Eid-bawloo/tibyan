import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import {
  getArticleBySlug,
  getCategoryById,
  getRelatedArticles,
} from "@/content/blog";
import { getServiceById } from "@/content/serviceDetails";
import { localizedWaLink } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { absoluteUrl } from "@/i18n/paths";
import { getUI } from "@/i18n/ui";
import { SEOHead } from "@/components/seo/SEOHead";
import {
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IconWhatsApp } from "@/components/Icons";
import { BlogCard } from "./BlogCard";
import { ReadingProgress } from "./ReadingProgress";
import { SocialShare } from "./SocialShare";
import { TableOfContents } from "./TableOfContents";

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLocale();
  const ui = getUI(locale);
  const article = getArticleBySlug(slug ?? "", locale);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!article) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-3xl font-extrabold text-foreground">{ui.blog.notFound}</h1>
        <Link
          to={t("/blog")}
          className="inline-flex rounded-xl bg-[var(--color-gold)] px-6 py-3 font-bold text-[oklch(0.22_0.06_264)]"
        >
          {ui.blog.backHome}
        </Link>
      </div>
    );
  }

  const category = getCategoryById(article.categoryId, locale);
  const related = getRelatedArticles(article, locale);
  const ctaService = article.ctaServiceId ? getServiceById(article.ctaServiceId, locale) : null;
  const path = `/blog/${article.slug}`;
  const url = absoluteUrl(locale, path);

  return (
    <>
      <ReadingProgress />
      <SEOHead
        locale={locale}
        path={path}
        title={article.seoTitle}
        description={article.metaDescription}
        keywords={article.keywords}
        ogType="article"
        article={{
          publishedTime: article.publishedAt,
          modifiedTime: article.updatedAt ?? article.publishedAt,
          author: locale === "en" ? "Tibyan Certified Translation" : "تبيان للترجمة المعتمدة",
          section: category?.name,
        }}
        schemas={[
          localBusinessSchema(locale),
          articleSchema({
            locale,
            title: article.title,
            description: article.metaDescription,
            url,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            author: locale === "en" ? "Tibyan" : "تبيان",
          }),
          breadcrumbSchema([
            { name: ui.nav.home, url: absoluteUrl(locale, "/") },
            { name: ui.blog.title, url: absoluteUrl(locale, "/blog") },
            { name: article.title, url },
          ]),
          faqSchema(article.faq),
        ]}
      />

      <Breadcrumbs
        items={[
          { label: ui.nav.home, href: "/" },
          { label: ui.blog.title, href: "/blog" },
          { label: article.title },
        ]}
      />

      <article className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
        <header className="mx-auto max-w-3xl text-center">
          {category ? (
            <span className="inline-flex rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
              {category.name}
            </span>
          ) : null}
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{article.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString(
                locale === "ar" ? "ar-KW" : "en-GB",
                { year: "numeric", month: "long", day: "numeric" },
              )}
            </time>
            <span>·</span>
            <span>
              {article.readTime} {ui.blog.minRead}
            </span>
          </div>
          <div className="mt-8 flex justify-center">
            <SocialShare title={article.title} path={path} />
          </div>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_280px]">
          <div className="min-w-0">
            <div className="prose-custom space-y-10">
              {article.sections.map((section) => {
                const Tag = section.level === 2 ? "h2" : "h3";
                return (
                  <section key={section.id} id={section.id} className="scroll-mt-28">
                    <Tag className="text-2xl font-extrabold text-foreground md:text-3xl">
                      {section.heading}
                    </Tag>
                    <div
                      className="mt-4 text-base leading-loose text-muted-foreground md:text-lg [&_a]:text-[var(--color-gold)] [&_a]:underline [&_strong]:text-foreground"
                      dangerouslySetInnerHTML={{ __html: section.content }}
                    />
                  </section>
                );
              })}
            </div>

            {article.faq.length > 0 ? (
              <section className="mt-16 border-t border-border pt-12">
                <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">{ui.service.faq}</h2>
                <div className="mt-6 space-y-4">
                  {article.faq.map((item) => (
                    <details key={item.question} className="glass-card group rounded-2xl">
                      <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-bold text-foreground md:p-6 [&::-webkit-details-marker]:hidden">
                        <span className="text-sm md:text-base">{item.question}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-gold)]/15 text-[var(--color-gold)] transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground md:px-6 md:pb-6 md:text-base">
                        {item.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            <section className="mt-16">
              <div className="glass-card rounded-3xl p-8 text-center md:p-12">
                <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">{ui.blog.ctaTitle}</h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{ui.blog.ctaDesc}</p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <a
                    href={localizedWaLink(locale)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-whatsapp)] px-8 py-4 font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    <IconWhatsApp className="h-5 w-5" />
                    {ui.nav.ctaWhatsapp}
                  </a>
                  {ctaService ? (
                    <Link
                      to={t(`/services/${ctaService.slug}`)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-gold)] px-8 py-4 font-bold text-[var(--color-gold)] transition-colors hover:bg-[var(--color-gold)] hover:text-[oklch(0.22_0.06_264)]"
                    >
                      {ctaService.title}
                    </Link>
                  ) : null}
                </div>
              </div>
            </section>
          </div>

          <aside className="hidden lg:block">
            <TableOfContents sections={article.sections} />
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-20 border-t border-border pt-16">
            <h2 className="mb-8 text-center text-2xl font-extrabold text-foreground md:text-3xl">
              {ui.blog.related}
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((a) => (
                <BlogCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </>
  );
}
