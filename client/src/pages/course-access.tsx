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



export default function CourseAccess() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<any>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const { toast } = useToast();

  // Load videos from admin uploads
  const { data: videos = [], isLoading: videosLoading } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
    enabled: isLoggedIn,
  });

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem("testUser");
    const hasAccess = localStorage.getItem("hasTestAccess");
    
    if (savedUser && hasAccess && savedUser !== "undefined") {
      try {
        setUser(JSON.parse(savedUser));
        setIsLoggedIn(true);
      } catch (error) {
        console.error("Error parsing saved user data:", error);
        // Clear invalid data
        localStorage.removeItem("testUser");
        localStorage.removeItem("hasTestAccess");
      }
    }
  }, []);

  const loginMutation = useMutation({
    mutationFn: async (credentials: { username: string; password: string }) => {
      return await apiRequest("/api/test/login", "POST", credentials);
    },
    onSuccess: (data: any) => {
      toast({
        title: "Login Erfolgreich",
        description: "Willkommen zum Enterprise Architecture Kurs!",
      });
      setUser(data.user);
      setIsLoggedIn(true);
      localStorage.setItem("testUser", JSON.stringify(data.user));
      localStorage.setItem("hasTestAccess", "true");
    },
    onError: (error: Error) => {
      toast({
        title: "Login Fehlgeschlagen",
        description: error.message || "Ungültige Anmeldedaten",
        variant: "destructive",
      });
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      toast({
        title: "Fehlende Daten",
        description: "Bitte geben Sie Benutzername und Passwort ein",
        variant: "destructive",
      });
      return;
    }
    loginMutation.mutate({ username, password });
  };

  const handleLogout = () => {
    localStorage.removeItem("testUser");
    localStorage.removeItem("hasTestAccess");
    setUser(null);
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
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
                  <Label htmlFor="username">Benutzername</Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Benutzername eingeben"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loginMutation.isPending}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Passwort</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Passwort eingeben"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loginMutation.isPending}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={loginMutation.isPending}
                >
                  {loginMutation.isPending ? "Anmelden..." : "Anmelden"}
                </Button>
              </form>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-700">
                <h4 className="font-semibold mb-2">Test-Anmeldedaten:</h4>
                <p><strong>Benutzername:</strong> test</p>
                <p><strong>Passwort:</strong> test</p>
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
                <h1 className="text-xl font-bold text-gray-900">Enterprise Architecture Kurs</h1>
                <p className="text-sm text-gray-600">Dennis Suhari - micayu.ai</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Willkommen, {user?.username}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Abmelden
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
              Einführung in Enterprise Architektur
            </h2>
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">{videos.length}</div>
                  <div className="text-sm text-gray-600">Videos verfügbar</div>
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
                  <div className="text-sm text-gray-600">Gesamtdauer</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">89€</div>
                  <div className="text-sm text-gray-600">Kurswert</div>
                </div>
              </div>
            </div>
          </div>

          {/* Course Videos */}
          <div className="grid gap-4">
            {videosLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-2 text-gray-600">Videos werden geladen...</p>
              </div>
            ) : videos.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <FileVideo className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Noch keine Videos verfügbar
                  </h3>
                  <p className="text-gray-600">
                    Der Administrator hat noch keine Kursvideos hochgeladen. 
                    Bitte prüfen Sie später erneut.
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
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {video.title}
                            </h3>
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
                                <span>Größe: {video.fileSize}</span>
                              )}
                              <span>Hochgeladen: {new Date(video.uploadedAt).toLocaleDateString('de-DE')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button 
                            size="sm"
                            onClick={() => setSelectedVideo(video)}
                          >
                            <Play className="w-4 h-4 mr-2" />
                            Abspielen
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
                <CardTitle>Über diesen Kurs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Lernen Sie die Grundlagen und modernen Ansätze der Enterprise Architecture 
                  von Dennis Suhari, einem erfahrenen IT-Architekten mit über 17 Jahren Erfahrung.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Traditionelle EA-Frameworks (TOGAF, Zachman)</li>
                  <li>• Moderne Cloud-native Architekturen</li>
                  <li>• Event-driven Systems und Kafka</li>
                  <li>• Data Mesh und Analytics-Plattformen</li>
                  <li>• AI-Integration in Enterprise Architecture</li>
                  <li>• Praxisnahe Banking-Fallstudien</li>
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