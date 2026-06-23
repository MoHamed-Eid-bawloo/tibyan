import { Routes, Route } from "react-router-dom";

import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Features } from "@/components/Features";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Languages } from "@/components/Languages";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { WhyUs } from "@/components/WhyUs";
import { BlogListingPage } from "@/components/blog/BlogListingPage";
import { BlogArticlePage } from "@/components/blog/BlogArticlePage";
import { HomeSEO } from "@/components/seo/SEOHead";
import { ScrollToTop } from "@/components/ScrollToTop";
import { LocaleProvider, useLocale } from "@/i18n/LocaleProvider";

function HomePage() {
  const { locale } = useLocale();

  return (
    <>
      <HomeSEO locale={locale} />
      <main>
        <Hero />
        <Features />
        <Services />
        <About />
        <WhyUs />
        <Languages />
        <Contact />
      </main>
    </>
  );
}

function AppShell() {
  return (
    <LocaleProvider>
      <div className="min-h-screen">
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/blog" element={<BlogListingPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
          <Route path="/en" element={<HomePage />} />
          <Route path="/en/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/en/blog" element={<BlogListingPage />} />
          <Route path="/en/blog/:slug" element={<BlogArticlePage />} />
        </Routes>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </LocaleProvider>
  );
}

export default function App() {
  return <AppShell />;
}
