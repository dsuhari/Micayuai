import { motion } from "framer-motion";

export default function AboutSection() {
  const stats = [
    {
      value: "15+",
      label: "Years of Experience",
      description: "Proven track record in enterprise technology consulting"
    },
    {
      value: "200+",
      label: "Projects Delivered", 
      description: "Successful implementations across diverse industries"
    },
    {
      value: "98%",
      label: "Client Satisfaction",
      description: "Consistently exceeding client expectations"
    }
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Why Choose DatarcAde.ai?
            </h2>
            <p className="mt-3 max-w-3xl text-lg text-slate-600">
              We combine deep technical expertise with proven training methodologies to build lasting capabilities within your organization. Our focused approach on training and coaching ensures your team gains practical skills that drive real business transformation.
            </p>

            <div className="mt-8 space-y-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary text-white">
                      <span className="text-sm font-bold">{stat.value}</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-slate-900">{stat.label}</h4>
                    <p className="text-slate-600">{stat.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-8 lg:mt-0"
          >
            <img 
              className="rounded-lg shadow-lg" 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Professional consulting team collaborating in modern office"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
