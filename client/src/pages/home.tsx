import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import AboutSection from "@/components/about-section";
import StatsSection from "@/components/stats-section";
import PortfolioSection from "@/components/portfolio-section";
import BookSection from "@/components/book-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <StatsSection />
      <PortfolioSection />
      <BookSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
