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
              <div className="absolute top-0 right-0 bg-amber-500 text-white px-4 py-2 text-sm font-semibold">
                Coming Soon
              </div>
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold text-slate-900">
                  Einführung in Enterprise Architektur
                </CardTitle>
                <CardDescription className="text-base text-slate-600 mt-2">
                  Comprehensive Enterprise Architecture course in development
                </CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-amber-600">Coming Soon</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                    <Clock className="h-8 w-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Course in Development</h3>
                  <p className="text-slate-600 mb-4">
                    We're currently developing a comprehensive Enterprise Architecture course that will cover modern EA practices, cloud architectures, data integration, and AI implementation strategies.
                  </p>
                  <p className="text-sm text-slate-500">
                    Stay tuned for updates on the launch date and enrollment details.
                  </p>
                </div>
              </CardContent>

              <CardFooter className="pt-6">
                <Button 
                  size="lg" 
                  className="w-full text-lg py-6"
                  disabled
                  variant="outline"
                >
                  Coming Soon
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>


      </div>
    </section>
  );
}