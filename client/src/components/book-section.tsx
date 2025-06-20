import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import bookCover from "@assets/61seGzcu5JL._SY522__1750422315232.jpg";

export default function BookSection() {
  return (
    <section id="book" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-slate-900 sm:text-4xl"
          >
            Published Book
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 max-w-2xl text-lg text-slate-600 mx-auto"
          >
            Deepen your knowledge with our comprehensive guide to Enterprise Architecture fundamentals and practical application.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 max-w-4xl mx-auto"
        >
          <Card className="bg-slate-50 rounded-lg shadow-lg overflow-hidden">
            <CardContent className="p-0">
              <div className="lg:grid lg:grid-cols-2 lg:gap-8">
                <div className="relative h-96 lg:h-full">
                  <img 
                    className="h-full w-full object-contain bg-white p-8" 
                    src={bookCover}
                    alt="Enterprise Architecture entschlüsselt book cover"
                  />
                </div>
                
                <div className="p-8 lg:py-12">
                  <div className="flex items-center mb-4">
                    <BookOpen className="h-6 w-6 text-primary mr-2" />
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      Available Now
                    </Badge>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    Enterprise Architektur entschlüsselt
                  </h3>
                  
                  <p className="text-lg text-slate-600 mb-4">
                    Ein Praxisorientierter Leitfaden von den Grundlagen bis zur Anwendung
                  </p>
                  
                  <p className="text-base text-slate-600 mb-6">
                    This comprehensive guide provides practical insights into Enterprise Architecture, 
                    covering fundamentals through real-world application. Perfect for architects, 
                    IT leaders, and anyone looking to master enterprise-level system design.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm text-slate-600">
                      <div>
                        <span className="font-medium">Author:</span> Dennis Suhari
                      </div>
                      <div>
                        <span className="font-medium">Publisher:</span> Springer Vieweg
                      </div>
                    </div>
                    
                    <Button
                      asChild
                      className="w-full bg-primary hover:bg-secondary"
                    >
                      <a 
                        href="https://www.amazon.de/Enterprise-Architektur-entschl%C3%BCsselt-Praxisorientierter-Grundlagen/dp/3658439297" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center"
                      >
                        Order on Amazon
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}