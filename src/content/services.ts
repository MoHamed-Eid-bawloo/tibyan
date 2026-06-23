import type { Locale } from "@/i18n/locale";
import medical from "@/assets/svc-medical.jpg";
import legal from "@/assets/svc-legal.jpg";
import academic from "@/assets/svc-academic.jpg";
import business from "@/assets/svc-business.jpg";

export type Service = {
  id: string;
  title: string;
  desc: string;
  image: string;
};

const servicesData: Record<Locale, Service[]> = {
  ar: [
    {
      id: "legal",
      title: "ترجمة قانونية",
      desc: "ترجمة معتمدة للعقود والمستندات الرسمية بدقة ومعتمدة لدى الجهات الحكومية.",
      image: legal,
    },
    {
      id: "medical",
      title: "ترجمة طبية",
      desc: "ترجمة التقارير الطبية والأبحاث والوثائق الصحية بواسطة مترجمين متخصصين في المجال الطبي.",
      image: medical,
    },
    {
      id: "academic",
      title: "ترجمة أكاديمية",
      desc: "ترجمة الأبحاث العلمية والرسائل الجامعية والمقالات الأكاديمية بدقة عالية وأسلوب احترافي.",
      image: academic,
    },
    {
      id: "business",
      title: "ترجمة تجارية",
      desc: "ترجمة احترافية للشركات والعقود التجارية والمراسلات لضمان وضوح المعنى والدقة في كل التفاصيل.",
      image: business,
    },
  ],
  en: [
    {
      id: "legal",
      title: "Legal Translation",
      desc: "Certified translation for contracts and official documents accepted by government authorities.",
      image: legal,
    },
    {
      id: "medical",
      title: "Medical Translation",
      desc: "Medical reports and health documents translated by specialists in the healthcare field.",
      image: medical,
    },
    {
      id: "academic",
      title: "Academic Translation",
      desc: "Research papers, theses and academic articles with high accuracy and professional style.",
      image: academic,
    },
    {
      id: "business",
      title: "Business Translation",
      desc: "Professional translation for companies, commercial contracts and correspondence.",
      image: business,
    },
  ],
};

export function getServices(locale: Locale): Service[] {
  return servicesData[locale];
}

/** @deprecated use getServices(locale) */
export const services = servicesData.ar;
