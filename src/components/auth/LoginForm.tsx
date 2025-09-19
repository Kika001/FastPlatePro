"use client"

import React, { useState } from "react";
import { User } from "@/services/userService";
import { list as listUser, update as updateUser } from "@/services/userService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label"; 
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ChefHat, Eye, EyeOff, Mail, Lock, LogIn } from "lucide-react";
import { createPageUrl } from "@/utils/createPageUrl";

export default function LoginForm({ onSuccess }: { onSuccess: (user: User) => void; redirectTo?: string }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Simulation de la vérification d'authentification
      const users = await listUser();
      const user = users.find((u: User) => 
        u.email === formData.email && u.is_active === true
      );
      
      if (user) {
        // Mettre à jour la dernière connexion (assuming userService.update can handle partial updates)
        await updateUser(user.id, {
          last_login_at: new Date().toISOString()
        });
        
        // Callback de succès ou redirection
        if (onSuccess) {
          onSuccess(user);
        } else {
          // Redirection selon le rôle
          const destination = user.role === 'chef' ? 'Dashboard' :
                            user.role === 'admin' || user.role === 'manager' ? 'Dashboard' : 
                            'POS';
          window.location.href = createPageUrl(destination);
        }
      } else {
        setError("Email ou mot de passe incorrect");
      }
    } catch (error) {
      setError("Erreur de connexion. Veuillez réessayer.");
      console.error("Erreur login:", error);
    }
    setIsLoading(false);
  };

  return (
    <Card className="w-full max-w-md mx-auto backdrop-blur-xl bg-white/95 shadow-2xl border-0">
      <CardHeader className="space-y-1 pb-6 pt-6 px-8">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg transform rotate-3">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-center text-slate-800">
          Connexion
        </CardTitle>
        <CardDescription className="text-center text-slate-600">
          Accédez à votre espace FastFood Pro
        </CardDescription>
      </CardHeader>
      
      <CardContent className="px-8 pb-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert className="border-red-200 bg-red-50">
              <AlertDescription className="text-red-700">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-700 font-medium">
              Email
            </Label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="votre@email.com"
                className="pl-10 h-12"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-700 font-medium">
              Mot de passe
            </Label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="pl-10 pr-12 h-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold text-base"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Connexion en cours...
              </div>
            ) : (
              <>
                <LogIn className="w-4 h-4 mr-2" />
                Se connecter
              </>
            )}
          </Button>

          <div className="text-center pt-4 border-t border-slate-100">
            <p className="text-slate-600 text-sm">
              Première connexion ? Contactez l&apos;administration
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}