import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dennisProfile from "@assets/ElevenLabs_image_google-nano-banana_Bitte die Fr..._2025-11-12T13_23_26_1762953884554.png";

export default function AboutSection() {
  const [showEyes, setShowEyes] = useState(false);

  const handleFaceClick = () => {
    setShowEyes(true);
    setTimeout(() => setShowEyes(false), 3000);
  };

  const stats = [
    {
      value: "18",
      label: "Years of Experience",
      description: "Enterprise architecture and data analytics expertise"
    },
    {
      value: "6+",
      label: "Years Teaching", 
      description: "University-level enterprise architecture instruction"
    },
    {
      value: "2024",
      label: "Published Book",
      description: "Springer Vieweg enterprise architecture guide"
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
              About Dennis Suhari
            </h2>
            <p className="mt-3 max-w-3xl text-lg text-slate-600">
              With 18 years of expertise in enterprise architecture, data integration, and advanced analytics platforms, Dennis brings proven experience in enterprise architecture transformations in retail and finance industry. As a published author and university lecturer, he combines deep technical knowledge with exceptional teaching abilities to deliver practical, results-driven training and coaching programs.
            </p>
            
            <div className="mt-6 space-y-3 text-base text-slate-600">
              <p>
                <strong>Current Role:</strong> IT Architect Data Science & Analytics at Nord/LB Hannover, where he manages Data Science and AI platforms like Data Fabrics Platform, Azure Technology, Azure OpenAI, Copilot Studio on Power Platform.
              </p>
              <p>
                <strong>Teaching Experience:</strong> Part-time lecturer at Leibniz Fachschule Hannover, teaching "Introduction to Enterprise Architecture Management" in the Business Informatics program since 2018.
              </p>
              <p>
                <strong>Published Author:</strong> "Enterprise Architecture Decoded" (Springer Vieweg, 2024) - a comprehensive practical guide to enterprise architecture fundamentals and applications.
              </p>
              <p>
                <strong>Professional Network:</strong> Connect with Dennis on <a href="https://www.linkedin.com/in/dennis-suhari/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 font-medium">LinkedIn</a> for insights on enterprise architecture and data analytics.
              </p>
            </div>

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
            className="mt-8 lg:mt-0 flex justify-center"
          >
            <div className="relative">
              <div 
                className="relative cursor-pointer"
                onClick={handleFaceClick}
                data-testid="dennis-photo"
              >
                <img 
                  src={dennisProfile}
                  alt="Dennis Suhari - Data & AI Architecture Expert"
                  className="w-80 h-80 object-cover rounded-full shadow-2xl border-4 border-white"
                />
                
                {/* Animated eyes looking at viewer */}
                <AnimatePresence>
                  {showEyes && (
                    <motion.div 
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="flex gap-8 -mt-4">
                        {/* Left eye */}
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 500, damping: 15 }}
                          className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
                        >
                          <motion.div 
                            className="w-6 h-6 bg-black rounded-full"
                            initial={{ x: -8, y: -4 }}
                            animate={{ x: 0, y: 0 }}
                            transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
                          >
                            <div className="w-2 h-2 bg-white rounded-full ml-1 mt-1" />
                          </motion.div>
                        </motion.div>
                        
                        {/* Right eye */}
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 500, damping: 15 }}
                          className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
                        >
                          <motion.div 
                            className="w-6 h-6 bg-black rounded-full"
                            initial={{ x: 8, y: -4 }}
                            animate={{ x: 0, y: 0 }}
                            transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
                          >
                            <div className="w-2 h-2 bg-white rounded-full ml-1 mt-1" />
                          </motion.div>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-lg border">
                <p className="text-sm font-semibold text-slate-700">Dennis Suhari</p>
                <p className="text-xs text-slate-500">Data & AI Architecture Expert</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
