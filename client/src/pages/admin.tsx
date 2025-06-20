import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { LogOut, Mail, User, Building, MessageSquare, Calendar, Video as VideoIcon, Users, Play, X, Clock, ShoppingCart, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { type ContactSubmission, type Video } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/language-switcher";
import VideoManagement from "@/components/video-management";
import UserManagement from "@/components/user-management";
import PurchaseManagement from "@/components/purchase-management";
import ModuleManagement from "@/components/module-management";

interface AdminUser {
  id: number;
  username: string;
}

export default function Admin() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("adminUser");
    if (storedUser && storedUser !== "undefined") {
      try {
        setAdminUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing admin user data:", error);
        localStorage.removeItem("adminUser");
        setLocation("/login");
      }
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
              <h1 className="text-2xl font-bold text-slate-900">{t('admin.dashboard')}</h1>
              <p className="text-slate-600">{t('admin.welcome')}, {adminUser.username}</p>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <Button onClick={handleLogout} variant="outline">
                <LogOut className="h-4 w-4 mr-2" />
                {t('admin.logout')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Tabs defaultValue="submissions" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="submissions" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {t('admin.contact_requests')}
              </TabsTrigger>
              <TabsTrigger value="modules" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Module
              </TabsTrigger>
              <TabsTrigger value="videos" className="flex items-center gap-2">
                <VideoIcon className="h-4 w-4" />
                {t('admin.video_management')}
              </TabsTrigger>
              <TabsTrigger value="users" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                {t('admin.user_management')}
              </TabsTrigger>
              <TabsTrigger value="purchases" className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                {t('admin.sales')}
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="modules" className="mt-6">
              <ModuleManagement />
            </TabsContent>

            <TabsContent value="submissions" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="h-5 w-5 mr-2" />
                    Kontaktanfragen Verwaltung
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-8">
                      <p className="text-slate-600">Anfragen werden geladen...</p>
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

                              <div className="flex items-center mb-2">
                                <Mail className="h-4 w-4 mr-2 text-slate-400" />
                                <p className="text-sm text-slate-600">{submission.email}</p>
                              </div>

                              {submission.company && (
                                <div className="flex items-center mb-2">
                                  <Building className="h-4 w-4 mr-2 text-slate-400" />
                                  <p className="text-sm text-slate-600">{submission.company}</p>
                                </div>
                              )}

                              {submission.service && (
                                <div className="mb-3">
                                  <Badge variant="secondary">
                                    {submission.service === "data-ai-coaching" 
                                      ? "Data & AI Coaching"
                                      : submission.service === "course-enrollment"
                                      ? "Kurs Anmeldung"
                                      : "Allgemeine Anfrage"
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
                      <p className="text-slate-600">Noch keine Kontaktanfragen eingegangen.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="users" className="mt-6">
              <UserManagement />
            </TabsContent>
            
            <TabsContent value="videos" className="mt-6">
              <VideoManagement />
            </TabsContent>
            
            <TabsContent value="purchases" className="mt-6">
              <PurchaseManagement />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}