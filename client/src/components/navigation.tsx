import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "./language-switcher";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-2xl font-bold text-primary">micayu.ai</div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-slate-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
              >
                {t('nav.home')}
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-slate-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
              >
                {t('nav.services')}
              </button>
              <button 
                onClick={() => scrollToSection('course')}
                className="text-slate-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
              >
                {t('nav.course')}
              </button>
              <button 
                onClick={() => scrollToSection('course-payment')}
                className="text-slate-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
              >
                {t('nav.registration')}
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-slate-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
              >
                {t('nav.about')}
              </button>
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-secondary transition-colors"
              >
                {t('nav.contact')}
              </Button>
              <LanguageSwitcher />
              <Link href="/course">
                <Button variant="outline" size="sm" className="ml-2">
                  Kurs-Zugang
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="sm" className="ml-2">
                  Admin Login
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-primary hover:bg-slate-100"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-slate-200">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-slate-900 hover:text-primary block px-3 py-2 text-base font-medium w-full text-left"
            >
              {t('nav.home')}
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-slate-600 hover:text-primary block px-3 py-2 text-base font-medium w-full text-left"
            >
              {t('nav.services')}
            </button>
            <button 
              onClick={() => scrollToSection('course')}
              className="text-slate-600 hover:text-primary block px-3 py-2 text-base font-medium w-full text-left"
            >
              {t('nav.course')}
            </button>
            <button 
              onClick={() => scrollToSection('registration')}
              className="text-slate-600 hover:text-primary block px-3 py-2 text-base font-medium w-full text-left"
            >
              Register
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-slate-600 hover:text-primary block px-3 py-2 text-base font-medium w-full text-left"
            >
              {t('nav.about')}
            </button>
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-secondary w-full"
            >
              {t('nav.contact')}
            </Button>
            <div className="px-3 py-2">
              <LanguageSwitcher />
            </div>
            <Link href="/course">
              <Button variant="outline" className="mt-2 w-full">
                Kurs-Zugang
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" className="mt-2 w-full">
                Admin Login
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
