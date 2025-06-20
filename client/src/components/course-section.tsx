import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Award, CheckCircle } from "lucide-react";

export default function CourseSection() {
  const courseFeatures = [
    "10 comprehensive modules covering modern EA practices",
    "Data Architecture & Event-Driven Systems design",
    "Cloud Architecture patterns and AI integration",
    "Real-world case studies from financial institutions",
    "Interactive workshops and Q&A sessions",
    "Downloadable frameworks and implementation templates",
    "Certificate of completion",
    "Lifetime access to course materials"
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
            Online Course
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg leading-8 text-slate-600"
          >
            Master modern Enterprise Architecture including data architectures, cloud, AI, and event-driven systems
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
                    German Language
                  </Badge>
                  <p className="text-sm text-slate-600">
                    Course delivered in German with practical examples from the German enterprise landscape.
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
                  Enroll Now - 89 EUR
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
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Course Curriculum</h3>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              10 comprehensive modules covering traditional EA foundations plus modern technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Traditional EA Modules */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">1-5</span>
                Enterprise Architecture Fundamentals
              </h4>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-200 pl-4">
                  <h5 className="font-medium text-slate-900">Module 1: EA Foundations & Frameworks</h5>
                  <p className="text-sm text-slate-600">TOGAF, Zachman, EA governance and strategy alignment</p>
                </div>
                <div className="border-l-4 border-blue-200 pl-4">
                  <h5 className="font-medium text-slate-900">Module 2: Business Architecture</h5>
                  <p className="text-sm text-slate-600">Process modeling, capability mapping, value streams</p>
                </div>
                <div className="border-l-4 border-blue-200 pl-4">
                  <h5 className="font-medium text-slate-900">Module 3: Application Architecture</h5>
                  <p className="text-sm text-slate-600">System integration, API design, microservices patterns</p>
                </div>
                <div className="border-l-4 border-blue-200 pl-4">
                  <h5 className="font-medium text-slate-900">Module 4: Technology Architecture</h5>
                  <p className="text-sm text-slate-600">Infrastructure design, platform strategies, security</p>
                </div>
                <div className="border-l-4 border-blue-200 pl-4">
                  <h5 className="font-medium text-slate-900">Module 5: EA Governance & Implementation</h5>
                  <p className="text-sm text-slate-600">Architecture review boards, compliance, change management</p>
                </div>
              </div>
            </div>

            {/* Modern Technology Modules */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold mr-3">6-10</span>
                Modern IT Architecture Patterns
              </h4>
              <div className="space-y-4">
                <div className="border-l-4 border-primary/30 pl-4">
                  <h5 className="font-medium text-slate-900">Module 6: Cloud Architecture Patterns</h5>
                  <p className="text-sm text-slate-600">Cloud-native design, multi-cloud strategies, serverless</p>
                </div>
                <div className="border-l-4 border-primary/30 pl-4">
                  <h5 className="font-medium text-slate-900">Module 7: Data Architecture & Analytics</h5>
                  <p className="text-sm text-slate-600">Data lakes, warehouses, real-time analytics, data mesh</p>
                </div>
                <div className="border-l-4 border-primary/30 pl-4">
                  <h5 className="font-medium text-slate-900">Module 8: Event-Driven Architecture</h5>
                  <p className="text-sm text-slate-600">Event streaming, CQRS, saga patterns, Apache Kafka</p>
                </div>
                <div className="border-l-4 border-primary/30 pl-4">
                  <h5 className="font-medium text-slate-900">Module 9: AI & Machine Learning Integration</h5>
                  <p className="text-sm text-slate-600">MLOps, AI governance, model deployment architectures</p>
                </div>
                <div className="border-l-4 border-primary/30 pl-4">
                  <h5 className="font-medium text-slate-900">Module 10: Digital Transformation Case Studies</h5>
                  <p className="text-sm text-slate-600">Banking sector examples, real-world implementations</p>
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
            Join hundreds of professionals who have advanced their careers with our comprehensive Enterprise Architecture training. 
            Contact us below to secure your enrollment and start your modern EA journey today.
          </p>
        </motion.div>
      </div>
    </section>
  );
}