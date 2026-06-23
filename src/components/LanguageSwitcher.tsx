import { useLocation, useNavigate } from "react-router-dom";

import { localeConfig, type Locale } from "@/i18n/locale";
import { switchLocalePath } from "@/i18n/paths";
import { useLocale } from "@/i18n/LocaleProvider";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale } = useLocale();
  const location = useLocation();
  const navigate = useNavigate();
  const other: Locale = locale === "ar" ? "en" : "ar";

  const switchTo = (target: Locale) => {
    navigate(switchLocalePath(location.pathname, target));
  };

  return (
    <div
      className={`inline-flex items-center rounded-full border border-border/70 bg-white/5 p-0.5 backdrop-blur-sm ${className}`}
      role="group"
      aria-label="Language switcher"
    >
      {(["ar", "en"] as Locale[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => switchTo(l)}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
            locale === l
              ? "bg-[var(--color-gold)] text-[oklch(0.22_0.06_264)] shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
          aria-pressed={locale === l}
        >
          {localeConfig[l].label}
        </button>
      ))}
    </div>
  );
}
