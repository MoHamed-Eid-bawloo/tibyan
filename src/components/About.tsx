import { getSite, localizedWaLink } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";
import { IconEdit, IconWhatsApp } from "./Icons";

export function About() {
  const { locale, t } = useLocale();
  const ui = getUI(locale);
  const site = getSite(locale);

  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="order-2 flex flex-col gap-3 md:order-1">
          <a
            href={t("/#contact")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-gold)] px-6 py-4 text-base font-bold text-[oklch(0.22_0.06_264)] shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <IconEdit className="h-5 w-5" />
            {ui.about.ctaOrder}
          </a>
          <a
            href={localizedWaLink(locale)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-whatsapp)] px-6 py-4 text-base font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <IconWhatsApp className="h-5 w-5" />
            {ui.about.ctaWhatsapp}
          </a>
        </div>
        <div className="order-1 md:order-2">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">{ui.about.title}</h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)] ltr:mr-auto rtl:ml-0" />
          <p className="mt-6 text-base leading-loose text-muted-foreground md:text-lg">
            {locale === "ar" ? "في " : "At "}
            <strong className="text-foreground">{site.name}</strong> {ui.about.p1}
          </p>
          <p className="mt-4 text-base leading-loose text-muted-foreground md:text-lg">{ui.about.p2}</p>
        </div>
      </div>
    </section>
  );
}
