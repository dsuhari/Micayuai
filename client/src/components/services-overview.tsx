import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, GraduationCap, Users } from "lucide-react";

export default function ServicesOverview() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Enterprise Architecture Expertise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg leading-8 text-slate-600"
          >
            Learn Enterprise Architecture through our comprehensive online course and published book, 
            backed by 18 years of real-world experience.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-slate-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Users className="h-8 w-8 text-primary mr-3" />
              <h3 className="text-2xl font-bold text-slate-900">Ready to Learn?</h3>
            </div>
            <p className="text-lg text-slate-600 mb-8">
              Access practical Enterprise Architecture knowledge through our online course and comprehensive guidebook.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => scrollToSection('course')}
                className="px-8 py-3"
              >
                <GraduationCap className="h-5 w-5 mr-2" />
                View Online Course
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => scrollToSection('book')}
                className="px-8 py-3"
              >
                <BookOpen className="h-5 w-5 mr-2" />
                View Published Book
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}