import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import flag from "@/assets/kuwait-flag.svg";
import { localizedWaLink } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { IconWhatsApp } from "./Icons";

function FlagBadge({ className = "" }: { className?: string }) {
  const { locale } = useLocale();
  const ui = getUI(locale);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/5 px-2.5 py-1 backdrop-blur-sm transition-colors hover:bg-white/10 ${className}`}
      aria-label={ui.nav.kuwait}
      title={ui.nav.kuwait}
    >
      <img
        src={flag}
        alt={ui.nav.kuwait}
        width={60}
        height={45}
        loading="lazy"
        className="h-10 w-25 rounded-[4px] object-cover shadow-[0_1px_3px_rgba(0,0,0,0.45)] ring-1 ring-black/10"
      />
      <span className="hidden text-xs font-medium tracking-wide text-muted-foreground sm:inline">
        {ui.nav.kuwait}
      </span>
    </span>
  );
}

export function Navbar() {
  const { locale, t } = useLocale();
  const ui = getUI(locale);
  const site = { nameAr: "تِبْيَان", nameEn: "Tibyan" };
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    // { href: "/#services", label: ui.nav.services },
    { href: "/blog", label: ui.nav.blog },
    // { href: "/#about", label: ui.nav.about },
    // { href: "/#contact", label: ui.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/70 shadow-[0_1px_0_0_rgba(255,255,255,0.04)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto hidden max-w-7xl items-center justify-between gap-4 px-6 py-3.5 md:flex lg:px-8">
        <FlagBadge />
        <Link to={t("/")} className="group flex items-center gap-3">
          <img
            src={logo}
            alt={`${site.nameEn} logo`}
            width={64}
            height={64}
            className="h-20 w-20 rounded-full bg-white/95 p-1.5 ring-1 ring-border/60 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <div className="text-lg font-bold tracking-tight text-foreground">
              {locale === "ar" ? site.nameAr : site.nameEn}
            </div>
            <div className="text-[11px] text-muted-foreground">{ui.nav.tagline}</div>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <ul className="flex items-center gap-5">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  to={t(l.href)}
                  className="relative text-sm text-muted-foreground transition-colors hover:text-foreground after:absolute after:-bottom-1 after:h-px after:w-0 after:bg-[var(--color-gold)] after:transition-all hover:after:w-full ltr:after:left-0 rtl:after:right-0"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
          <a
            href={localizedWaLink(locale)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.03] hover:shadow-md"
          >
            <IconWhatsApp className="h-4 w-4" />
            {ui.nav.whatsapp}
          </a>
        </div>
      </nav>

      <nav className="mx-auto grid max-w-7xl grid-cols-3 items-center px-4 py-3 md:hidden">
        <div className="flex justify-start">
          <FlagBadge />
        </div>
        <Link to={t("/")} className="flex flex-col items-center justify-center">
          <img
            src={logo}
            alt={`${site.nameEn} logo`}
            width={52}
            height={52}
            className="rounded-full bg-white/95 p-1 ring-1 ring-border/60"
            style={{ height: 52, width: 52 }}
          />
          <span className="mt-1 text-sm font-bold leading-none text-foreground">
            {locale === "ar" ? site.nameAr : site.nameEn}
          </span>
        </Link>
        <div className="flex justify-end">
          <button
            aria-label={ui.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-md border border-border/70 bg-white/5 transition-colors hover:bg-white/10"
          >
            <span className={`block h-0.5 w-5 bg-foreground transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-foreground transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`block h-0.5 w-5 bg-foreground transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-border/70 bg-background/95 backdrop-blur-xl transition-[max-height,border] duration-300 md:hidden ${
          open ? "max-h-[28rem] border-t" : "max-h-0"
        }`}
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 p-4">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                onClick={() => setOpen(false)}
                to={t(l.href)}
                className="block rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="px-3 py-2">
            <LanguageSwitcher className="w-full justify-center" />
          </li>
          <li className="pt-2">
            <a
              href={localizedWaLink(locale)}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
            >
              <IconWhatsApp className="h-4 w-4" />
              {ui.nav.ctaWhatsapp}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
