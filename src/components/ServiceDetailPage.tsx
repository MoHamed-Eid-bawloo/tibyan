import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import { getSite, localizedWaLink } from "@/content/site";
import { getServiceBySlug, getServiceById } from "@/content/serviceDetails";
import { useLocale } from "@/i18n/LocaleProvider";
import { absoluteUrl } from "@/i18n/paths";
import { getUI } from "@/i18n/ui";
import { SEOHead } from "@/components/seo/SEOHead";
import {
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IconWhatsApp, IconPhone, IconCheck, IconChevron } from "./Icons";

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLocale();
  const ui = getUI(locale);
  const site = getSite(locale);
  const svc = getServiceBySlug(slug ?? "", locale);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!svc) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-3xl font-extrabold text-foreground">{ui.service.notFound}</h1>
        <p className="text-muted-foreground">{ui.service.notFoundDesc}</p>
        <Link
          to={t("/")}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-gold)] px-6 py-3 font-bold text-[oklch(0.22_0.06_264)] transition-transform hover:-translate-y-0.5"
        >
          {ui.service.backHome}
        </Link>
      </div>
    );
  }

  const path = `/services/${svc.slug}`;
  const url = absoluteUrl(locale, path);
  const waMsg =
    locale === "en"
      ? `Hello, I would like to inquire about ${svc.title}`
      : `مرحباً، أرغب بالاستفسار عن خدمة ${svc.title}`;
  const related = svc.relatedServices.map((id) => getServiceById(id, locale)).filter(Boolean);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: svc.metaDescription,
    provider: { "@id": `${absoluteUrl(locale, "/")}#organization` },
    areaServed: { "@type": "Country", name: locale === "en" ? "Kuwait" : "الكويت" },
    serviceType: svc.title,
    url,
  };

  return (
    <>
      <SEOHead
        locale={locale}
        path={path}
        title={svc.seoTitle}
        description={svc.metaDescription}
        keywords={svc.keywords}
        ogTitle={svc.ogTitle}
        ogDescription={svc.ogDescription}
        schemas={[
          localBusinessSchema(locale),
          serviceSchema,
          faqSchema(svc.faq),
          breadcrumbSchema([
            { name: ui.service.home, url: absoluteUrl(locale, "/") },
            { name: ui.service.services, url: `${absoluteUrl(locale, "/")}#services` },
            { name: svc.title, url },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { label: ui.service.home, href: "/" },
          { label: ui.service.services, href: "/#services" },
          { label: svc.title },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="order-2 md:order-1">
            <img
              src={svc.image}
              alt={svc.title}
              width={800}
              height={600}
              loading="lazy"
              className="h-auto w-full rounded-2xl border border-border object-cover shadow-2xl"
            />
          </div>
          <div className="order-1 md:order-2">
            <span className="inline-flex items-center rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
              {ui.service.certified}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              {svc.title}
            </h1>
            <div className="mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {svc.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={localizedWaLink(locale, waMsg)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-whatsapp)] px-6 py-4 text-base font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <IconWhatsApp className="h-5 w-5" />
                {ui.service.orderWhatsapp}
              </a>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-4 text-base font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <IconPhone className="h-5 w-5" />
                {ui.service.callUs}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {ui.service.trust.map((item) => (
            <div
              key={item.t}
              className="glass-card flex items-center justify-between gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
            >
              <div>
                <div className="text-base font-bold text-foreground">{item.t}</div>
                <div className="mt-1 text-sm text-muted-foreground">{item.d}</div>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-gold)]/15 text-[var(--color-gold)]">
                <IconCheck className="h-5 w-5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div
          className="prose-custom mx-auto max-w-4xl text-base leading-loose text-muted-foreground md:text-lg [&_strong]:text-foreground [&_p]:mb-4"
          dangerouslySetInnerHTML={{ __html: svc.introHTML }}
        />
      </section>

      <section className="border-y border-border bg-[var(--color-surface)]/40">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">
              {ui.service.whatWeOffer} {svc.title}
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {svc.features.map((f) => (
              <div
                key={f}
                className="glass-card flex items-center gap-3 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-gold)]/15 text-[var(--color-gold)]">
                  <IconCheck className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-foreground md:text-base">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">{ui.service.howWeWork}</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
          <p className="mt-4 text-muted-foreground">{ui.service.howSubtitle}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {svc.process.map((step, i) => (
            <div
              key={step.title}
              className="glass-card relative rounded-2xl p-6 transition-transform hover:-translate-y-0.5"
            >
              <span className="absolute top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-gold)]/20 text-sm font-extrabold text-[var(--color-gold)] ltr:left-4 rtl:right-4">
                {i + 1}
              </span>
              <h3 className="mt-8 text-lg font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--color-surface)]/40">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">
              {ui.service.whyChoose} {svc.title}?
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {svc.whyUs.map((reason) => (
              <div
                key={reason}
                className="glass-card flex items-start gap-3 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <IconCheck className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-foreground md:text-base">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="glass-card rounded-3xl p-8 text-center md:p-12">
          <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">
            {ui.service.needService} {svc.title}?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{ui.service.ctaDesc}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={localizedWaLink(locale, waMsg)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-whatsapp)] px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <IconWhatsApp className="h-6 w-6" />
              {ui.service.contactWhatsapp}
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <IconPhone className="h-6 w-6" />
              {ui.service.callNow}
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{site.hours}</p>
        </div>
      </section>

      <section className="border-t border-border bg-[var(--color-surface)]/40">
        <div className="mx-auto max-w-4xl px-4 py-16 md:px-8 md:py-20">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">{ui.service.faq}</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
          </div>
          <div className="space-y-4">
            {svc.faq.map((item) => (
              <details key={item.question} className="glass-card group rounded-2xl">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-bold text-foreground transition-colors hover:text-[var(--color-gold)] md:p-6 [&::-webkit-details-marker]:hidden">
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
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">{ui.service.related}</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {related.map(
            (r) =>
              r && (
                <Link
                  key={r.id}
                  to={t(`/services/${r.slug}`)}
                  className="glass-card group grid grid-cols-1 overflow-hidden rounded-3xl transition-transform hover:-translate-y-1"
                >
                  <img
                    src={r.image}
                    alt={r.title}
                    loading="lazy"
                    width={800}
                    height={400}
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-[var(--color-gold)]">
                      {r.title}
                    </h3>
                    <div className="mt-2 h-0.5 w-10 rounded bg-[var(--color-gold)]" />
                    <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{r.heroSubtitle}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-gold)]">
                      {ui.service.learnMore}
                      <IconChevron className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ),
          )}
        </div>
      </section>
    </>
  );
}
