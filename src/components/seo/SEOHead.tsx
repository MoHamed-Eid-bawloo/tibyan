import { Helmet } from "react-helmet-async";

import { localeConfig, type Locale } from "@/i18n/locale";
import {
  buildCanonical,
  buildHreflang,
  DEFAULT_OG_IMAGE,
  localBusinessSchema,
  type SEOProps,
} from "@/lib/seo";

export function SEOHead({
  locale,
  path = "",
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  article,
  noindex,
  schemas = [],
}: SEOProps) {
  const canonical = buildCanonical(locale, path);
  const hreflangs = buildHreflang(path);
  const config = localeConfig[locale];

  return (
    <Helmet htmlAttributes={{ lang: config.lang, dir: config.dir }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords?.length ? <meta name="keywords" content={keywords.join(", ")} /> : null}
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"} />
      <meta httpEquiv="content-language" content={config.lang} />
      <link rel="canonical" href={canonical} />
      {hreflangs.map((h) => (
        <link key={h.hrefLang} rel="alternate" hrefLang={h.hrefLang} href={h.href} />
      ))}

      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={ogTitle ?? title} />
      <meta property="og:description" content={ogDescription ?? description} />
      <meta property="og:site_name" content={locale === "en" ? "Tibyan Certified Translation" : "تبيان للترجمة المعتمدة"} />
      <meta property="og:locale" content={config.ogLocale} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      {article?.publishedTime ? (
        <meta property="article:published_time" content={article.publishedTime} />
      ) : null}
      {article?.modifiedTime ? (
        <meta property="article:modified_time" content={article.modifiedTime} />
      ) : null}
      {article?.section ? <meta property="article:section" content={article.section} /> : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogTitle ?? title} />
      <meta name="twitter:description" content={ogDescription ?? description} />
      <meta name="twitter:image" content={ogImage} />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

export function HomeSEO({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  return (
    <SEOHead
      locale={locale}
      path="/"
      title={
        isEn
          ? "Certified Translation Kuwait | Tibyan — Legal, Medical & Academic"
          : "تبيان للترجمة المعتمدة في الكويت | مكتب ترجمة معتمد — قانونية، طبية، أكاديمية"
      }
      description={
        isEn
          ? "Certified translation office in Kuwait. Tibyan offers legal, medical, academic & business translation accepted by government bodies and embassies. Fast, accurate delivery."
          : "مكتب ترجمة معتمد في الكويت — تبيان للترجمة المعتمدة يقدم خدمات ترجمة قانونية وطبية وأكاديمية وتجارية بدقة عالية وسرعة في التسليم."
      }
      keywords={
        isEn
          ? [
              "certified translation Kuwait",
              "translation office Kuwait",
              "legal translation Kuwait",
              "medical translation Kuwait",
              "academic translation Kuwait",
              "certified translator near me",
              "embassy translation Kuwait",
            ]
          : [
              "مكتب ترجمة معتمد الكويت",
              "ترجمة قانونية الكويت",
              "مركز ترجمة الكويت",
              "ترجمة معتمدة الكويت",
            ]
      }
      schemas={[localBusinessSchema(locale)]}
    />
  );
}
