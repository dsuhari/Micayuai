import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Award, CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import DifficultyIndicator from "./difficulty-indicator";

export default function CourseSection() {
  const { t } = useLanguage();
  
  const courseFeatures = [
    t('course.features.comprehensive'),
    t('course.features.practical'),
    t('course.features.ai_cloud'),
    t('course.features.transformation'),
    t('course.features.workshops'),
    t('course.features.templates'),
    t('course.features.certificate'),
    t('course.features.lifetime')
  ];

  return (
    <section id="course" className="py-24 bg-gradient-to-br from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            {t('course.title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg leading-8 text-slate-600"
          >
            {t('course.subtitle')}
          </motion.p>
        </div>

        <div className="mt-16 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full max-w-lg"
          >
            <Card className="relative overflow-hidden border-2 border-primary/20 shadow-xl">
              <div className="absolute top-0 right-0 bg-primary text-white px-4 py-2 text-sm font-semibold">
                Most Popular
              </div>
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold text-slate-900">
                  Einführung in Enterprise Architektur
                </CardTitle>
                <CardDescription className="text-base text-slate-600 mt-2">
                  Modern Enterprise Architecture including data, cloud, AI, and event-driven systems
                </CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">89 EUR</span>
                  <span className="text-slate-600 ml-2">one-time payment</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="flex flex-col items-center">
                    <Clock className="h-6 w-6 text-primary mb-2" />
                    <span className="text-sm font-medium text-slate-900">8+ Hours</span>
                    <span className="text-xs text-slate-600">Content</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Users className="h-6 w-6 text-primary mb-2" />
                    <span className="text-sm font-medium text-slate-900">Self-Paced</span>
                    <span className="text-xs text-slate-600">Learning</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Award className="h-6 w-6 text-primary mb-2" />
                    <span className="text-sm font-medium text-slate-900">Certificate</span>
                    <span className="text-xs text-slate-600">Included</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-900">What's Included:</h4>
                  <ul className="space-y-2">
                    {courseFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg">
                  <Badge variant="secondary" className="mb-2">
                    {t('course.german_language')}
                  </Badge>
                  <p className="text-sm text-slate-600">
                    {t('course.german_desc')}
                  </p>
                </div>
              </CardContent>

              <CardFooter className="pt-6">
                <Button 
                  size="lg" 
                  className="w-full text-lg py-6"
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    contactSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {t('course.enroll_now')}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>

        {/* Course Curriculum */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">{t('course.curriculum')}</h3>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              {t('course.curriculum_desc')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* EA Foundations */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
                {t('course.foundations')}
              </h4>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-200 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-slate-900">{t('module.1.title')}</h5>
                    <DifficultyIndicator level={1} size="sm" />
                  </div>
                  <p className="text-sm text-slate-600">{t('module.1.desc')}</p>
                </div>
              </div>
            </div>

            {/* Architecture Development using Micayu GmbH */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold mr-3">2-6</span>
                Architekturentwicklung anhand der Micayu GmbH
              </h4>
              <div className="space-y-4">
                <div className="border-l-4 border-primary/30 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-slate-900">{t('module.2.title')}</h5>
                    <DifficultyIndicator level={2} size="sm" />
                  </div>
                  <p className="text-sm text-slate-600">{t('module.2.desc')}</p>
                </div>
                <div className="border-l-4 border-primary/30 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-slate-900">{t('module.3.title')}</h5>
                    <DifficultyIndicator level={3} size="sm" />
                  </div>
                  <p className="text-sm text-slate-600">{t('module.3.desc')}</p>
                </div>
                <div className="border-l-4 border-primary/30 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-slate-900">{t('module.4.title')}</h5>
                    <DifficultyIndicator level={4} size="sm" />
                  </div>
                  <p className="text-sm text-slate-600">{t('module.4.desc')}</p>
                </div>
                <div className="border-l-4 border-primary/30 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-slate-900">{t('module.5.title')}</h5>
                    <DifficultyIndicator level={4} size="sm" />
                  </div>
                  <p className="text-sm text-slate-600">{t('module.5.desc')}</p>
                </div>
                <div className="border-l-4 border-primary/30 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-slate-900">{t('module.6.title')}</h5>
                    <DifficultyIndicator level={5} size="sm" />
                  </div>
                  <p className="text-sm text-slate-600">{t('module.6.desc')}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            {t('course.enroll_cta')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}