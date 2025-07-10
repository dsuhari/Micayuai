import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { insertContactSubmissionSchema, type InsertContactSubmission } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import PayPalButton from "./PayPalButton";
import TestLogin from "./test-login";
import { CheckCircle, Euro, Users, Calendar, BookOpen, TestTube } from "lucide-react";

export default function CoursePayment() {
  const { toast } = useToast();
  const [step, setStep] = useState<"form" | "payment" | "success">("form");
  const [registrationData, setRegistrationData] = useState<InsertContactSubmission | null>(null);

  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      company: null,
      service: "course-enrollment",
      message: "",
    },
  });

  const registrationMutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      return await apiRequest("/api/contact", "POST", data);
    },
    onSuccess: (data) => {
      setRegistrationData(form.getValues());
      setStep("payment");
      toast({
        title: "Registration successful!",
        description: "Please complete the payment via PayPal.",
      });
    },
    onError: (error: any) => {
      console.error("Registration error:", error);
      toast({
        title: "Registration error",
        description: error.message || "Registration could not be sent. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactSubmission) => {
    const courseRegistrationData = {
      ...data,
      service: "course-enrollment",
      message: `Course Enrollment: Introduction to Enterprise Architecture

Course: Introduction to Enterprise Architecture (89 EUR)
Background: ${data.message || "No additional information provided"}

Registration submitted via website form with PayPal payment.`
    };
    registrationMutation.mutate(courseRegistrationData);
  };

  const handlePaymentSuccess = async (orderID: string) => {
    if (!registrationData) return;
    
    try {
      // Complete payment processing and create customer record
      await apiRequest("/api/payment/complete", "POST", {
        email: registrationData.email,
        name: registrationData.name,
        company: registrationData.company,
        orderID
      });
      
      setStep("success");
      toast({
        title: "Payment successful!",
        description: "Your course enrollment is complete. You will receive further information via email soon.",
      });
    } catch (error) {
      console.error("Payment completion error:", error);
      toast({
        title: "Completion error",
        description: "Payment was processed, but there was an issue with completion. Please contact us.",
        variant: "destructive",
      });
    }
  };

  if (step === "success") {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20" id="course-payment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-green-800">Registration successful!</CardTitle>
              <CardDescription className="text-lg">
                Thank you for enrolling in the Enterprise Architecture course
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-gray-600">
                Your payment was successfully processed. You will receive a confirmation email with course details shortly.
              </p>
              <div className="pt-4">
                <Button onClick={() => {
                  setStep("form");
                  form.reset();
                  setRegistrationData(null);
                }} variant="outline">
                  New Registration
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (step === "payment") {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20" id="course-payment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Complete Payment</CardTitle>
              <CardDescription>
                Introduction to Enterprise Architecture - 89 EUR
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Registration Details:</h3>
                <p><strong>Name:</strong> {registrationData?.name}</p>
                <p><strong>Email:</strong> {registrationData?.email}</p>
                {registrationData?.company && (
                  <p><strong>Company:</strong> {registrationData.company}</p>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Euro className="w-5 h-5" />
                    PayPal Payment (89,00 EUR)
                  </h3>
                  <div className="paypal-button-container">
                    <PayPalButton
                      amount="89.00"
                      currency="EUR"
                      intent="CAPTURE"
                      onSuccess={(orderID: string) => handlePaymentSuccess(orderID)}
                      onError={(error) => {
                        toast({
                          title: "Payment error",
                          description: "Payment could not be processed. Please try again.",
                          variant: "destructive",
                        });
                      }}
                      onCancel={() => {
                        toast({
                          title: "Payment cancelled",
                          description: "Payment was cancelled.",
                          variant: "destructive",
                        });
                      }}
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    Secure payment via PayPal
                  </p>
                </div>
                
                <div className="bg-amber-50 p-6 rounded-lg border border-amber-200">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-amber-800">
                    <TestTube className="w-5 h-5" />
                    Test Access (free)
                  </h3>
                  <TestLogin 
                    onSuccess={() => setStep("success")}
                  />
                </div>
              </div>

              <div className="pt-4 text-center">
                <Button 
                  onClick={() => setStep("form")} 
                  variant="outline"
                >
                  Back to Registration
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20" id="course-payment">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Course Enrollment: Introduction to Enterprise Architecture
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Register now for our comprehensive Enterprise Architecture course and pay securely via PayPal.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Course Details */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Course Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Euro className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-semibold">Course Price</p>
                    <p className="text-2xl font-bold text-green-600">89,00 EUR</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-semibold">Duration</p>
                    <p className="text-gray-600">Self-paced, lifetime access</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-semibold">Target Audience</p>
                    <p className="text-gray-600">IT Architects, Developers, Managers</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What You Will Learn</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Enterprise Architecture Fundamentals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Modern Data Architectures and Cloud Technologies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Event-driven Architecture Patterns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>AI Integration in Enterprise Architectures</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Practical Implementation Strategies</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Registration Form */}
          <Card>
            <CardHeader>
              <CardTitle>Register Now</CardTitle>
              <CardDescription>
                Fill out the form and pay securely via PayPal
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your full name" 
                            {...field} 
                            required
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address *</FormLabel>
                        <FormControl>
                          <Input 
                            type="email" 
                            placeholder="your.email@example.com" 
                            {...field} 
                            required
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company (optional)</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your company" 
                            {...field}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Information (optional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Your experience with Enterprise Architecture, special interests, etc."
                            rows={4}
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    disabled={registrationMutation.isPending}
                  >
                    {registrationMutation.isPending ? "Processing registration..." : "Continue to PayPal Payment"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}