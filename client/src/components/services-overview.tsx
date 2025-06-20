import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Building2, Users, TrendingUp, ChevronRight } from "lucide-react";

export default function ServicesOverview() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: Brain,
      title: "Data & AI Coaching",
      description: "Personalized coaching for executives and teams on AI strategy, data governance, and technology transformation.",
      highlights: [
        "One-on-one executive coaching",
        "AI strategy development",
        "Data governance frameworks",
        "Technology roadmapping"
      ],
      color: "bg-blue-500"
    },
    {
      icon: Building2,
      title: "Enterprise Architecture Training",
      description: "Comprehensive training programs covering enterprise architecture fundamentals, best practices, and implementation strategies.",
      highlights: [
        "EA fundamentals and frameworks",
        "Architecture governance",
        "Digital transformation strategies",
        "Practical implementation guidance"
      ],
      color: "bg-purple-500"
    }
  ];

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
            Professional Training Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg leading-8 text-slate-600"
          >
            Expert coaching and training in Enterprise Architecture and Data & AI, 
            designed to accelerate your team's capabilities and drive digital transformation.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-primary">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${service.color} text-white`}>
                      <service.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-slate-900">{service.title}</CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-base leading-6 text-slate-600 mt-3">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-900 flex items-center">
                      <TrendingUp className="h-4 w-4 text-primary mr-2" />
                      Key Focus Areas:
                    </h4>
                    <ul className="space-y-2">
                      {service.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-600">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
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
              <h3 className="text-2xl font-bold text-slate-900">Ready to Get Started?</h3>
            </div>
            <p className="text-lg text-slate-600 mb-8">
              Whether you're looking for individual coaching or comprehensive team training, 
              our programs are designed to deliver practical results for your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => scrollToSection('course')}
                className="px-8 py-3"
              >
                View Online Course
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3"
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}