import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'de' | 'en' | 'de-simple';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  de: {
    // Navigation
    'nav.home': 'Startseite',
    'nav.about': 'Über uns',
    'nav.services': 'Leistungen',
    'nav.course': 'Kurs',
    'nav.contact': 'Kontakt',
    
    // Hero Section
    'hero.title': 'Data & AI Architecture Expert',
    'hero.subtitle': 'Transformieren Sie Ihr Unternehmen mit modernen Enterprise Architecture Praktiken',
    'hero.description': 'Professionelle Beratung und Schulungen für Enterprise Architecture, Datenintegration und AI-Strategien von einem erfahrenen IT-Architekten mit 17+ Jahren Branchenerfahrung.',
    'hero.enroll': 'Jetzt anmelden - 89 EUR',
    'hero.learn_more': 'Mehr erfahren',
    
    // Course Section
    'course.title': 'Online Kurs',
    'course.subtitle': 'Meistern Sie moderne Enterprise Architecture inklusive Datenarchitekturen, Cloud, AI und event-driven Systeme',
    'course.curriculum': 'Kurslehrplan',
    'course.curriculum_desc': '6 umfassende Module mit der Micayu GmbH Fallstudie zur Demonstration praktischer EA-Implementierung',
    'course.foundations': 'EA-Grundlagen & Entwicklung',
    'course.transformation': 'Moderne Technologien & Transformation',
    'course.enroll_cta': 'Kontaktieren Sie uns unten, um Ihre Anmeldung zu sichern und Ihre moderne EA-Reise zu beginnen.',
    
    // Modules
    'module.1.title': 'Modul 1: EA Fundamentals',
    'module.1.desc': 'Grundprinzipien, Frameworks und Governance-Grundlagen',
    'module.2.title': 'Modul 2: Architecture Development: Micayu GmbH',
    'module.2.desc': 'Erste Architekturplanung und Business-Alignment',
    'module.3.title': 'Modul 3: Architecture Development II',
    'module.3.desc': 'Building the Business Applications landscape and realizing the reporting and analytics strategy at Micayu GmbH',
    'module.4.title': 'Modul 4: Integrating AI at Micayu GmbH',
    'module.4.desc': 'AI-Strategie, Implementierung und Governance-Frameworks',
    'module.5.title': 'Modul 5: Building the Cloud Infrastructure Architecture',
    'module.5.desc': 'Cloud-native Patterns und Infrastruktur-Design für Micayu GmbH',
    'module.6.title': 'Modul 6: Starting the Transformation Programme',
    'module.6.desc': 'Change Management, Roadmap-Umsetzung und Programm-Governance',
    
    // About Section
    'about.title': 'Über Dennis Suhari',
    'about.description': 'Mit 17 Jahren Expertise in Enterprise Architecture, Datenintegration und fortschrittlichen Analytics-Plattformen bringt Dennis bewährte Erfahrung aus der Leitung von Unternehmenstransformationen bei großen Finanzinstitutionen mit.',
    
    // Language Selector
    'lang.german': 'Deutsch',
    'lang.english': 'English',
    'lang.simple': 'Leichte Sprache',
  },
  
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.course': 'Course',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Data & AI Architecture Expert',
    'hero.subtitle': 'Transform your enterprise with modern Enterprise Architecture practices',
    'hero.description': 'Professional consulting and training for Enterprise Architecture, data integration, and AI strategies from an experienced IT architect with 17+ years of industry experience.',
    'hero.enroll': 'Enroll Now - 89 EUR',
    'hero.learn_more': 'Learn More',
    
    // Course Section
    'course.title': 'Online Course',
    'course.subtitle': 'Master modern Enterprise Architecture including data architectures, cloud, AI, and event-driven systems',
    'course.curriculum': 'Course Curriculum',
    'course.curriculum_desc': '6 comprehensive modules using the Micayu GmbH case study to demonstrate practical EA implementation',
    'course.foundations': 'EA Foundations & Development',
    'course.transformation': 'Modern Technologies & Transformation',
    'course.enroll_cta': 'Contact us below to secure your enrollment and start your modern EA journey today.',
    
    // Modules
    'module.1.title': 'Module 1: EA Fundamentals',
    'module.1.desc': 'Core principles, frameworks, and governance foundations',
    'module.2.title': 'Module 2: Architecture Development: Micayu GmbH',
    'module.2.desc': 'Initial architecture planning and business alignment',
    'module.3.title': 'Module 3: Architecture Development II',
    'module.3.desc': 'Building the Business Applications landscape and realizing the reporting and analytics strategy at Micayu GmbH',
    'module.4.title': 'Module 4: Integrating AI at Micayu GmbH',
    'module.4.desc': 'AI strategy, implementation, and governance frameworks',
    'module.5.title': 'Module 5: Building the Cloud Infrastructure Architecture',
    'module.5.desc': 'Cloud-native patterns and infrastructure design for Micayu GmbH',
    'module.6.title': 'Module 6: Starting the Transformation Programme',
    'module.6.desc': 'Change management, roadmap execution, and program governance',
    
    // About Section
    'about.title': 'About Dennis Suhari',
    'about.description': 'With 17 years of expertise in enterprise architecture, data integration, and advanced analytics platforms, Dennis brings proven experience from leading enterprise transformations at major financial institutions.',
    
    // Language Selector
    'lang.german': 'Deutsch',
    'lang.english': 'English',
    'lang.simple': 'Easy German',
  },
  
  'de-simple': {
    // Navigation
    'nav.home': 'Start',
    'nav.about': 'Über uns',
    'nav.services': 'Was wir machen',
    'nav.course': 'Kurs',
    'nav.contact': 'Kontakt',
    
    // Hero Section
    'hero.title': 'Experte für Daten und Computer',
    'hero.subtitle': 'Wir helfen Firmen mit neuen Computer-Methoden',
    'hero.description': 'Dennis hilft Firmen dabei, ihre Computer-Systeme besser zu machen. Er hat 17 Jahre Erfahrung und kennt sich sehr gut aus.',
    'hero.enroll': 'Anmelden - 89 Euro',
    'hero.learn_more': 'Mehr wissen',
    
    // Course Section
    'course.title': 'Online Kurs',
    'course.subtitle': 'Lernen Sie, wie man Computer-Systeme in Firmen plant und baut',
    'course.curriculum': 'Was Sie lernen',
    'course.curriculum_desc': '6 Lektionen mit einem Beispiel von der Firma Micayu GmbH',
    'course.foundations': 'Grundlagen lernen',
    'course.transformation': 'Neue Technik und Veränderung',
    'course.enroll_cta': 'Schreiben Sie uns, wenn Sie mitmachen wollen.',
    
    // Modules
    'module.1.title': 'Lektion 1: Die Grundlagen',
    'module.1.desc': 'Wichtige Regeln und wie man anfängt',
    'module.2.title': 'Lektion 2: Planung bei Micayu GmbH',
    'module.2.desc': 'Wie man die Computer-Systeme plant',
    'module.3.title': 'Lektion 3: Mehr Planung',
    'module.3.desc': 'Programme für die Arbeit planen und Berichte erstellen bei Micayu GmbH',
    'module.4.title': 'Lektion 4: Computer, die denken können',
    'module.4.desc': 'Wie man kluge Computer in der Firma nutzt',
    'module.5.title': 'Lektion 5: Computer in der Cloud',
    'module.5.desc': 'Computer-Systeme im Internet für Micayu GmbH',
    'module.6.title': 'Lektion 6: Veränderungen beginnen',
    'module.6.desc': 'Wie man Veränderungen in der Firma macht',
    
    // About Section
    'about.title': 'Über Dennis Suhari',
    'about.description': 'Dennis arbeitet schon 17 Jahre mit Computer-Systemen in Firmen. Er hilft großen Banken dabei, ihre Computer besser zu machen.',
    
    // Language Selector
    'lang.german': 'Deutsch',
    'lang.english': 'English',
    'lang.simple': 'Leichte Sprache',
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('de');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}