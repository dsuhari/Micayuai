import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import dennisPhoto from "@assets/8aITOSNA_1750424576153.png";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl tracking-tight font-bold text-slate-900 sm:text-5xl md:text-6xl"
              >
                <span className="block xl:inline">Master</span>
                <span className="block text-primary xl:inline"> Enterprise Architecture</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-3 text-base text-slate-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0"
              >
                Learn modern Enterprise Architecture including cloud, data architectures, event-driven systems, and AI integration. 10+ hours of expert content covering traditional EA plus cutting-edge technologies - all for just 89 EUR.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start"
              >
                <div className="rounded-md shadow">
                  <Button
                    onClick={() => scrollToSection('course')}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-secondary md:py-4 md:text-lg md:px-10 transition-colors"
                  >
                    Enroll Now - 89 EUR
                  </Button>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Button
                    variant="outline"
                    onClick={() => scrollToSection('about')}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-slate-100 hover:bg-slate-200 md:py-4 md:text-lg md:px-10 transition-colors"
                  >
                    Learn More
                  </Button>
                </div>
              </motion.div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-100">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-full h-full flex items-center justify-center p-8"
        >
          <img 
            src={dennisPhoto}
            alt="Dennis Suhari - Enterprise Architecture Expert"
            className="w-full h-full object-contain max-w-lg rounded-lg shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
