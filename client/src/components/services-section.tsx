import { Card, CardContent } from "@/components/ui/card";
import { Building2, BarChart3, Brain } from "lucide-react";
import { motion } from "framer-motion";

export default function ServicesSection() {
  const services = [
    {
      icon: Building2,
      title: "Enterprise Architecture",
      description: "Design scalable, robust technology architectures that align with business objectives and support long-term growth.",
      features: [
        "System Integration Strategy",
        "Cloud Architecture Design", 
        "Technology Roadmapping",
        "Legacy System Modernization"
      ]
    },
    {
      icon: BarChart3,
      title: "Data & Analytics",
      description: "Transform your data into actionable insights with comprehensive analytics solutions and data governance strategies.",
      features: [
        "Data Strategy & Governance",
        "Business Intelligence Platforms",
        "Advanced Analytics",
        "Data Pipeline Optimization"
      ]
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Implement cutting-edge AI solutions that automate processes, enhance decision-making, and drive innovation.",
      features: [
        "AI Strategy Development",
        "Machine Learning Models",
        "Natural Language Processing",
        "Computer Vision Solutions"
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
            Comprehensive Technology Consulting
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-4 max-w-2xl text-xl text-slate-600 lg:mx-auto"
          >
            We provide end-to-end consulting services that transform how organizations leverage technology, data, and artificial intelligence.
          </motion.p>
        </div>

        <div className="mt-16">
          <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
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
