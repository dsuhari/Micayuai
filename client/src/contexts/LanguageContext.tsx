import { createContext, useContext, ReactNode } from 'react';

interface LanguageContextType {
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, string> = {
  // Navigation
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.services': 'Services',
  'nav.course': 'Course',
  'nav.contact': 'Contact',
  'nav.registration': 'Registration',
  'nav.course_access': 'Course Access',
  'nav.admin_login': 'Admin Login',
  'nav.contact_us': 'Contact',
  
  // Hero Section
  'hero.title': 'Learn Enterprise Architecture',
  'hero.subtitle': 'Book and E-Learning Course',
  'hero.description': 'Learn Enterprise Architecture through our published specialist book and our comprehensive online course. Practice-oriented knowledge from an experienced IT architect with 18 years of industry experience.',
  'hero.enroll': 'View Course',
  'hero.learn_more': 'View Book',
  
  // Services Section
  'services.title': 'Enterprise Architecture Expertise',
  'services.subtitle': 'Learn Enterprise Architecture through our comprehensive online course and published book',
  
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
  'course.german_language': 'English Language',
  'course.german_desc': 'Course in English with practical examples from enterprise landscape.',
  
  // Modules with Difficulty
  'module.1.title': 'Module 1: EA Fundamentals',
  'module.1.desc': 'Core principles, frameworks, and governance foundations',
  'module.2.title': 'Module 2: Initial Architecture Planning and Business Alignment',
  'module.2.desc': 'Initial architecture planning and business alignment',
  'module.3.title': 'Module 3: Business Applications & Analytics',
  'module.3.desc': 'Building the Business Applications landscape and realizing the reporting and analytics strategy at Micayu GmbH',
  'module.4.title': 'Module 4: Integrating AI',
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
  'about.description': 'With 18 years of expertise in enterprise architecture, data integration, and advanced analytics platforms, Dennis brings proven experience from leading enterprise transformations at major financial institutions.',
  'about.current_role': 'Current Role',
  'about.current_role_desc': 'IT Architect Data Science & Analytics at Nord/LB Hannover, managing cloud-based analytics platforms using Data Fabrics Platform, Azure Technology, Azure OpenAI, Copilot Studio on Power Platform.',
  'about.teaching': 'Teaching Experience',
  'about.teaching_desc': 'Part-time lecturer at Leibniz Fachschule Hannover, teaching "Introduction to Enterprise Architecture Management" in the Business Informatics program since 2018.',
  'about.author': 'Published Author',
  'about.author_desc': '"Enterprise Architecture Decoded" (Springer Vieweg, 2024) - a comprehensive practical guide to enterprise architecture fundamentals and applications.',
  'about.network': 'Professional Network',
  'about.network_desc': 'Connect with Dennis on LinkedIn for insights on enterprise architecture and data analytics.',
  'about.years_experience': '18 Years of Experience',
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
  'contact.service_course': 'Course Enrollment',
  'contact.service_book': 'Book Inquiry',
  'contact.service_general': 'General Inquiry',
  'contact.message': 'Message',
  'contact.message_placeholder': 'Tell us about your training needs and objectives...',
  'contact.send': 'Send Inquiry',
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
  'course_access.subtitle': 'Dennis Suhari - micayu',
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
  'course_access.course_description': 'Learn the fundamentals and modern approaches of Enterprise Architecture from Dennis Suhari, an experienced IT architect with over 18 years of experience.',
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
  
  // Login
  'login.success': 'Login Successful',
  'login.welcome': 'Welcome',
  'login.access_count': 'You have access to',
  'login.videos': 'videos',
  'login.failed': 'Login Failed',
  'login.error_desc': 'Could not login. Please check your credentials.',
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const t = (key: string): string => {
    return translations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ t }}>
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
