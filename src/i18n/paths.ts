import type { Locale } from "./locale";

const BASE_URL = "https://tibyantranslations.com";

export function localePrefix(locale: Locale): string {
  return locale === "en" ? "/en" : "";
}

export function localizedPath(locale: Locale, path = ""): string {
  const normalized = path.startsWith("/") ? path : path ? `/${path}` : "";
  const prefix = localePrefix(locale);
  if (!normalized) return prefix || "/";
  return `${prefix}${normalized}`;
}

export function absoluteUrl(locale: Locale, path = ""): string {
  const p = localizedPath(locale, path);
  return `${BASE_URL}${p === "/" ? "" : p}`;
}

export function switchLocalePath(currentPath: string, targetLocale: Locale): string {
  const withoutLocale = currentPath.replace(/^\/en(\/|$)/, "/").replace(/\/$/, "") || "/";
  if (targetLocale === "en") {
    return withoutLocale === "/" ? "/en" : `/en${withoutLocale}`;
  }
  return withoutLocale === "/" ? "/" : withoutLocale;
}

export function hreflangAlternates(path = ""): { locale: Locale; href: string }[] {
  return [
    { locale: "ar", href: absoluteUrl("ar", path) },
    { locale: "en", href: absoluteUrl("en", path) },
  ];
}

export { BASE_URL };
