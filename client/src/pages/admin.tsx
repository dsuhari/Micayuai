import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { LogOut, Mail, User, Building, MessageSquare, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import type { ContactSubmission } from "@shared/schema";

interface AdminUser {
  id: number;
  username: string;
}

export default function Admin() {
  const [, setLocation] = useLocation();
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("adminUser");
    if (storedUser) {
      setAdminUser(JSON.parse(storedUser));
    } else {
      setLocation("/login");
    }
  }, [setLocation]);

  const { data: submissions, isLoading } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/contact-submissions"],
    enabled: !!adminUser,
  });

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    setLocation("/");
  };

  if (!adminUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="text-slate-600">Welcome back, {adminUser.username}</p>
            </div>
            <Button onClick={handleLogout} variant="outline">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                Contact Submissions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8">
                  <p className="text-slate-600">Loading submissions...</p>
                </div>
              ) : submissions && Array.isArray(submissions) && submissions.length > 0 ? (
                <div className="space-y-4">
                  {submissions.map((submission: ContactSubmission) => (
                    <motion.div
                      key={submission.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <User className="h-4 w-4 mr-2 text-slate-400" />
                            <h3 className="font-medium text-slate-900">{submission.name}</h3>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 text-sm text-slate-600">
                            <div className="flex items-center">
                              <Mail className="h-4 w-4 mr-2 text-slate-400" />
                              {submission.email}
                            </div>
                            {submission.company && (
                              <div className="flex items-center">
                                <Building className="h-4 w-4 mr-2 text-slate-400" />
                                {submission.company}
                              </div>
                            )}
                          </div>

                          {submission.service && (
                            <div className="mb-3">
                              <Badge variant="secondary">
                                {submission.service === "enterprise-architecture-training" 
                                  ? "Enterprise Architecture Training"
                                  : submission.service === "data-ai-coaching"
                                  ? "Data & AI Coaching"
                                  : "Both Training & Coaching"
                                }
                              </Badge>
                            </div>
                          )}

                          <div className="mb-3">
                            <div className="flex items-start">
                              <MessageSquare className="h-4 w-4 mr-2 text-slate-400 mt-0.5" />
                              <p className="text-slate-700 text-sm">{submission.message}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center text-xs text-slate-500 mt-3 sm:mt-0 sm:ml-4">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(submission.submittedAt).toLocaleDateString('de-DE', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Mail className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600">No contact submissions yet.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}