import { useState, useRef, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Plus, Upload, X, Video, FileVideo, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertVideoSchema, type InsertVideo } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import DifficultyIndicator from "./difficulty-indicator";
import { z } from "zod";

const uploadSchema = z.object({
  title: z.string().min(1, "Titel ist erforderlich"),
  description: z.string().optional(),
  moduleNumber: z.string().optional(),
  price: z.string().optional(),
  difficultyLevel: z.number().min(1).max(5).optional(),
});

type UploadFormData = z.infer<typeof uploadSchema>;

interface VideoUploadProps {
  onSuccess?: () => void;
}

export default function VideoUpload({ onSuccess }: VideoUploadProps) {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<UploadFormData>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      title: "",
      description: "",
      moduleNumber: "",
      price: "",
      difficultyLevel: 1,
    },
  });

  const uploadMutation = useMutation({
    mutationFn: async (data: { file: File; formData: UploadFormData }) => {
      return new Promise((resolve, reject) => {
        const formData = new FormData();
        formData.append('video', data.file);
        formData.append('title', data.formData.title);
        if (data.formData.description) formData.append('description', data.formData.description);
        if (data.formData.moduleNumber) formData.append('moduleNumber', data.formData.moduleNumber);
        if (data.formData.price) formData.append('price', data.formData.price);

        const xhr = new XMLHttpRequest();

        // Track upload progress
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) {
            const percentComplete = Math.round((e.loaded / e.total) * 100);
            setUploadProgress(percentComplete);
          }
        });

        // Handle successful upload
        xhr.addEventListener('load', () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              const response = JSON.parse(xhr.responseText);
              setUploadProgress(100);
              resolve(response);
            } catch (e) {
              reject(new Error('Ungültige Server-Antwort'));
            }
          } else {
            try {
              const errorData = JSON.parse(xhr.responseText);
              reject(new Error(errorData.message || 'Upload fehlgeschlagen'));
            } catch (e) {
              reject(new Error(`Upload fehlgeschlagen (Status: ${xhr.status})`));
            }
          }
        });

        // Handle network errors
        xhr.addEventListener('error', () => {
          reject(new Error('Netzwerkfehler beim Upload'));
        });

        // Handle timeout
        xhr.addEventListener('timeout', () => {
          reject(new Error('Upload-Timeout: Bitte versuchen Sie es erneut oder wählen Sie eine kleinere Datei'));
        });

        // Handle abort
        xhr.addEventListener('abort', () => {
          reject(new Error('Upload abgebrochen'));
        });

        // Set timeout to 20 minutes (matching server timeout)
        xhr.timeout = 20 * 60 * 1000;

        // Open and send request
        xhr.open('POST', '/api/videos/upload');
        xhr.send(formData);
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/videos"] });
      toast({
        title: "Video erfolgreich hochgeladen",
        description: "Das Video wurde zur Kursbibliothek hinzugefügt.",
      });
      
      // Reset form and state
      form.reset();
      setSelectedFile(null);
      setUploadProgress(0);
      setOpen(false);
      
      if (onSuccess) onSuccess();
    },
    onError: (error: Error) => {
      setUploadProgress(0);
      toast({
        title: "Upload fehlgeschlagen",
        description: error.message || "Das Video konnte nicht hochgeladen werden.",
        variant: "destructive",
      });
    },
  });

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('video/')) {
        setSelectedFile(file);
        if (!form.getValues('title')) {
          form.setValue('title', file.name.replace(/\.[^/.]+$/, ""));
        }
      } else {
        toast({
          title: "Ungültiger Dateityp",
          description: "Bitte wählen Sie eine Video-Datei aus.",
          variant: "destructive",
        });
      }
    }
  }, [form, toast]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      if (!form.getValues('title')) {
        form.setValue('title', file.name.replace(/\.[^/.]+$/, ""));
      }
    }
  };

  const onSubmit = (data: UploadFormData) => {
    if (!selectedFile) {
      toast({
        title: "Keine Datei ausgewählt",
        description: "Bitte wählen Sie eine Video-Datei aus.",
        variant: "destructive",
      });
      return;
    }

    uploadMutation.mutate({ file: selectedFile, formData: data });
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const resetUpload = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="mb-6">
          <Plus className="w-4 h-4 mr-2" />
          Video hochladen
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Video vom Gerät hochladen
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* File Upload Area */}
            <div className="space-y-4">
              <label className="text-sm font-medium">Video-Datei *</label>
              
              {!selectedFile ? (
                <div
                  className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Video className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Video hierher ziehen oder klicken zum Auswählen
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Unterstützt: MP4, MOV, AVI, WMV (max. 500 MB)
                  </p>
                  <Button type="button" variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Datei auswählen
                  </Button>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              ) : (
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileVideo className="w-8 h-8 text-blue-600" />
                        <div>
                          <p className="font-medium text-gray-900">{selectedFile.name}</p>
                          <p className="text-sm text-gray-500">
                            {formatFileSize(selectedFile.size)}
                          </p>
                        </div>
                      </div>
                      
                      {uploadProgress === 0 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={resetUpload}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                      
                      {uploadProgress === 100 && (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      )}
                    </div>
                    
                    {uploadProgress > 0 && uploadProgress < 100 && (
                      <div className="mt-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-600">Upload läuft...</span>
                          <span className="text-sm text-gray-600">{uploadProgress}%</span>
                        </div>
                        <Progress value={uploadProgress} className="h-2" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Video Metadata Form */}
            <div className="grid gap-4">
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
              
              <FormField
                control={form.control}
                name="moduleNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kursmodul</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value || ""}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Modul auswählen" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1">Modul 1: EA Fundamentals & TOGAF Framework</SelectItem>
                        <SelectItem value="2">Modul 2: Architecture Development Method (ADM)</SelectItem>
                        <SelectItem value="3">Modul 3: Business Applications & Analytics Strategy</SelectItem>
                        <SelectItem value="4">Modul 4: AI Integration & Machine Learning Strategy</SelectItem>
                        <SelectItem value="5">Modul 5: Cloud Infrastructure Architecture</SelectItem>
                        <SelectItem value="6">Modul 6: Transformation Programme Management</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="difficultyLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Schwierigkeitsgrad</FormLabel>
                    <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString() || "1"}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Schwierigkeitsgrad auswählen" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1">Level 1 - Anfänger</SelectItem>
                        <SelectItem value="2">Level 2 - Grundlagen</SelectItem>
                        <SelectItem value="3">Level 3 - Fortgeschritten</SelectItem>
                        <SelectItem value="4">Level 4 - Experte</SelectItem>
                        <SelectItem value="5">Level 5 - Spezialist</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preis (EUR)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="z.B. 29.99" 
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
            
            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button 
                type="submit" 
                className="flex-1" 
                disabled={uploadMutation.isPending || !selectedFile || uploadProgress > 0}
              >
                {uploadMutation.isPending ? "Video wird hochgeladen..." : "Video hochladen"}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setOpen(false)}
                disabled={uploadMutation.isPending}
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