import type { Locale } from "@/i18n/locale";

const siteData = {
  phone: "+965 6070 0595",
  phoneHref: "tel:+96560700595",
  whatsapp: "96560700595",
  email: "tibyan.trans@gmail.com",
  geo: {
    lat: 29.344009,
    lng: 48.020741,
  },
  ar: {
    name: "تِبْيَان",
    tagline: "شركة تبيان للترجمة المعتمدة",
    address: "الكويت — حولي - شارع المثنى - مقابل معهد الدراسات التجارية",
    hours: "السبت - الخميس · 9 صباحاً - 9 مساءً",
    whatsappMsg: "مرحباً، أرغب بطلب خدمة ترجمة معتمدة.",
  },
  en: {
    name: "Tibyan",
    tagline: "Tibyan Certified Translation",
    address: "Kuwait — Hawalli, Al-Muthanna St, opposite Commercial Studies Institute",
    hours: "Sat – Thu · 9 AM – 9 PM",
    whatsappMsg: "Hello, I would like to request certified translation services.",
  },
};

export function getSite(locale: Locale) {
  const l = siteData[locale];
  return {
    locale,
    nameAr: siteData.ar.name,
    nameEn: siteData.en.name,
    name: l.name,
    tagline: l.tagline,
    address: l.address,
    hours: l.hours,
    whatsappMsg: l.whatsappMsg,
    phone: siteData.phone,
    phoneHref: siteData.phoneHref,
    whatsapp: siteData.whatsapp,
    email: siteData.email,
  };
}

/** @deprecated use getSite(locale) */
export const site = {
  nameAr: siteData.ar.name,
  nameEn: siteData.en.name,
  tagline: siteData.ar.tagline,
  phone: siteData.phone,
  phoneHref: siteData.phoneHref,
  whatsapp: siteData.whatsapp,
  whatsappMsg: siteData.ar.whatsappMsg,
  email: siteData.email,
  address: siteData.ar.address,
  hours: siteData.ar.hours,
};

export const waLink = (msg = site.whatsappMsg) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export function localizedWaLink(locale: Locale, msg?: string) {
  const s = getSite(locale);
  return `https://wa.me/${siteData.whatsapp}?text=${encodeURIComponent(msg ?? s.whatsappMsg)}`;
}
