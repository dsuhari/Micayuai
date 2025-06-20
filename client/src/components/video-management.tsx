import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Plus, Play, Edit, Trash2, Video as VideoIcon, Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertVideoSchema, type Video, type InsertVideo } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

// Video Upload Dialog Component
function VideoUploadDialog() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  
  const form = useForm<InsertVideo>({
    resolver: zodResolver(insertVideoSchema),
    defaultValues: {
      title: "",
      description: "",
      filename: "",
      fileSize: "",
      duration: "",
      moduleNumber: "",
    },
  });

  const uploadMutation = useMutation({
    mutationFn: async (data: InsertVideo) => {
      return await apiRequest("/api/videos", "POST", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/videos"] });
      toast({
        title: "Video erfolgreich hinzugefügt",
        description: "Das Video wurde zur Kursbibliothek hinzugefügt.",
      });
      form.reset();
      setOpen(false);
    },
    onError: () => {
      toast({
        title: "Fehler beim Hochladen",
        description: "Das Video konnte nicht hinzugefügt werden.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertVideo) => {
    uploadMutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="mb-6">
          <Plus className="w-4 h-4 mr-2" />
          Neues Video hinzufügen
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Video zur Kursbibliothek hinzufügen
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Video Titel *</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="z.B. Einführung in TOGAF Framework" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Beschreibung</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Kurze Beschreibung des Video-Inhalts..."
                      rows={3}
                      value={field.value || ""}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      name={field.name}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="filename"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dateiname *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="modul1-togaf-intro.mp4" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="moduleNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kursmodul</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Modul auswählen" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1">Modul 1: Grundlagen der Enterprise Architecture</SelectItem>
                        <SelectItem value="2">Modul 2: TOGAF Framework</SelectItem>
                        <SelectItem value="3">Modul 3: Business Architecture</SelectItem>
                        <SelectItem value="4">Modul 4: Informations- und Datenarchitektur</SelectItem>
                        <SelectItem value="5">Modul 5: Anwendungsarchitektur</SelectItem>
                        <SelectItem value="6">Modul 6: Technologiearchitektur</SelectItem>
                        <SelectItem value="7">Modul 7: Cloud-Native Architekturen</SelectItem>
                        <SelectItem value="8">Modul 8: Data Mesh und Event-Driven Architecture</SelectItem>
                        <SelectItem value="9">Modul 9: KI/ML Integration</SelectItem>
                        <SelectItem value="10">Modul 10: Governance und Compliance</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Videolänge</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="25:30 (mm:ss)" 
                        value={field.value || ""}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        name={field.name}
                        ref={field.ref}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="fileSize"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dateigröße</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="150 MB" 
                        value={field.value || ""}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        name={field.name}
                        ref={field.ref}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="flex gap-3 pt-4">
              <Button 
                type="submit" 
                className="flex-1" 
                disabled={uploadMutation.isPending}
              >
                {uploadMutation.isPending ? "Video wird hinzugefügt..." : "Video hinzufügen"}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setOpen(false)}
              >
                Abbrechen
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

// Main Video Management Component
export default function VideoManagement() {
  const { toast } = useToast();
  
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
        <VideoUploadDialog />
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
            <VideoUploadDialog />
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
                            {video.moduleNumber && (
                              <Badge variant="outline">
                                Modul {video.moduleNumber}
                              </Badge>
                            )}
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
                          <Button variant="outline" size="sm" className="text-green-600 hover:bg-green-50">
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
    </div>
  );
}