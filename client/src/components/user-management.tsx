import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Users, UserPlus, Edit, UserX, Building, Mail, Calendar, Search, Video as VideoIcon, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertRegisteredUserSchema, type RegisteredUser, type InsertRegisteredUser, type Customer, type Purchase, type Video } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

// User Dialog Component (for both Add and Edit)
function UserDialog({ user, onSuccess }: { user?: RegisteredUser; onSuccess: () => void }) {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  
  const form = useForm<InsertRegisteredUser>({
    resolver: zodResolver(insertRegisteredUserSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      company: "",
      source: "",
    },
  });

  // Reset form when dialog opens with user data
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen && user) {
      // Add small delay to ensure proper form reset
      setTimeout(() => {
        form.reset({
          email: user.email,
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          company: user.company || "",
          source: user.source || "",
        });
      }, 100);
    } else if (isOpen && !user) {
      form.reset({
        email: "",
        firstName: "",
        lastName: "",
        company: "",
        source: "",
      });
    }
  };

  const saveMutation = useMutation({
    mutationFn: async (data: InsertRegisteredUser) => {
      const url = user ? `/api/registered-users/${user.id}` : "/api/registered-users";
      const method = user ? "PUT" : "POST";
      return await apiRequest(url, method, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/registered-users"] });
      toast({
        title: user ? "Benutzer aktualisiert" : "Benutzer hinzugefügt",
        description: user ? "Der Benutzer wurde erfolgreich aktualisiert." : "Der neue Benutzer wurde erfolgreich registriert.",
      });
      handleOpenChange(false);
      onSuccess();
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: user ? "Der Benutzer konnte nicht aktualisiert werden." : "Der Benutzer konnte nicht hinzugefügt werden.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertRegisteredUser) => {
    saveMutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {user ? (
          <Button variant="outline" size="sm" className="text-blue-600 hover:bg-blue-50">
            <Edit className="w-4 h-4 mr-1" />
            Bearbeiten
          </Button>
        ) : (
          <Button className="mb-6">
            <UserPlus className="w-4 h-4 mr-2" />
            Benutzer hinzufügen
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {user ? <Edit className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            {user ? "Benutzer bearbeiten" : "Neuen Benutzer registrieren"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-Mail Adresse *</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="benutzer@example.com" 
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
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vorname</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Max" 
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
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nachname</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Mustermann" 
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
            
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Unternehmen</FormLabel>
                  <FormControl>
                    <Input placeholder="Unternehmen GmbH" value={field.value || ""} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="source"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Registrierungsquelle</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value || ""}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Quelle auswählen" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="course-enrollment">Kursanmeldung</SelectItem>
                      <SelectItem value="contact-form">Kontaktformular</SelectItem>
                      <SelectItem value="data-ai-coaching">Data & AI Coaching</SelectItem>
                      <SelectItem value="manual">Manuell hinzugefügt</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex gap-3 pt-4">
              <Button 
                type="submit" 
                className="flex-1" 
                disabled={saveMutation.isPending}
              >
                {saveMutation.isPending ? "Speichern..." : (user ? "Aktualisieren" : "Benutzer hinzufügen")}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => handleOpenChange(false)}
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

// Main User Management Component
export default function UserManagement() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState<RegisteredUser | null>(null);
  
  const { data: users = [], isLoading } = useQuery<RegisteredUser[]>({
    queryKey: ["/api/registered-users"],
  });

  const { data: customers = [] } = useQuery<Customer[]>({
    queryKey: ["/api/customers"],
  });

  const { data: purchases = [] } = useQuery<Purchase[]>({
    queryKey: ["/api/purchases"],
  });

  const { data: videos = [] } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
  });

  const deactivateMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest(`/api/registered-users/${id}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/registered-users"] });
      toast({
        title: "Benutzer deaktiviert",
        description: "Der Benutzer wurde erfolgreich deaktiviert.",
      });
    },
    onError: () => {
      toast({
        title: "Fehler",
        description: "Der Benutzer konnte nicht deaktiviert werden.",
        variant: "destructive",
      });
    },
  });

  const handleDeactivate = (id: number, email: string) => {
    if (confirm(`Möchten Sie den Benutzer "${email}" wirklich deaktivieren?`)) {
      deactivateMutation.mutate(id);
    }
  };

  // Filter users based on search term
  const filteredUsers = users.filter(user => 
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (user.firstName?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (user.lastName?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (user.company?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Group users by source
  const usersBySource = filteredUsers.reduce((acc, user) => {
    const source = user.source || "Unbekannt";
    if (!acc[source]) acc[source] = [];
    acc[source].push(user);
    return acc;
  }, {} as Record<string, RegisteredUser[]>);

  const getSourceLabel = (source: string) => {
    switch (source) {
      case "course-enrollment": return "Kursanmeldung";
      case "contact-form": return "Kontaktformular";
      case "data-ai-coaching": return "Data & AI Coaching";
      case "manual": return "Manuell hinzugefügt";
      default: return "Unbekannt";
    }
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case "course-enrollment": return "bg-blue-100 text-blue-800";
      case "contact-form": return "bg-green-100 text-green-800";
      case "data-ai-coaching": return "bg-purple-100 text-purple-800";
      case "manual": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  // Get purchased modules for a user
  const getUserPurchases = (userEmail: string) => {
    const customer = customers.find(c => c.email === userEmail);
    if (!customer) return [];
    
    const userPurchases = purchases.filter(p => p.customerId === customer.id);
    return userPurchases.map(purchase => {
      const video = videos.find(v => v.id === purchase.videoId);
      return {
        ...purchase,
        video,
        moduleNumber: video?.moduleNumber,
        videoTitle: video?.title,
      };
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Benutzer werden geladen...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Benutzerverwaltung</h2>
          <p className="text-gray-600 mt-1">
            Alle registrierten Benutzer und Kursinteressenten verwalten
          </p>
        </div>
        <UserDialog onSuccess={() => {}} />
      </div>
      
      {/* Search and Stats */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Benutzer suchen..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-4 text-sm text-gray-500">
          <span><strong>Gesamt:</strong> {users.length} Benutzer</span>
          <span><strong>Gefiltert:</strong> {filteredUsers.length}</span>
          <span><strong>Mit Käufen:</strong> {filteredUsers.filter(user => getUserPurchases(user.email).length > 0).length}</span>
        </div>
      </div>

      {filteredUsers.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm ? "Keine Benutzer gefunden" : "Noch keine Benutzer registriert"}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm 
                ? "Versuchen Sie einen anderen Suchbegriff"
                : "Benutzer werden automatisch über Anmeldungen hinzugefügt"
              }
            </p>
            {!searchTerm && <AddUserDialog />}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(usersBySource)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([source, sourceUsers]) => (
            <div key={source}>
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Users className="w-5 h-5" />
                {getSourceLabel(source)}
                <Badge variant="secondary">{sourceUsers.length} Benutzer</Badge>
              </h3>
              
              <div className="grid gap-4">
                {sourceUsers.map((user) => (
                  <Card 
                    key={user.id} 
                    className="hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-blue-200"
                    onClick={() => setSelectedUser(user)}
                  >
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-900">
                                {user.firstName && user.lastName 
                                  ? `${user.firstName} ${user.lastName}`
                                  : user.email
                                }
                              </h4>
                              {user.firstName && user.lastName && (
                                <p className="text-sm text-gray-600">{user.email}</p>
                              )}
                            </div>
                            <Badge className={getSourceColor(user.source || "")}>
                              {getSourceLabel(user.source || "")}
                            </Badge>
                          </div>
                          
                          <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4" />
                              <span>{user.email}</span>
                            </div>
                            
                            {user.company && (
                              <div className="flex items-center gap-2">
                                <Building className="w-4 h-4" />
                                <span>{user.company}</span>
                              </div>
                            )}
                            
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>
                                Registriert am {new Date(user.registeredAt).toLocaleDateString('de-DE', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </span>
                            </div>

                            {/* Purchased Modules */}
                            {(() => {
                              const userPurchases = getUserPurchases(user.email);
                              if (userPurchases.length > 0) {
                                const uniqueModules = Array.from(
                                  new Set(userPurchases.map(p => p.moduleNumber).filter(Boolean))
                                ).sort();
                                
                                return (
                                  <div className="flex items-start gap-2 mt-2">
                                    <VideoIcon className="w-4 h-4 mt-0.5 text-green-600" />
                                    <div>
                                      <span className="text-sm font-medium text-green-800">
                                        Gekaufte Module: 
                                      </span>
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {uniqueModules.map(moduleNumber => (
                                          <Badge key={moduleNumber} variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                                            Modul {moduleNumber}
                                          </Badge>
                                        ))}
                                      </div>
                                      <div className="text-xs text-green-600 mt-1">
                                        Gesamt: €{userPurchases.reduce((sum, p) => sum + parseFloat(p.purchasePrice || "0"), 0).toFixed(2)}
                                      </div>
                                    </div>
                                  </div>
                                );
                              }
                              return null;
                            })()}
                          </div>
                        </div>
                        
                        <div className="flex gap-2 ml-4">
                          <UserDialog user={user} onSuccess={() => {}} />
                          
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="text-red-600 hover:bg-red-50"
                            onClick={() => handleDeactivate(user.id, user.email)}
                            disabled={deactivateMutation.isPending}
                          >
                            <UserX className="w-4 h-4 mr-1" />
                            Deaktivieren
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

      {/* User Detail Dialog */}
      {selectedUser && (
        <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Benutzer Details: {selectedUser.firstName && selectedUser.lastName 
                  ? `${selectedUser.firstName} ${selectedUser.lastName}`
                  : selectedUser.email
                }
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Kontaktinformationen</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span>{selectedUser.email}</span>
                    </div>
                    {selectedUser.firstName && (
                      <div>
                        <strong>Name:</strong> {selectedUser.firstName} {selectedUser.lastName || ""}
                      </div>
                    )}
                    {selectedUser.company && (
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-gray-400" />
                        <span>{selectedUser.company}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Registration</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>
                        {new Date(selectedUser.registeredAt).toLocaleDateString('de-DE', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <div>
                      <Badge className={getSourceColor(selectedUser.source || "")}>
                        {getSourceLabel(selectedUser.source || "")}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Purchase History */}
              {(() => {
                const userPurchases = getUserPurchases(selectedUser.email);
                if (userPurchases.length > 0) {
                  return (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Gekaufte Module</h4>
                      <div className="space-y-3">
                        {userPurchases.map((purchase, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <VideoIcon className="w-4 h-4 text-blue-600" />
                              <div>
                                <div className="font-medium">
                                  {purchase.video?.title || `Video ID: ${purchase.videoId}`}
                                </div>
                                {purchase.moduleNumber && (
                                  <Badge variant="outline" className="text-xs mt-1">
                                    Modul {purchase.moduleNumber}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="text-right text-sm">
                              <div className="font-medium text-green-600">
                                €{parseFloat(purchase.purchasePrice || "0").toFixed(2)}
                              </div>
                              <div className="text-gray-500">
                                {new Date(purchase.purchasedAt).toLocaleDateString('de-DE')}
                              </div>
                            </div>
                          </div>
                        ))}
                        <div className="border-t pt-3">
                          <div className="flex justify-between items-center font-medium">
                            <span>Gesamtsumme:</span>
                            <span className="text-green-600">
                              €{userPurchases.reduce((sum, p) => sum + parseFloat(p.purchasePrice || "0"), 0).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }
                return (
                  <div className="text-center py-6 text-gray-500">
                    <VideoIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                    <p>Keine Käufe vorhanden</p>
                  </div>
                );
              })()}

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <UserDialog user={selectedUser} onSuccess={() => setSelectedUser(null)} />
                <Button 
                  variant="outline" 
                  className="text-red-600 hover:bg-red-50"
                  onClick={() => {
                    handleDeactivate(selectedUser.id, selectedUser.email);
                    setSelectedUser(null);
                  }}
                  disabled={deactivateMutation.isPending}
                >
                  <UserX className="w-4 h-4 mr-2" />
                  Deaktivieren
                </Button>
                <Button variant="outline" onClick={() => setSelectedUser(null)}>
                  Schließen
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}