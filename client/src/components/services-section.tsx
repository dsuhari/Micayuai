import { Card, CardContent } from "@/components/ui/card";
import { Building2, BarChart3, Brain } from "lucide-react";
import { motion } from "framer-motion";

export default function ServicesSection() {
  const services = [
    {
      icon: Building2,
      title: "Enterprise Architecture Training",
      description: "Comprehensive training programs to build your team's expertise in designing scalable, robust technology architectures.",
      features: [
        "Architecture Fundamentals",
        "System Design Principles", 
        "Technology Strategy",
        "Best Practices & Patterns"
      ]
    },
    {
      icon: Brain,
      title: "Data & AI Coaching",
      description: "One-on-one coaching sessions to accelerate your organization's data and AI capabilities through personalized guidance.",
      features: [
        "Data Strategy Development",
        "AI Implementation Roadmaps",
        "Leadership Coaching",
        "Technical Mentorship"
      ]
    }
  ];

  return (
    <section id="services" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-base text-primary font-semibold tracking-wide uppercase"
          >
            Our Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-2 text-3xl leading-8 font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Training & Coaching Excellence
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-4 max-w-2xl text-xl text-slate-600 lg:mx-auto"
          >
            Specialized training and coaching programs to build your team's expertise in enterprise architecture, data analytics, and artificial intelligence.
          </motion.p>
        </div>

        <div className="mt-16">
          <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="relative bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow h-full">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white -top-6 left-6">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardContent className="mt-8 p-0">
                    <h3 className="text-lg font-medium text-slate-900">{service.title}</h3>
                    <p className="mt-2 text-base text-slate-600">
                      {service.description}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center">
                          <span className="text-green-500 mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
