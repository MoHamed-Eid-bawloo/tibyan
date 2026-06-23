import type { Locale } from "@/i18n/locale";
import type { BlogCategory } from "./types";

const categories: Record<Locale, BlogCategory[]> = {
  ar: [
    { id: "tips", slug: "translation-tips", name: "نصائح الترجمة", description: "نصائح عملية للحصول على ترجمة معتمدة عالية الجودة" },
    { id: "documents", slug: "document-guides", name: "أدلة المستندات", description: "دليل شامل للمستندات التي تحتاج ترجمة معتمدة" },
    { id: "legal", slug: "legal-translation", name: "الترجمة القانونية", description: "كل ما تحتاج معرفته عن الترجمة القانونية المعتمدة" },
    { id: "medical", slug: "medical-translation", name: "الترجمة الطبية", description: "أدلة ترجمة التقارير والوثائق الطبية" },
    { id: "academic", slug: "academic-translation", name: "الترجمة الأكاديمية", description: "ترجمة الشهادات والأبحاث الجامعية" },
    { id: "embassy", slug: "embassy-visa", name: "السفارات والتأشيرات", description: "متطلبات الترجمة للسفارات والتأشيرات" },
    { id: "urgent", slug: "urgent-translation", name: "الترجمة العاجلة", description: "متى وكيف تحصل على ترجمة عاجلة" },
    { id: "business", slug: "business-translation", name: "ترجمة الأعمال", description: "ترجمة الشركات والعقود التجارية" },
  ],
  en: [
    { id: "tips", slug: "translation-tips", name: "Translation Tips", description: "Practical tips for high-quality certified translation" },
    { id: "documents", slug: "document-guides", name: "Document Guides", description: "Complete guide to documents requiring certified translation" },
    { id: "legal", slug: "legal-translation", name: "Legal Translation", description: "Everything about certified legal translation" },
    { id: "medical", slug: "medical-translation", name: "Medical Translation", description: "Guides for medical report translation" },
    { id: "academic", slug: "academic-translation", name: "Academic Translation", description: "University certificates and research translation" },
    { id: "embassy", slug: "embassy-visa", name: "Embassy & Visa", description: "Translation requirements for embassies and visas" },
    { id: "urgent", slug: "urgent-translation", name: "Urgent Translation", description: "When and how to get urgent certified translation" },
    { id: "business", slug: "business-translation", name: "Business Translation", description: "Corporate and commercial contract translation" },
  ],
};

export function getCategories(locale: Locale): BlogCategory[] {
  return categories[locale];
}

export function getCategoryBySlug(slug: string, locale: Locale) {
  return categories[locale].find((c) => c.slug === slug);
}

export function getCategoryById(id: string, locale: Locale) {
  return categories[locale].find((c) => c.id === id);
}
