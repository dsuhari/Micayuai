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
    'nav.registration': 'Anmeldung',
    'nav.course_access': 'Kurs-Zugang',
    'nav.admin_login': 'Admin Login',
    'nav.contact_us': 'Kontakt',
    
    // Hero Section
    'hero.title': 'Data & AI Architecture Expert',
    'hero.subtitle': 'Transformieren Sie Ihr Unternehmen mit modernen Enterprise Architecture Praktiken',
    'hero.description': 'Professionelle Beratung und Schulungen für Enterprise Architecture, Datenintegration und AI-Strategien von einem erfahrenen IT-Architekten mit 17+ Jahren Branchenerfahrung.',
    'hero.enroll': 'Jetzt anmelden - 89 EUR',
    'hero.learn_more': 'Mehr erfahren',
    
    // Services Section
    'services.title': 'Unsere Leistungen',
    'services.subtitle': 'Maßgeschneiderte Enterprise Architecture Lösungen für Ihr Unternehmen',
    'services.consulting.title': 'EA Beratung',
    'services.consulting.desc': 'Strategische Beratung für Enterprise Architecture Transformationen',
    'services.training.title': 'Schulungen & Workshops',
    'services.training.desc': 'Praxisorientierte Trainings für Ihre Teams',
    'services.coaching.title': 'Data & AI Coaching',
    'services.coaching.desc': 'Personalisierte Begleitung bei Daten- und AI-Projekten',
    
    // Course Section
    'course.title': 'Online Kurs',
    'course.subtitle': 'Meistern Sie moderne Enterprise Architecture inklusive Datenarchitekturen, Cloud, AI und event-driven Systeme',
    'course.curriculum': 'Kurslehrplan',
    'course.curriculum_desc': '6 umfassende Module mit der Micayu GmbH Fallstudie zur Demonstration praktischer EA-Implementierung',
    'course.foundations': 'EA-Grundlagen & Entwicklung',
    'course.transformation': 'Moderne Technologien & Transformation',
    'course.enroll_cta': 'Kontaktieren Sie uns unten, um Ihre Anmeldung zu sichern und Ihre moderne EA-Reise zu beginnen.',
    'course.features.comprehensive': '6 umfassende Module mit der Micayu GmbH Fallstudie',
    'course.features.practical': 'Praktische EA-Implementierung von Grundlagen bis Transformation',
    'course.features.ai_cloud': 'AI-Integrationsstrategien und Cloud-Infrastruktur-Design',
    'course.features.transformation': 'Echte Unternehmenstransformation Programmentwicklung',
    'course.features.workshops': 'Interaktive Workshops und Q&A-Sessions',
    'course.features.templates': 'Herunterladbare Referenzarchitekturen',
    'course.features.certificate': 'Abschlusszertifikat',
    'course.features.lifetime': 'Lebenslanger Zugang zu Kursmaterialien',
    'course.price': '89 EUR',
    'course.enroll_now': 'Jetzt anmelden - 89 EUR',
    'course.german_language': 'Deutsche Sprache',
    'course.german_desc': 'Kurs auf Deutsch mit praktischen Beispielen aus der deutschen Unternehmenslandschaft.',
    
    // Modules with Difficulty
    'module.1.title': 'Modul 1: EA Fundamentals',
    'module.1.desc': 'Grundprinzipien, Frameworks und Governance-Grundlagen',
    'module.2.title': 'Modul 2: Erste Architekturplanung und Business-Alignment',
    'module.2.desc': 'Erste Architekturplanung und Business-Alignment',
    'module.3.title': 'Modul 3: Building the Business Applications landscape and realizing the reporting and analytics strategy at Micayu GmbH',
    'module.3.desc': 'Building the Business Applications landscape and realizing the reporting and analytics strategy at Micayu GmbH',
    'module.4.title': 'Modul 4: Integrating AI at Micayu GmbH',
    'module.4.desc': 'AI-Strategie, Implementierung und Governance-Frameworks',
    'module.5.title': 'Modul 5: Building the Cloud Infrastructure Architecture',
    'module.5.desc': 'Cloud-native Patterns und Infrastruktur-Design für Micayu GmbH',
    'module.6.title': 'Modul 6: Starting the Transformation Programme',
    'module.6.desc': 'Change Management, Roadmap-Umsetzung und Programm-Governance',
    
    // Difficulty Levels
    'difficulty.beginner': 'Anfänger',
    'difficulty.basic': 'Grundlagen',
    'difficulty.intermediate': 'Fortgeschritten',
    'difficulty.advanced': 'Experte',
    'difficulty.expert': 'Master',
    'difficulty.level': 'Level',
    
    // About Section
    'about.title': 'Über Dennis Suhari',
    'about.description': 'Mit 17 Jahren Expertise in Enterprise Architecture, Datenintegration und fortschrittlichen Analytics-Plattformen bringt Dennis bewährte Erfahrung aus der Leitung von Unternehmenstransformationen bei großen Finanzinstitutionen mit.',
    'about.current_role': 'Aktuelle Position',
    'about.current_role_desc': 'IT-Architekt Data Science & Analytics bei Nord/LB Hannover, wo er Cloud-basierte Analytics-Plattformen mit Cloudera CDP, Azure-Technologien und AI-Integration verwaltet.',
    'about.teaching': 'Lehrerfahrung',
    'about.teaching_desc': 'Dozent an der Leibniz Fachschule Hannover, unterrichtet "Einführung in Enterprise Architecture Management" im Business Informatics Programm seit 2018.',
    'about.author': 'Veröffentlichter Autor',
    'about.author_desc': '"Enterprise Architektur entschlüsselt" (Springer Vieweg, 2024) - ein umfassender praktischer Leitfaden zu Enterprise Architecture Grundlagen und Anwendungen.',
    'about.network': 'Professionelles Netzwerk',
    'about.network_desc': 'Vernetzen Sie sich mit Dennis auf LinkedIn für Einblicke in Enterprise Architecture und Datenanalyse.',
    'about.years_experience': '17+ Jahre Erfahrung',
    'about.years_experience_desc': 'Enterprise Architecture und Datenanalyse-Expertise',
    'about.years_teaching': '6+ Jahre Lehre',
    'about.years_teaching_desc': 'Hochschul-Enterprise Architecture Unterricht',
    'about.published_book': '2024 Veröffentlichtes Buch',
    'about.published_book_desc': 'Springer Vieweg Enterprise Architecture Leitfaden',
    
    // Contact Section
    'contact.title': 'Kontakt',
    'contact.subtitle': 'Bereit, Ihre EA-Reise zu beginnen? Kontaktieren Sie uns heute.',
    'contact.name': 'Name',
    'contact.name_placeholder': 'Ihr vollständiger Name',
    'contact.email': 'E-Mail',
    'contact.email_placeholder': 'ihre.email@beispiel.de',
    'contact.company': 'Unternehmen',
    'contact.company_placeholder': 'Ihr Unternehmensname (optional)',
    'contact.service': 'Service',
    'contact.service_placeholder': 'Wählen Sie einen Service',
    'contact.service_consulting': 'EA Beratung',
    'contact.service_training': 'Team Training',
    'contact.service_coaching': 'Data & AI Coaching',
    'contact.service_course': 'Kursanmeldung',
    'contact.service_general': 'Allgemeine Anfrage',
    'contact.message': 'Nachricht',
    'contact.message_placeholder': 'Erzählen Sie uns von den Trainingsanforderungen und Zielen Ihres Teams...',
    'contact.send': 'Trainingsinformationen anfordern',
    'contact.sending': 'Senden...',
    
    // Registration Section
    'registration.title': 'Kursanmeldung',
    'registration.subtitle': 'Reservieren Sie Ihren Platz in "Einführung in Enterprise Architektur" und beginnen Sie Ihre EA-Reise heute',
    'registration.course_title': 'Einführung in Enterprise Architektur',
    'registration.course_desc': 'Umfassender Online-Kurs',
    'registration.course_price': 'Kurspreis:',
    'registration.duration': 'Dauer',
    'registration.duration_desc': 'Selbstgesteuert, lebenslanger Zugang',
    'registration.target_audience': 'Zielgruppe',
    'registration.target_audience_desc': 'IT-Architekten, Entwickler, Manager',
    'registration.next_steps': 'Nächste Schritte',
    'registration.next_steps_desc': 'Nach der Anmeldung erhalten Sie innerhalb von 24 Stunden Kurszugangsdaten und Zahlungsanweisungen.',
    
    // Course Access
    'course_access.title': 'Enterprise Architecture Kurs',
    'course_access.subtitle': 'Dennis Suhari - micayu.ai',
    'course_access.login_title': 'Kurs-Anmeldung',
    'course_access.login_desc': 'Melden Sie sich an, um auf den Enterprise Architecture Kurs zuzugreifen',
    'course_access.email_label': 'E-Mail-Adresse',
    'course_access.email_placeholder': 'Ihre E-Mail-Adresse eingeben',
    'course_access.login_button': 'Mit E-Mail anmelden',
    'course_access.logging_in': 'Anmelden...',
    'course_access.test_access': 'Test-Zugang:',
    'course_access.test_desc': 'Für Testzwecke können Sie sich mit der Test-E-Mail anmelden',
    'course_access.test_login': 'Test-Login (test@test.com)',
    'course_access.test_logging_in': 'Test-Login...',
    'course_access.welcome': 'Willkommen,',
    'course_access.logout': 'Abmelden',
    'course_access.about_course': 'Über diesen Kurs',
    'course_access.course_description': 'Lernen Sie die Grundlagen und modernen Ansätze der Enterprise Architecture von Dennis Suhari, einem erfahrenen IT-Architekten mit über 17 Jahren Erfahrung.',
    'course_access.progress': 'Ihr Fortschritt',
    'course_access.completed': 'Abgeschlossen',
    'course_access.videos': 'Videos',
    'course_access.no_videos_title': 'Keine Videos verfügbar',
    'course_access.no_videos_desc': 'Sie haben noch keine Videos gekauft oder Ihnen wurden keine Videos zugewiesen.',
    'course_access.no_videos_contact': 'Kontaktieren Sie uns, um Zugang zu weiteren Kursinhalten zu erhalten.',
    'course_access.play': 'Abspielen',
    'course_access.loading_videos': 'Videos werden geladen...',
    'course_access.total_duration': 'Gesamtdauer',
    'course_access.purchased_content': 'Gekaufte Inhalte',
    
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
    'nav.registration': 'Registration',
    'nav.course_access': 'Course Access',
    'nav.admin_login': 'Admin Login',
    'nav.contact_us': 'Contact Us',
    
    // Hero Section
    'hero.title': 'Data & AI Architecture Expert',
    'hero.subtitle': 'Transform your enterprise with modern Enterprise Architecture practices',
    'hero.description': 'Professional consulting and training for Enterprise Architecture, data integration, and AI strategies from an experienced IT architect with 17+ years of industry experience.',
    'hero.enroll': 'Enroll Now - 89 EUR',
    'hero.learn_more': 'Learn More',
    
    // Services Section
    'services.title': 'Our Services',
    'services.subtitle': 'Tailored Enterprise Architecture solutions for your organization',
    'services.consulting.title': 'EA Consulting',
    'services.consulting.desc': 'Strategic consulting for Enterprise Architecture transformations',
    'services.training.title': 'Training & Workshops',
    'services.training.desc': 'Hands-on training programs for your teams',
    'services.coaching.title': 'Data & AI Coaching',
    'services.coaching.desc': 'Flexible guidance sessions for data and AI initiatives',
    
    // Course Section
    'course.title': 'Online Course',
    'course.subtitle': 'Master modern Enterprise Architecture including data architectures, cloud, AI, and event-driven systems',
    'course.curriculum': 'Course Curriculum',
    'course.curriculum_desc': '6 comprehensive modules using the Micayu GmbH case study to demonstrate practical EA implementation',
    'course.foundations': 'EA Foundations & Development',
    'course.transformation': 'Modern Technologies & Transformation',
    'course.enroll_cta': 'Contact us below to secure your enrollment and start your modern EA journey today.',
    'course.features.comprehensive': '6 comprehensive modules using the Micayu GmbH case study',
    'course.features.practical': 'Practical EA implementation from foundations to transformation',
    'course.features.ai_cloud': 'AI integration strategies and cloud infrastructure design',
    'course.features.transformation': 'Real-world enterprise transformation program development',
    'course.features.workshops': 'Interactive workshops and Q&A sessions',
    'course.features.templates': 'Downloadable reference architectures',
    'course.features.certificate': 'Certificate of completion',
    'course.features.lifetime': 'Lifetime access to course materials',
    'course.price': '89 EUR',
    'course.enroll_now': 'Enroll Now - 89 EUR',
    'course.german_language': 'German Language',
    'course.german_desc': 'Course delivered in German with practical examples from the German enterprise landscape.',
    
    // Modules with Difficulty
    'module.1.title': 'Module 1: EA Fundamentals',
    'module.1.desc': 'Core principles, frameworks, and governance foundations',
    'module.2.title': 'Module 2: Initial Architecture Planning and Business Alignment',
    'module.2.desc': 'Initial architecture planning and business alignment',
    'module.3.title': 'Module 3: Building the Business Applications landscape and realizing the reporting and analytics strategy at Micayu GmbH',
    'module.3.desc': 'Building the Business Applications landscape and realizing the reporting and analytics strategy at Micayu GmbH',
    'module.4.title': 'Module 4: Integrating AI at Micayu GmbH',
    'module.4.desc': 'AI strategy, implementation, and governance frameworks',
    'module.5.title': 'Module 5: Building the Cloud Infrastructure Architecture',
    'module.5.desc': 'Cloud-native patterns and infrastructure design for Micayu GmbH',
    'module.6.title': 'Module 6: Starting the Transformation Programme',
    'module.6.desc': 'Change management, roadmap execution, and program governance',
    
    // Difficulty Levels
    'difficulty.beginner': 'Beginner',
    'difficulty.basic': 'Basic',
    'difficulty.intermediate': 'Intermediate',
    'difficulty.advanced': 'Advanced',
    'difficulty.expert': 'Expert',
    'difficulty.level': 'Level',
    
    // About Section
    'about.title': 'About Dennis Suhari',
    'about.description': 'With 17 years of expertise in enterprise architecture, data integration, and advanced analytics platforms, Dennis brings proven experience from leading enterprise transformations at major financial institutions.',
    'about.current_role': 'Current Role',
    'about.current_role_desc': 'IT Architect Data Science & Analytics at Nord/LB Hannover, managing cloud-based analytics platforms using Cloudera CDP, Azure technologies, and AI integration.',
    'about.teaching': 'Teaching Experience',
    'about.teaching_desc': 'Part-time lecturer at Leibniz Fachschule Hannover, teaching "Introduction to Enterprise Architecture Management" in the Business Informatics program since 2018.',
    'about.author': 'Published Author',
    'about.author_desc': '"Enterprise Architektur entschlüsselt" (Springer Vieweg, 2024) - a comprehensive practical guide to enterprise architecture fundamentals and applications.',
    'about.network': 'Professional Network',
    'about.network_desc': 'Connect with Dennis on LinkedIn for insights on enterprise architecture and data analytics.',
    'about.years_experience': '17+ Years of Experience',
    'about.years_experience_desc': 'Enterprise architecture and data analytics expertise',
    'about.years_teaching': '6+ Years Teaching',
    'about.years_teaching_desc': 'University-level enterprise architecture instruction',
    'about.published_book': '2024 Published Book',
    'about.published_book_desc': 'Springer Vieweg enterprise architecture guide',
    
    // Contact Section
    'contact.title': 'Contact',
    'contact.subtitle': 'Ready to start your EA journey? Contact us today.',
    'contact.name': 'Name',
    'contact.name_placeholder': 'Your full name',
    'contact.email': 'Email',
    'contact.email_placeholder': 'your.email@example.com',
    'contact.company': 'Company',
    'contact.company_placeholder': 'Your company name (optional)',
    'contact.service': 'Service',
    'contact.service_placeholder': 'Select a service',
    'contact.service_consulting': 'EA Consulting',
    'contact.service_training': 'Team Training',
    'contact.service_coaching': 'Data & AI Coaching',
    'contact.service_course': 'Course Enrollment',
    'contact.service_general': 'General Inquiry',
    'contact.message': 'Message',
    'contact.message_placeholder': 'Tell us about your team\'s training needs and objectives...',
    'contact.send': 'Request Training Information',
    'contact.sending': 'Sending...',
    
    // Registration Section
    'registration.title': 'Course Registration',
    'registration.subtitle': 'Reserve your spot in "Introduction to Enterprise Architecture" and start your EA journey today',
    'registration.course_title': 'Introduction to Enterprise Architecture',
    'registration.course_desc': 'Comprehensive online course',
    'registration.course_price': 'Course Price:',
    'registration.duration': 'Duration',
    'registration.duration_desc': 'Self-paced, lifetime access',
    'registration.target_audience': 'Target Audience',
    'registration.target_audience_desc': 'IT Architects, Developers, Managers',
    'registration.next_steps': 'Next Steps',
    'registration.next_steps_desc': 'After registration, you\'ll receive course access details and payment instructions within 24 hours.',
    
    // Course Access
    'course_access.title': 'Enterprise Architecture Course',
    'course_access.subtitle': 'Dennis Suhari - micayu.ai',
    'course_access.login_title': 'Course Login',
    'course_access.login_desc': 'Sign in to access the Enterprise Architecture course',
    'course_access.email_label': 'Email Address',
    'course_access.email_placeholder': 'Enter your email address',
    'course_access.login_button': 'Sign in with Email',
    'course_access.logging_in': 'Signing in...',
    'course_access.test_access': 'Test Access:',
    'course_access.test_desc': 'For testing purposes, you can sign in with the test email',
    'course_access.test_login': 'Test Login (test@test.com)',
    'course_access.test_logging_in': 'Test Login...',
    'course_access.welcome': 'Welcome,',
    'course_access.logout': 'Logout',
    'course_access.about_course': 'About this Course',
    'course_access.course_description': 'Learn the fundamentals and modern approaches of Enterprise Architecture from Dennis Suhari, an experienced IT architect with over 17 years of experience.',
    'course_access.progress': 'Your Progress',
    'course_access.completed': 'Completed',
    'course_access.videos': 'Videos',
    'course_access.no_videos_title': 'No Videos Available',
    'course_access.no_videos_desc': 'You haven\'t purchased any videos yet or no videos have been assigned to you.',
    'course_access.no_videos_contact': 'Contact us to get access to additional course content.',
    'course_access.play': 'Play',
    'course_access.loading_videos': 'Loading videos...',
    'course_access.total_duration': 'Total Duration',
    'course_access.purchased_content': 'Purchased Content',
    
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
    'nav.registration': 'Anmelden',
    'nav.course_access': 'Kurs',
    'nav.admin_login': 'Admin',
    'nav.contact_us': 'Kontakt',
    
    // Hero Section
    'hero.title': 'Experte für Daten und Computer',
    'hero.subtitle': 'Wir helfen Firmen mit neuen Computer-Methoden',
    'hero.description': 'Dennis hilft Firmen dabei, ihre Computer-Systeme besser zu machen. Er hat 17 Jahre Erfahrung und kennt sich sehr gut aus.',
    'hero.enroll': 'Anmelden - 89 Euro',
    'hero.learn_more': 'Mehr wissen',
    
    // Services Section
    'services.title': 'Was wir machen',
    'services.subtitle': 'Wir helfen Ihrer Firma mit Computer-Systemen',
    'services.consulting.title': 'Beratung',
    'services.consulting.desc': 'Wir beraten Sie bei Computer-Problemen',
    'services.training.title': 'Schulungen',
    'services.training.desc': 'Wir bringen Ihrem Team neue Sachen bei',
    'services.coaching.title': 'Hilfe mit Daten',
    'services.coaching.desc': 'Wir helfen bei Daten und klugen Computern',
    
    // Course Section
    'course.title': 'Online Kurs',
    'course.subtitle': 'Lernen Sie, wie man Computer-Systeme in Firmen plant und baut',
    'course.curriculum': 'Was Sie lernen',
    'course.curriculum_desc': '6 Lektionen mit einem Beispiel von der Firma Micayu GmbH',
    'course.foundations': 'Grundlagen lernen',
    'course.transformation': 'Neue Technik und Veränderung',
    'course.enroll_cta': 'Schreiben Sie uns, wenn Sie mitmachen wollen.',
    'course.features.comprehensive': '6 Lektionen mit der Firma Micayu GmbH',
    'course.features.practical': 'Echte Beispiele von Anfang bis Ende',
    'course.features.ai_cloud': 'Kluge Computer und Internet-Systeme',
    'course.features.transformation': 'Wie man Firmen verändert',
    'course.features.workshops': 'Mit anderen lernen und Fragen stellen',
    'course.features.templates': 'Herunterladbare Referenzarchitekturen',
    'course.features.certificate': 'Zeugnis am Ende',
    'course.features.lifetime': 'Für immer nutzen können',
    'course.price': '89 Euro',
    'course.enroll_now': 'Anmelden - 89 Euro',
    'course.german_language': 'Deutsche Sprache',
    'course.german_desc': 'Der Kurs ist auf Deutsch mit Beispielen aus Deutschland.',
    
    // Modules
    'module.1.title': 'Lektion 1: Die Grundlagen',
    'module.1.desc': 'Wichtige Regeln und wie man anfängt',
    'module.2.title': 'Lektion 2: Erste Planung und Geschäfts-Zusammenarbeit',
    'module.2.desc': 'Wie man die Computer-Systeme plant',
    'module.3.title': 'Lektion 3: Programme für die Arbeit planen und Berichte erstellen bei Micayu GmbH',
    'module.3.desc': 'Programme für die Arbeit planen und Berichte erstellen bei Micayu GmbH',
    'module.4.title': 'Lektion 4: Computer, die denken können',
    'module.4.desc': 'Wie man kluge Computer in der Firma nutzt',
    'module.5.title': 'Lektion 5: Computer in der Cloud',
    'module.5.desc': 'Computer-Systeme im Internet für Micayu GmbH',
    'module.6.title': 'Lektion 6: Veränderungen beginnen',
    'module.6.desc': 'Wie man Veränderungen in der Firma macht',
    
    // Difficulty Levels
    'difficulty.beginner': 'Sehr leicht',
    'difficulty.basic': 'Leicht',
    'difficulty.intermediate': 'Mittel',
    'difficulty.advanced': 'Schwer',
    'difficulty.expert': 'Sehr schwer',
    'difficulty.level': 'Schwierigkeit',
    
    // About Section
    'about.title': 'Über Dennis Suhari',
    'about.description': 'Dennis arbeitet schon 17 Jahre mit Computer-Systemen in Firmen. Er hilft großen Banken dabei, ihre Computer besser zu machen.',
    'about.current_role': 'Sein Job',
    'about.current_role_desc': 'Dennis arbeitet bei der Nord/LB Bank. Er kümmert sich um Computer-Systeme für Daten.',
    'about.teaching': 'Er unterrichtet',
    'about.teaching_desc': 'Dennis bringt Studenten bei, wie Computer-Systeme funktionieren.',
    'about.author': 'Er hat ein Buch geschrieben',
    'about.author_desc': 'Das Buch heißt "Enterprise Architektur entschlüsselt" und erklärt Computer-Systeme.',
    'about.network': 'Sie können ihn kontaktieren',
    'about.network_desc': 'Dennis ist auf LinkedIn. Dort können Sie mit ihm sprechen.',
    'about.years_experience': '17 Jahre Erfahrung',
    'about.years_experience_desc': 'Sehr viel Wissen über Computer-Systeme',
    'about.years_teaching': '6 Jahre Unterricht',
    'about.years_teaching_desc': 'Er bringt anderen Leuten Sachen bei',
    'about.published_book': '2024 Buch geschrieben',
    'about.published_book_desc': 'Ein Buch über Computer-Systeme',
    
    // Contact Section
    'contact.title': 'Kontakt',
    'contact.subtitle': 'Möchten Sie lernen? Schreiben Sie uns.',
    'contact.name': 'Name',
    'contact.name_placeholder': 'Ihr Name',
    'contact.email': 'E-Mail',
    'contact.email_placeholder': 'ihre.email@beispiel.de',
    'contact.company': 'Firma',
    'contact.company_placeholder': 'Name Ihrer Firma',
    'contact.service': 'Was möchten Sie?',
    'contact.service_placeholder': 'Wählen Sie aus',
    'contact.service_consulting': 'Beratung',
    'contact.service_training': 'Schulung',
    'contact.service_coaching': 'Hilfe mit Daten',
    'contact.service_course': 'Kurs machen',
    'contact.service_general': 'Frage stellen',
    'contact.message': 'Nachricht',
    'contact.message_placeholder': 'Was möchten Sie wissen?',
    'contact.send': 'Nachricht senden',
    'contact.sending': 'Wird gesendet...',
    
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