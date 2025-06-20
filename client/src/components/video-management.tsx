import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Play, Edit, Trash2, Video as VideoIcon, X, Clock } from "lucide-react";
import { type Video } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import VideoUpload from "./video-upload";
import DifficultyIndicator from "./difficulty-indicator";
import { useLanguage } from "@/contexts/LanguageContext";

// Main Video Management Component
export default function VideoManagement() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  
  const { data: videos = [], isLoading } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest(`/api/videos/${id}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/videos"] });
      toast({
        title: "Video entfernt",
        description: "Das Video wurde aus der Kursbibliothek entfernt.",
      });
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "Das Video konnte nicht gelöscht werden.",
        variant: "destructive",
      });
    },
  });

  const handleDelete = (id: number, title: string) => {
    if (confirm(`Möchten Sie das Video "${title}" wirklich löschen?`)) {
      deleteMutation.mutate(id);
    }
  };

  // Group videos by module
  const videosByModule = videos.reduce((acc, video) => {
    const module = video.moduleNumber || "Ohne Modul";
    if (!acc[module]) acc[module] = [];
    acc[module].push(video);
    return acc;
  }, {} as Record<string, Video[]>);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Videos werden geladen...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Video Management</h2>
          <p className="text-gray-600 mt-1">
            Verwalten Sie die Videos für den Enterprise Architecture Kurs
          </p>
        </div>
        <VideoUpload />
      </div>
      
      <div className="grid gap-1 text-sm text-gray-500 bg-blue-50 p-4 rounded-lg">
        <p><strong>Gesamt:</strong> {videos.length} Videos</p>
        <p><strong>Module:</strong> {Object.keys(videosByModule).length}</p>
      </div>

      {videos.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <VideoIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Noch keine Videos hochgeladen
            </h3>
            <p className="text-gray-600 mb-6">
              Fügen Sie Videos für Ihren Enterprise Architecture Kurs hinzu
            </p>
            <VideoUpload />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(videosByModule)
            .sort(([a], [b]) => {
              if (a === "Ohne Modul") return 1;
              if (b === "Ohne Modul") return -1;
              return parseInt(a) - parseInt(b);
            })
            .map(([module, moduleVideos]) => (
            <div key={module}>
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <VideoIcon className="w-5 h-5" />
                {module === "Ohne Modul" ? "Ohne Modul" : `Modul ${module}`}
                <Badge variant="secondary">{moduleVideos.length} Videos</Badge>
              </h3>
              
              <div className="grid gap-4">
                {moduleVideos.map((video) => (
                  <Card key={video.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-gray-900 truncate">
                              {video.title}
                            </h4>
                            <div className="flex items-center gap-2">
                              {video.moduleNumber && (
                                <Badge variant="outline">
                                  Modul {video.moduleNumber}
                                </Badge>
                              )}
                              {(video as any).difficultyLevel && (
                                <DifficultyIndicator level={(video as any).difficultyLevel} size="sm" />
                              )}
                            </div>
                          </div>
                          
                          {video.description && (
                            <p className="text-gray-600 mb-3 line-clamp-2">
                              {video.description}
                            </p>
                          )}
                          
                          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              📁 {video.filename}
                            </span>
                            {video.duration && (
                              <span className="flex items-center gap-1">
                                ⏱️ {video.duration}
                              </span>
                            )}
                            {video.fileSize && (
                              <span className="flex items-center gap-1">
                                💾 {video.fileSize}
                              </span>
                            )}
                            {video.price && (
                              <span className="flex items-center gap-1 font-semibold text-green-600">
                                💰 €{video.price}
                              </span>
                            )}
                          </div>
                          
                          <p className="text-xs text-gray-400 mt-2">
                            Hochgeladen am {new Date(video.uploadedAt).toLocaleDateString('de-DE', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        
                        <div className="flex gap-2 ml-4">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-green-600 hover:bg-green-50"
                            onClick={() => setSelectedVideo(video)}
                          >
                            <Play className="w-4 h-4 mr-1" />
                            Abspielen
                          </Button>
                          
                          <Button variant="outline" size="sm" className="text-blue-600 hover:bg-blue-50">
                            <Edit className="w-4 h-4 mr-1" />
                            Bearbeiten
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="text-red-600 hover:bg-red-50"
                            onClick={() => handleDelete(video.id, video.title)}
                            disabled={deleteMutation.isPending}
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Löschen
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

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