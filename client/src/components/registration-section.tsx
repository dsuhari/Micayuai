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
        title: "Kursanmeldung eingegangen!",
        description: "Vielen Dank für Ihr Interesse. Wir werden Sie bald mit den Anmeldedetails kontaktieren.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Anmeldungsfehler",
        description: error.message || "Anmeldung konnte nicht versendet werden. Bitte versuchen Sie es erneut.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactSubmission) => {
    const registrationData = {
      ...data,
      service: "course-enrollment",
      message: `Kursanmeldung: Einführung in Enterprise Architektur

Kurs: Einführung in Enterprise Architektur (89 EUR)
Hintergrund: ${data.message || "Keine zusätzlichen Informationen angegeben"}

Anmeldung über Website-Formular eingereicht.`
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
            Course Registration
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg leading-8 text-slate-600"
          >
            Reserve your spot in "Einführung in Enterprise Architektur" and start your EA journey today
          </motion.p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
          {/* Course Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <UserPlus className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Einführung in Enterprise Architektur</CardTitle>
                    <CardDescription className="text-base">Comprehensive online course</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Euro className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-slate-900">Course Price:</span>
                  </div>
                  <span className="text-2xl font-bold text-primary">89 EUR</span>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-slate-900 flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-2" />
                    What's Included:
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {courseFeatures.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-medium text-blue-900">Next Steps</h5>
                      <p className="text-sm text-blue-700 mt-1">
                        After registration, you'll receive course access details and payment instructions within 24 hours.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Registration Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Register Now</CardTitle>
                <CardDescription>
                  Complete the form below to secure your enrollment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        {...form.register("name")}
                        placeholder="Your full name"
                        className="mt-1"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...form.register("email")}
                        placeholder="your.email@example.com"
                        className="mt-1"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="company">Company/Organization</Label>
                    <Input
                      id="company"
                      {...form.register("company")}
                      placeholder="Your company or organization (optional)"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Background & Goals</Label>
                    <Textarea
                      id="message"
                      {...form.register("message")}
                      placeholder="Tell us about your background in EA and what you hope to achieve with this course..."
                      className="mt-1 min-h-[120px]"
                    />
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={registrationMutation.isPending}
                    >
                      {registrationMutation.isPending ? "Submitting Registration..." : "Register for Course - 89 EUR"}
                    </Button>
                  </div>

                  <p className="text-xs text-slate-500 text-center">
                    By registering, you agree to receive course information and enrollment details via email.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}