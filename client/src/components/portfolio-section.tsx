import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function PortfolioSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const caseStudies = [
    {
      category: "Enterprise Architecture Training",
      title: "Fortune 500 Architecture Bootcamp",
      description: "Delivered comprehensive 12-week training program for 50+ architects, establishing enterprise-wide design standards and best practices.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Training Program", "Enterprise Standards", "Best Practices"]
    },
    {
      category: "Data & AI Coaching",
      title: "Technology Leadership Coaching",
      description: "One-on-one coaching for C-level executives on AI strategy and data governance, resulting in successful $5M AI initiative launch.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["Executive Coaching", "AI Strategy", "Leadership Development"]
    },
    {
      category: "University Lecture",
      title: "Enterprise Architecture Management at LeibnizFH",
      description: "Teaching 'Introduction to Enterprise Architecture Management' as part of the Bachelor's program in Business Informatics since 2018, developing practical curriculum and mentoring future IT professionals.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: ["University Teaching", "Curriculum Development", "Business Informatics"]
    },

  ];

  return (
    <section id="portfolio" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-slate-900 sm:text-4xl"
          >
            Featured Case Studies
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 max-w-2xl text-lg text-slate-600 mx-auto"
          >
            See how our training and coaching programs have empowered teams and leaders to drive successful technology initiatives.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full">
                <img 
                  className="h-48 w-full object-cover" 
                  src={study.image}
                  alt={study.title}
                />
                <CardContent className="p-6">
                  <div className="text-sm font-medium text-primary uppercase tracking-wide">
                    {study.category}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-slate-600">
                    {study.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-slate-100 text-slate-500">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-secondary transition-colors"
          >
            Discuss Your Project
            <ArrowRight className="ml-2 -mr-1 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
