import legal from "@/assets/svc-legal.jpg";
import medical from "@/assets/svc-medical.jpg";
import academic from "@/assets/svc-academic.jpg";
import business from "@/assets/svc-business.jpg";

import type { ServiceDetail } from "./types";

export const serviceDetailsEn: ServiceDetail[] = [
  {
    id: "legal",
    slug: "legal-translation",
    title: "Certified Legal Translation",
    seoTitle: "Certified Legal Translation Kuwait | Official Document Translation — Tibyan",
    metaDescription:
      "Certified legal translation in Kuwait for contracts, powers of attorney and official documents. Accepted by Ministry of Justice, embassies and courts. Fast, accurate service.",
    ogTitle: "Certified Legal Translation — Tibyan Kuwait",
    ogDescription:
      "Official certified translation for contracts and legal documents accepted by government bodies and embassies in Kuwait.",
    image: legal,
    heroSubtitle:
      "Professional certified translation for legal documents, contracts and powers of attorney — accepted by the Ministry of Justice and embassies.",
    introHTML: `<p>At <strong>Tibyan Certified Translation</strong>, we understand that legal documents demand exceptional linguistic precision and deep knowledge of legal terminology. Our certified legal translators deliver professional translations that preserve the exact legal meaning of every document.</p>
<p>As a <strong>certified translation office in Kuwait</strong>, we provide <strong>embassy-approved translation</strong> and <strong>Ministry of Justice certified translation</strong>, ensuring your documents are accepted in all legal and government procedures. We specialize in <strong>power of attorney translation</strong> and contracts that meet official requirements.</p>`,
    features: [
      "Commercial and legal contract translation",
      "Official power of attorney and authorization translation",
      "Court judgments and legal decisions",
      "Company incorporation and articles of association",
      "Property deeds and land registry documents",
      "Birth, marriage and divorce certificates",
      "Passports and civil ID translation",
      "Immigration and residency documents",
    ],
    process: [
      { title: "Document intake", desc: "We receive your legal document and analyze its terminology and legal context." },
      { title: "Specialist translation", desc: "A certified legal translator translates while preserving legal accuracy." },
      { title: "Review & proofing", desc: "Comprehensive linguistic and legal review of terminology and phrasing." },
      { title: "Certification & delivery", desc: "Official stamp and delivery ready for any government submission." },
    ],
    whyUs: [
      "Legal translators with 10+ years of experience",
      "Official accreditation with Ministry of Justice and embassies",
      "Absolute accuracy in legal terminology",
      "Complete confidentiality for all documents",
      "Fast delivery including urgent requests",
      "Competitive, transparent pricing",
    ],
    faq: [
      {
        question: "Is your legal translation accepted by the Ministry of Justice?",
        answer: "Yes. All our legal translations are officially certified and accepted by the Ministry of Justice, government bodies and embassies in Kuwait.",
      },
      {
        question: "How long does legal contract translation take?",
        answer: "Timing depends on document length and complexity. Most projects are delivered within 24–48 hours, with urgent service available.",
      },
      {
        question: "Can you translate powers of attorney?",
        answer: "Yes. We specialize in general and special powers of attorney with full official certification.",
      },
      {
        question: "Which languages are available for legal translation?",
        answer: "We translate from and into 12+ languages including Arabic, English, French, Spanish, Turkish and more.",
      },
    ],
    relatedServices: ["medical", "academic", "business"],
    keywords: [
      "certified legal translation Kuwait",
      "legal translation office Kuwait",
      "embassy translation Kuwait",
      "power of attorney translation",
      "certified translator near me",
      "official document translation",
    ],
  },
  {
    id: "medical",
    slug: "medical-translation",
    title: "Certified Medical Translation",
    seoTitle: "Medical Report Translation Kuwait | Certified Health Documents — Tibyan",
    metaDescription:
      "Professional medical report translation in Kuwait. Certified translation of health records, lab results and clinical reports by medical specialists. Fast, confidential service.",
    ogTitle: "Certified Medical Translation — Tibyan Kuwait",
    ogDescription:
      "Accurate certified translation of medical reports and health documents by specialist medical translators.",
    image: medical,
    heroSubtitle:
      "Professional certified medical report translation by specialists — accurate terminology and fast delivery.",
    introHTML: `<p><strong>Medical report translation</strong> is among the most sensitive translation types, requiring deep understanding of medical and scientific terminology. At <strong>Tibyan</strong>, certified <strong>medical document translation</strong> is handled by translators with healthcare backgrounds.</p>
<p>Whether you need translation for treatment abroad, insurance claims or legal proceedings — we deliver accurate, certified translations that preserve every medical detail. As a <strong>certified translation center in Kuwait</strong>, we maintain the highest standards of quality and confidentiality.</p>`,
    features: [
      "Medical and diagnostic report translation",
      "Clinical reports for treatment abroad",
      "Lab results and radiology reports",
      "Medical research and journal articles",
      "Patient files and health records",
      "Drug leaflets and medical instructions",
      "Health insurance reports",
      "Medical certificates and committee reports",
    ],
    process: [
      { title: "Medical document analysis", desc: "We review the report and identify the medical specialty and terminology." },
      { title: "Specialist translation", desc: "A medical translator preserves full scientific accuracy." },
      { title: "Medical review", desc: "Second specialist verifies terminology and clinical information." },
      { title: "Certification & delivery", desc: "Official certification delivered in the required format with confidentiality." },
    ],
    whyUs: [
      "Translators with medical and scientific backgrounds",
      "Accuracy in diagnostic and clinical terminology",
      "Full confidentiality for health data",
      "Certified translation accepted by hospitals and insurers",
      "Urgent service within hours when needed",
      "Extensive medical translation experience",
    ],
    faq: [
      {
        question: "How much does medical report translation cost?",
        answer: "Cost depends on report length and language pair. Contact us for a free, instant quote.",
      },
      {
        question: "Is your medical translation certified?",
        answer: "Yes. All medical translations are officially certified and accepted by hospitals, insurance companies and government bodies.",
      },
      {
        question: "How long does medical report translation take?",
        answer: "Most medical reports are delivered within 24 hours. Emergency translation is available.",
      },
      {
        question: "Do you translate reports for treatment abroad?",
        answer: "Yes. We provide internationally accepted certified medical translations for treatment and medical travel.",
      },
    ],
    relatedServices: ["legal", "academic", "business"],
    keywords: [
      "medical translation Kuwait",
      "medical report translation",
      "certified health document translation",
      "clinical report translation",
      "certified translation near me",
    ],
  },
  {
    id: "academic",
    slug: "academic-translation",
    title: "Certified Academic Translation",
    seoTitle: "Academic Translation Kuwait | Thesis & Research Translation — Tibyan",
    metaDescription:
      "Certified academic translation in Kuwait for research papers, theses and university certificates. Professional translation with academic accuracy and fast delivery.",
    ogTitle: "Certified Academic Translation — Tibyan Kuwait",
    ogDescription:
      "Professional certified translation of research, theses and academic certificates in Kuwait.",
    image: academic,
    heroSubtitle:
      "Certified translation for research, theses and academic certificates — scholarly accuracy and professional style.",
    introHTML: `<p>Researchers and students need academic translation that preserves scientific style and terminology. At <strong>Tibyan</strong>, certified academic content is translated by specialists with academic backgrounds across disciplines.</p>
<p>As a <strong>certified translation office</strong>, we follow international academic standards and ensure terminological accuracy in every academic translation project.</p>`,
    features: [
      "Scientific research and paper translation",
      "Master's and PhD thesis translation",
      "University certificates and transcripts",
      "Academic articles and journals",
      "Curricula and course materials",
      "University admission and recommendation letters",
      "Research abstracts",
      "References and academic footnotes",
    ],
    process: [
      { title: "Academic assessment", desc: "We analyze the discipline and assign the right specialist translator." },
      { title: "Academic translation", desc: "Translation preserving scholarly style and terminology." },
      { title: "Academic proofing", desc: "Review of scientific accuracy, terminology consistency and references." },
      { title: "Certified delivery", desc: "Official certification in the format required by your university or authority." },
    ],
    whyUs: [
      "Translators with diverse academic backgrounds",
      "Preservation of scholarly methodology and style",
      "Accuracy in specialized terminology",
      "Certified translation accepted by universities",
      "Strict adherence to deadlines",
      "Competitive rates for students and researchers",
    ],
    faq: [
      {
        question: "Can you translate a full master's thesis?",
        answer: "Yes. We provide professional full thesis translation while preserving academic style.",
      },
      {
        question: "Is academic translation accepted by universities?",
        answer: "Yes. Our academic translations are officially certified and accepted by Kuwaiti and international universities.",
      },
      {
        question: "How long does research paper translation take?",
        answer: "Depends on length and complexity. Medium papers are typically delivered within 3–5 business days.",
      },
      {
        question: "Do you translate university certificates and transcripts?",
        answer: "Yes. Certified translation of certificates and transcripts with official stamp within 24 hours.",
      },
    ],
    relatedServices: ["legal", "medical", "business"],
    keywords: [
      "academic translation Kuwait",
      "thesis translation Kuwait",
      "certified university translation",
      "research paper translation",
      "certified translation office",
    ],
  },
  {
    id: "business",
    slug: "business-translation",
    title: "Certified Business Translation",
    seoTitle: "Business Translation Kuwait | Corporate & Contract Translation — Tibyan",
    metaDescription:
      "Certified business translation in Kuwait for companies. Contracts, financial reports, correspondence and corporate documents with professional accuracy.",
    ogTitle: "Certified Business Translation — Tibyan Kuwait",
    ogDescription:
      "Professional certified translation for companies, commercial contracts and business correspondence in Kuwait.",
    image: business,
    heroSubtitle:
      "Certified translation for business — commercial contracts, correspondence and financial reports that reflect your professionalism.",
    introHTML: `<p>In business, you need translation that accurately represents your company to international partners and clients. <strong>Tibyan</strong> is a <strong>certified translation office in Kuwait</strong> offering comprehensive business translation solutions.</p>
<p>We provide <strong>certified translation</strong> for commercial contracts, correspondence, financial reports and presentations — with full confidentiality and accuracy in business and financial terminology.</p>`,
    features: [
      "Commercial contracts and agreements",
      "Financial reports and balance sheets",
      "Business correspondence and official letters",
      "Presentations and brochures",
      "Corporate website translation",
      "Commercial registration and trade licenses",
      "Business plans and feasibility studies",
      "Tenders and procurement documents",
    ],
    process: [
      { title: "Understanding your needs", desc: "We learn your business context and target audience for appropriate translation." },
      { title: "Business translation", desc: "A business specialist translates with professional tone." },
      { title: "Review & proofing", desc: "Comprehensive review of business and financial terminology." },
      { title: "Certified delivery", desc: "Certified delivery in required format with full confidentiality." },
    ],
    whyUs: [
      "Deep understanding of Kuwaiti and international business",
      "Accuracy in commercial and financial terminology",
      "Full confidentiality for business information",
      "Certified translation for all official bodies",
      "Dedicated service for companies",
      "Competitive corporate packages",
    ],
    faq: [
      {
        question: "Do you offer corporate translation packages?",
        answer: "Yes. Custom packages with preferential rates, priority delivery and a dedicated account manager.",
      },
      {
        question: "Can you translate company websites?",
        answer: "Yes. Website translation with linguistic and cultural localization for each target market.",
      },
      {
        question: "How do you protect business confidentiality?",
        answer: "Strict NDAs and advanced security protocols protect all commercial information.",
      },
      {
        question: "Is business translation officially certified?",
        answer: "Yes. All business translations are officially certified and accepted by the Chamber of Commerce and government bodies.",
      },
    ],
    relatedServices: ["legal", "medical", "academic"],
    keywords: [
      "business translation Kuwait",
      "corporate translation services",
      "commercial contract translation",
      "certified translation company",
      "professional translation near me",
    ],
  },
];
