import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const handleCallAgent = () => {
    // Scroll to bottom to make the voice agent visible
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    
    // Trigger a click on the voice agent button after a short delay
    setTimeout(() => {
      const voiceAgentButton = document.querySelector('[data-testid="button-voice-agent-toggle"]') as HTMLButtonElement;
      if (voiceAgentButton) {
        voiceAgentButton.click();
      }
    }, 500);
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="border-2 border-primary/20 shadow-2xl">
            <CardContent className="p-12">
              <div className="flex flex-col items-center space-y-8">
                <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                  <Phone className="h-12 w-12 text-white" />
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-4xl font-bold text-slate-900">
                    Get in Touch
                  </h2>
                  <p className="text-xl text-slate-600 max-w-2xl">
                    Have questions about our Enterprise Architecture course or book? Talk to our AI assistant for instant answers.
                  </p>
                </div>

                <Button
                  onClick={handleCallAgent}
                  size="lg"
                  className="text-xl px-12 py-8 h-auto bg-primary hover:bg-secondary transition-all transform hover:scale-105"
                  data-testid="button-call-agent"
                >
                  <Phone className="h-6 w-6 mr-3" />
                  Call our Micayu Agent
                </Button>

                <p className="text-sm text-slate-500">
                  Click to start a voice conversation with our AI assistant
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
