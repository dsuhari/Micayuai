import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { LogIn, BookOpen, Play, Clock, CheckCircle, FileVideo, X } from "lucide-react";
import { motion } from "framer-motion";
import { type Video } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";
import DifficultyIndicator from "@/components/difficulty-indicator";



export default function CourseAccess() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [user, setUser] = useState<any>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const { toast } = useToast();
  const { t } = useLanguage();

  // Load videos accessible to the logged-in customer
  const { data: videos = [], isLoading: videosLoading } = useQuery<Video[]>({
    queryKey: ["/api/videos/customer", user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      console.log("Fetching videos for user:", user.email);
      const response = await fetch(`/api/videos/customer/${encodeURIComponent(user.email)}`);
      if (!response.ok) throw new Error('Failed to fetch accessible videos');
      const data = await response.json();
      console.log("Fetched videos:", data);
      return data;
    },
    enabled: isLoggedIn && !!user?.email,
  });

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem("customerUser");
    const hasAccess = localStorage.getItem("hasCustomerAccess");
    
    if (savedUser && hasAccess && savedUser !== "undefined") {
      try {
        setUser(JSON.parse(savedUser));
        setIsLoggedIn(true);
      } catch (error) {
        console.error("Error parsing saved user data:", error);
        // Clear invalid data
        localStorage.removeItem("customerUser");
        localStorage.removeItem("hasCustomerAccess");
      }
    }
  }, []);

  const loginMutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest("/api/customer/login", "POST", { email });
    },
    onSuccess: (data: any) => {
      toast({
        title: t('login.success'),
        description: `${t('login.welcome')} ${data.user.name}! ${t('login.access_count')} ${data.purchaseCount} ${t('login.videos')}.`,
      });
      setUser(data.user);
      setIsLoggedIn(true);
      localStorage.setItem("customerUser", JSON.stringify(data.user));
      localStorage.setItem("hasCustomerAccess", "true");
    },
    onError: (error: Error) => {
      toast({
        title: t('login.failed'),
        description: error.message || t('login.error_desc'),
        variant: "destructive",
      });
    },
  });

  const testLoginMutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest("/api/test/login", "POST", { email });
    },
    onSuccess: (data: any) => {
      console.log("Test login successful, user data:", data);
      toast({
        title: "Test Login Erfolgreich",
        description: "Willkommen zum Enterprise Architecture Kurs!",
      });
      setUser(data.user);
      setIsLoggedIn(true);
      localStorage.setItem("customerUser", JSON.stringify(data.user));
      localStorage.setItem("hasCustomerAccess", "true");
    },
    onError: (error: Error) => {
      toast({
        title: "Test Login Fehlgeschlagen",
        description: error.message || "Test-Login nicht verfügbar",
        variant: "destructive",
      });
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Fehlende Daten",
        description: "Bitte geben Sie Ihre E-Mail-Adresse ein",
        variant: "destructive",
      });
      return;
    }
    loginMutation.mutate(email);
  };

  const handleTestLogin = () => {
    testLoginMutation.mutate("test@test.com");
  };

  const handleLogout = () => {
    localStorage.removeItem("customerUser");
    localStorage.removeItem("hasCustomerAccess");
    setUser(null);
    setIsLoggedIn(false);
    setEmail("");
    toast({
      title: "Abgemeldet",
      description: "Sie wurden erfolgreich abgemeldet",
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <BookOpen className="w-8 h-8 text-blue-600" />
                Kurs-Zugang
              </CardTitle>
              <CardDescription>
                Melden Sie sich an, um auf den Enterprise Architecture Kurs zuzugreifen
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-Mail-Adresse</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Ihre E-Mail-Adresse eingeben"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loginMutation.isPending}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={loginMutation.isPending}
                >
                  {loginMutation.isPending ? "Anmelden..." : "Mit E-Mail anmelden"}
                </Button>
              </form>
              
              <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <h4 className="font-semibold mb-2 text-amber-800">Test-Zugang:</h4>
                <p className="text-sm text-amber-700 mb-3">
                  Für Testzwecke können Sie sich mit der Test-E-Mail anmelden
                </p>
                <Button
                  onClick={handleTestLogin}
                  variant="outline"
                  className="w-full"
                  disabled={testLoginMutation.isPending}
                >
                  {testLoginMutation.isPending ? "Test-Login..." : "Test-Login (test@test.com)"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">{t('course.title')}</h1>
                <p className="text-sm text-gray-600">Dennis Suhari - micayu.ai</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{t('course.welcome')}, {user?.name || user?.email}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                {t('course.logout')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('course.intro_title')}
            </h2>
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">{videos.length}</div>
                  <div className="text-sm text-gray-600">{t('course.videos_available')}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {videos.reduce((total, video) => {
                      if (video.duration) {
                        const match = video.duration.match(/(\d+)/);
                        return total + (match ? parseInt(match[1]) : 0);
                      }
                      return total;
                    }, 0)} min
                  </div>
                  <div className="text-sm text-gray-600">{t('course.total_duration')}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    €{videos.reduce((total, video) => total + parseFloat(video.price || "0"), 0).toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600">{t('course.purchased_content')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Course Videos */}
          <div className="grid gap-4">
            {videosLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-2 text-gray-600">{t('course.loading_videos')}</p>
              </div>
            ) : videos.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <FileVideo className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {t('course.no_videos')}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {t('course.no_videos_desc')}
                  </p>
                  <p className="text-sm text-gray-500">
                    {t('course.contact_us')}
                  </p>
                </CardContent>
              </Card>
            ) : (
              videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            {video.moduleNumber ? (
                              <span className="text-blue-600 font-semibold">{video.moduleNumber}</span>
                            ) : (
                              <FileVideo className="w-6 h-6 text-blue-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="text-lg font-semibold text-gray-900">
                                {video.title}
                              </h3>
                              {(video as any).difficultyLevel && (
                                <DifficultyIndicator level={(video as any).difficultyLevel} size="sm" />
                              )}
                            </div>
                            {video.description && (
                              <p className="text-gray-600 text-sm mb-2">
                                {video.description}
                              </p>
                            )}
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              {video.duration && (
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{video.duration}</span>
                                </div>
                              )}
                              {video.fileSize && (
                                <span>{t('course.file_size')}: {video.fileSize}</span>
                              )}
                              <span>{t('course.uploaded')}: {new Date(video.uploadedAt).toLocaleDateString(t('course.date_locale'))}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button 
                            size="sm"
                            onClick={() => setSelectedVideo(video)}
                          >
                            <Play className="w-4 h-4 mr-2" />
                            {t('course.play')}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>

          {/* Course Info */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>{t('course.about_title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  {t('course.about_desc')}
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• {t('course.about_item1')}</li>
                  <li>• {t('course.about_item2')}</li>
                  <li>• {t('course.about_item3')}</li>
                  <li>• {t('course.about_item4')}</li>
                  <li>• {t('course.about_item5')}</li>
                  <li>• {t('course.about_item6')}</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Ihr Fortschritt</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Abgeschlossen</span>
                    <span>0/{videos.length} Videos</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: "0%" }}></div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  {videos.length > 0 
                    ? "Beginnen Sie mit dem ersten Video, um Ihren Lernfortschritt zu starten."
                    : "Videos werden vom Administrator hochgeladen und erscheinen hier automatisch."
                  }
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{selectedVideo.title}</h3>
                {selectedVideo.description && (
                  <p className="text-sm text-gray-600 mt-1">{selectedVideo.description}</p>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedVideo(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-4">
              <video
                controls
                className="w-full h-auto max-h-[60vh] bg-black rounded"
                autoPlay
              >
                <source src={`/uploads/videos/${selectedVideo.filename}`} type="video/mp4" />
                <source src={`/uploads/videos/${selectedVideo.filename}`} type="video/webm" />
                <source src={`/uploads/videos/${selectedVideo.filename}`} type="video/ogg" />
                Ihr Browser unterstützt das Video-Element nicht.
              </video>
              {selectedVideo.duration && (
                <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Dauer: {selectedVideo.duration}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}