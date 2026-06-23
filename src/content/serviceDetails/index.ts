import type { Locale } from "@/i18n/locale";

import { serviceDetailsAr } from "./ar";
import { serviceDetailsEn } from "./en";
import type { ServiceDetail } from "./types";

export type { ServiceDetail, ServiceFAQ, ServiceStep } from "./types";

const byLocale: Record<Locale, ServiceDetail[]> = {
  ar: serviceDetailsAr,
  en: serviceDetailsEn,
};

export function getServiceDetails(locale: Locale): ServiceDetail[] {
  return byLocale[locale];
}

export function getServiceBySlug(slug: string, locale: Locale = "ar") {
  return byLocale[locale].find((s) => s.slug === slug);
}

export function getServiceById(id: string, locale: Locale = "ar") {
  return byLocale[locale].find((s) => s.id === id);
}

/** @deprecated use getServiceDetails(locale) */
export const serviceDetails = serviceDetailsAr;
