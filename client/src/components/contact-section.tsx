import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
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
import { Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const { toast } = useToast();
  
  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Success!",
        description: data.message,
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactSubmission) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg mx-auto md:max-w-none md:grid md:grid-cols-2 md:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Ready to Build Your Team's Expertise?
            </h2>
            <div className="mt-3">
              <p className="text-lg text-slate-600">
                Let's discuss how our training and coaching programs can accelerate your organization's capabilities in enterprise architecture, data, and AI.
              </p>
            </div>
            <div className="mt-9 space-y-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Phone className="h-6 w-6 text-slate-400" />
                </div>
                <div className="ml-3 text-base text-slate-600">
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0">
                  <Mail className="h-6 w-6 text-slate-400" />
                </div>
                <div className="ml-3 text-base text-slate-600">
                  <p>dennis.suhari@datarcade.ai</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0">
                  <MapPin className="h-6 w-6 text-slate-400" />
                </div>
                <div className="ml-3 text-base text-slate-600">
                  <p>San Francisco, CA</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-12 sm:mt-16 md:mt-0"
          >
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-6">Request Training Information</h3>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      {...form.register("name")}
                      placeholder="Your full name"
                      className="mt-1"
                    />
                    {form.formState.errors.name && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.name.message}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      {...form.register("email")}
                      placeholder="your.email@company.com"
                      className="mt-1"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      {...form.register("company")}
                      placeholder="Your company name"
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="service">Service Interest</Label>
                    <Select onValueChange={(value) => form.setValue("service", value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="enterprise-architecture-training">Enterprise Architecture Training</SelectItem>
                        <SelectItem value="data-ai-coaching">Data & AI Coaching</SelectItem>
                        <SelectItem value="both-services">Both Training & Coaching</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Training Objectives</Label>
                    <Textarea
                      id="message"
                      {...form.register("message")}
                      placeholder="Tell us about your team's training needs and objectives..."
                      rows={4}
                      className="mt-1"
                    />
                    {form.formState.errors.message && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.message.message}
                      </p>
                    )}
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={contactMutation.isPending}
                    className="w-full bg-primary hover:bg-secondary"
                  >
                    {contactMutation.isPending ? "Sending..." : "Request Training Information"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
