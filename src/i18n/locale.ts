export type Locale = "ar" | "en";

export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALES: Locale[] = ["ar", "en"];

export const localeConfig = {
  ar: { dir: "rtl" as const, lang: "ar", label: "العربية", ogLocale: "ar_KW" },
  en: { dir: "ltr" as const, lang: "en", label: "English", ogLocale: "en_US" },
};

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function getLocaleFromPath(pathname: string): Locale {
  return pathname.startsWith("/en") ? "en" : "ar";
}
