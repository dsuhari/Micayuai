import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesOverview from "@/components/services-overview";
import AboutSection from "@/components/about-section";
import BookSection from "@/components/book-section";
import CourseSection from "@/components/course-section";
import CoursePayment from "@/components/course-payment";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import ChatWidget from "@/components/chat-widget";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <HeroSection />
      <ServicesOverview />
      <AboutSection />
      <BookSection />
      <CourseSection />
      <CoursePayment />
      <ContactSection />
      <Footer />
      <ChatWidget />
    </div>
  );
}
