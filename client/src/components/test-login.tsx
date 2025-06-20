import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { LogIn } from "lucide-react";
import { useLocation } from "wouter";

interface TestLoginProps {
  onSuccess?: () => void;
}

export default function TestLogin({ onSuccess }: TestLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const loginMutation = useMutation({
    mutationFn: async (credentials: { username: string; password: string }) => {
      return await apiRequest("/api/test/login", "POST", credentials);
    },
    onSuccess: (data: any) => {
      toast({
        title: "Login Erfolgreich",
        description: "Test-Zugang gewährt. Weiterleitung zum Kurs...",
      });
      localStorage.setItem("testUser", JSON.stringify(data.user));
      localStorage.setItem("hasTestAccess", "true");
      
      // Redirect to course page or call onSuccess
      if (onSuccess) {
        onSuccess();
      } else {
        setTimeout(() => {
          setLocation("/course");
        }, 1000);
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Login Fehlgeschlagen",
        description: error.message || "Ungültige Test-Anmeldedaten",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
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

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2">
          <LogIn className="w-5 h-5" />
          Test-Zugang
        </CardTitle>
        <CardDescription>
          Direkter Kurs-Zugang für Testzwecke
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Benutzername</Label>
            <Input
              id="username"
              type="text"
              placeholder="test"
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
              placeholder="test"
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
            {loginMutation.isPending ? "Anmelden..." : "Test-Login"}
          </Button>
        </form>
        <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm text-blue-700">
          <strong>Test-Anmeldedaten:</strong><br />
          Benutzername: test<br />
          Passwort: test
        </div>
      </CardContent>
    </Card>
  );
}