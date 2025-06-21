import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { BookOpen, Plus, Edit, Trash2, GripVertical, Save, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import DifficultyIndicator from "./difficulty-indicator";
import { z } from "zod";

// Module schema for form validation
const moduleSchema = z.object({
  moduleNumber: z.string().min(1, "Modulnummer ist erforderlich"),
  title: z.string().min(1, "Titel ist erforderlich"),
  description: z.string().min(1, "Beschreibung ist erforderlich"),
  difficultyLevel: z.number().min(1).max(5),
  orderIndex: z.number().min(0),
  isActive: z.boolean().default(true),
});

type ModuleFormData = z.infer<typeof moduleSchema>;

interface Module {
  id: number;
  moduleNumber: string;
  title: string;
  description: string;
  difficultyLevel: number;
  orderIndex: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Default modules for the course
const defaultModules: Omit<ModuleFormData, 'id'>[] = [
  {
    moduleNumber: "1",
    title: "EA Fundamentals & TOGAF Framework",
    description: "Grundlagen der Enterprise Architecture und Einführung in das TOGAF Framework mit praktischen Beispielen",
    difficultyLevel: 1,
    orderIndex: 0,
    isActive: true,
  },
  {
    moduleNumber: "2", 
    title: "Architecture Development Method (ADM)",
    description: "Detaillierte Betrachtung der TOGAF ADM Phasen und deren praktische Anwendung im Micayu GmbH Kontext",
    difficultyLevel: 2,
    orderIndex: 1,
    isActive: true,
  },
  {
    moduleNumber: "3",
    title: "Business Applications & Analytics Strategy",
    description: "Entwicklung einer umfassenden Anwendungslandschaft und Analytics-Strategie für moderne Unternehmen",
    difficultyLevel: 3,
    orderIndex: 2,
    isActive: true,
  },
  {
    moduleNumber: "4",
    title: "AI Integration & Machine Learning Strategy",
    description: "Integration von KI-Technologien und Machine Learning in die Unternehmensarchitektur",
    difficultyLevel: 4,
    orderIndex: 3,
    isActive: true,
  },
  {
    moduleNumber: "5",
    title: "Cloud Infrastructure Architecture",
    description: "Design und Implementierung von Cloud-nativen Architekturen und Infrastructure as Code",
    difficultyLevel: 4,
    orderIndex: 4,
    isActive: true,
  },
  {
    moduleNumber: "6",
    title: "Transformation Programme Management",
    description: "Führung und Management von Enterprise Architecture Transformationsprogrammen",
    difficultyLevel: 5,
    orderIndex: 5,
    isActive: true,
  },
];

// Add/Edit Module Dialog
function ModuleDialog({ module, onSuccess }: { module?: Module; onSuccess: () => void }) {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const form = useForm<ModuleFormData>({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      moduleNumber: "",
      title: "",
      description: "",
      difficultyLevel: 1,
      orderIndex: 0,
      isActive: true,
    },
  });

  // Reset form when dialog opens with module data
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen && module) {
      form.reset({
        moduleNumber: module.moduleNumber,
        title: module.title,
        description: module.description,
        difficultyLevel: module.difficultyLevel,
        orderIndex: module.orderIndex,
        isActive: module.isActive,
      });
    } else if (isOpen && !module) {
      form.reset({
        moduleNumber: "",
        title: "",
        description: "",
        difficultyLevel: 1,
        orderIndex: 0,
        isActive: true,
      });
    }
  };

  const saveMutation = useMutation({
    mutationFn: async (data: ModuleFormData) => {
      const url = module ? `/api/modules/${module.id}` : "/api/modules";
      const method = module ? "PUT" : "POST";
      return await apiRequest(url, method, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/modules"] });
      toast({
        title: module ? "Modul aktualisiert" : "Modul erstellt",
        description: module ? "Das Modul wurde erfolgreich aktualisiert." : "Das neue Modul wurde erstellt.",
      });
      handleOpenChange(false);
      onSuccess();
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "Das Modul konnte nicht gespeichert werden.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ModuleFormData) => {
    saveMutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {module ? (
          <Button variant="ghost" size="sm">
            <Edit className="w-4 h-4" />
          </Button>
        ) : (
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Neues Modul
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {module ? "Modul bearbeiten" : "Neues Modul erstellen"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="moduleNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Modulnummer</FormLabel>
                    <FormControl>
                      <Input placeholder="z.B. 1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="orderIndex"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reihenfolge</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="0" 
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Titel</FormLabel>
                  <FormControl>
                    <Input placeholder="Modultitel" {...field} />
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
                      placeholder="Detaillierte Beschreibung des Moduls..."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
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
                  <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString()}>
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

            <div className="flex gap-3 pt-4">
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending ? "Speichern..." : "Speichern"}
              </Button>
              <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
                Abbrechen
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default function ModuleManagement() {
  const { toast } = useToast();
  const { t } = useLanguage();

  const { data: modules = [], isLoading } = useQuery<Module[]>({
    queryKey: ["/api/modules"],
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest(`/api/modules/${id}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/modules"] });
      toast({
        title: "Modul gelöscht",
        description: "Das Modul wurde erfolgreich entfernt.",
      });
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "Das Modul konnte nicht gelöscht werden.",
        variant: "destructive",
      });
    },
  });

  const initializeModulesMutation = useMutation({
    mutationFn: async () => {
      const requests = defaultModules.map(module =>
        apiRequest("/api/modules", "POST", module)
      );
      return await Promise.all(requests);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/modules"] });
      toast({
        title: "Module initialisiert",
        description: "Standard-Module wurden erfolgreich erstellt.",
      });
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "Module konnten nicht initialisiert werden.",
        variant: "destructive",
      });
    },
  });

  const handleDelete = (id: number, title: string) => {
    if (confirm(`Möchten Sie das Modul "${title}" wirklich löschen?`)) {
      deleteMutation.mutate(id);
    }
  };

  const sortedModules = modules.sort((a, b) => a.orderIndex - b.orderIndex);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Module werden geladen...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Modul Management</h2>
          <p className="text-gray-600 mt-1">
            Verwalten Sie die Kursmodule und deren Reihenfolge
          </p>
        </div>
        <div className="flex gap-2">
          {modules.length === 0 && (
            <Button 
              variant="outline" 
              onClick={() => initializeModulesMutation.mutate()}
              disabled={initializeModulesMutation.isPending}
            >
              Standard-Module laden
            </Button>
          )}
          <ModuleDialog onSuccess={() => {}} />
        </div>
      </div>

      <div className="grid gap-1 text-sm text-gray-500 bg-blue-50 p-4 rounded-lg">
        <p><strong>Gesamt:</strong> {modules.length} Module</p>
        <p><strong>Aktiv:</strong> {modules.filter(m => m.isActive).length} Module</p>
      </div>

      {modules.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Noch keine Module erstellt
            </h3>
            <p className="text-gray-600 mb-6">
              Erstellen Sie Module für Ihren Enterprise Architecture Kurs
            </p>
            <div className="flex gap-2 justify-center">
              <Button 
                variant="outline" 
                onClick={() => initializeModulesMutation.mutate()}
                disabled={initializeModulesMutation.isPending}
              >
                Standard-Module laden
              </Button>
              <ModuleDialog onSuccess={() => {}} />
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {sortedModules.map((module, index) => (
            <Card key={module.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex items-center gap-2">
                      <GripVertical className="w-5 h-5 text-gray-400" />
                      <Badge variant="outline">
                        Modul {module.moduleNumber}
                      </Badge>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">
                          {module.title}
                        </h3>
                        <DifficultyIndicator level={module.difficultyLevel} size="sm" />
                        {!module.isActive && (
                          <Badge variant="secondary">Inaktiv</Badge>
                        )}
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-3">
                        {module.description}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Reihenfolge: {module.orderIndex}</span>
                        <span>Erstellt: {new Date(module.createdAt).toLocaleDateString('de-DE')}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <ModuleDialog module={module} onSuccess={() => {}} />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(module.id, module.title)}
                      disabled={deleteMutation.isPending}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}