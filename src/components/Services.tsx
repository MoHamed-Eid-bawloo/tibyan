import { Link } from "react-router-dom";
import { getServices } from "@/content/services";
import { getServiceById } from "@/content/serviceDetails";
import { localizedWaLink } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";
import { IconChevron } from "./Icons";

export function Services() {
  const { locale, t } = useLocale();
  const ui = getUI(locale);
  const services = getServices(locale);

  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">{ui.services.title}</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
        <p className="mt-4 text-muted-foreground">{ui.services.subtitle}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s) => {
          const detail = getServiceById(s.id, locale);
          const slug = detail?.slug ?? s.id;

          return (
            <article
              key={s.id}
              className="glass-card group grid grid-cols-1 overflow-hidden rounded-3xl sm:grid-cols-[1fr_1.1fr]"
            >
              <img
                src={s.image}
                alt={s.title}
                loading="lazy"
                width={800}
                height={600}
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-full"
              />
              <div className="flex flex-col justify-center p-6 md:p-8">
                <h3 className="text-2xl font-bold text-foreground">{s.title}</h3>
                <div className="mt-2 h-0.5 w-10 rounded bg-[var(--color-gold)]" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{s.desc}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to={t(`/services/${slug}`)}
                    className="inline-flex w-fit items-center gap-2 rounded-xl border border-[var(--color-gold)] px-5 py-2.5 text-sm font-semibold text-[var(--color-gold)] transition-colors hover:bg-[var(--color-gold)] hover:text-[oklch(0.22_0.06_264)]"
                  >
                    {ui.services.details} <IconChevron />
                  </Link>
                  <a
                    href={localizedWaLink(
                      locale,
                      locale === "en" ? `I need ${s.title}` : `أرغب بطلب ${s.title}`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-xl border border-[var(--color-whatsapp)] px-5 py-2.5 text-sm font-semibold text-[var(--color-whatsapp)] transition-colors hover:bg-[var(--color-whatsapp)] hover:text-white"
                  >
                    {ui.services.order} <IconChevron />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
