import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import BackToTop from "@/components/layout/BackToTop";
import PageLoader from "@/components/ui/PageLoader";
import ClientProviders from "@/components/providers/ClientProviders";
import Hero from "@/components/sections/Hero";
import Catalog from "@/components/sections/Catalog";
import Benefits from "@/components/sections/Benefits";
import InstagramGallery from "@/components/sections/InstagramGallery";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <PageLoader>
      <ClientProviders>
        <Header />
        <main>
          <Hero />
          <Catalog />
          <Benefits />
          <InstagramGallery />
          <HowItWorks />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </ClientProviders>
    </PageLoader>
  );
}
