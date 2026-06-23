import { localizedWaLink } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { IconWhatsApp } from "./Icons";

export function FloatingWhatsApp() {
  const { locale } = useLocale();

  return (
    <a
      href={localizedWaLink(locale)}
      target="_blank"
      rel="noreferrer"
      aria-label={locale === "en" ? "Contact on WhatsApp" : "تواصل عبر واتساب"}
      className="fixed bottom-5 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-whatsapp)] text-white shadow-2xl transition-transform hover:scale-110 ltr:left-5 rtl:right-5"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[var(--color-whatsapp)] opacity-30" />
      <IconWhatsApp className="relative h-8 w-8" />
    </a>
  );
}
