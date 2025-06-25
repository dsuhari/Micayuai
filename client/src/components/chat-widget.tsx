import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: Date;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hi! I'm your micayu.ai assistant. I can help you with questions about Dennis Suhari's enterprise architecture services, the 'Einführung in Enterprise Architektur' course, and general enterprise architecture topics. How can I assist you today?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    // Course-related questions
    if (message.includes("course") || message.includes("kurs") || message.includes("einführung") || message.includes("curriculum") || message.includes("modules")) {
      return "The 'Einführung in Enterprise Architektur' course is offered for 89 EUR. It features 10 comprehensive modules covering both traditional EA fundamentals (TOGAF, business architecture, governance) and modern technologies (cloud architecture, data architectures, event-driven systems, AI integration). The course includes real-world case studies from the banking sector and practical implementation guidance. You can register through the contact form on our website.";
    }

    // Price-related questions
    if (message.includes("price") || message.includes("cost") || message.includes("preis") || message.includes("kosten")) {
      return "The 'Einführung in Enterprise Architektur' course is priced at 89 EUR. For flexible Data & AI Coaching sessions, please contact Dennis directly at dennis.suhari@micayu.ai or +49 157 82207391 for pricing that fits your needs and schedule.";
    }

    // About Dennis questions
    if (message.includes("dennis") || message.includes("who") || message.includes("wer") || message.includes("experience")) {
      return "Dennis Suhari is an IT Architect with 17+ years of experience in enterprise architecture, data integration, and analytics platforms. He currently works at Nord/LB Hannover managing cloud-based analytics platforms. Dennis is also a part-time lecturer at Leibniz Fachschule Hannover and author of 'Enterprise Architektur entschlüsselt' (Springer Vieweg, 2024). You can connect with him on LinkedIn: https://www.linkedin.com/in/dennis-suhari/";
    }

    // Services questions
    if (message.includes("services") || message.includes("dienst") || message.includes("coaching")) {
      return "micayu.ai offers Data & AI Coaching - flexible guidance sessions for data analytics and AI initiatives that fit around your schedule. We also provide the 'Einführung in Enterprise Architektur' online course for 89 EUR. Both services are designed to provide practical support based on Dennis's extensive experience in the field.";
    }

    // Enterprise Architecture questions
    if (message.includes("enterprise architecture") || message.includes("ea") || message.includes("architektur")) {
      return "Enterprise Architecture is the practice of analyzing, designing, planning, and implementing enterprise analysis to successfully execute business strategies. Modern EA includes traditional frameworks (TOGAF, Zachman) plus contemporary patterns like cloud-native architectures, event-driven systems, data mesh architectures, and AI integration. Dennis specializes in helping organizations design and implement both traditional and modern EA frameworks.";
    }

    // Modern technology questions
    if (message.includes("cloud") || message.includes("event-driven") || message.includes("data architecture") || message.includes("microservices")) {
      return "The enhanced Enterprise Architecture course covers modern technology patterns essential for today's digital transformation: cloud-native architectures, event-driven systems with Apache Kafka, data mesh and analytics platforms, microservices patterns, and AI/ML integration architectures. These topics are covered in modules 6-10 of the course, complementing traditional EA foundations.";
    }

    // Contact questions
    if (message.includes("contact") || message.includes("kontakt") || message.includes("reach") || message.includes("email")) {
      return "You can contact Dennis Suhari at:\n📧 dennis.suhari@micayu.ai\n📞 +49 157 82207391\n📍 Sarstedt, Germany\n💼 LinkedIn: https://www.linkedin.com/in/dennis-suhari/\n\nFor course enrollment or service inquiries, please use the contact form on our website.";
    }

    // Location questions
    if (message.includes("location") || message.includes("where") || message.includes("ort") || message.includes("germany")) {
      return "micayu.ai is based in Sarstedt, Germany. Dennis Suhari works locally in the Hannover region and also provides online training and coaching services internationally.";
    }

    // Book questions
    if (message.includes("book") || message.includes("buch") || message.includes("published") || message.includes("springer")) {
      return "Dennis authored 'Enterprise Architektur entschlüsselt' published by Springer Vieweg in 2024. It's a comprehensive practical guide covering enterprise architecture fundamentals and real-world applications, drawing from his extensive experience in the field.";
    }

    // Data & AI questions
    if (message.includes("data") || message.includes("ai") || message.includes("artificial intelligence") || message.includes("analytics")) {
      return "Dennis specializes in Data Science & Analytics, working with cloud-based platforms like Cloudera CDP and Azure technologies. His Data & AI Coaching service helps organizations implement effective data analytics solutions and integrate AI technologies into their business processes.";
    }

    // Registration questions
    if (message.includes("register") || message.includes("enroll") || message.includes("anmeld") || message.includes("sign up")) {
      return "To register for the 'Einführung in Enterprise Architektur' course or inquire about Data & AI Coaching services, please fill out the contact form on our website or reach out directly to Dennis at dennis.suhari@micayu.ai. He will respond with enrollment details and payment information.";
    }

    // Default response
    return "I'd be happy to help you with information about Dennis Suhari's enterprise architecture services, the online course, or general questions about enterprise architecture. You can also contact Dennis directly at dennis.suhari@micayu.ai for personalized assistance.";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getResponse(inputValue),
        isBot: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-40 w-80 sm:w-96"
          >
            <Card className="shadow-2xl border-0">
              <CardHeader className="bg-primary text-white rounded-t-lg">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="h-5 w-5 mr-2" />
                  micayu.ai Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {/* Messages Area */}
                <div className="h-80 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-lg ${
                          message.isBot
                            ? "bg-slate-100 text-slate-900"
                            : "bg-primary text-white"
                        }`}
                      >
                        <div className="flex items-start space-x-2">
                          {message.isBot ? (
                            <Bot className="h-4 w-4 mt-0.5 text-primary" />
                          ) : (
                            <User className="h-4 w-4 mt-0.5" />
                          )}
                          <div className="text-sm whitespace-pre-line">
                            {message.content}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-slate-100 p-3 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <Bot className="h-4 w-4 text-primary" />
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="border-t p-4">
                  <div className="flex space-x-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask about our services..."
                      className="flex-1"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim() || isTyping}
                      size="sm"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}