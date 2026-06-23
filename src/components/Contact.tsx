import { useState } from "react";
import { getSite, localizedWaLink } from "@/content/site";
import { getServices } from "@/content/services";
import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";
import { IconWhatsApp, IconPhone, IconMail, IconPin } from "./Icons";

export function Contact() {
  const { locale } = useLocale();
  const ui = getUI(locale);
  const site = getSite(locale);
  const services = getServices(locale);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg =
      locale === "en"
        ? `New translation request:\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nService: ${f.get("service")}\nDetails: ${f.get("message")}`
        : `طلب ترجمة جديد:\nالاسم: ${f.get("name")}\nالهاتف: ${f.get("phone")}\nالخدمة: ${f.get("service")}\nالتفاصيل: ${f.get("message")}`;

    window.open(localizedWaLink(locale, msg), "_blank");
    setSent(true);
  };

  const otherLabel = locale === "en" ? "Other" : "أخرى";

  return (
    <section id="contact" className="border-t border-border bg-[var(--color-surface)]/40">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">{ui.contact.title}</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[var(--color-gold)]" />
          <p className="mt-4 text-muted-foreground">{ui.contact.subtitle}</p>
        </div>

        <a
          href={localizedWaLink(locale)}
          target="_blank"
          rel="noreferrer"
          className="group mb-6 flex w-full items-center justify-center gap-4 rounded-2xl bg-[var(--color-whatsapp)] px-6 py-6 text-xl font-extrabold text-white shadow-2xl transition-transform hover:-translate-y-0.5 md:text-2xl"
        >
          <IconWhatsApp className="h-8 w-8" />
          {ui.contact.whatsappCta}
        </a>

        <a
          href={site.phoneHref}
          className="group mb-10 flex w-full items-center justify-center gap-4 rounded-2xl bg-[var(--color-primary)] px-6 py-6 text-xl font-extrabold text-white shadow-2xl transition-transform hover:-translate-y-0.5 md:text-2xl"
        >
          <IconPhone className="h-8 w-8" />
          {ui.service.callNow}
        </a>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <form onSubmit={onSubmit} className="glass-card rounded-2xl p-6 md:p-8">
            <h3 className="mb-4 text-lg font-bold text-foreground">{ui.contact.formTitle}</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label={ui.contact.name} name="name" required />
              <Field label={ui.contact.phone} name="phone" type="tel" required />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-sm text-muted-foreground">{ui.contact.service}</label>
              <select
                name="service"
                required
                className="w-full rounded-xl border border-border bg-input/40 px-4 py-3 text-foreground outline-none focus:border-primary"
              >
                <option value="">{ui.contact.selectService}</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value={otherLabel}>{otherLabel}</option>
              </select>
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-sm text-muted-foreground">{ui.contact.message}</label>
              <textarea
                name="message"
                rows={4}
                className="w-full rounded-xl border border-border bg-input/40 px-4 py-3 text-foreground outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-[var(--color-gold)] px-6 py-4 text-base font-bold text-[oklch(0.22_0.06_264)] shadow-lg transition-transform hover:-translate-y-0.5"
            >
              {ui.contact.submit}
            </button>
            {sent ? <p className="mt-3 text-sm text-[var(--color-gold)]">{ui.contact.sent}</p> : null}
          </form>

          <div className="flex flex-col gap-3">
            <InfoCard icon={<IconPhone />} title={ui.service.callUs} value={site.phone} href={site.phoneHref} />
            <InfoCard icon={<IconMail />} title={ui.footer.contact} value={site.email} href={`mailto:${site.email}`} />
            <InfoCard
              icon={<IconPin />}
              title={locale === "en" ? "Address" : "العنوان"}
              value={site.address}
              href="https://www.google.com/maps?q=29.344009399414062,48.0207405090332&z=17&"
            />
            <InfoCard
              icon={<IconWhatsApp />}
              title={ui.nav.whatsapp}
              value="+965 9440 9352"
              href={localizedWaLink(locale)}
              accent
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-border bg-input/40 px-4 py-3 text-foreground outline-none focus:border-primary"
      />
    </div>
  );
}

function InfoCard({
  icon,
  title,
  value,
  href,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
  accent?: boolean;
}) {
  const content = (
    <div
      className={`glass-card flex items-center gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5 ${
        accent ? "ring-1 ring-[var(--color-whatsapp)]/40" : ""
      }`}
    >
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
          accent ? "bg-[var(--color-whatsapp)]/20 text-[var(--color-whatsapp)]" : "bg-primary/15 text-primary"
        }`}
      >
        {icon}
      </div>
      <div>
        <div className="text-xs text-muted-foreground">{title}</div>
        <div className="text-base font-semibold text-foreground" dir="ltr">
          {value}
        </div>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}
