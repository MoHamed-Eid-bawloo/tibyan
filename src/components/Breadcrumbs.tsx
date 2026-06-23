import { Link } from "react-router-dom";

import { useLocale } from "@/i18n/LocaleProvider";
import { getUI } from "@/i18n/ui";
import { IconChevron } from "./Icons";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { locale, t } = useLocale();
  const ui = getUI(locale);

  return (
    <nav aria-label={ui.breadcrumb} className="mx-auto max-w-7xl px-4 pb-2 pt-6 md:px-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 ? (
              <IconChevron
                className={`h-3.5 w-3.5 shrink-0 ${locale === "ar" ? "rotate-180" : ""}`}
                aria-hidden
              />
            ) : null}
            {item.href ? (
              <Link to={t(item.href)} className="transition-colors hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-foreground">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
