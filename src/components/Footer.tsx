import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { getSite } from "@/content/site";
import { getServiceDetails } from "@/content/serviceDetails";
import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";

export function Footer() {
  const { locale, t } = useLocale();
  const ui = getUI(locale);
  const site = getSite(locale);
  const serviceDetails = getServiceDetails(locale);

  return (
    <footer className="border-t border-border bg-background/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="" width={40} height={40} className="h-10 w-10 rounded-full bg-white p-1" />
            <div>
              <div className="font-bold text-foreground">{site.name}</div>
              <div className="text-xs text-muted-foreground">{site.tagline}</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{ui.footer.desc}</p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-foreground">{ui.footer.quickLinks}</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to={t("/#services")} className="hover:text-foreground">{ui.nav.services}</Link></li>
            <li><Link to={t("/blog")} className="hover:text-foreground">{ui.nav.blog}</Link></li>
            <li><Link to={t("/#about")} className="hover:text-foreground">{ui.nav.about}</Link></li>
            <li><Link to={t("/#contact")} className="hover:text-foreground">{ui.nav.contact}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-foreground">{ui.footer.ourServices}</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {serviceDetails.map((s) => (
              <li key={s.id}>
                <Link to={t(`/services/${s.slug}`)} className="hover:text-foreground">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-foreground">{ui.footer.contact}</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li dir="ltr">{site.phone}</li>
            <li dir="ltr">{site.email}</li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {site.name} — {ui.footer.rights}
        </p>
        <p className="mt-1.5 text-[11px] opacity-70">
          Website Designed & Developed by{" "}
          <a
            href="https://oopyans.com"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[var(--color-gold)] hover:underline"
          >
            Oopyans
          </a>
        </p>
      </div>
    </footer>
  );
}
