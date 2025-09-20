import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertContactSubmissionSchema } from "@shared/schema";
import type { InsertContactSubmission } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { UserPlus, CheckCircle, Clock, Euro } from "lucide-react";

export default function RegistrationSection() {
  const { toast } = useToast();
  
  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: "course-enrollment",
      message: "",
    },
  });

  const registrationMutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      return await apiRequest("/api/contact", "POST", data);
    },
    onSuccess: (data) => {
      toast({
        title: "Course registration received!",
        description: "Thank you for your interest. We will contact you soon with enrollment details.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Registration error",
        description: error.message || "Registration could not be sent. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactSubmission) => {
    const registrationData = {
      ...data,
      service: "course-enrollment",
      message: `Course Enrollment: Introduction to Enterprise Architecture

Course: Introduction to Enterprise Architecture (89 EUR)
Background: ${data.message || "No additional information provided"}

Registration submitted via website form.`
    };
    registrationMutation.mutate(registrationData);
  };

  const courseFeatures = [
    "8+ hours of comprehensive content",
    "Self-paced online learning",
    "Certificate of completion",
    "Lifetime access to materials",
    "German language instruction",
    "Practical exercises included"
  ];

  return (
    <section id="registration" className="py-24 bg-gradient-to-br from-primary/5 to-secondary/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Enterprise Architecture Course
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg leading-8 text-slate-600"
          >
            Our comprehensive Enterprise Architecture course is currently in development
          </motion.p>
        </div>

        <div className="mt-16 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl w-full"
          >
            <Card>
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                  <Clock className="w-8 h-8 text-amber-600" />
                </div>
                <CardTitle className="text-2xl">Coming Soon</CardTitle>
                <CardDescription className="text-lg">
                  Enterprise Architecture course in development
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-slate-900">What to Expect:</h3>
                  <ul className="space-y-2 text-slate-600">
                    <li>• Comprehensive EA fundamentals and modern practices</li>
                    <li>• Cloud architecture and data integration strategies</li>
                    <li>• AI implementation in enterprise systems</li>
                    <li>• Practical case studies and real-world examples</li>
                    <li>• Self-paced learning with lifetime access</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-sm text-amber-700">
                    We're currently developing this comprehensive course and will announce the launch date soon. Stay tuned for updates!
                  </p>
                </div>
                
                <Button variant="outline" disabled size="lg" className="w-full">
                  Course Coming Soon
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}